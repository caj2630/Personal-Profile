# Proposal

## Why

当前示例页面写死了深色配色，用户无法根据自己的环境或偏好选择观感更舒适的明暗模式。本次变更引入可手动切换、可记忆、且尊重系统偏好的主题功能。

## What Changes

- 在页面中加入明暗主题切换按钮
- 在 Tailwind 中启用基于 class 的 `dark` 变体
- 用户选择持久化到 `localStorage`；首次访问时跟随系统 `prefers-color-scheme`
- 通过首屏内联脚本在渲染前应用主题，避免错误主题闪烁（FOUC）
- 将示例页面改成浅色为默认、深色通过 `dark:` 覆盖

## Capabilities

### New Capabilities

- `theme-toggle`: 在明暗主题间切换，具备持久化与系统偏好回退能力

### Modified Capabilities

<!-- 没有既有能力的需求被修改 -->

## Impact

- `src/index.css`：声明 `@custom-variant dark`，维护 `color-scheme`
- `index.html`：加入首屏主题引导脚本
- `src/App.tsx`：改为明暗两套样式，并放置切换按钮
- 新增 `src/components/ThemeToggle.tsx` 与 `src/hooks/useTheme.ts`
- 使用一个 `localStorage` 键保存偏好
