# Tasks

## 1. 数据层

- [x] 1.1 扩展 `src/data/profile.ts`：`Profile` 增加 `subtitle`、可选 `avatarUrl`、`nav`、`projects`、`skills`、`timeline`，定义 `Project` / `TimelineItem` 类型与占位数据（3 个项目、4-5 个技能、3 条经历）— 验证：`npm run build` 通过，三个项目均含名称、描述、标签与 `repoUrl`
- [x] 1.2 确认导航、Hero 标语与 chips 均从数据模块读取 — 验证：在组件目录搜索，项目名与标语无硬编码字面量

## 2. 导航与 Hero

- [x] 2.1 实现 sticky 毛玻璃导航与「项目 / 关于 / 联系」锚点 — 验证：向下滚动时导航吸顶并模糊，点击锚点跳到对应区块
- [x] 2.2 实现移动端菜单按钮（`aria-expanded` / `aria-controls`），展开收起、点击链接后关闭、Esc 关闭 — 验证：375px 下按钮可开合，状态属性同步
- [x] 2.3 重写 Hero：首字母头像（`avatarUrl` 存在时用图片）、标语、副标题、两个 CTA、技术 chips — 验证：375 / 1440 宽度下内容完整，CTA 跳转正确

## 3. 项目展示

- [x] 3.1 新增 `ProjectSection` / `ProjectCard`，渲染三卡（名称、描述、技术标签、GitHub 链接）— 验证：三卡信息完整，链接可被聚焦
- [x] 3.2 实现 hover 上浮 / 描边并在 `prefers-reduced-motion` 下禁用位移，GitHub 链接常显 — 验证：悬停有反馈，开启减少动态后卡片不位移

## 4. 关于与联系

- [x] 4.1 About 展示自我介绍、技能标签云、职业时间线 — 验证：技能与时间线条目全部来自数据，时间线按顺序渲染
- [x] 4.2 添加 `id="contact"` 的联系块并复用图标链接；移除 `BuildSection` / `BuildCard` — 验证：联系锚点可达，构建通过且旧组件无引用

## 5. 响应式、主题与集成验证

- [x] 5.1 项目网格小于 768px 单列、不小于 1024px 三列；导航窄屏折叠；无横向滚动 — 验证：在 375 / 767 / 1024 / 1440 宽度下检查
- [x] 5.2 主题持久化与首屏无闪烁回归，深色模式达到 WCAG AA — 验证：切换后刷新保持主题，对比度检查通过
- [x] 5.3 语义地标、唯一 `h1`、键盘焦点与菜单可操作性 — 验证：Tab 顺序、焦点环与 `aria-expanded` 正常
- [x] 5.4 运行 `npm run lint && npm run build` — 验证：两条命令均无错误

## Workflow follow-up

- 完成后归档该 change。
- 如需真实接入 CI / 托管，单独创建 change，不在本次范围内。
