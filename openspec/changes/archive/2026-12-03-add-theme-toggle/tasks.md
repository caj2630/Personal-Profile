# Tasks

## 1. 主题基础（CSS + 首屏脚本）

- [x] 1.1 在 `src/index.css` 中声明 `@custom-variant dark`，并补充 `color-scheme` 基础规则 — 验证：`npm run build` 通过，产物 CSS 中出现 `.dark` 选择器
- [x] 1.2 在 `index.html` 的 `<head>` 加入内联引导脚本，按 localStorage → 系统偏好解析主题并设置 class/color-scheme — 验证：浏览器中刷新页面，`<html>` 在首帧即带有正确 class

## 2. React 集成

- [x] 2.1 实现 `src/hooks/useTheme.ts`，提供 `theme` 与 `toggleTheme`，从已挂载的 class 初始化，切换时同步 DOM 与 localStorage — 验证：`tsc` 构建通过；切换后 `<html>` class 与 `color-scheme` 同步变化
- [x] 2.2 实现 `src/components/ThemeToggle.tsx`，可访问的图标按钮（`aria-label`） — 验证：按钮出现在页面中且点击可切换主题
- [x] 2.3 改造 `src/App.tsx`：浅色为默认、`dark:` 覆盖，并挂载切换按钮 — 验证：`npm run build` 通过；明暗两种主题下页面均清晰可读

## 3. 行为验证

- [x] 3.1 验证持久化：切换主题后刷新，主题保持不变
- [x] 3.2 验证系统默认：清除 `theme` 键后分别在系统深/浅色模式下打开，页面跟随系统
- [x] 3.3 验证 `color-scheme` 与无闪烁：刷新深色页面时首帧即为深色，`document.documentElement.style.colorScheme` 与当前主题一致
- [x] 3.4 运行 `npm run lint && npm run build`，均无错误

## Workflow follow-up

- 完成后归档该 change。
