# Research: Wind Room

## Strudel integration

- 决策：正式运行时使用 `@strudel/web` 1.3.x，并锁定版本。
- 原因：Strudel 提供 Web 端 pattern 与音频调度能力，可在自定义 UI 中使用，不需要嵌入完整 REPL。
- 许可：Strudel 为 AGPL-3.0。Owner 已明确接受公开相关应用源码。产品内必须提供可达的版权与源码入口，并保留第三方许可文本。
- 约束：不得依赖远程默认样本完成核心闭环。V1 优先用 Strudel/WebAudio 合成音色；任何新增样本必须先进入 rights ledger。

## Musical system

- 决策：使用日本五声音阶角色集合并以相对音级表示，不向用户暴露理论控件。
- 默认调式：以 `Yo` 型无半音五声音阶为开场基础，旋律围绕主音、二度、四度、五度、六度组织。
- 美化规则：每个槽位固定节奏职责；材质只改变音色和有限音域；同拍限制复音数；低音先落、玻璃后应答；结束回到稳定音；相邻事件避免过密；总线限幅。
- 触摸：手势只选择被允许的相邻音级和动态，不产生调外音。

## Visual implementation

- 历史决策：CSS 3D transforms、SVG 路径与 DOM 分层实现 2.5D 六面空间。2026-09-09 经 Owner 复核判定不满足真实 3D 要求，已被 Three.js/WebGL 2 方案取代。
- 原因：目标是漫画化空间与自动视角，不需要自由相机或真实刚体；该方案在 iPhone WebView 中更轻、更容易保证无障碍和降级。
- 限制：物理运动为弹簧曲线和手势参数驱动的视觉模拟。

## Commercialization

- 决策：免费核心组完整可用，首次完成后才出现 `Chime sets`；V1 准备永久解锁主题包的 entitlement contract。
- 原因：先交付价值，商业入口与创作语义一致，并可避免破坏 Feed 首屏留存。
- 风险控制：无宿主 commerce API 时只展示 preview 和 `Purchases unavailable here`，不得伪造交易。

## MediaCrawler

- 决策：不把 MediaCrawler 代码、抓取结果或社交平台素材带入生产项目。
- 原因：其仓库许可明确限制为非商业学习使用；社交平台图片也仅能作为设计讨论参考。
