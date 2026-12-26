# Little Learners backlog

One item per run, top to bottom. Rules: `ROUTINE.md`.

## Reported by the family (always first)
- [ ] **Painting: red and yellow cannot be reached on narrow phones (360px wide).** `.pal` is centred and overflows, so its left end is cut off and cannot be scrolled to. Make every colour and "Clear" visible or reachable at 360x640, and add a gate check that every button inside each game's stage can be reached.

## Foundation
- [x] **Theme packs + "this week" tile.** 13 themes exist in the 365-day plan, but only 5 have their own game (colors, animals, shapes, numbers, music). Add a `PACKS` data structure (six words: en, th, picture) and a small menu for one theme's games. Add an 8th home tile that opens the pack for the current plan week, or that week's existing game when there is no pack. First mode: **tap & hear**, with the *My Body* pack (head, eyes, nose, mouth, hands, feet; a friendly drawn child whose parts can be tapped).

## Theme by theme, in the order the plan reaches them
Each theme: pack + tap & hear, then "find it", then one playful game. The last one also points the plan's theme at the new pack.
- [ ] My Body: **find it** mode ("Find the nose!"), 2 choices, 3 after success. Reusable for every pack.
- [ ] My Body: **peekaboo** mode (hands cover a face, tap to reveal, name the part). Reusable. Link the plan's theme.
- [ ] Fruits: pack + tap & hear + find it.
- [ ] Fruits: **feed it** mode (drag the fruit to a hungry monkey; tapping also works). Reusable. Link the plan.
- [ ] Vehicles: pack + tap & hear (friendly generated sounds) + find it.
- [ ] Vehicles: road game (tap the car, bus or train to send it across the screen). Link the plan.
- [ ] Sky & Weather: pack + tap & hear + find it.
- [ ] Sky & Weather: peekaboo behind clouds (sun, moon, star, rain). Link the plan.
- [ ] Family: pack + tap & hear + find it. Use words that suit any family.
- [ ] Family: knock-knock door (tap the door, see who is home). Link the plan.
- [ ] Feelings: pack (drawn faces) + tap & hear + find it.
- [ ] Feelings: comfort the bear (sad → hug → happy). Link the plan.
- [ ] Food & Kitchen: pack + tap & hear + find it.
- [ ] Food & Kitchen: stir the pot (drop in ingredients, stir, "Yum!"). Link the plan.
- [ ] Water & Bath: pack + tap & hear + find it.
- [ ] Water & Bath: wash the muddy duck by rubbing. Link the plan.

## Then
- [ ] Parent page: words tapped correctly without help and words to practise, stored on the device only.
- [ ] Matching cards use the current week's pack.
- [ ] Review quiz-free "goodnight" mode: slow, dim, the week's six words and one lullaby.
