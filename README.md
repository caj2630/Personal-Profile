# Personal Profile

陈源的个人品牌与简历站：项目作品、技能与工作经历、联系方式。所有访客可见内容集中在 [`src/data/profile.ts`](src/data/profile.ts)。

## 技术栈

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- Oxlint

## 本地开发

站点部署在仓库子路径，本地地址同样带 `/Personal-Profile/` 前缀：

```bash
npm ci
npm run dev        # http://localhost:5173/Personal-Profile/
npm run lint
npm run build
npm run preview    # http://localhost:4173/Personal-Profile/
```

## 部署

- 仓库：<https://github.com/caj2630/Personal-Profile>
- 站点：<https://caj2630.github.io/Personal-Profile/>
- `vite.config.ts` 中的 `base: '/Personal-Profile/'` 必须与仓库名一致；仓库改名时需同步修改，否则资源会 404。
- 推送 `main` 即触发 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)：`npm ci` → `npm run lint` → `npm run build` → 上传 `dist/` → 发布到 GitHub Pages。
- 首次部署需要在仓库 **Settings → Pages** 将 Source 设为 **GitHub Actions**。

### 回滚

回退 `main` 上的提交并推送，工作流会重新构建并发布旧版本：

```bash
git revert <commit>
git push
```

## 部署约束

- 不使用自定义域名、`CNAME` 或 ICP 备案，也不依赖付费服务。
- GitHub Pages 没有中国大陆节点，访问速度可能较慢或不稳定，这是该方案的已知取舍。
