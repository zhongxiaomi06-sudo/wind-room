# Wind Room Architecture

## Runtime and modules

- `App.tsx`: product state, immersive scene, Compose and completion/commerce surfaces
- `chimes.ts`: typed material catalog and the seven unique spare choices
- `composition.ts`: deterministic Yo pentatonic phrase model and Strudel code generation
- `audio.ts`: lazy Strudel runtime, Web Audio touch cues, mute and lifecycle stop
- `commerce.ts` / `eazo.ts`: optional host contracts with honest Web fallback
- `styles.css`: project-owned 2.5D visual system and responsive states

## State and persistence

UI 主状态为 `room → compose → complete → compose | packs | done`。静音独立持久化；组合只保存在当前会话。完整风句由 arrangement 和 seed 确定性生成。真实 entitlement 只来自宿主 adapter。

## Shared mobile behavior

使用 `100dvh`、四边 safe area、44px 目标、pointer 与键盘等价入口、短屏压缩和横屏双栏。`prefers-reduced-motion` 取消大幅镜头和持续摆动。

## Fallbacks

- Strudel 失败：保留无声风句计时与视觉完成状态。
- Commerce 缺失：明确显示仅可在 Eazo 购买，不伪造成功。
- Analytics/lifecycle 缺失：静默使用浏览器 `visibilitychange`。
- 网络、字体和样本缺失：本地系统字体和程序场景保持闭环。
