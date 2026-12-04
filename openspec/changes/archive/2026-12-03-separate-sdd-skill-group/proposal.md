# Proposal

## Why

源哥确认采用第一种方案：SDD 不再混在「工程化与协作」里，单独成一类。上一轮 `add-sdd-skill` 把 SDD 作为「工程化与协作」的第五条，当时 design 里否决单独分组的理由是「只有一条内容、显得空」；现在补齐「写规格 → 分工生成 → 看 diff 与运行效果 → 改规格再生成 → 验收」的具体做法，分组有实质内容，且能把「有规格约束的 AI 开发」与「Vibe Coding」明确区分开。现行 `resume-content` 规格写死「六个分类」，不先改规格就会与代码打架。

## What Changes

- 专业技能「工程化与协作」移除「SDD（规范驱动开发）」，恢复为简历原文 4 项（Vite / Webpack / 组件库建设 / 代码评审）
- 新增第七个分组「规范驱动开发（SDD）」，位于「Vibe Coding」之后、「服务端」之前，含 4 条做法条目：写规格、按角色分工交给 Cursor 生成、看运行效果和 diff 后改规格重新生成、检查通过才验收上线
- 新分组在数据模块中标注「所有者补充（2026-12-03）」，与简历六组区分；做法条目只重组项目要点里已有的 SDD 实践，不引入新的经历或工具名
- Hero 的 `SDD` chip、AI 应用管理平台项目的 SDD 标签与要点保持原样
- **MODIFIED** `resume-content` /「技能按简历分类呈现」：从「仅六个简历分类」放宽为「简历六分类 + 一组独立的所有者补充分组」，保留原有场景
- **ADDED** `resume-content` /「SDD 方法论独立成组」：约束独立分组、不混入简历分类、条目与项目实践一致
- 不改组件（`About` 按 `skillGroups` 遍历）、不改个人简介、不动其他 7 个项目、不碰部署相关文件

## Capabilities

### New Capabilities

<!-- 无新增能力 -->

### Modified Capabilities

- `resume-content`: 技能分组从「六个简历分类」调整为「六个简历分类 + 一组独立的 SDD 方法论补充分组」，并新增独立成组的行为约束

## Impact

- `src/data/profile.ts`：`skillGroups` 一处删除 + 一处新增分组，含来源注释
- `openspec/changes/separate-sdd-skill-group/`：本次规划产物；归档后主 spec `resume-content` 从 8 条 requirement 增至 9 条
- 页面布局：专业技能区从 6 组变 7 组，`About` 左栏变高，响应式两栏布局不变
- 不影响进行中的 `add-github-pages-deployment` change；不涉及构建配置与部署
