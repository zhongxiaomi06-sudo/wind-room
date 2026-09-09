# wind-room material package

- State: `BUILDING`
- App: `@eazo/wind-room`
- Skill: `compose-wind-chimes`
- Port: `5113`
- GitHub: https://github.com/zhongxiaomi06-sudo/wind-room
- Source of truth: central monorepo `apps/wind-room`
- Prebuilt review artifact: `build/`
- Preview: Owner-approved V7 true WebGL 3D vintage-manga room with PBR aged brass, direct chime depth drag, inertial release and room orbit
- Evidence: `evidence/wind-room/implementation-v7-3d-interaction.webm` and `implementation-v7-*.png`
- Generated: 2026-09-09

This is a reproducible local review package. V7 visual and interaction direction is Owner-approved, but this is not a release or `READY_FOR_EAZO`; see the app's `TESTING.md` and `RELEASE.md` for the remaining device and payment gates.

Run `pnpm install --offline --frozen-lockfile`, then `pnpm manifest:refresh && pnpm verify`. Run `pnpm test:e2e` for the five-viewport browser matrix. Two physical iPhone runs, Mobile recording, Eazo payment validation and Owner final approval remain open.
