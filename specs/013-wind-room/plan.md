# Implementation Plan: Wind Room

**Branch**: `013-wind-room` | **Date**: 2026-09-08 | **Spec**: [spec.md](./spec.md)

## Summary

在独立 Vite + React + TypeScript miniapp 中实现移动端优先的真实 3D 漫画风风铃空间。用 Three.js r185/WebGL 2 渲染窗、挂杆、窗帘和材质风铃，以直接物体拖拽、轨道镜头、深度位移和逐帧阻尼摆提供即时物理反馈，用 `@strudel/web` 1.3.x 承担正式音乐运行时，用确定性五声音阶编排器保证任意支持组合悦耳；商业化通过宿主 adapter 延迟到首次作品完成之后。

## Technical Context

**Language/Version**: TypeScript 6.0, React 19.2, Three.js r185, WebGL 2, CSS
**Primary Dependencies**: Vite 8.2, `@strudel/web` 1.3.x, existing shared mobile behavior where appropriate
**Storage**: `localStorage` 仅保存静音、当前组合和本地权益演示标志；真实权益由宿主提供
**Testing**: Vitest, Playwright Chromium/WebKit, deterministic music-rule tests, build and document validators
**Target Platform**: iPhone 17 / iOS 26.6 primary; modern Web fallback
**Project Type**: standalone mobile-first interactive web miniapp
**Performance Goals**: 首帧主视觉 ≤1s local; pointer visual response <50ms; interaction target 60fps where supported
**Constraints**: 首次交互前不可播放 Web Audio；100dvh/safe-area；44px controls；offline core loop；AGPL-3.0 compliance；no unlicensed assets
**Scale/Scope**: single immersive scene, one compose mode, 11 material definitions, 4 active slots, 7 spare choices, 1 free set plus commerce-ready themed packs

## Constitution Check

- PASS: 独立 `apps/wind-room` package、独立端口、独立 skill 与七份项目文档已由批准脚手架创建。
- PASS: 已有 Owner-approved Pitch 与纠正版视觉稿；实现必须保持批准构图、主色和核心材质。
- PASS: Mobile/iPhone first，同时保留 Web fallback、safe area、短屏、横屏和 reduced-motion。
- PASS: UI 仅 en-US，完整闭环包含开始、触摸、组合、完成、Remix/Done。
- PASS: 声音在首次有效交互后解锁，提供持久静音和 Feed 退出停止。
- PASS: 商业化不阻断免费闭环；素材与 Strudel 许可进入权利台账。
- PASS: 仓库只推进到 `READY_FOR_EAZO`，不发布。

## Project Structure

```text
apps/wind-room/
├── src/
│   ├── App.tsx
│   ├── audio.ts
│   ├── commerce.ts
│   ├── composition.ts
│   ├── chimes.ts
│   ├── main.tsx
│   └── styles.css
├── content/
│   ├── approved-visual-v1.png
│   ├── data-manifest.json
│   └── rights-ledger.tsv
├── tests/e2e/project.spec.ts
├── seven project documents
└── package.json

specs/013-wind-room/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/host-adapter.md
├── checklists/requirements.md
└── tasks.md
```

**Structure Decision**: 维持仓库标准的单 miniapp 边界。视觉、音乐规则、商业化适配器与内容权利均归 `apps/wind-room` 所有；共享包只提供无主题行为。

## Delivery Sequence

1. 将批准视觉稿归档并建立 Design Read、颜色、空间、风铃轮廓和 motion tokens。
2. 把脚手架升级为 React/TypeScript，完成 WebGL 三维窗边空间、四个活动风铃和六个相机坐标。
3. 完成色彩、线稿、光影、窗帘、树叶、风轨迹和移动端响应式构图。
4. 建立五声音阶 domain model、组合规则和确定性测试。
5. 接入 Strudel 运行时、音频解锁/停止/静音和无声 fallback。
6. 加入触摸、拨动、Compose、拖放、完整风句和完成闭环。
7. 加入首次完成后出现的商业主题包入口和 Eazo commerce adapter fallback。
8. 运行视觉截图比对、自动验证和两轮真机记录；等待 Owner 最终审美批准。

## Complexity Tracking

无 Constitution 例外。Three.js WebGL 2 场景负责真实透视、遮挡、立体几何体、窗帘形变和逐帧阻尼摆；不引入通用刚体引擎，材质碰撞仍使用面向音乐反馈的受控模拟。Three.js 首屏按独立 chunk 加载，静态批准视觉仅作为加载失败回退，不再承担主交互场景。
