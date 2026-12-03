# Proposal

## Why

站点 `src/data/profile.ts` 目前全是模板占位内容：虚构姓名 "CY"、三个不存在的项目、`your-handle` 仓库和 `hello@example.com` 邮箱。上一版 design.md 的 Open Questions 明确把这些列为「等真实资料」。现在源哥提供了《陈源-全栈开发工程师简历.pdf》，可以一次性把站点内容替换为可核实的真实履历。

## What Changes

- 用简历中的真实信息替换姓名、岗位、经验年限、城市、个人简介、标语与页脚；`index.html` 的 title / description 同步
- 项目区从 3 个虚构项目改为简历「项目经历」中的全部 8 个真实项目，补齐时间范围、角色/技术栈与职责要点
- **BREAKING** `Project.repoUrl` 由必填改为可选：简历未提供任何公开仓库，卡片在无链接时 MUST 不再渲染 GitHub 按钮；移除全部 `your-handle` 占位外链
- 技能改为简历「专业技能」的六个分类；About 增加两段工作经历的职责要点与教育背景
- 联系方式改为简历中的邮箱与电话（新增 `tel:` 链接与电话图标），移除虚构 GitHub 链接；未提供头像时保留文字缩写头像
- 扩展 `Profile` / `Project` / `TimelineItem` 类型，组件按新字段渲染；主题、导航、响应式与无障碍能力不回退

## Capabilities

### New Capabilities

- `resume-content`: 访客可见的身份、项目、技能、经历、教育与联系方式均绑定到一份可核实的简历事实源，不呈现简历未提供的资源

### Modified Capabilities

- `personal-brand-site`: 项目展示不再强制 GitHub 链接且卡片数量由数据决定；关于区改为分组技能 + 经历要点 + 教育；单一数据源覆盖新增字段；键盘浏览场景覆盖新的展开控件

## Impact

- `src/data/profile.ts`：类型定义与全部数据重写
- `src/components/ProjectCard.tsx`、`ProjectSection.tsx`、`About.tsx`、`ContactLinks.tsx`、`icons.tsx`：按新字段渲染
- `index.html`：title 与 meta description
- `openspec/changes/use-real-resume-content/`：本次规划产物；归档前的 `add-personal-brand-site` 已合并进主 specs
- 不新增依赖；不改动主题、导航骨架与响应式实现；不涉及部署
