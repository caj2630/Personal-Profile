# Proposal

## Why

源哥要求把 SDD（规范驱动开发）补进个人站：专业技能、AI 应用管理平台（Dify 二次开发）项目，以及其他合适位置。现行 `resume-content` 规格把技能与项目信息锁死在简历原文上，而 SDD 不在《陈源-全栈开发工程师简历.pdf》里。先把「所有者明确补充且可溯源」写进规格，再落数据，避免规格与代码打架，也避免以后把补充内容误当成简历事实。

## What Changes

- 专业技能「工程化与协作」组追加「SDD（规范驱动开发）」
- 「AI 应用管理平台（Dify 二次开发）」项目的标签追加 SDD，并新增一条要点，用简历已有的「意图写成规格 → Cursor 生成 → 看运行效果和 diff → 改规格再生成 → 验收」流程说明 SDD 实践；不改写任何简历原文条目
- Hero 技术 chips 追加 `SDD`，让首屏可见
- 数据模块头部注释改为双事实源说明，三处补充均在代码里标注来源与日期
- **MODIFIED** `resume-content`：允许简历之外由所有者补充并标注来源的技能、项目标签与要点；**ADDED** 「补充内容可溯源」要求
- 不改分组数量、不改组件、不改个人简介、不动其他 7 个项目

## Capabilities

### New Capabilities

<!-- 无新增能力 -->

### Modified Capabilities

- `resume-content`: 事实源从「仅简历」扩展为「简历 + 所有者显式补充」，并约束补充内容必须可溯源、不得改写简历原文

## Impact

- `src/data/profile.ts`：3 处数据补充 + 来源注释
- `openspec/changes/add-sdd-skill/`：本次规划产物；归档后主 spec `resume-content` 同步
- 不影响进行中的 `add-github-pages-deployment` change；不涉及组件、构建配置与部署
