# BACKLOG — วิ่งไล่รถไอติม! (Ice Cream Cart Chase)

Source: `web/icecream/index.html`. One item per run, highest priority first.
Priority: 1 bugs → 2 game feel (juice) → 3 content → 4 UX/performance.

## Done
- [x] 2026-12-25 — (P1) Pause system + background-safe audio (auto-pause on hidden tab, ⏸ button, P/Esc, scheduler note-burst fix)

## Next
1. **(P1 bug) GPU memory leak from per-spawn geometries/materials.** `makeScoop(true)` and `makeMagnet()` create a new `TorusGeometry` each spawn, and every dog creates a new `SpriteMaterial` (Zzz). None are disposed when the item is removed. Fix: share the two torus geometries and one Zzz material at startup, and keep per-item disposal to zero.
2. **(P1 bug) Hit-flicker carries into the victory scene.** `P.inv` is not cleared in `victory()`, so the kid can blink while celebrating. Fix: reset `P.inv`/`P.dizzy` in `victory()` and hide the dizzy stars.
3. **(P4 perf) Too many draw calls on mobile.** Each street chunk is about 50 separate meshes (22 chunks ≈ 1,100 draw calls). Merge each chunk's static meshes per material into one `BufferGeometry` when the chunk is built (manual merge, since r128 core has no `BufferGeometryUtils`).
4. **(P2 juice) Coin combo.** Consecutive coins without a bump raise the ding pitch step by step, with a "x5! x10!" popup and a happiness bonus at x10.
5. **(P3 content) Parked tuk-tuk (ตุ๊กตุ๊ก) obstacle.** A long, tall obstacle that can only be avoided by changing lanes, with a cheerful horn "ปู๊นๆ" when you pass it.
6. **(P4 UX) Flavor collection shelf.** Show the 6 collectible flavors on the start screen (collected in color, the rest as grey silhouettes), so kids have a reason to replay.
