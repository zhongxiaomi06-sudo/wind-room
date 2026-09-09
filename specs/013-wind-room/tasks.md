# Tasks: Wind Room

**Input**: `specs/013-wind-room/` design artifacts
**Tests**: Required by SC-004, SC-007 and SC-008.

## Phase 1: Setup

- [x] T001 Register the approved Pitch and scaffold `apps/wind-room/`, `skills/compose-wind-chimes/` and `specs/013-wind-room/`.
- [x] T002 Complete the Spec Kit artifacts in `specs/013-wind-room/`.
- [x] T003 Archive the approved visual in `apps/wind-room/content/approved-visual-v1.png` and record it in `apps/wind-room/content/rights-ledger.tsv`.
- [x] T004 Transition Wind Room to `BUILDING` in `config/miniapps.json` and add the matching snapshot under `evidence/to-build/`.

## Phase 2: Foundational

- [x] T005 Configure React, TypeScript and `@strudel/web` 1.3.x in `apps/wind-room/package.json`, `apps/wind-room/tsconfig.json` and `apps/wind-room/vite.config.ts`.
- [x] T006 [P] Define the typed material catalog in `apps/wind-room/src/chimes.ts`.
- [x] T007 [P] Write deterministic harmony tests first in `apps/wind-room/src/composition.test.ts`.
- [x] T008 Implement pentatonic arrangement generation in `apps/wind-room/src/composition.ts` until T007 passes.
- [x] T009 [P] Implement the optional host lifecycle and commerce contract in `apps/wind-room/src/commerce.ts` and `apps/wind-room/src/eazo.ts`.
- [x] T010 Implement Strudel audio, mute persistence, stop and silent fallback behavior in `apps/wind-room/src/audio.ts`.

## Phase 3: User Story 1 - Immediate opening gust

**Goal**: The feed entry is already the immersive room, and the first eligible touch performs the full ensemble.
**Independent Test**: Enter a fresh page, see the gust immediately, touch once, hear the complete phrase, leave and confirm playback stops.

- [x] T011 [US1] Implement the 2.5D manga window shell and immediate gust in `apps/wind-room/src/App.tsx` and `apps/wind-room/src/styles.css`.
- [x] T012 [US1] Connect first-interaction audio unlock, opening phrase and lifecycle restart in `apps/wind-room/src/App.tsx` and `apps/wind-room/src/audio.ts`.
- [x] T013 [US1] Add opening, stop and re-entry coverage to `apps/wind-room/tests/e2e/project.spec.ts`.

## Phase 4: User Story 2 - Touch living chimes

**Goal**: Touch, flick and drag create material-specific motion and harmonic notes with restrained camera focus.
**Independent Test**: Use three gesture strengths on two materials and observe distinct, immediate, scale-safe feedback.

- [x] T014 [US2] Implement pointer gesture normalization and chime motion state in `apps/wind-room/src/gestures.ts` and `apps/wind-room/src/App.tsx`.
- [x] T015 [US2] Map gestures to material voices and allowed notes in `apps/wind-room/src/audio.ts` and `apps/wind-room/src/composition.ts`.
- [x] T016 [US2] Implement focus camera, keyboard activation and reduced motion in `apps/wind-room/src/App.tsx` and `apps/wind-room/src/styles.css`.
- [x] T017 [US2] Add touch, keyboard and reduced-motion coverage to `apps/wind-room/tests/e2e/project.spec.ts`.

## Phase 5: User Story 3 - Compose a wind phrase

**Goal**: Four rail slots and seven unique spare materials let the user build and finish a harmonious piece.
**Independent Test**: Replace and reorder three slots, play a full phrase, reach completion, then Remix or Done.

- [x] T018 [US3] Build Compose mode, four rail slots and seven unique material choices in `apps/wind-room/src/App.tsx` and `apps/wind-room/src/styles.css`.
- [x] T019 [US3] Implement accessible replace, reorder and preview state in `apps/wind-room/src/App.tsx` and `apps/wind-room/src/chimes.ts`.
- [x] T020 [US3] Implement Play wind, completion, Remix and Done states in `apps/wind-room/src/App.tsx` and `apps/wind-room/src/audio.ts`.
- [x] T021 [US3] Add compose and completion coverage to `apps/wind-room/tests/e2e/project.spec.ts`.

## Phase 6: User Story 4 - Post-value commerce

**Goal**: Only after completion, users may preview themed packs and invoke truthful host purchase states.
**Independent Test**: Complete free flow, open packs, preview one, and receive a non-transactional Web fallback when host commerce is absent.

- [x] T022 [US4] Add the post-completion Chime sets surface in `apps/wind-room/src/App.tsx` and `apps/wind-room/src/styles.css`.
- [x] T023 [US4] Connect entitlement, purchase, restore and failure states in `apps/wind-room/src/commerce.ts` and `apps/wind-room/src/App.tsx`.
- [x] T024 [US4] Add allowed anonymous events through `apps/wind-room/src/eazo.ts` and cover fallback commerce in `apps/wind-room/tests/e2e/project.spec.ts`.

## Phase 7: Polish and convergence

- [x] T025 Complete the seven project truth documents in `apps/wind-room/*.md` and third-party notices in `apps/wind-room/public/NOTICE.txt`.
- [x] T026 Generate and validate `apps/wind-room/content/data-manifest.json` and `apps/wind-room/content/rights-ledger.tsv`.
- [x] T027 Run focused typecheck, unit, lint, build, validators, Chromium/WebKit E2E and `git diff --check`, recording results in `apps/wind-room/TESTING.md`.
- [x] T028 Capture responsive visual evidence under `evidence/wind-room/` and compare against `apps/wind-room/content/approved-visual-v1.png`.
- [ ] T029 Record two iPhone 17 / iOS 26.6 runs in `apps/wind-room/TESTING.md`.
- [ ] T030 Record Owner final-aesthetic approval in `apps/wind-room/DESIGN.md` and only then transition `config/miniapps.json` to `READY_FOR_EAZO`.

## Dependencies

- T003-T010 are foundational and precede all story work.
- US1 and US2 form the P1 MVP. US3 depends on the catalog and audio foundation but is testable as its own flow.
- US4 depends on the US3 completion state and never blocks the free core loop.
- T029 and T030 are external approval/device gates; their unchecked state must remain visible until evidence exists.

## Analyze result

- 18 functional requirements and all buildable success criteria map to T003-T030.
- No task adds accounts, public feed, unlicensed media, production credentials or repository publishing.
- No unresolved clarification or Constitution conflict remains.

## Phase 8: Convergence

- [x] T031 Replace the flat CSS-dominant room with the Owner-approved vintage manga runtime scene while preserving accessible chime hit targets, gust feedback and Compose behavior per FR-003 (partial, HIGH).

## Phase 9: Convergence

- [x] T032 Implement six automatic 2.5D camera viewpoints with layered depth, touch-focus response, orientation adaptation and reduced-motion fallback in `apps/wind-room/src/App.tsx` and `apps/wind-room/src/styles.css` per FR-005 (partial, HIGH).

## Phase 10: True 3D correction

- [x] T033 Replace the rejected static 2.5D layer system with a Three.js/WebGL 2 room, procedural material chimes, deforming curtains, damped pendulum motion and six spatial camera coordinates in `apps/wind-room/src/WindRoom3D.tsx` per FR-003, FR-005 and FR-019.
- [x] T034 Verify visible object motion, WebGL rendering, stable touch targets, camera travel, reduced-motion fallback, portrait and landscape behavior; capture V4 visual evidence for Owner review.

## Phase 11: Direct 3D interaction correction

- [x] T035 Move the approved vintage-manga backdrop into the WebGL scene, add layered room geometry and upgrade aged brass to mapped PBR metal while retaining ink outlines.
- [x] T036 Implement direct three-axis chime dragging, temporary depth lift, inertial release and blank-space orbit camera control without React frame-state updates.
- [x] T037 Add automated orbit, camera-coordinate, held-depth and post-release swing assertions; record the Owner-approved V7 interaction evidence.
