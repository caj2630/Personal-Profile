# Design

## Context

见 proposal.md。站点此前只有一个事实源：3 页简历 PDF，`src/data/profile.ts` 顶部注释也这么写。SDD 是源哥 2026-12-03 明确补充的方法论，不在简历中。另一个 change `add-github-pages-deployment`（11/12 完成）仍在进行，本次不触碰它的文件。

## Goals / Non-Goals

**Goals:**

- SDD 在首屏 chips、专业技能、AI 应用管理平台项目三处可见
- 补充内容在代码层面可溯源，简历原文条目一字不改
- 规格与实现一致，组件零改动

**Non-Goals:**

- 不新增技能分组、不改组件、不改个人简介、不动其他 7 个项目
- 不把 SDD 写成简历事实，不加未经确认的工具名（例如具体 SDD CLI）
- 不处理部署相关文件

## Decisions

### 三处落点

- Hero `chips` 加 `'SDD'`：首屏可见，短标签不挤压布局
- `skillGroups` 的「工程化与协作」加 `'SDD（规范驱动开发）'`：SDD 属于工程化方法论，与 Vite / Webpack / 组件库建设 / 代码评审同类；不新开分组，保持规格里的六个分类
- `projects[0]` 的 `tags` 加 SDD；`highlights` 末尾加一条，把简历已有的「意图写成规格 → Cursor 生成 → 前端 / 服务端 / 测试 / 审查分工 → 看运行效果和 diff → 改规格再生成 → 检查通过验收」串成 SDD 说明。只做重组与命名，不引入新事实

*Alternatives considered:* 单独新建「规范驱动开发」技能分组（要改六分类规格，且只有一条内容，显得空）；改写项目 `description` 把 SDD 塞进去（污染简历原文）；只在技能区加标签（用户明确要求项目里也要体现）。

### 来源标注

数据模块头部注释改为双事实源；三处补充各自带「所有者补充（2026-12-03）：SDD」行内注释。访客看到的是干净文案，溯源信息留在代码里。

### 规格处理

用 MODIFIED 放宽两条「与简历一致」的要求，保留原有全部场景，另加 ADDED「补充内容可溯源」。不修改 Purpose：事实源仍是可核实的，只是从单一 PDF 扩展为「PDF + 所有者明确指令」。

## Risks / Trade-offs

- **SDD 不在简历里，可能被当成简历事实** → 代码注释 + 规格场景双重约束；后续补充照同一模式。
- **项目要点由 5 条变 6 条，卡片展开后变高** → 默认收起，不影响首屏。
- **与进行中的部署 change 并行** → 只改 `profile.ts` 与本次 change 目录，归档互不影响。

## Migration Plan

写规划产物 → 改 `profile.ts` 三处 → `npm run lint && npm run build` + `openspec validate` → 归档。回滚 = 撤回 `profile.ts` 三行；无数据迁移、无组件变更。
