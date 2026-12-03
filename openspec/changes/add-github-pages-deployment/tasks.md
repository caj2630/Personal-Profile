# Tasks

## 1. 仓库准备

- [ ] 1.1 初始化 git 仓库并将默认分支设为 `main` — 验证：`git rev-parse --is-inside-work-tree` 为 true，`git branch --show-current` 输出 `main`
- [ ] 1.2 连接已有远程 `https://github.com/caj2630/Personal-Profile.git` 并完成首次推送 — 验证：`git remote -v` 指向该地址，推送后远程出现 `main` 分支
- [ ] 1.3 确认 `.gitignore` 已忽略 `node_modules/` 与 `dist/` — 验证：`git status` 不包含依赖目录或构建产物

## 2. CI 与发布

- [ ] 2.1 新增 `.github/workflows/deploy.yml`：`main` 推送触发，配置 `permissions`（`contents: read` / `pages: write` / `id-token: write`）与 `concurrency`，用 `setup-node` 固定 LTS 并启用 npm 缓存，依次执行 `npm ci`、`npm run lint`、`npm run build`，上传 `dist` 后调用 `deploy-pages` — 验证：Actions 成功解析并首次运行通过
- [ ] 2.2 在 `vite.config.ts` 设置 `base: '/Personal-Profile/'` — 验证：`dist/index.html` 中脚本、样式与 favicon 引用均以 `/Personal-Profile/` 开头
- [ ] 2.3 将仓库 Settings → Pages 的 Source 设为 GitHub Actions — 验证：Pages 设置显示 Actions 来源，deploy 步骤输出可访问的站点 URL

## 3. 发布验证

- [ ] 3.1 访问 `https://caj2630.github.io/Personal-Profile/` — 验证：HTTP 200，首页、项目区、主题切换与移动菜单正常，控制台无资源 404
- [ ] 3.2 验证 HTTPS 与零成本约束 — 验证：证书有效；仓库无 `CNAME` 文件、无自定义域名设置、无付费服务或额外托管账号
- [ ] 3.3 验证更新与回滚 — 验证：推送一次可见改动后站点更新；回退该提交并推送后恢复旧内容
- [ ] 3.4 从大陆网络实测访问 — 验证：手机蜂窝网络可打开，或记录失败现象（该方案的已知限制，不承诺可用性）

## 4. 文档

- [ ] 4.1 README 增加部署章节：仓库名、`base` 子路径、Pages 设置、发布流程、回滚方法与大陆访问限制 — 验证：按文档从空仓库可复现部署
- [ ] 4.2 在文档中记录本地校验命令与本地访问路径 — 验证：文档中的 `npm run lint && npm run build` 与工作流一致，并说明本地地址为 `http://localhost:5173/Personal-Profile/`

## Workflow follow-up

- 发布验证通过后归档该 change。
- 若大陆完全不可达，另建 change 评估 Cloudflare Pages（仍不备案）。
