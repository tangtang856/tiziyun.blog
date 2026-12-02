# Bing Webmaster Tools 操作与验收指南（tiziyun.blog）

> 说明：以下涉及账号登录、DNS 记录验证与后台授权的操作均需由站点管理员人工在浏览器中完成，自动化脚本无法替代人工登录。

## 1. 网站验证（Site Verification）

1. **人工登录**：访问 [Bing Webmaster Tools](https://www.bing.com/webmasters)，使用你的 Microsoft / Google / GitHub 账号登录。
2. **添加站点**：输入正式域名 `https://tiziyun.blog`（如有 Google Search Console 已验证记录，可直接导入；否则选择手动验证）。
3. **验证方式（二选一）**：
   - **DNS TXT 验证（推荐，已在 Cloudflare 托管域名时最便捷）**：按 Bing 后台给出的主机记录与 TXT 值，在 Cloudflare DNS 面板添加一条 TXT 记录并点击验证。
   - **HTML Meta / XML 验证文件**：将 Bing 提供的 `BingSiteAuth.xml` 放入站点根目录并重新部署。

## 2. Sitemap 提交

1. 登录 Bing Webmaster Tools 后进入左侧 **Sitemaps**。
2. 点击 **Submit sitemap**，提交：
   `https://tiziyun.blog/sitemap-index.xml`
3. 确认状态显示为 **Success** 且解析出 `https://tiziyun.blog/sitemap-pages.xml` 中的正式页面数量（不包含 `404.html`）。

## 3. IndexNow 验证与增量提交

1. 本站已在根目录放置 IndexNow 密钥验证文件：
   `https://tiziyun.blog/7f3c9a2e4b814d6fa912c0e5b7d83a14.txt`
2. 上线后先用浏览器或 `curl` 确认访问该 TXT 地址返回 HTTP 200 且内容为 `7f3c9a2e4b814d6fa912c0e5b7d83a14`。
3. 如需更换密钥：更新 `indexnow.config.json` 与根目录 `<新密钥>.txt`（或设置环境变量 `INDEXNOW_KEY`）后重新运行 `npm run build`。
4. **提交命令（禁止每次构建无差别提交全站）**：
   - 本地校验 key 文件：`npm run indexnow -- --verify-only`
   - 提交单篇更新：`npm run indexnow -- --url https://tiziyun.blog/blog/how-to-choose-airport/`
   - 仅提交最近一次 Git 变更页面：`npm run indexnow -- --git-diff`
   - 仅首次上线全量通告一次：`npm run indexnow -- --all-from-sitemap`
5. 在 Bing Webmaster Tools 左侧 **IndexNow** 面板可查看已接收提交记录。注意：IndexNow 返回 HTTP 200/202 仅代表 Bing 收到 URL 变更通知，不代表已立即收录或排名。

## 4. URL Inspection（URL 检查）

- 在左侧 **URL Inspection** 输入重要落地页（例如 `https://tiziyun.blog/`、`https://tiziyun.blog/ranking/value/`、`https://tiziyun.blog/compare/`）。
- 使用 **Live Test** 检查 Bingbot 渲染后的 Title、Canonical、H1 与内链是否完整（本站为纯静态 HTML，无需依赖客户端 JS 即可完整抓取全部正文）。

## 5. Search Performance（搜索表现）

- 定期查看 **Search Performance** 面板中的展现量（Impressions）、点击量（Clicks）与平均排名，对照 `docs/keyword-map.csv` 检查各核心词（`机场推荐`、`性价比机场`、`梯子推荐`、`vpn机场`、`机场节点`）是否命中预设的目标落地页，避免同义词页面互抢流量。

## 6. Index Coverage 与 Crawl Issues（索引覆盖与抓取问题）

- **Index Coverage**：核对是否有意外 `4xx/5xx`、Canonical 冲突或被 `noindex` 误拦截的页面。
- **Crawl Issues**：关注机器人抓取报错，确认 `robots.txt` 未屏蔽 `css/`、`js/` 或 `assets/` 目录。
