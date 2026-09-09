# Wind Room

Independent GitHub delivery repository for the Eazo Mini App `wind-room`. This repository contains exactly one Mini App and its paired reusable Skill.

The current preview implements the Owner-approved vintage manga scene as a true Three.js WebGL room. Chimes occupy separate depths, move under wind, respond to direct three-axis drag with inertial release, and the room itself can be orbited. Aged brass uses procedural PBR maps and dynamic highlights.

- App source: [`apps/wind-room`](./apps/wind-room/)
- Skill: [`skills/compose-wind-chimes`](./skills/compose-wind-chimes/)
- Delivery status: [`HANDOFF-STATUS.md`](./HANDOFF-STATUS.md)
- V7 interaction evidence: [`evidence/wind-room`](./evidence/wind-room/)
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
