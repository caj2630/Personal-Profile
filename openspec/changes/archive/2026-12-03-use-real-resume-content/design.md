# Design

## Context

项目是 client-rendered Vite + React 19 + TypeScript + Tailwind v4 单页站，无路由、无 SSR。所有访客可见文案集中在 `src/data/profile.ts`，展示组件只消费数据。`add-personal-brand-site` 已归档，主 specs 中的「项目展示」仍要求每张卡带 GitHub 链接——这与真实简历冲突，本次通过 MODIFIED delta 修订。

事实源：`/Users/cy/Desktop/陈源-全栈开发工程师简历.pdf`，3 页，已用文本提取与页面渲染双向核对姓名、电话、邮箱、学校与日期。简历未提供：GitHub、个人站点、头像、在线演示地址、学历专业名称。

## Goals / Non-Goals

**Goals:**

- 把 8 个项目、2 段工作经历、6 类技能、教育背景、邮箱与电话完整搬进站点
- 每条文案都能在 PDF 里找到出处；零编造
- 保持单一数据源、主题、锚点导航、响应式与键盘可访问性

**Non-Goals:**

- 不新增后端 / CMS，不把 PDF 本身打包进站点
- 不做 i18n、不做项目详情页、不新增图片资源
- 不改动主题实现与导航交互
- 不替源哥重新判断手机号是否公开（简历已含该字段，按简历展示）

## Decisions

### 数据模型：扩展 profile.ts，不新增数据源文件

- `Project` 增 `period`、`role`、`highlights: string[]`；`repoUrl` / `demoUrl` 改为可选
- `TimelineItem` 增可选 `highlights`
- 新增 `SkillGroup { category, items }` 与 `EducationItem { school, period }`；`skills: string[]` 换成 `skillGroups: SkillGroup[]`
- `Profile` 增 `phone`、`experienceYears`、`education`；`links` 只保留真实条目

*Alternatives considered:* 把 PDF 文本塞进一个 JSON（丢类型约束，组件要写死解析逻辑）；拆成多个数据文件（违反「内容单一数据源」规格）。

### 项目卡：用原生 details 折叠要点

8 个项目铺开会拉长页面。每张卡常显名称、时间、角色、描述与技术标签；`highlights` 用 `<details>/<summary>` 默认收起，键盘可操作、零 JS 状态。卡片底部仅当 `repoUrl` / `demoUrl` 存在时才渲染链接区。

*Alternatives considered:* 只展示前 3 个项目（丢真实信息）；要点全部常显（首屏过长）；自写 state 折叠（多余的可访问性负担）。

### 联系方式：新增 phone kind

`LinkKind` 加 `'phone'`，`icons.tsx` 加 `PhoneIcon`。电话 href 用 `tel:18390902825`、标签保留简历的 `183-9090-2825` 格式；邮箱用 `mailto:2286389313@qq.com`。联系区只放这两条真实链接。`github` / `website` kind 保留在类型中，以后补一行数据即可生效，不必改组件。

### About：分组技能 + 经历要点 + 教育

技能按 6 组渲染（分类名 + 标签）；时间线保持倒序，职责要点同样用 `<details>`；教育背景单独成节，避免塞进「工作经历」造成事实混淆。

### 元信息与头像

`index.html` 的 title 改为「陈源 — 全栈开发工程师」，description 取简历个人简介的核心信息。`avatarUrl` 保持不配置，Hero 继续渲染姓名缩写，不请求不存在的图片。

## Risks / Trade-offs

- **手机号与邮箱出现在静态站上** → 数据来自已公开的简历文件，照搬；若要撤下只改 `links` 一行。
- **8 张卡最后一行只有 2 张** → 保持 3 列网格、末行自然留白，不为凑整编项目或加填充卡。
- **`<details>` 默认收起** → 要点仍在 DOM 中，语义与可抓取性完整；卡片描述已提供核心信息。
- **MODIFIED 改掉「每张卡 MUST 含 GitHub 链接」** → 归档后主 specs 同步更新，避免规格与实现互相矛盾。
- **「澳门一网通」等专有项目名** → 原样保留，不改写。

## Migration Plan

顺序：`profile.ts` 类型与数据 → 展示组件 → `index.html`，每步用 `npm run build` 拦截类型错误。回滚即恢复这几个文件；无数据迁移、无 localStorage 变更。

## Open Questions

- 后续若提供真实 GitHub / 个人站点 / 头像，只需在 `links` / `avatarUrl` 补数据，组件已支持，无需改规格。
- 页面是否提供 PDF 简历下载入口，等源哥确认后另开 change。
