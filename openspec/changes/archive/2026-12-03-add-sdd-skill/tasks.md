# Tasks

## 1. 规格先行

- [x] 1.1 写 proposal、delta spec（ADDED「补充内容可溯源」+ MODIFIED 两条）、design、tasks — 验证：`openspec validate add-sdd-skill --json` 为 valid:true

## 2. 数据补充

- [x] 2.1 更新 `src/data/profile.ts` 头部注释为双事实源，并在三处补充点加来源与日期注释 — 验证：文件头可区分「简历原文」与「所有者补充」
- [x] 2.2 专业技能「工程化与协作」追加「SDD（规范驱动开发）」，Hero chips 追加 `SDD` — 验证：技能区六组结构不变，首屏显示 SDD
- [x] 2.3 「AI 应用管理平台（Dify 二次开发）」tags 追加 SDD、highlights 追加一条 SDD 实践说明，其余 5 条与项目主体信息保持原样 — 验证：diff 里只有新增，没有改写简历原文

## 3. 验证与归档

- [x] 3.1 运行 `npm run lint && npm run build`，确认组件零改动也能渲染新增标签与要点 — 验证：两条命令无错误，构建产物含「规范驱动开发」
- [x] 3.2 运行 `openspec validate add-sdd-skill --json` 并确认进行中的 `add-github-pages-deployment` 未被影响 — 验证：validate 通过，`openspec list --json` 仍能看到部署 change
- [x] 3.3 勾选全部任务后归档 change，确认主 spec `resume-content` 已合并补充规则 — 验证：归档目录存在，主 spec 含「补充内容可溯源」

## Workflow follow-up

- 后续若把 SDD 写进简历，需同步更新 PDF 来源说明，另开 change。
