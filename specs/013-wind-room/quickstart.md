# Quickstart: Wind Room

```bash
pnpm install
pnpm --filter @eazo/wind-room dev
```

Open `http://127.0.0.1:5113/`.

## Focused verification

```bash
pnpm --filter @eazo/wind-room typecheck
pnpm exec vitest run apps/wind-room/src/composition.test.ts
pnpm --filter @eazo/wind-room build
EAZO_ONLY_APPS=wind-room pnpm exec playwright test --project=wind-room-chromium-mobile --project=wind-room-webkit-mobile
node scripts/validate-miniapps.mjs --only wind-room
node scripts/check-docs.mjs --only wind-room
git diff --check
```

Production publishing is out of scope. Real purchase verification requires the Eazo host commerce adapter and non-production test products.

