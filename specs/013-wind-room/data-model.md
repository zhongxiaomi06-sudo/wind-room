# Data Model: Wind Room

## ChimeMaterial

| Field | Type | Rule |
|---|---|---|
| `id` | string | stable unique slug |
| `label` | string | concise en-US UI label |
| `family` | enum | bamboo, brass, glass, wood, iron, ceramic, shell, silver, jade, stoneware |
| `voice` | enum | breath, bell, glass, knock, gong, ceramic, shell, tube, stone |
| `degrees` | number[] | subset of allowed pentatonic degrees |
| `register` | number | bounded octave role |
| `decay` | number | visual/audio decay token |
| `access` | enum | free or pack ID |

## HangingSlot

| Field | Type | Rule |
|---|---|---|
| `id` | string | exactly four active IDs |
| `position` | number | normalized left-to-right position |
| `role` | enum | anchor, pulse, answer, shimmer |
| `materialId` | string | existing ChimeMaterial |

## Arrangement

| Field | Type | Rule |
|---|---|---|
| `slots` | HangingSlot[] | exactly four, unique material per active arrangement where possible |
| `mode` | `yo` | V1 fixed harmonic vocabulary |
| `root` | string | fixed app-selected tonal center |
| `bpm` | number | 56 to 84 |
| `wind` | number | 0 to 1 |
| `seed` | number | deterministic integer |
| `status` | enum | exploring, playing, complete |

## Entitlement

| Field | Type | Rule |
|---|---|---|
| `packId` | string | stable commerce product mapping |
| `state` | enum | locked, owned, purchasing, failed, unavailable |
| `source` | enum | eazo, web-demo |

## State transitions

`entering → exploring → composing → playing → complete → composing | done`

Audio is orthogonal: `locked → ready → muted | audible → suspended`.

