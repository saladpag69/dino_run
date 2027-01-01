# Little Learners devlog

## 2027-01-02: "Go, go, go!", and Vehicles joins the 365-day plan
- New pack mode `go`: sky, rails, road and sea. Each lane is one big button: tap it and its vehicle makes its sound and drives off, "Car! Go!", then the next one rolls in. The road takes turns with car, bus and truck, so all six words come by. All six sent = small celebration.
- The plan's Vehicles weeks (week 7, then every 13 weeks) now open this pack instead of Memory. Memory stays on the home page.
- Gate: every lane must send its vehicle off and get a new one, and all six words must come by. The 13 theme weeks now run on three pages at once; same checks, less waiting.
- Tested: full gate; three rounds of all lanes at 360x640, 320x568, 844x390 (Thai), 568x320 and 768x1024 (Thai), opened from the plan and from home, with screenshots.
- Not tested: real phones, how the sounds and the voice really sound, the Mali web font (blocked here).

## 2027-01-01: Vehicles pack, tap & hear and find it
- Third theme pack, with its own home tile: car, bus, truck, boat, plane, train. Drawn in SVG from the side, all facing right, ready for the road game.
- Each vehicle has a short, soft sound made in code (horn, rumble, ship's horn, take-off, train whistle). A word can carry a sound (`snd`); its name is spoken 0.65 s later so both can be heard.
- The "this week" tile opens Vehicles in its plan week (week 7, then every 13 weeks). The plan's own game button still opens Memory that week; linking it is the road game item.
- Tested: full gate; six words tapped and 9 find-it rounds each at 360x640, 320x568 (Thai), 844x390 (Thai), 568x320 and 768x1024, with screenshots; with a stand-in for the speech engine, that every sound starts and the name follows it.
- Not tested: how the sounds and the voice really sound, real phones, the Mali web font (blocked here).

## 2026-12-31: feed the monkey, and Fruits joins the 365-day plan
- New pack mode `feed`: a drawn monkey says "I'm hungry!". Drag a fruit to it or just tap the fruit: "Banana! Yum yum!". Three fruits at a time, every choice is right; one dropped elsewhere slides back and says its name. After all six: "All gone! Thank you!" and a new round.
- The plan's Fruits weeks (week 6, then every 13 weeks) now open this pack instead of Counting. Counting stays on the home page.
- Gate: feeding must work by tap and by drag, a drop elsewhere must not be eaten, all six words must be eaten and come back.
- Tested: full gate; a whole round at 360x640, 320x568, 844x390 (Thai), 568x320 and 768x1024 (Thai), opened from the plan and from home, with screenshots.
- Not tested: real phones and real fingers (dragging was tested with a mouse), real speech and sound, the Mali web font (blocked here).

## 2026-12-30 (owner's request): new games on the home page
- My Body and Fruits have their own home tiles; later packs get one automatically. "This week" stays last. This replaces the rule of at most 8 home tiles, so the gate's 7-8 tile check is now: at least 8, no two with the same name, and every pack has its own tile.
- Tested: full gate; both tiles opened from home, with screenshots at 360x640, 844x390 and 768x1024.
- Not tested: real phones, real speech and sound, the Mali web font (blocked here).

## 2026-12-30: Fruits pack, tap & hear and find it
- Second theme pack: apple, banana, orange, mango, watermelon, papaya. All six are drawn in SVG, because no emoji shows a papaya and the others differ from phone to phone.
- Tap & hear now also works for packs without a scene: six picture cards, two by three when upright, three by two when wide. "Find it" needed no change.
- The "this week" tile opens Fruits in its plan week (week 6, then every 13 weeks). The plan's own game button still opens Counting that week; linking it is the "feed it" item.
- Tested: full gate; all six words tapped and 9 find-it rounds each at 360x640, 320x568 (Thai), 844x390 (Thai), 568x320 and 768x1024, with screenshots.
- Not tested: real phones, real speech and sound, the Mali web font (blocked here).

## 2026-12-29: peekaboo, and My Body joins the 365-day plan
- New pack mode `peek`: two hands cover the picture, "What's hiding?"; a tap opens them: "Peekaboo! Nose!". They close by themselves and the next word hides. A tap while open moves the part and says it again. All six words come round before any repeats.
- My Body shows the child's face behind the hands; the hands and the feet are words too. Another pack only needs its six pictures (or its own `peek` scene).
- The plan's My Body weeks (week 5, then every 13 weeks) now open this pack instead of Painting. Painting stays on the home page.
- The pack menu now fits three modes on every screen: one above the other when upright, side by side when wide.
- Gate: the menu must fit on the screen; peekaboo must reveal on every tap, close again and show all six words.
- Tested: full gate; 7 rounds each at 360x640, 320x568, 844x390 (Thai), 568x320 and 768x1024 from the plan and from the home tile, with screenshots; the plain-picture version for later packs at two sizes.
- Not tested: real phones, real speech and sound, the Mali web font (blocked here).

## 2026-12-28: "find it" mode, first used by My Body
- New pack mode `find`: hear "Find the nose!", tap the picture. 2 choices, 3 after three right in a row. A miss wobbles; after 2 misses the right card glows, the question is repeated and the next round goes back to 2. A tap beside the cards repeats the question.
- All six words come round before any repeats. A word can list what else its picture `shows` (the head shows eyes, nose, mouth), and those never appear together.
- The number of choices is remembered per pack on the device (`kids-find-<pack>`).
- The pack menu shows a different picture for each mode. Thai captions no longer touch the small line below.
- Still only in the plan's My Body week (week 5): linking the plan is the peekaboo item.
- Gate: choosing games must have exactly one right answer, 2-3 choices that fit on the screen, help after 2 misses and praise. The fit check caught three cards running off a phone held upright; fixed before release.
- Tested: full gate; 14 rounds each at 360x640, 320x568, 844x390 (Thai), 568x320 and 768x1024, with screenshots.
- Not tested: real phones, real speech and sound, the Mali web font (blocked here).

## 2026-12-27: every paint colour can be reached
- Painting: on narrow phones red and yellow were cut off at the left. Colours now wrap into two rows on phones held upright and stay in one row on wide screens; nothing scrolls. The canvas takes the space that is left.
- Gate: new check in every game that a finger can reach every button. It fails on the previous version (red, yellow) and passes now.
- Tested: full gate; each colour picked and drawn, then Clear, at 360x640, 320x568, 390x844, 568x320, 667x375, 844x390 and 768x1024; screenshots of the phone sizes.
- Not tested: real phones, real speech and sound, the Mali web font (blocked here).

## 2026-12-26 (first improvement): theme packs, "this week" tile, My Body tap & hear
- New 8th home tile "This week / สัปดาห์นี้": follows the plan's current theme. Opens the theme's pack, or its usual game while it has no pack.
- `PACKS` (six words: en, Thai, picture), `MODES` and a picture menu. A pack is a `GAMES` entry with `pack: true`, so it never gets its own home tile.
- My Body: a drawn child whose head, eyes, nose, mouth, hands and feet move and say their name. Stands on tall screens, sits on wide ones. All six heard = small celebration.
- The plan's start date is now saved on the first visit to home (before: on the first visit to the plan), because the tile needs it.
- My Body shows on the tile only in its plan week (week 5, then every 13 weeks). The plan's own game button still opens Painting that week; linking it is the peekaboo item.
- Wide screens: home shows 4 tiles per row.
- Tested: full gate, plus new checks for the tile in all 13 theme weeks and every pack word (reachable, 48px or more, says its name). Screenshots at 360x640, 844x390, 667x320 and rotation; the child also at 768x1024 (sizes only).
- Not tested: real phones, real speech and sound, the Mali web font (blocked here).

## 2026-12-26: into the repository, with a release gate
- Source moved to `web/baby/index.html` (identical to the live page; until now it existed only on gh-pages).
- `test.js`: every home tile and every plan game in portrait and landscape, rapid tapping, hold-to-exit, tap target size, 365 plan days, both languages, no outside requests.
- `deploy.sh`: runs the gate, deploys only `baby/index.html`, has `--rollback`.
- Not tested: real phones, real speech and sound.
