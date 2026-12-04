# Design

## Context

见 proposal.md。`add-sdd-skill` 归档后，SDD 以单条标签形式挂在「工程化与协作」组末尾；`resume-content` 规格仍写「六个分类」。源哥 2026-12-03 明确选择「单独成一类」方案，并要求补齐具体做法。另一个 change `add-github-pages-deployment`（11/12 完成）仍在进行，本次不触碰它的文件。

## Goals / Non-Goals

**Goals:**

- SDD 在专业技能区成为一个有实质内容的独立分组，与「Vibe Coding」形成「有规格约束 vs 随手写 prompt」的对照
- 简历六个分类恢复纯原文，补充分组在代码层可溯源
- 规格与实现一致，组件零改动

**Non-Goals:**

- 不改 Hero chips、项目标签与项目要点（上一轮已补，保持不动）
- 不把 SDD 写成简历事实，不引入未经确认的工具名（如具体 SDD CLI）
- 不改个人简介、不改组件、不动其他 7 个项目、不处理部署相关文件

## Decisions

### 独立分组的位置与命名

新分组命名「规范驱动开发（SDD）」，放在「Vibe Coding」之后、「服务端」之前：紧邻 Vibe Coding 才能体现两者的方法论差异；放在「服务端」之前也避免把方法论插在语言技能之后显得杂乱。技能区顺序变为 7 组。

### 条目内容复用项目要点，不造新事实

四条做法条目直接拆解 `projects[0].highlights` 里已有的 SDD 实践说明：写规格 → 按前端 / 服务端 / 测试 / 审查分工交给 Cursor 生成 → 看运行效果和 diff，改规格后重新生成 → 检查通过才验收上线。只做短语化与命名，不新增项目、成果、工具或时间点。

*Alternatives considered:* 保留在「工程化与协作」内只加长描述（无法突出方法论，且违反本次明确要求）；新增「AI 工程」大类把 Vibe Coding 与 SDD 合并（会改动简历原有分类，违反「简历六组不变」约束）；把 SDD 分组放在末尾（与 Vibe Coding 隔开，对照感消失）。

### 规格处理

**MODIFIED**「技能按简历分类呈现」：`add-sdd-skill` 只放宽了「条目可补充」，没放宽「六个分类」。本次把数量约束改为「六个简历分类 + 一组独立补充分组」，并保留原有全部场景。**ADDED**「SDD 方法论独立成组」：把独立成组、不混入简历分类、条目与项目实践一致这三条固化为可验证场景。不改 Purpose，「补充内容可溯源」保持不变。

上一轮 design 里否决单独分组的理由是「只有一条内容，显得空」——现在有四条做法，前提已变，决策随之反转，这是有意的修订，不是自相矛盾。

### 组件零改动

`About` 用 `profile.skillGroups.map()` 渲染分组，`key` 取 `group.category`，条目用 `flex flex-wrap` 胶囊列表。新增分组与更长文案无需改组件、样式或类型定义；主题色、响应式两栏布局沿用现有实现。

## Risks / Trade-offs

- **技能区左栏变高** → 7 组、多 4 个胶囊，桌面两栏时左栏会明显高于右栏；`flex-wrap` 与现有间距能吸收，不做等高处理，避免过度设计。
- **补充分组可能被误读为简历分类** → 代码注释标注来源与日期，spec 场景要求六个简历分类条目不变。
- **与进行中的部署 change 并行** → 只改 `profile.ts` 与本次 change 目录，归档互不影响。

## Migration Plan

写规划产物 → 改 `profile.ts` 的 `skillGroups` → `npm run lint && npm run build` + `openspec validate` → 归档。回滚 = 撤回 `skillGroups` 的两处改动；无数据迁移、无组件变更。
