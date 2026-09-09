# Wind Room Design

## Target visual direction

细腻日系复古漫画风的夏日窗边，以 Three.js toon 材质承载木纹感、铜锈色、玻璃折射、纱帘与墨线轮廓。批准插画保留为色彩与构图参考及 WebGL 失败回退，不再作为静止主场景。主关系为旧木、氧化铜、夏日米白、靛青和水色玻璃。首屏近景沉浸，Compose 模式保留同一三维空间并升到斜俯视相机。

### Design Read

- World: quiet summer room caught by one sudden gust
- Composition: tall window axis, four asymmetric hanging silhouettes, low wooden ledge
- Materials: matte paper, translucent glass, worn metal, dry bamboo, pale ceramic and stone
- Motion: wind deforms the curtain mesh, chimes answer with damped three-axis swing, camera travels only to reveal space or acknowledge selection
- Camera: six restrained viewpoints cycle automatically; touch temporarily focuses the corresponding material; Compose settles into a higher overview
- Direct manipulation: drag a chime to pull it toward the viewer and tilt it in three axes; drag the room to orbit the camera; release preserves inertia
- Avoid: dashboard cards, neon glow, generic gradients, duplicated brass, technical music UI

## Typography and copy

Concise en-US with readable system text and expressive display type only where thematic.

## Motion and sound

Strudel 负责完整风句调度；程序合成的一次性音色保证触摸即时反馈。音高受 Yo 型五声音阶约束，结束回到稳定主音。声音首次有效交互后解锁，静音持久化，Feed 离开立即停止，重新进入从开场风句开始。

## Current remediation gaps

- V3 六视角运行时截图仍需 Owner 审查。
- 两轮真机动效、音频和安全区证据待补。

## Owner approval

- Direction: approved by 钟笑咪 on 2026-09-08
- Refined runtime direction: approved to continue by 钟笑咪 on 2026-09-09
- Original reference: `content/approved-visual-v1.png`, 1536×2048
- Original reference SHA-256: `93a8864842cef28fd1aab60fa0430052ee36b815adc35ea3831a49947225121e`
- Approved runtime visual: `content/approved-visual-v2.png`, 941×1672
- Runtime visual SHA-256: `767c7a9537d347259f41b03cd7cdd560751311d320dbedf4904a4a4fbb008cad`
- Runtime WebP: `content/approved-visual-v2.webp`, 537440 bytes
- Runtime WebP SHA-256: `734671f50a8a2738b596c891a4e36424dbb166f5a0ad84e7401a59f9ec3a5783`
- V6 vintage-manga 3D rendering and aged-brass material: approved by 钟笑咪 on 2026-09-09
- V7 direct 3D interaction: approved by 钟笑咪 on 2026-09-09
- Final release approval after device gates: pending
- Implementation preview: `../../evidence/wind-room/implementation-v2-mobile.png`
- Compose preview: `../../evidence/wind-room/implementation-v2-compose.png`
- Preview SHA-256: `414b95bdde8afdea7423c954d85ee27fc7cd598deffa17ea656a1f713103e8e7`
- 2.5D front preview: `../../evidence/wind-room/implementation-v3-angle-front.png`
- 2.5D touch-focus preview: `../../evidence/wind-room/implementation-v3-angle-touch.png`
- True 3D front preview: `../../evidence/wind-room/implementation-v4-3d-front.png`
- True 3D touch-focus preview: `../../evidence/wind-room/implementation-v4-3d-touch.png`
- True 3D Compose preview: `../../evidence/wind-room/implementation-v4-3d-compose.png`
- True 3D motion recording: `../../evidence/wind-room/implementation-v4-3d-motion.webm`
- Approved direct 3D interaction recording: `../../evidence/wind-room/implementation-v7-3d-interaction.webm`
- Approved orbit preview: `../../evidence/wind-room/implementation-v7-orbit-drag.png`
- Approved direct chime-drag preview: `../../evidence/wind-room/implementation-v7-direct-chime-drag.png`
- Landscape preview: `../../evidence/wind-room/implementation-v3-landscape.png`
- V3 front SHA-256: `0c86391416041d65db994174430ca05e1078d33f9519e2a919cc4d49daf69d6d`
- Evidence/Git SHA: workspace implementation is uncommitted; source hash is recorded in `TESTING.md`
