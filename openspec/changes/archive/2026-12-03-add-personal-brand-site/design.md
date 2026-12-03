# Design

## Context

See [proposal.md](proposal.md) for motivation and the [spec delta](specs/personal-brand-site/spec.md) for required behavior.

The app is a client-rendered Vite + React + TypeScript + Tailwind v4 project with no router and no SSR. Theme handling exists: an inline bootstrap script sets the initial class, and `useTheme` / `ThemeToggle` toggle a class-based `dark` variant with `localStorage` persistence. The first-pass page implemented three "How I build" cards; this revision replaces that section with a project portfolio.

## Goals / Non-Goals

**Goals:**

- Portfolio-first single page: Hero → Projects → About (skills, timeline, contact)
- Sticky blurred navigation with anchor links and an accessible mobile menu
- One typed data module drives every visitor-facing string
- Reuse the existing theme system without behavior changes
- Zero new runtime dependencies

**Non-Goals:**

- Real CI/CD or deployment wiring
- Router, separate project detail pages, CMS, i18n
- Real project/timeline copy and avatar artwork (placeholders until provided)
- A focus-trapping modal menu (a simple disclosure is enough for four links)

## Decisions

### Page order and anchors

`Nav → Hero → Projects (#projects) → About (#about, containing contact block #contact) → Footer`. Contact lives inside About, matching the skeleton's "联系方式 / 社交链接" row; the nav's 联系 anchor targets that sub-block.

*Alternatives considered:* a separate Contact section (more vertical space, less like the reference); contact only in the footer (harder to discover).

### Sticky navigation with a disclosure menu

`header` is `sticky top-0 z-50` with `backdrop-blur` and a translucent background. Desktop shows inline anchor links; below 768px they collapse behind a menu button. The button carries `aria-expanded` and `aria-controls`; the panel renders conditionally. Selecting a link closes the panel. Escape also closes it and returns focus to the button.

*Alternatives considered:* `<details>` (native and simple, but styles awkwardly and needs extra work to close on link selection); a modal sheet (overkill for four anchors, would require focus management).

### Data model

Extend `Profile` with `subtitle`, optional `avatarUrl`, `nav: { label, href }[]`, `projects: Project[]`, `skills: string[]`, and `timeline: TimelineItem[]`.

- `Project`: `name`, `description`, `tags: string[]`, `repoUrl`, optional `demoUrl`.
- `TimelineItem`: `period`, `title`, `org`, optional `description`.
- Avatar: render an initials circle by default; if `avatarUrl` is set, render the image. This avoids shipping an unverified asset while keeping a one-field upgrade path.

### Project cards

Grid is `grid-cols-1 lg:grid-cols-3`. Each card shows name, description, tag pills, and a GitHub link that is always visible — not hover-only — so touch and keyboard users are not excluded. Hover applies `motion-safe:-translate-y-1` plus border/shadow changes; with `prefers-reduced-motion` the card only changes color, never position.

*Alternatives considered:* hover-only link reveal (breaks touch/keyboard); animated shine effects (noise, no information gain).

### About: skills and timeline

Skills render as pills sourced from `skills`. Timeline renders as an ordered list with a vertical rule, mono period labels, and role/org text. Contact links reuse the existing icon-link treatment and `mailto:`/external handling.

### Theme and meta

Theme stays unchanged. `index.html` title/description remain personal-brand text; updating them again is not required by this revision.

## Risks / Trade-offs

- **Mobile menu accessibility** → `aria-expanded`/`aria-controls`, Escape closes, focus returns to the button, links remain in DOM order when open.
- **Placeholder project and timeline content** → all copy lives in `profile.ts`; replace in one edit.
- **Hover affordance invisible on touch** → GitHub links and all project text are visible without hover.
- **Reduced-motion users** → hover uses `motion-safe:` for transforms; color/border feedback remains.
- **Rewrite discards previously verified layout** → re-run lint/build and the headless-browser checks (breakpoints, theme persistence, focus, contrast) after implementation.

## Migration Plan

Rewrite `App.tsx`; add navigation, project, and About components; remove `BuildSection` and `BuildCard`. Theme code and the bootstrap script remain untouched. Rollback is restoring the previous files; the `theme` storage key is unaffected.

## Open Questions

- Real project names, descriptions, repo URLs, and demo URLs.
- Whether an avatar image will be provided (otherwise the initials circle ships).
- Real career timeline entries.
