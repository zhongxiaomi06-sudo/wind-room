# Wind Room Testing

## Automated matrix

Run type/build and project-bound E2E at 320×568, 390×844 Chromium/WebKit, landscape and desktop fallback.

## Local automated evidence

- Registry/docs/manifest gates: passed 2026-09-09 (`pnpm verify:app wind-room`).
- Typecheck: passed 2026-09-09 (fixed `noUncheckedIndexedAccess` violations in App/audio/composition).
- Unit tests: 4 passed (`apps/wind-room/src/composition.test.ts`), 2026-09-09.
- Production build: passed 2026-09-09 (`vite build`, 207 kB app + 651 kB Strudel chunk).
- Playwright five-project matrix (chromium 320×568, chromium 390×844, webkit 390×844, chromium 1440×1000, webkit 844×390 landscape): 14 passed + 1 flaky→passed on retry, 2026-09-09.
- Machine record: `evidence/wind-room/automated/verification-2026-09-08.json`.
- Standalone delivery repo: https://github.com/zhongxiaomi06-sudo/wind-room (AGPL corresponding source).

## Latest-iPhone run 1

- Device/iOS/container: pending
- Viewport/orientation: pending
- Git SHA/manifest hash: pending
- Evidence: pending
- Result/defects: pending

## Latest-iPhone run 2

- Device/iOS/container: pending
- Viewport/orientation: pending
- Git SHA/manifest hash: pending
- Evidence: pending
- Result/defects: pending

## Owner visual review

Pending Owner review bound to screenshots and Git SHA.
