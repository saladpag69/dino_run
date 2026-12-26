# Little Learners devlog

## 2026-12-26: into the repository, with a release gate
- Source moved to `web/baby/index.html` (identical to the live page; until now it existed only on gh-pages).
- `test.js`: every home tile and every plan game in portrait and landscape, rapid tapping, hold-to-exit, tap target size, 365 plan days, both languages, no outside requests.
- `deploy.sh`: runs the gate, deploys only `baby/index.html`, has `--rollback`.
- Not tested: real phones, real speech and sound.
