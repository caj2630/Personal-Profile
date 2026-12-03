# Design

## Context

See [proposal.md](proposal.md) for motivation and the [spec delta](specs/theme-toggle/spec.md) for required behavior.

The app is a client-rendered Vite + React + Tailwind v4 project with no SSR. Tailwind v4's `dark:` variant follows `prefers-color-scheme` by default and does not respond to a class. The demo page is currently styled with hardcoded dark colors.

## Goals / Non-Goals

**Goals:**

- A single source of truth for the resolved theme, shared by native/DOM state and React state
- Correct theme applied on the very first paint
- Minimal styling churn: light as default, `dark:` overrides

**Non-Goals:**

- Live-following OS theme changes without a reload
- More than two themes or per-route theming
- Server-side theme detection

## Decisions

### Class-based dark variant, resolved at runtime

Add to `src/index.css`:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

The app always resolves the theme (stored preference, else system) and puts `dark` on `<html>` when needed. Using only the class variant — rather than keeping Tailwind's media-query default — means there is exactly one rule the UI follows, and a manual choice always wins.

*Alternative considered:* keeping `prefers-color-scheme` for defaults and only overriding on manual choice. Rejected because two competing rules cause edge cases (e.g. user picks light while OS is dark) and complicate the CSS.

### Inline bootstrap script in `index.html`

A small blocking script in `<head>` reads `localStorage`, falls back to `matchMedia('(prefers-color-scheme: dark)')`, then sets `document.documentElement.classList` and `style.colorScheme` before the stylesheet paints. This is the only reliable way to prevent FOUC in a client-rendered app.

### `useTheme` hook as the React interface

`src/hooks/useTheme.ts` exposes `{ theme, toggleTheme }`. It initializes from the class the bootstrap script already set (so React and the DOM never disagree), updates both the class and `color-scheme` on toggle, and persists `light`/`dark` under the `theme` key. Reads/writes are wrapped in try/catch because storage can throw (e.g. privacy modes); failure degrades to session-only theming.

### ThemeToggle component

`src/components/ThemeToggle.tsx` renders an accessible icon button: `type="button"`, `aria-label` describing the action, and a sun/moon icon. It calls `toggleTheme` from the hook. `App` switches its palette to light defaults with `dark:` overrides.

## Risks / Trade-offs

- **Inline script blocked by a strict CSP** → Mitigation: if a CSP is introduced later, move the bootstrap to a hashed/nonced external script.
- **`localStorage` unavailable** → Mitigation: try/catch around storage; theme still toggles for the session.
- **System theme changes while the page is open** → Accepted; the new preference applies on next load (explicit non-goal).

## Migration Plan

No data migration. Rollback is reverting the changed files; the `theme` storage key is harmless if left behind.
