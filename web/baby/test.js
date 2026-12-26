// Release gate for Little Learners. Usage: node web/baby/test.js [file.html]
// Exit code 0 = safe to deploy. It discovers games by itself, so new games are covered automatically.
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(process.argv[2] || path.join(__dirname, 'index.html'));
const ALLOWED = /^(file:|data:|blob:|https:\/\/fonts\.(googleapis|gstatic)\.com\/)/;
const fails = [], ok = (c, m) => { if (!c) fails.push(m); };

(async () => {
  const b = await chromium.launch();
  async function open(name, w, h) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true });
    const p = await ctx.newPage(); p.setDefaultTimeout(8000);
    p.on('pageerror', e => fails.push(`${name}: page error: ${e.message}`));
    p.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load resource/.test(m.text())) fails.push(`${name}: console: ${m.text()}`); });
    p.on('request', r => { if (!ALLOWED.test(r.url())) fails.push(`${name}: outside request: ${r.url()}`); });
    await ctx.route(/^https?:/, r => r.abort());
    await p.goto(file, { waitUntil: 'domcontentloaded' }); await p.waitForSelector('.tile'); return p;
  }
  const guard = async (name, f) => { try { await f(); } catch (e) { fails.push(`${name}: ${e.message.split('\n')[0]}`); } };
  // tap everything a toddler could tap, including repeatedly
  async function mash(p, name) {
    await p.waitForTimeout(700);
    ok((await p.textContent('#cap')).trim(), `${name}: no spoken/caption prompt`);
    ok(await p.$eval('#stage', s => s.childElementCount > 0 && s.clientHeight > 100), `${name}: empty stage`);
    const small = await p.$$eval('#stage button', a => a.filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.width < 48 || r.height < 48); }).length); ok(!small, `${name}: ${small} tap targets under 48px`);
    const wide = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1); ok(!wide, `${name}: page overflows sideways`);
    const s = await p.$eval('#stage', e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
    for (let i = 0; i < 24; i++) { await p.touchscreen.tap(s.x + s.w * ((i * 7 % 11) + .5) / 11, s.y + s.h * ((i * 5 % 9) + .5) / 9); await p.waitForTimeout(35); }
    ok(!/undefined|NaN|\[object/.test(await p.textContent('#play')), `${name}: broken text`);
    const bb = await p.locator('#homeBtn').boundingBox(); await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down(); await p.waitForTimeout(150); ok(await p.isVisible('#play'), `${name}: exits without holding`); await p.waitForTimeout(1250); await p.mouse.up();
    ok(await p.isVisible('#home'), `${name}: cannot get back home`);
  }
  const jobs = [];
  for (const [size, w, h] of [['portrait', 360, 640], ['landscape', 844, 390]]) jobs.push(guard(size, async () => {
    const p = await open(size, w, h), n = await p.locator('.tile').count(); ok(n >= 7 && n <= 8, `${size}: ${n} home tiles (must be 7-8)`);
    for (let i = 0; i < n; i++) { const name = `${size} tile ${i + 1} ${await p.locator('.tile b').nth(i).textContent()}`; await guard(name, async () => { await p.locator('.tile').nth(i).tap(); await mash(p, name); }); if (!await p.isVisible('#home')) { await p.reload(); await p.waitForSelector('.tile'); } }
  }));
  jobs.push(guard('plan', async () => { // every day of the year renders and is different
    const p = await open('plan', 390, 844); await p.tap('#planBtn');
    const r = await p.evaluate(() => { const seen = new Set(); let bad = 0; for (let i = 0; i < 365; i++) { const t = [...document.querySelectorAll('.it p')].map(e => e.textContent).join('|'); if (!t || /undefined|NaN/.test(t) || document.querySelectorAll('.it').length < 7) bad++; seen.add(t); document.getElementById('dNext').click(); } return [seen.size, bad]; });
    ok(r[0] === 365, `plan: only ${r[0]} different days`); ok(r[1] === 0, `plan: ${r[1]} broken days`);
  }));
  jobs.push(guard('plan games', async () => { // each theme's game opens from the plan
    const p = await open('plan games', 390, 844), seen = new Set();
    for (let w = 0; w < 13; w++) { await p.tap('#planBtn'); await p.locator(`.wk[data-w="${w}"]`).tap(); const id = await p.getAttribute('[data-game]', 'data-game'); if (seen.has(id)) { await p.tap('#planBack'); continue; } seen.add(id); await p.tap('[data-game]'); await mash(p, `plan game ${id}`); }
  }));
  jobs.push(guard('language', async () => {
    const p = await open('language', 390, 844), en = await p.textContent('#t1'); await p.tap('#lang'); ok(await p.textContent('#t1') !== en, 'language: toggle does nothing');
    await p.reload(); await p.waitForSelector('.tile'); ok(await p.textContent('#t1') !== en, 'language: choice not remembered'); await p.locator('.tile').nth(1).tap(); await mash(p, 'Thai mode');
  }));
  await Promise.all(jobs); await b.close();
  if (fails.length) { console.error('FAIL\n- ' + [...new Set(fails)].join('\n- ')); process.exit(1); }
  console.log('PASS: all games, 365 plan days, both languages');
})().catch(e => { console.error('FAIL', e); process.exit(1); });
