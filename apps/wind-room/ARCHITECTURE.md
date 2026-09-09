# Wind Room Architecture

## Runtime and modules

- `App.tsx`: product state, immersive scene, Compose and completion/commerce surfaces
- `chimes.ts`: typed material catalog and the seven unique spare choices
- `composition.ts`: deterministic Yo pentatonic phrase model and Strudel code generation
- `audio.ts`: lazy Strudel runtime, Web Audio touch cues, mute and lifecycle stop
- `commerce.ts` / `eazo.ts`: optional host contracts with honest Web fallback
- `approved-visual-v2.png`: Owner-approved 9:16 runtime scene with all primary and spare chime materials
- `WindRoom3D.tsx`: isolated Three.js/WebGL 2 room, layered scene geometry, PBR aged brass, damped pendulum motion, deforming curtains, direct object manipulation and orbit camera system
- `styles.css`: accessible projected hit targets and product UI layered above WebGL

## State and persistence

UI 主状态为 `room → compose → complete → compose | packs | done`。静音独立持久化；组合只保存在当前会话。完整风句由 arrangement 和 seed 确定性生成。真实 entitlement 只来自宿主 adapter。

## Shared mobile behavior

使用 `100dvh`、四边 safe area、44px 目标、pointer 与键盘等价入口、短屏压缩和横屏双栏。Three.js 负责真实透视、遮挡、立体材质与六个相机坐标，风铃在 requestAnimationFrame 渲染循环中执行阻尼摆，窗帘网格逐帧形变。连续拖拽值保存在运行时 ref 和 Three.js 对象中，不触发 React 逐帧重渲染；拖动物体改变三轴姿态、深度和释放速度，拖动空白空间改变轨道相机。`prefers-reduced-motion` 固定正面视角并停止持续摆动。WebGL 初始化或上下文失败时才回退到批准静态视觉。

## Fallbacks

- Strudel 失败：保留无声风句计时与视觉完成状态。
- Commerce 缺失：明确显示仅可在 Eazo 购买，不伪造成功。
- Analytics/lifecycle 缺失：静默使用浏览器 `visibilitychange`。
- 网络、字体和样本缺失：本地系统字体和程序场景保持闭环。
