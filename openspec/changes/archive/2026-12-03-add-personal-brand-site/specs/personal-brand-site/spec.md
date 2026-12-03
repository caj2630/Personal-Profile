# Spec Delta

## Purpose

以单页形式呈现个人品牌：访客能快速看到代表项目、了解技能与职业经历，并找到联系方式。

## ADDED Requirements

### Requirement: 单页结构与锚点导航

站点 MUST 作为单页呈现，包含 Hero、项目、关于与页脚；顶部导航 MUST 提供「项目」「关于」「联系」锚点，并在页面滚动时保持吸顶与背景模糊。

#### Scenario: 锚点跳转
- **WHEN** 访客点击导航中的「项目」「关于」或「联系」
- **THEN** 页面滚动到对应区块，且地址栏 hash 更新

#### Scenario: 吸顶与背景模糊
- **WHEN** 页面向下滚动
- **THEN** 导航保持在视口顶部，并呈现背景模糊效果

### Requirement: 移动端导航菜单

窄屏下导航 MUST 折叠为菜单按钮；按钮 MUST 暴露 `aria-expanded` 状态，并可展开、收起菜单；菜单中的链接 MUST 可以跳转。

#### Scenario: 展开与收起
- **WHEN** 访客点击菜单按钮
- **THEN** `aria-expanded` 在 true/false 间切换，菜单同步显示或隐藏

#### Scenario: 选择链接后关闭
- **WHEN** 菜单展开时访客点击某个锚点链接
- **THEN** 页面跳转到对应区块，且菜单收起

### Requirement: Hero 内容

Hero MUST 展示头像、一句话标语、副标题、两个 CTA（查看项目、联系）与技术 chips；姓名 MUST 出现在页面唯一的一级标题中。

#### Scenario: 内容齐全
- **WHEN** 访客打开站点首页
- **THEN** 头像、标语、副标题、两个 CTA 与技术 chips 均可见

#### Scenario: 主 CTA 跳转
- **WHEN** 访客点击「看看我的项目」
- **THEN** 页面滚动到项目展示区

### Requirement: 项目展示

项目区 MUST 展示三张项目卡；每张卡 MUST 包含项目名称、描述、至少一个技术标签与 GitHub 链接。卡片悬停 MUST 产生上浮或描边反馈，且在 `prefers-reduced-motion` 下 MUST 不产生位移。

#### Scenario: 三卡信息完整
- **WHEN** 访客浏览项目展示区
- **THEN** 三张项目卡都显示名称、描述、技术标签与 GitHub 链接

#### Scenario: 悬停反馈
- **WHEN** 指针悬停在项目卡上
- **THEN** 卡片出现上浮或描边变化

#### Scenario: 减少动态
- **WHEN** 系统启用 prefers-reduced-motion
- **THEN** 项目卡悬停不产生位移

### Requirement: 关于与联系方式

About MUST 展示自我介绍、技能标签云与职业时间线，并提供联系方式/社交链接；时间线 MUST 按时间顺序呈现。

#### Scenario: 内容齐全
- **WHEN** 访客浏览 About 区
- **THEN** 自我介绍、技能标签、时间线与联系方式链接均可见

#### Scenario: 联系入口可用
- **WHEN** 访客点击联系方式链接
- **THEN** 打开对应的邮件地址或外部站点

### Requirement: 内容单一数据源

所有姓名、标语、项目、技能、时间线、导航项与联系方式 MUST 来自同一份数据模块；修改数据后页面内容随之变化，无需改动展示组件。

#### Scenario: 替换项目
- **WHEN** 开发者修改数据模块中的项目条目
- **THEN** 页面重新加载后显示更新后的项目，组件代码无需改动

#### Scenario: 修改技能
- **WHEN** 开发者增删数据模块中的技能项
- **THEN** 技能标签云同步增减

### Requirement: 主题与首屏一致性

站点 MUST 复用现有主题能力：默认浅色、支持深色切换、记住用户选择并在首屏应用，且明暗两种主题下文字与卡片边框均保持可读。

#### Scenario: 切换并保持主题
- **WHEN** 访客点击主题切换按钮后刷新页面
- **THEN** 页面以切换后的主题渲染，且首帧不出现错误主题闪烁

#### Scenario: 深色模式可读性
- **WHEN** 站点处于深色主题
- **THEN** Hero、项目卡、About 与页脚的文字对比度达到 WCAG AA

### Requirement: 响应式布局

项目卡 MUST 在窄屏堆叠为单列、在大屏横向三等分；导航 MUST 在窄屏折叠；页面在常见移动宽度下 MUST 不出现横向滚动。

#### Scenario: 窄屏堆叠
- **WHEN** 视口宽度小于 768px
- **THEN** 项目卡单列堆叠，导航折叠为菜单按钮，内容不溢出屏幕

#### Scenario: 大屏并排
- **WHEN** 视口宽度不小于 1024px
- **THEN** 项目卡在同一行等宽排列，导航显示完整锚点链接

### Requirement: 可访问的语义与导航

页面 MUST 使用语义化地标、层级正确的标题，并为链接与按钮提供可读名称；键盘可聚焦元素 MUST 显示可见焦点样式，菜单按钮 MUST 可用键盘操作。

#### Scenario: 键盘浏览
- **WHEN** 访客仅用键盘 Tab 浏览页面
- **THEN** 导航、项目 GitHub 链接、联系方式等交互元素可依次获得焦点并显示焦点样式

#### Scenario: 键盘操作菜单
- **WHEN** 访客在窄屏下用键盘聚焦菜单按钮并激活
- **THEN** 菜单展开，`aria-expanded` 更新，菜单内链接可继续通过 Tab 访问
