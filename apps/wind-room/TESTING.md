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
- Latest focused verification after entitlement-state completion: `pnpm verify:app wind-room` passed on 2026-09-09; `App.tsx` SHA-256 `6a717d63b9d1d8d2c60a42cb6388ef8331053969f20a795ea69520acc267e5cd`.
- Latest responsive screenshots: `evidence/wind-room/implementation-v1-mobile.png`, `implementation-v1-narrow.png`, `implementation-v1-landscape.png`.
- The final 15-case browser rerun after entitlement-state completion is still pending because local-browser execution approval was unavailable; the immediately preceding five-project matrix passed 14 + 1 retry, and the later 390×844 focused regression passed 3/3.
- Visual convergence V2 focused checks passed 2026-09-09: TypeScript, 4 unit tests, oxlint, production build, manifest and document validation.
- V2 production build ships a 537.44 kB WebP scene instead of the 3.15 MB PNG master; the master remains in `content/` for traceability.
- Headless Chromium 390×844 check passed: scene decoded, four main touch targets and seven Compose materials present, no horizontal overflow, console error or page error.
- V2 screenshots: `evidence/wind-room/implementation-v2-mobile.png` SHA-256 `414b95bdde8afdea7423c954d85ee27fc7cd598deffa17ea656a1f713103e8e7`; `implementation-v2-compose.png` SHA-256 `564e108a31d1bba304a20ee6f3ee56088c9edc6d5ab47c8705bfecceb1215960`.
- V2 source binding: `App.tsx` SHA-256 `c81dc788c53fa640cd627b9a7cf4217fbbe4a9a6953c5965ffe35945c771e41f`; `styles.css` SHA-256 `953f4ebf81e9e853a72d44adb30a5026547fcffa0f381a58811d99508b43ca66`.
- Full `pnpm verify:app wind-room` could not rerun because unrelated `apps/lucky-link/package.json` changes make the shared frozen lockfile stale. Focused Wind Room verification was run without modifying that lockfile.
- V3 six-view camera verification passed 2026-09-09: six CSS camera states are present; the view advances automatically after 4.2 seconds; touching the glass chime selects view 3; Compose selects view 5; five foreground depth overlays plus the base plane load.
- V3 adaptation checks passed at 390×844 and 844×390 with no overflow or page/console errors; reduced-motion collapses all depth offsets and camera rotation to a static front view.
- Official `wind-room-chromium-mobile` E2E rerun: 4/4 passed, including the new camera test and the full free/commercial loops. The pre-existing commerce test now waits for the opening phrase to finish before starting its own phrase, removing timing flakiness without changing product behavior.
- V3 visual evidence: `implementation-v3-angle-front.png`, `implementation-v3-angle-auto.png`, `implementation-v3-angle-touch.png`, `implementation-v3-compose-angle.png`, `implementation-v3-landscape.png` under `evidence/wind-room/`.
- V3 source hashes: `App.tsx` `82844c9f133013af1a0467a1d70192be203fb9955a15801eb71644d6a6460bb4`; `styles.css` `4b1cd50609d7485aeb2ae21b920006e0527149056e66477d6179a9ddcea45802`; camera E2E `0101c2f87cd46f522e5acd91eaa2770af4201bd8c8cf600d7ad208b232ba7a58`.
- Independent GitHub package verification passed 2026-09-09: integrity manifest (110 files), Skill contract, lint, typecheck, 4 unit tests, production build and Chromium 390×844 E2E (4/4).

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

Implementation preview V1 was rejected as too flat and visually simplified. V2 now uses the approved vintage manga artwork as the runtime scene and is pending Owner review. The workspace is not a clean commit, so review is bound to the screenshot and source hashes above rather than claiming the repository HEAD represents this version.
