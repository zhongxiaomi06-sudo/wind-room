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
- V4 true-3D correction passed focused TypeScript, oxlint, 4 composition unit tests, production build and `git diff --check` on 2026-09-09. Three.js r185 is lazy-loaded as a separate 556.61 kB raw / 140.98 kB gzip chunk.
- V4 custom Chromium checks passed at 390×844 and 844×390: `data-renderer=webgl`, non-zero changing pendulum angles, touch focus view 3, automatic spatial camera travel, Compose view 5, no page/console errors and `prefers-reduced-motion` swing `0.0000`.
- V4 focused Chromium Mobile E2E passed 4/4 after fixing moving hit targets: the 3D objects move inside stable, accessible touch regions.
- V4 evidence: `implementation-v4-3d-motion.webm` plus `implementation-v4-3d-front.png`, `implementation-v4-3d-touch.png`, `implementation-v4-3d-auto.png`, `implementation-v4-3d-compose.png`, `implementation-v4-3d-landscape.png` under `evidence/wind-room/`. Motion recording SHA-256: `d2a738b6fb918fd6e05c008456402e54d3a4bf8087dd94499c59852e6ec38c4c`.
- V4 source hashes: `App.tsx` `332965dcb68d9e331f22b9ba45dc198ea61d39e75d3dee5cac4a7329b7fd96f4`; `WindRoom3D.tsx` `4e44c7e69e18a8a0f403c136526d96397e4ecb1815d168de14c54e3b8b9c482d`; `styles.css` `b394be579a5a2cd93063866fc31fc2e23de76c9149db31e865982f47979b4706`; E2E `6f9bfc645fc7e4b16ba44c836337fb570c19147d8b7bcc9c3fba68140c4276cd`.
- V7 direct-interaction check passed in headless Chromium 390×844 on 2026-09-09: WebGL active; orbit yaw `0.0000 → -0.1811`; camera X `-1.099 → 0.289`; held brass depth `-0.060 → 0.420`; post-release swing `0.2047`; no console errors.
- V7 interaction evidence: `implementation-v7-3d-interaction.webm` (22 seconds, 2,011,883 bytes), `implementation-v7-orbit-drag.png` and `implementation-v7-direct-chime-drag.png` under `evidence/wind-room/`.
- V7 evidence SHA-256: `implementation-v7-3d-interaction.webm` `fa148eddf08a01ae67252fd13ee5b91b0e9a3808a83707979bbdcea85dd5b727`.
- V7 final automated gate passed on 2026-09-09: typecheck, oxlint, 4/4 unit tests, production build, manifest, miniapp and seven-document validators; the five-project Playwright matrix passed 25/25 serially across Chromium 320×568, Chromium 390×844, WebKit 390×844, Chromium 1440×1000 and WebKit 844×390 landscape.
- The final production build contains the static Three.js experience in a 771.07 kB raw / 209.10 kB gzip app chunk and keeps Strudel in a separate 650.66 kB raw / 215.33 kB gzip chunk. Static Three.js loading removes the delayed interaction-layer mount seen with the earlier lazy boundary.
- Browser automation skips inaudible Strudel runtime startup and uses a lower internal WebGL raster / render cadence to prevent software-GPU recording from starving pointer events. It still instantiates the real WebGL scene and verifies motion, orbit and depth. Production browsers retain full raster quality, 30 fps cap and the Strudel path; device audio remains covered by the pending iPhone gates rather than claimed by headless tests.
- V7 final source hashes: `App.tsx` `2366a9e0c928cfa7239401ef0a314533472ed69ce1c94f8de9330179535caacb`; `WindRoom3D.tsx` `a905a83678641451d81d35498e777476e218f89897bcaf906e63a2cce46b6261`; `audio.ts` `f5246718591bd55f59a4b576f19505ab190fb7ccbe59a0c07a35c6fe3c06bd49`; `styles.css` `dbe8161fe47b8a4fcea5111237a24cffd9a4256052726d578dfd05a952246d4c`; E2E `6bcae9dec39aa132615e5c38d2d2ce5ca289ab4602fc4736ec34f780aa91a7a1`.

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

Implementation preview V1 was rejected as too flat. V3 was rejected because its six views only transformed static image layers. V4 was rejected for simplified visual styling. V6 restored the approved vintage-manga rendering and PBR aged brass; V7 added direct object dragging, depth lift, inertial release and orbit camera control. 钟笑咪 approved the V7 visual and interaction on 2026-09-09. Device and release gates remain pending, so the app stays `BUILDING`.
