# Wind Room Content

## Copy and language

All visible product copy is concise edited en-US.

## Data and assets

V4 不依赖远程图片或声音样本。Owner 批准的原创复古漫画场景以 `approved-visual-v2.png` 保留母版，并以 537 kB 的 `approved-visual-v2.webp` 作为 WebGL 初始化失败时的回退图。主场景由 Three.js 程序几何体和本地材质实时渲染；音乐由 Strudel 内置合成能力与项目编排规则产生。

## Rights ledger

`content/rights-ledger.tsv` 是素材权利 SSOT。批准视觉稿、运行时派生图、Strudel 版本与任何未来音色必须记录来源、许可、日期、路径与 hash。社交平台图片和 MediaCrawler 只限研究参考，不进入生产包。

## Controlled import

使用仓库 manifest 生成与验证命令。任何外部样本在权利审核前不得写入 manifest 的 production 文件集合。

## Privacy

不收集身份、录音、触摸轨迹或自由文本。仅通过可选宿主桥记录预定义匿名事件；宿主缺失时静默跳过。
