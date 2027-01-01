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
    const lost = await p.$$eval('#stage button', a => a.filter(e => { // a finger must be able to reach every button (scrolling only where a finger can scroll)
      e.scrollIntoView({ block: 'center', inline: 'center' });
      for (let n = e.parentElement; n; n = n.parentElement) { const c = getComputedStyle(n); if (c.overflowX === 'hidden') n.scrollLeft = 0; if (c.overflowY === 'hidden') n.scrollTop = 0; }
      const r = e.getBoundingClientRect();
      return ![.5, .1, .9].some(fy => [.5, .2, .8].some(fx => e.contains(document.elementFromPoint(r.x + r.width * fx, r.y + r.height * fy))));
    }).map(e => e.getAttribute('aria-label') || e.textContent)); ok(!lost.length, `${name}: cannot reach ${lost.join(', ')}`);
    const wide = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1); ok(!wide, `${name}: page overflows sideways`);
    const s = await p.$eval('#stage', e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
    for (let i = 0; i < 24; i++) { await p.touchscreen.tap(s.x + s.w * ((i * 7 % 11) + .5) / 11, s.y + s.h * ((i * 5 % 9) + .5) / 9); await p.waitForTimeout(35); }
    ok(!/undefined|NaN|\[object/.test(await p.textContent('#play')), `${name}: broken text`);
    const bb = await p.locator('#homeBtn').boundingBox(); await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down(); await p.waitForTimeout(150); ok(await p.isVisible('#play'), `${name}: exits without holding`); await p.waitForTimeout(1250); await p.mouse.up();
    ok(await p.isVisible('#home'), `${name}: cannot get back home`);
  }
  const jobs = [], packs = { portrait: 0, landscape: 0 };
  for (const [size, w, h] of [['portrait', 360, 640], ['landscape', 844, 390]]) jobs.push(guard(size, async () => {
    const p = await open(size, w, h), n = await p.locator('.tile').count(); ok(n >= 8, `${size}: only ${n} home tiles`); const names = await p.locator('.tile b').allTextContents(); ok(new Set(names).size === n, `${size}: two home tiles share a name`);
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
  for (const [size, w, h] of [['portrait', 360, 640], ['landscape', 844, 390]]) for (const part of [0, 1, 2]) jobs.push(guard(`this week ${size} ${part + 1}`, async () => { // the 8th tile follows the plan; every pack menu, mode and word works
    const p = await open(`this week ${size} ${part + 1}`, w, h);
    for (let k = part; k < 13; k += 3) { // the 13 weeks are shared out over 3 pages to save time
      await p.evaluate(k => { const d = new Date(); d.setDate(d.getDate() - k * 7); localStorage.setItem('kids-plan-start', `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`); }, k);
      await p.reload(); await p.waitForSelector('.tile'); const tile = p.locator('.tile').last(), name = `${size} week ${k + 1} ${await tile.locator('small').textContent()}`;
      await tile.tap(); await p.waitForTimeout(200); ok(await p.$eval('#stage', s => s.childElementCount > 0 || !!document.querySelector('#cap').textContent), `${name}: this week opens nothing`);
      const modes = await p.locator('.pmenu .mode').count(); if (!modes) continue; packs[size]++; ok((await p.locator('.tile b').allTextContents()).includes(name.split(/week \d+ /)[1]), `${name}: pack has no home tile of its own`);
      ok(await p.$eval('#stage', s => { const o = s.getBoundingClientRect(); return [...s.querySelectorAll('.mode, .mode svg, .mode b')].every(e => { const r = e.getBoundingClientRect(); return r.width > 20 && r.top >= o.top && r.left >= 0 && r.bottom <= o.bottom && r.right <= o.right; }); }), `${name}: menu does not fit on the screen`); await mash(p, name);
      for (let m = 0; m < modes; m++) {
        await tile.tap(); await p.locator('.pmenu .mode').nth(m).tap(); await p.waitForTimeout(200);
        const words = await p.$$eval('#stage [data-word]', a => a.map(e => { // a point of each word that a finger can really reach
          const r = e.getBoundingClientRect(), t = { label: e.getAttribute('aria-label'), w: r.width, h: r.height };
          for (const fy of [.5, .1, .9]) for (const fx of [.5, .2, .8]) { const x = r.x + r.width * fx, y = r.y + r.height * fy; if (t.x === undefined && document.elementFromPoint(x, y) === e) Object.assign(t, { x, y }); } return t; }));
        for (const t of words) {
          ok(t.w >= 48 && t.h >= 48, `${name} mode ${m + 1}: ${t.label} is under 48px`);
          if (t.x === undefined) { fails.push(`${name} mode ${m + 1}: ${t.label} is covered`); continue; }
          if (m === 0) { await p.touchscreen.tap(t.x, t.y); ok((await p.textContent('#cap')).startsWith(t.label), `${name}: tapping ${t.label} does not say it`); }
        }
        ok(m > 0 || new Set(words.map(t => t.label)).size === 6, `${name}: tap & hear needs six words`);
        for (let r = 0; r < 5 && await p.locator('.find').count(); r++) { // choosing games: 2-3 choices, a miss never ends the round, 2 misses light up the answer
          const f = `${name} mode ${m + 1} round ${r + 1}`, q = await p.textContent('#cap'), c = await p.$$eval('.find button', (a, q) => a.map(e => [e.dataset.word, q.toLowerCase().includes(e.getAttribute('aria-label').toLowerCase())]), q);
          const right = c.filter(x => x[1]), wrong = c.find(x => !x[1]); ok(right.length === 1, `${f}: "${q}" fits ${right.length} choices`); if (right.length !== 1) break;
          ok(c.length === (r < 3 ? 2 : 3), `${f}: ${c.length} choices`);
          ok(await p.$eval('#stage', s => { const o = s.getBoundingClientRect(); return [...s.querySelectorAll('.find button')].every(e => e.offsetTop >= 0 && e.offsetLeft >= 0 && e.offsetTop + e.offsetHeight <= o.height && e.offsetLeft + e.offsetWidth <= o.width); }), `${f}: choices do not fit on the screen`);
          const tap = id => p.$eval(`.find [data-word="${id}"]`, e => e.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })));
          if (r === 4) { await tap(wrong[0]); ok(!await p.locator('.find .glow').count(), `${f}: helps too early`); await tap(wrong[0]); ok(await p.locator('.find .glow').getAttribute('data-word') === right[0][0], `${f}: no help after 2 misses`); }
          await tap(right[0][0]); ok(/Great job|เก่งมาก/.test(await p.textContent('#cap')), `${f}: right answer not praised`);
          await p.waitForFunction(() => document.querySelector('.find') && !document.querySelector('.find .right'));
        }
        if (await p.locator('.peek').count()) { // peekaboo: a tap opens it and names a word, it closes by itself, all six words come round
          const seen = new Set();
          for (let r = 0; r < 6; r++) { const before = await p.textContent('#cap'); await p.locator('.peek').tap(); const c = await p.textContent('#cap'); ok(c !== before && /Peekaboo|จ๊ะเอ๋/.test(c), `${name} peekaboo ${r + 1}: nothing revealed`); seen.add(c); await p.waitForFunction(b => document.querySelector('#cap').textContent === b, before); }
          ok(seen.size === 6, `${name}: peekaboo showed ${seen.size} of 6 words`);
        }
        if (await p.locator('.feed').count()) { // feeding: tapping works, dragging works, a drop elsewhere goes back, all six words get eaten and come again
          const f = `${name} feeding`, seen = new Set(), cap = () => p.textContent('#cap'), food = p.locator('.tray [data-word]'), hungry = await cap();
          const drag = async to => { const a = await food.first().boundingBox(); await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.mouse.down(); await p.mouse.move(to.x, to.y, { steps: 6 }); await p.mouse.up(); };
          const st = await p.locator('#stage').boundingBox(), first = await food.first().getAttribute('data-word'); await drag({ x: st.x + st.width - 4, y: st.y + st.height - 4 }); await p.waitForTimeout(450);
          ok(!/Yum|อร่อย/.test(await cap()) && await food.first().getAttribute('data-word') === first, `${f}: a drop beside the monkey was eaten`);
          for (let r = 0; r < 6; r++) {
            ok(await food.count() === Math.min(3, 6 - r), `${f}: ${await food.count()} pictures before bite ${r + 1}`);
            if (r % 2) { const k = await p.locator('.monkey').boundingBox(); await drag({ x: k.x + k.width / 2, y: k.y + k.height / 2 }); } else { const a = await food.first().boundingBox(); await p.touchscreen.tap(a.x + a.width / 2, a.y + a.height / 2); }
            const c = await cap(); ok(/Yum|อร่อย/.test(c), `${f}: bite ${r + 1} was not eaten`); seen.add(c); await p.waitForTimeout(450);
          }
          ok(seen.size === 6, `${f}: ${seen.size} of 6 words eaten`); await p.waitForFunction(h => document.querySelector('#cap').textContent === h && document.querySelectorAll('.tray [data-word]').length === 3, hungry);
        }
        if (await p.locator('.lanes').count()) { // driving: every lane sends its vehicle off and gets the next one, all six words come by
          const f = `${name} driving`, seen = new Set(), lanes = await p.locator('.lane').count();
          for (let r = 0; r < 3; r++) {
            for (let k = 0; k < lanes; k++) { const l = p.locator('.lane').nth(k), word = await l.getAttribute('aria-label'); await l.tap(); const c = await p.textContent('#cap'); ok(c.startsWith(word) && await l.locator('.ride.drive').count() === 1, `${f}: ${word} does not go`); seen.add(word); }
            await p.waitForTimeout(2600); ok(await p.$$eval('.ride', a => a.every(e => { const r = e.getBoundingClientRect(), o = e.parentElement.getBoundingClientRect(); return e.className === 'ride' && r.left >= 0 && r.right < o.left + o.width * .6 && r.top >= o.top - 1 && r.bottom <= o.bottom + 1; })), `${f}: a lane is empty after round ${r + 1}`);
          }
          ok(seen.size === 6, `${f}: ${seen.size} of 6 words came by`);
        }
        await mash(p, `${name} mode ${m + 1}`);
      }
    }
  }));
  jobs.push(guard('language', async () => {
    const p = await open('language', 390, 844), en = await p.textContent('#t1'); await p.tap('#lang'); ok(await p.textContent('#t1') !== en, 'language: toggle does nothing');
    await p.reload(); await p.waitForSelector('.tile'); ok(await p.textContent('#t1') !== en, 'language: choice not remembered'); await p.locator('.tile').nth(1).tap(); await mash(p, 'Thai mode');
  }));
  await Promise.all(jobs); await b.close(); for (const s in packs) ok(packs[s] > 0, `${s}: no theme pack opened`);
  if (fails.length) { console.error('FAIL\n- ' + [...new Set(fails)].join('\n- ')); process.exit(1); }
  console.log('PASS: all games, 365 plan days, both languages');
})().catch(e => { console.error('FAIL', e); process.exit(1); });
