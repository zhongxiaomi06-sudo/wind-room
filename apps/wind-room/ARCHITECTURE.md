# Wind Room Architecture

## Runtime and modules

- `App.tsx`: product state, immersive scene, Compose and completion/commerce surfaces
- `chimes.ts`: typed material catalog and the seven unique spare choices
- `composition.ts`: deterministic Yo pentatonic phrase model and Strudel code generation
- `audio.ts`: lazy Strudel runtime, Web Audio touch cues, mute and lifecycle stop
- `commerce.ts` / `eazo.ts`: optional host contracts with honest Web fallback
- `approved-visual-v2.png`: Owner-approved 9:16 runtime scene with all primary and spare chime materials
- `styles.css`: transparent interaction geometry and six-plane 2.5D camera system over the approved scene

## State and persistence

UI 主状态为 `room → compose → complete → compose | packs | done`。静音独立持久化；组合只保存在当前会话。完整风句由 arrangement 和 seed 确定性生成。真实 entitlement 只来自宿主 adapter。

## Shared mobile behavior

使用 `100dvh`、四边 safe area、44px 目标、pointer 与键盘等价入口、短屏压缩和横屏双栏。主图与纱帘、风铃、手、木台、前景叶片形成远中近六个深度面；六个镜头状态自动循环，触摸时切到材质焦点，Compose 使用俯视状态。横屏改为全宽裁切，交互命中层与可见素材解耦；`prefers-reduced-motion` 固定正面视角并取消过渡。

## Fallbacks

- Strudel 失败：保留无声风句计时与视觉完成状态。
- Commerce 缺失：明确显示仅可在 Eazo 购买，不伪造成功。
- Analytics/lifecycle 缺失：静默使用浏览器 `visibilitychange`。
- 网络、字体和样本缺失：本地系统字体和程序场景保持闭环。
