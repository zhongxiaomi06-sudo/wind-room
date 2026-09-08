# wind-room material package

- State: `BUILDING`
- App: `@eazo/wind-room`
- Skill: `compose-wind-chimes`
- Port: `5113`
- GitHub: https://github.com/zhongxiaomi06-sudo/wind-room
- Source of truth: central monorepo `apps/wind-room`
- Prebuilt review artifact: `build/`
- Preview: vintage manga V3 with six automatic 2.5D camera views
- Evidence: `evidence/wind-room/implementation-v3-*.png`
- Generated: 2026-09-09

This is a reproducible local review package, not a release or Owner approval. See the app's `TESTING.md` and `RELEASE.md` for current blockers.

Run `pnpm install --offline --frozen-lockfile`, then `pnpm manifest:refresh && pnpm verify`. Run `pnpm test:e2e` for the five-viewport browser matrix. Two physical iPhone runs, Mobile recording, Eazo payment validation and Owner final approval remain open.
