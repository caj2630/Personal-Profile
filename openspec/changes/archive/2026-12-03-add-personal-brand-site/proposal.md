# Proposal

## Why

访客打开个人站，最想先看到"做过什么"。当前实现以 "How I build" 三卡讲技术栈、部署与工具，能证明工程取向，但缺少作品本身。这次把页面改为作品集优先，再用 About 的技能与职业时间线解释能力构成。

## What Changes

- 移除 "How I build" 三卡区
- 新增 sticky 顶部导航（项目 · 关于 · 联系），带背景模糊；移动端折叠为菜单按钮
- Hero 改为头像 + 一句话标语 + 副标题 + 「看看我的项目」「联系我」两个 CTA + 技术 chips
- 新增项目展示区：三张项目卡，含名称、描述、技术标签与 GitHub 链接；hover 上浮/描边
- About 区包含自我介绍、技能标签云、职业时间线，以及联系方式/社交链接
- 数据源扩展为 `nav` / `projects` / `skills` / `timeline`，仍集中在 `src/data/profile.ts`
- 复用现有主题切换；保持浅色默认、深色可切换

## Capabilities

### New Capabilities

- `personal-brand-site`: 单页个人品牌站，以项目作品集为主体，辅以 About 的技能与职业时间线、锚点导航与移动端菜单

### Modified Capabilities

<!-- 没有既有能力的需求被修改 -->

## Impact

- `src/App.tsx`：页面结构重写
- 新增导航、Hero、项目展示、About（技能 / 时间线 / 联系）等组件；移除 `BuildSection`、`BuildCard`
- `src/data/profile.ts`：扩展项目、技能、时间线、导航数据与类型
- `index.html`：标题与描述保持个人品牌信息
- 复用 `ThemeToggle` / `useTheme`；不新增依赖；不涉及真实部署接入
