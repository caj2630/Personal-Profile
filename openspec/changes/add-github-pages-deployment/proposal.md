# Proposal

## Why

简历站目前只存在于本地 `dist/`，没有可访问的线上地址。目标是在**零成本、不备案**的前提下发布，让招聘方随时打开 `https://caj2630.github.io/Personal-Profile/`。

## What Changes

- 初始化 git 仓库，连接已有空仓库 `caj2630/Personal-Profile`（默认分支 `main`）
- 在 `vite.config.ts` 设置 `base: '/Personal-Profile/'`，使所有资源在仓库子路径下正确加载
- 新增 GitHub Actions 工作流：推送到 `main` 后安装依赖、lint、构建，并将 `dist/` 发布到 GitHub Pages
- 在仓库 Settings → Pages 中选择 GitHub Actions 作为发布来源
- README 补充部署、回滚与大陆访问限制说明（含本地 URL 带子路径的说明）
- **不做**：自定义域名、CNAME、ICP 备案、任何付费服务或第三方托管账号

## Capabilities

### New Capabilities

- `site-deployment`: 推送即构建并发布到 GitHub Pages 的仓库子路径，通过 HTTPS 可访问，且不依赖自定义域名或付费服务

### Modified Capabilities

<!-- 没有既有能力的需求被修改；页面与主题行为不变 -->

## Impact

- `vite.config.ts`：新增 `base: '/Personal-Profile/'`
- 仓库根新增 `.github/workflows/deploy.yml`
- 需要初始化 git 并连接远程 `caj2630/Personal-Profile`
- `README.md` 增加部署文档
- 不新增运行时依赖，不改动页面组件与现有 specs
