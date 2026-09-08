# Wind Room

Independent GitHub delivery repository for the Eazo Mini App `wind-room`. This repository contains exactly one Mini App and its paired reusable Skill.

The current preview implements the Owner-approved vintage manga scene as a layered six-view 2.5D room. Camera angles advance automatically, touching a chime brings its material forward, and reduced-motion users receive a stable front view.

- App source: [`apps/wind-room`](./apps/wind-room/)
- Skill: [`skills/compose-wind-chimes`](./skills/compose-wind-chimes/)
- Delivery status: [`HANDOFF-STATUS.md`](./HANDOFF-STATUS.md)
- V3 visual evidence: [`evidence/wind-room`](./evidence/wind-room/)
- GitHub: https://github.com/zhongxiaomi06-sudo/wind-room

## Run

```bash
pnpm install --frozen-lockfile
pnpm dev
```

## Verify

```bash
pnpm verify
pnpm test:e2e
```

The repository state remains governed by the app's `RELEASE.md`; a successful build is not Owner approval or `READY_FOR_EAZO`.
