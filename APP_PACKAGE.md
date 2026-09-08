# Wind Room App Package

> Owner: Xiaomi Zhong  
> 当前状态：交付草稿 / BLOCKED  
> 本文是“App Package 汇总”的可粘贴来源；制作状态仍在 To-Build List 更新。

## Mini App

| 字段 | 内容 |
| --- | --- |
| Mini App 名称 | Wind Room |
| App Link | 待补：Eazo 正式成品链接（Chat 链接不能替代） |
| GitHub Repository | https://github.com/zhongxiaomi06-sudo/wind-room |

## 1. 展示形式

| 视频 | 图文 | GIF | User Story |
| --- | --- | --- | --- |
| ✓ 推荐 | — | — | 我想在没有音乐基础的情况下做出一段自己的宁静音乐。Wind Room 让我直接进入漫画风窗边，触摸不同材质的风铃，并把四个挂件组合成始终和谐的五声音阶风句。 |

推荐理由：首阵风同时吹动全部风铃、触摸反馈与自动视角是一段连续的视听体验，视频最能证明沉浸和可玩性。

## 2. 关键过程量

| Skill | Prompt | Workflow | Chat |
| --- | --- | --- | --- |
| compose-wind-chimes<br>把材质、位置、手势和风强映射到受约束的五声音阶声部，让任意支持组合保持悦耳。 | — | — | — |

## 3. Remix 方向

1. 季节 Remix：把盛夏窗边改成梅雨廊下或冬日雪庭。
2. 材质 Remix：增加纸、瓷、石和回收金属的主题声音包。
3. 空间 Remix：把四挂钩扩展成可旋转的六面房间，每面保存一段风句。

## 4. Build App 工作流 Share

Content Backlog → Pitch Card → Demand Review → To-Build List → Build → Mobile 自测 ×2 → 最小内容包 → QA & Rating → 上线验收 → Distribution

- 周初：在 Pitch Card 填“是什么、给谁用、怎么互动、为什么值得做、预计用时”，评审通过后进入 To-Build List。
- 当天开工：只在 To-Build List 把状态改为“制作中”；代码、设计与测试以工程仓库为准。
- 自测完成：补齐 App Name、正式 Link、Mobile 录屏、标签和本文件，将状态改为“待审核”。
- QA 修改：逐条记录问题、修改、证据与复测结果；通过上线验收后才改为“已验收/READY_FOR_EAZO”。

## 5. 交付检查

| 要求 | 状态 | 证据 / 下一步 |
| --- | --- | --- |
| Mini App 名称 | ✅ 已完成 | 与 registry 一致 |
| Eazo 正式 App Link | ⏳ 待完成 | 待补：Eazo 正式成品链接（Chat 链接不能替代） |
| 独立 GitHub 仓库 | ✅ 已完成 | https://github.com/zhongxiaomi06-sudo/wind-room |
| 推荐展示形式 + User Story | ✅ 已完成 | 本文第 1 节 |
| Skill / Prompt / Workflow / Chat 四选一 | ✅ 已完成 | 本文第 2 节 |
| Remix 至少 3 个 | ✅ 已完成 | 3 个方向 |
| Build App 工作流 Share | ✅ 已完成 | 本文第 4 节 |
| 自动验证证据 | ✅ 已完成 | 1 份机器记录 |
| Mobile 完整录屏 | ⏳ 待完成 | 待填录屏文件或链接 |
| 实体 iPhone 完整自测 2 次 | ⏳ 待完成 | 0/2 |
| 素材 / 数据权利可交付 | ✅ 已完成 | content.mode = production |
| Owner 上线验收 | ⏳ 待完成 | registry.state = BUILDING |

### 尚未完成

- [ ] 补充 Eazo 正式成品 App Link（Creator Chat 链接不能替代）
- [ ] 补充 Mobile 端完整录屏，并发送到交付群/填写记录
- [ ] 完成两次实体 iPhone 全流程自测（当前 0/2）
- [ ] 通过 Owner 上线验收，并把 registry 状态从 BUILDING 改为 READY_FOR_EAZO

## 工程事实入口

- [发布与交付](../00-总体架构/工程底座/eazo-five-experiences/apps/wind-room/RELEASE.md)
- [产品定义](../00-总体架构/工程底座/eazo-five-experiences/apps/wind-room/PRODUCT.md)
- [测试要求](../00-总体架构/工程底座/eazo-five-experiences/apps/wind-room/TESTING.md)

> 生成来源：`config/app-packages.json` + `config/miniapps.json` + `evidence/wind-room/`。请修改来源后重新生成，不要只改单份文档。
