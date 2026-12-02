# Cloudflare Pages 与 GitHub 部署指南（tiziyun.blog）

## 1. 技术架构说明

- 站点对外输出为 **纯静态 HTML5 + 原生 CSS + 轻量原生 JS**，无重型前端框架运行时，支持：
  - **本地 `file://` 直接双击浏览**：所有 CSS、JS、图标与站内链接均采用严格相对路径（严禁以 `/` 开头的根绝对路径）。
  - **线上静态托管**：Cloudflare Pages 全球边缘 CDN 分发。

## 2. Cloudflare Pages 部署步骤（人工在控制台完成）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 授权并选择 GitHub 仓库：`tangtang856/tiziyun.blog`（分支 `main`）。
3. 填写构建配置：
   - **Framework preset**：`None`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
   - **Node.js version（如环境变量需要）**：`20`
4. 点击 **Save and Deploy**，等待构建完成并验证生成的 `*.pages.dev` 预览地址。

## 3. 绑定正式域名 `tiziyun.blog`

1. 在 Cloudflare Pages 项目设置中进入 **Custom domains** → **Set up a custom domain**。
2. 输入 `tiziyun.blog`（建议同时将 `www.tiziyun.blog` 配置重定向到主域名 `https://tiziyun.blog/`，确保全站 Canonical 统一）。
3. 确认 Cloudflare SSL/TLS 设为 **Full (strict)**，开启 **Always Use HTTPS**。

## 4. 上线后必检清单

1. 访问 `https://tiziyun.blog/`，检查页面样式、导航跳转、搜索抽屉与 `/compare/` 对比工具工作正常。
2. 访问 `https://tiziyun.blog/robots.txt` 与 `https://tiziyun.blog/sitemap-index.xml`，确认域名与内容正确。
3. 访问 `https://tiziyun.blog/7f3c9a2e4b814d6fa912c0e5b7d83a14.txt`，确认 IndexNow 验证文件可公开读取。
4. 按 [Bing Webmaster Tools 操作指南](bing-webmaster-tools.md) 完成站点验证与 Sitemap 提交。
