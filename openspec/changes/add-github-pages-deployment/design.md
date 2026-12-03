# Design

## Context

See [proposal.md](proposal.md) for motivation and the [spec delta](specs/site-deployment/spec.md) for required behavior.

The site is a static Vite + React build (`tsc -b && vite build` → `dist/`). The working directory is **not yet a git repository**. The remote `caj2630/Personal-Profile` exists but is empty (no branches). There is no custom domain, and `vite.config.ts` currently uses the default `base: '/'`. The audience is mainly mainland China; the user has ruled out ICP filing and paid services.

## Goals / Non-Goals

**Goals:**

- Publishing on every push to the default branch
- Stable project URL `https://caj2630.github.io/Personal-Profile/` with working assets under HTTPS
- Zero cost and no extra platform account beyond GitHub
- A README procedure that reproduces the setup from an empty checkout

**Non-Goals:**

- Custom domain, CNAME, ICP filing
- Mainland acceleration or uptime guarantees
- Pull-request preview deployments
- Analytics, server-side rendering, or edge functions

## Decisions

### Publish as a project repository under a subpath

The existing repository `caj2630/Personal-Profile` is a project repository, so GitHub Pages serves it at `/Personal-Profile/`. Vite gets `base: '/Personal-Profile/'`, and every script, stylesheet, and public asset resolves under that prefix.

*Alternatives considered:* renaming the repository to `caj2630.github.io` for a root URL (rejected: changes the repository name and URL the user has already chosen); a custom domain (excluded by the zero-cost / no-filing constraint).

### Use the official GitHub Pages Actions flow

The workflow uses `actions/configure-pages`, `actions/upload-pages-artifact` (with `path: dist`), and `actions/deploy-pages`, with `permissions: { contents: read, pages: write, id-token: write }` and a single in-flight deployment via `concurrency`. Steps run `npm ci`, `npm run lint`, then `npm run build`; a failed check prevents publishing.

*Alternatives considered:* pushing `dist/` to a `gh-pages` branch (extra branch to maintain, bypasses the lint gate); third-party actions (supply-chain surface for no benefit).

### Pin Node LTS and use the lockfile

`actions/setup-node` pins a Node LTS version and enables npm caching; installation uses `npm ci` so the committed `package-lock.json` is authoritative.

*Alternative considered:* leaving Node unpinned — build drift over time.

### No custom domain

Pages' default HTTPS certificate covers `<owner>.github.io`, which also serves project paths. No `CNAME` file and no domain settings are added, honoring the zero-cost / no-filing constraint. The README records the mainland reachability limitation and notes Cloudflare Pages as a future no-ICP fallback, without implementing it here.

*Alternative considered:* a custom domain — requires a purchase, and mainland acceleration would still require ICP filing.

## Risks / Trade-offs

- **Base path mismatch** → wrong `base` produces blank pages or 404 assets; verify `dist/index.html` references `/Personal-Profile/assets/...` before the first deploy.
- **Local URLs change** → `npm run dev` and preview now serve under `/Personal-Profile/`; README notes the path so local testing matches production.
- **Mainland reachability** → accepted; test from a mainland network after publishing, and document the limitation instead of promising uptime.
- **Public repository** → free Pages requires a public repo; the site content (including contact details) is already public by design.
- **Pages source not enabled** → the deploy job fails; the README covers switching Settings → Pages to GitHub Actions.
- **Empty remote** → the first push establishes `main`; verify the remote URL and branch before enabling Pages.

## Migration Plan

Initialize git, add the existing `caj2630/Personal-Profile` remote, commit and push `main`, enable Pages with GitHub Actions as the source, and verify the published URL and assets. Rollback: revert the commit and push; disabling Pages stops publishing entirely. No data migration.

## Open Questions

- None blocking; the repository and URL are now fixed.
