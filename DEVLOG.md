# DEVLOG — วิ่งไล่รถไอติม! (Ice Cream Cart Chase)

Daily log of the 3D web game in `web/icecream/index.html` (single-file Three.js r128 + Web Audio).
The Flutter Dino Run app in `lib/` is a separate project and is not covered here.

## 2026-12-25 — Pause system + background-safe audio

**What changed**
- Moved the game source into the repo at `web/icecream/index.html` (it was only on the `gh-pages` branch and in the ignored `build/` folder). This is now the source of truth.
- Added pause: ⏸ HUD button, `P` / `Esc` toggle, and a pause screen with "เล่นต่อ (RESUME)" and "เริ่มใหม่ (RESTART)".
- Auto-pause when the page is hidden (`visibilitychange`, `pagehide`): switching apps on a phone or tabs on desktop.
- AudioContext is suspended while paused or hidden, and resumed on return.
- Fixed the background-music scheduler: browsers throttle `setInterval` to about 1 s in hidden tabs while the audio clock keeps running, so every tick played all missed notes at once (about 16 notes per second, and a burst on return). The scheduler now skips missed notes.
- While paused the loop only renders (no physics, timer, spawning or particles), and `dt` is clamped, so there is no jump on resume.

**Why**
Kids and caregivers often switch apps mid-run. Before this, the timer froze but the music turned into noise. Now the run waits politely with the cart "parked".

**Verified** (headless Chromium, SwiftShader): pause button / P / Esc toggle, timer frozen while paused, simulated hidden tab auto-pauses and stays paused on return, Restart resets timer and coins, P ignored on end screen, full run to end, Play Again resets. No console errors.

**Files**: `web/icecream/index.html`, `DEVLOG.md`, `BACKLOG.md`
