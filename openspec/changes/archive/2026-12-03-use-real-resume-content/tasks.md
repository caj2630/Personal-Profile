# Tasks

## 1. 数据层：真实简历入库

- [x] 1.1 扩展 `src/data/profile.ts` 类型：`Project` 增 `period` / `role` / `highlights`，`repoUrl` 与 `demoUrl` 改可选；`TimelineItem` 增 `highlights`；新增 `SkillGroup` / `EducationItem`；`Profile` 增 `phone` / `experienceYears` / `education`，`skills` 改 `skillGroups` — 验证：`npm run build` 无类型错误
- [x] 1.2 写入真实身份、简介、标语、chips、导航与联系方式（陈源 / 9 年 / 长沙 / 183-9090-2825 / 2286389313@qq.com）— 验证：全库搜索 `your-handle`、`hello@example.com`、`CY`、`Nebula Notes` 均无命中
- [x] 1.3 录入 8 个真实项目（名称、时间、角色、描述、要点、技术标签）与 6 类技能 — 验证：项目数与 PDF「项目经历」条目一一对应，且无 `repoUrl` 占位值
- [x] 1.4 录入 2 段工作经历（含职责要点）与教育背景 — 验证：公司名、时间段、学校名与 PDF 一致

## 2. 项目区

- [x] 2.1 `ProjectCard` 渲染时间、角色、描述、标签，用 `<details>/<summary>` 折叠要点 — 验证：8 张卡信息完整，键盘可展开，要点内容来自数据
- [x] 2.2 `ProjectCard` 仅在存在 `repoUrl` / `demoUrl` 时渲染链接区，移除常显 GitHub 按钮 — 验证：页面无任何 GitHub / `your-handle` 外链，卡片仍保留悬停反馈
- [x] 2.3 `ProjectSection` 保持 3 列响应式网格并适配 8 张卡 — 验证：375 / 1440 宽度无横向滚动，末行正常换行

## 3. 关于与联系

- [x] 3.1 `About` 改为按 `skillGroups` 分组展示技能，保留自我介绍 — 验证：六组分类标题与条目齐全
- [x] 3.2 `About` 时间线渲染职责要点（可折叠）并新增教育背景小节 — 验证：两段经历与一条教育记录可见，顺序为时间倒序
- [x] 3.3 `ContactLinks` / `icons.tsx` 新增 `phone` kind 与 `PhoneIcon`，`tel:` / `mailto:` 链接可用 — 验证：两个链接分别触发拨号与邮件撰写，无虚构 GitHub 链接

## 4. 元信息与集成验证

- [x] 4.1 `index.html` 的 title 与 description 改为真实姓名与岗位 — 验证：标签页标题含「陈源」且不含「CY」
- [x] 4.2 全库检查占位/编造内容残留 — 验证：搜索 `your-handle`、`hello@example.com`、`Nebula Notes`、`Harbor UI`、`Signal Board`、虚构公司名均无命中
- [x] 4.3 运行 `npm run lint && npm run build` 与 `openspec validate use-real-resume-content --json` — 验证：三条命令均通过，主题、导航与键盘可访问性未回退

## Workflow follow-up

- 完成后归档该 change，并确认主 specs 已合并 `resume-content` 与 `personal-brand-site` 的修订。
- PDF 简历下载入口、真实头像与 GitHub 链接不在本次范围，需要时另开 change。
