# Spec Delta

## Purpose

以零成本和无需备案的方式，把静态站点发布到 GitHub Pages 的仓库子路径，并保证推送即可更新、通过 HTTPS 访问。

## ADDED Requirements

### Requirement: 推送触发自动发布

站点 MUST 在默认分支收到推送后自动完成安装、构建与发布，无需手动上传构建产物。

#### Scenario: 推送到默认分支
- **WHEN** 默认分支收到一次推送
- **THEN** 工作流执行 `npm ci` 与 `npm run build`，并将 `dist/` 发布到 GitHub Pages

#### Scenario: 构建失败不覆盖线上
- **WHEN** 构建或 lint 步骤失败
- **THEN** 发布步骤不执行，线上保留上一成功版本

### Requirement: 子路径访问与资源加载

站点 MUST 发布在 `https://caj2630.github.io/Personal-Profile/`；页面引用的脚本、样式与公共资源 MUST 在该子路径下加载，不依赖根路径。

#### Scenario: 打开站点地址
- **WHEN** 访客访问 `https://caj2630.github.io/Personal-Profile/`
- **THEN** 页面返回成功，脚本与样式资源均从 `/Personal-Profile/` 下加载且无 404

#### Scenario: 资源带子路径前缀
- **WHEN** 检查构建产物中的资源引用
- **THEN** 资源地址以 `/Personal-Profile/` 开头，可直接在 GitHub Pages 上解析

### Requirement: HTTPS 与零成本约束

站点 MUST 通过 HTTPS 提供访问；部署方案 MUST NOT 依赖自定义域名、CNAME、ICP 备案、付费服务或额外托管账号。

#### Scenario: HTTPS 可访问
- **WHEN** 访客使用 `https://` 打开站点
- **THEN** 证书有效且页面正常加载

#### Scenario: 无付费与备案依赖
- **WHEN** 检查仓库与部署配置
- **THEN** 不存在 CNAME 文件、自定义域名设置、付费托管账号或 ICP 相关配置

### Requirement: 发布可回滚

线上站点 MUST 能通过回滚默认分支上的提交恢复到上一版本。

#### Scenario: 回滚发布
- **WHEN** 在默认分支上回退到上一提交并推送
- **THEN** 站点重新构建并展示回退后的内容
