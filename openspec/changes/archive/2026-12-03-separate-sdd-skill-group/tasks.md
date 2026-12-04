# Tasks

## 1. 规格先行

- [x] 1.1 写 proposal、delta spec（ADDED「SDD 方法论独立成组」+ MODIFIED「技能按简历分类呈现」）、design、tasks — 验证：`openspec validate separate-sdd-skill-group --json` 为 valid:true

## 2. 数据调整

- [x] 2.1 `src/data/profile.ts` 的「工程化与协作」移除「SDD（规范驱动开发）」，恢复为简历原文 4 项 — 验证：该分组 items 只剩 Vite / Webpack / 组件库建设 / 代码评审
- [x] 2.2 新增「规范驱动开发（SDD）」分组，位于「Vibe Coding」之后、「服务端」之前，含 4 条做法条目，并在分组处标注「所有者补充（2026-12-03）」 — 验证：技能区共 7 组，条目与项目 SDD 要点描述同一套流程
- [x] 2.3 Hero chips、AI 应用管理平台项目的 SDD 标签与要点保持原样 — 验证：diff 中这三处无改动

## 3. 验证与归档

- [x] 3.1 运行 `npm run lint && npm run build`，确认组件零改动也能渲染第七组 — 验证：两条命令无错误，构建产物含「规范驱动开发（SDD）」
- [x] 3.2 运行 `openspec validate separate-sdd-skill-group --json`，确认进行中的 `add-github-pages-deployment` 未被影响 — 验证：validate 通过，`openspec list --json` 仍能看到部署 change
- [x] 3.3 勾选全部任务后归档 change，确认主 spec `resume-content` 已合并新 requirement 且「技能按简历分类呈现」已更新为七组 — 验证：归档目录存在，主 spec requirement 数从 8 增至 9

## Workflow follow-up

- 后续若把 SDD 写进简历，需同步更新 PDF 来源说明，另开 change。
- 第七组属所有者补充；再补简历外技能时沿用「独立分组 + 代码标来源 + spec 留场景」的模式。
