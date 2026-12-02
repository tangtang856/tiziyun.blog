export const SITE_DOMAIN = "https://tiziyun.blog";
export const SITE_NAME = "梯子云 tiziyun.blog";
export const PUBLISH_DATE = "2026-12-02";
export const UPDATED_DATE = "2026-12-02";

export interface BreadcrumbItem {
  label: string;
  relPath?: string; // relative to site root, e.g. "index.html" or "ranking/overall/index.html"
  canonicalPath?: string; // e.g. "/" or "/ranking/overall/"
}

export interface SearchEntry {
  title: string;
  path: string; // relative to site root, e.g. "guides/windows/index.html"
  category: string;
  keywords: string;
}

export interface PageDef {
  filePath: string; // relative to root, e.g. "index.html" or "recommend/budget/index.html"
  canonicalPath: string; // e.g. "/" or "/recommend/budget/"
  title: string;
  description: string;
  keywords?: string;
  h1: string;
  robots?: string; // defaults to "index, follow"
  includeInSitemap?: boolean; // defaults to true
  lastMod?: string;
  activeNav?: "home" | "recommend" | "ranking" | "review" | "compare" | "guides" | "blog";
  breadcrumbs?: BreadcrumbItem[];
  schemas?: Record<string, unknown>[];
  extraScripts?: string[]; // relative to root, e.g. ["js/airports-data.js", "js/compare.js"]
  searchMeta?: {
    category: string;
    keywords: string;
  };
  bodyHtml: (rootPrefix: string) => string;
}

export function getRootPrefix(filePath: string): string {
  const parts = filePath.split("/").filter(Boolean);
  const depth = Math.max(0, parts.length - 1);
  return "../".repeat(depth);
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => {
      const entry: Record<string, unknown> = {
        "@type": "ListItem",
        position: idx + 1,
        name: item.label
      };
      if (item.canonicalPath) {
        entry.item = `${SITE_DOMAIN}${item.canonicalPath}`;
      }
      return entry;
    })
  };
}

export function buildArticleSchema(opts: {
  title: string;
  description: string;
  canonicalPath: string;
  type?: "Article" | "BlogPosting";
  datePublished?: string;
  dateModified?: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": opts.type || "Article",
    headline: opts.title,
    description: opts.description,
    mainEntityOfPage: `${SITE_DOMAIN}${opts.canonicalPath}`,
    datePublished: opts.datePublished || PUBLISH_DATE,
    dateModified: opts.dateModified || UPDATED_DATE,
    author: {
      "@type": "Organization",
      name: "tiziyun.blog 编辑团队（资料核验组）",
      url: `${SITE_DOMAIN}/about/`
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${SITE_DOMAIN}/`
    }
  };
}

export function renderBreadcrumbHtml(items: BreadcrumbItem[], rootPrefix: string): string {
  if (!items || items.length === 0) return "";
  const parts = items.map((item, idx) => {
    const isLast = idx === items.length - 1;
    if (!isLast && item.relPath) {
      return `<a href="${rootPrefix}${item.relPath}">${escapeHtml(item.label)}</a>`;
    }
    return `<span aria-current="page">${escapeHtml(item.label)}</span>`;
  });
  return `<nav class="breadcrumb" aria-label="面包屑导航">${parts.join(' <span aria-hidden="true">/</span> ')}</nav>`;
}

export function renderPageHtml(page: PageDef): string {
  const rootPrefix = getRootPrefix(page.filePath);
  const canonicalUrl = `${SITE_DOMAIN}${page.canonicalPath}`;
  const robots = page.robots || "index, follow";
  const allSchemas: Record<string, unknown>[] = [...(page.schemas || [])];
  if (page.breadcrumbs && page.breadcrumbs.length > 0) {
    allSchemas.unshift(buildBreadcrumbSchema(page.breadcrumbs));
  }

  const schemaScripts = allSchemas
    .map(
      (s) =>
        `  <script type="application/ld+json">\n${JSON.stringify(s, null, 2)}\n  </script>`
    )
    .join("\n");

  const extraScriptTags = (page.extraScripts || [])
    .map((src) => `  <script src="${rootPrefix}${src}" defer></script>`)
    .join("\n");

  const navClass = (key: PageDef["activeNav"]) =>
    page.activeNav === key ? ' class="active"' : "";

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(page.title)}</title>
  <meta name="description" content="${escapeHtml(page.description)}">
${page.keywords ? `  <meta name="keywords" content="${escapeHtml(page.keywords)}">\n` : ""}  <meta name="robots" content="${escapeHtml(robots)}">
  <link rel="canonical" href="${canonicalUrl}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${escapeHtml(SITE_NAME)}">
  <meta property="og:title" content="${escapeHtml(page.title)}">
  <meta property="og:description" content="${escapeHtml(page.description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:locale" content="zh_CN">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${escapeHtml(page.title)}">
  <meta name="twitter:description" content="${escapeHtml(page.description)}">
  <link rel="icon" type="image/svg+xml" href="${rootPrefix}assets/favicon.svg">
  <link rel="stylesheet" href="${rootPrefix}css/style.css">
${schemaScripts}
</head>
<body data-root="${rootPrefix}">
  <a class="skip-link" href="#main-content">跳到主要内容</a>

  <div class="top-strip">
    <div class="container top-strip-inner">
      <span>tiziyun.blog · 收录 14 家机场公开资费 · 100 篇科普 · 30 篇客户端教程</span>
      <span>
        <a href="${rootPrefix}ranking/value/index.html">每 GB 性价比计算</a> ·
        <a href="${rootPrefix}compare/index.html">横向对比工具</a> ·
        <a href="${rootPrefix}editorial-policy/index.html">资料核验政策</a>
      </span>
    </div>
  </div>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand-logo" href="${rootPrefix}index.html">
        <span class="brand-mark" aria-hidden="true">梯</span>
        <span>梯子云</span>
        <span class="brand-sub">tiziyun.blog</span>
      </a>

      <nav id="mainNav" class="main-nav" aria-label="主导航">
        <a href="${rootPrefix}index.html"${navClass("home")}>首页</a>
        <a href="${rootPrefix}recommend/beginner/index.html"${navClass("recommend")}>机场推荐</a>
        <a href="${rootPrefix}ranking/overall/index.html"${navClass("ranking")}>机场排行</a>
        <a href="${rootPrefix}review/breezenet/index.html"${navClass("review")}>机场评测</a>
        <a href="${rootPrefix}compare/index.html"${navClass("compare")}>机场对比</a>
        <a href="${rootPrefix}guides/index.html"${navClass("guides")}>使用教程</a>
        <a href="${rootPrefix}blog/index.html"${navClass("blog")}>博客文章</a>
      </nav>

      <div class="header-actions">
        <button id="contactToggle" class="btn-contact" type="button" aria-expanded="false" aria-controls="contactPanel">
          联络我们
        </button>
        <button id="searchToggle" class="btn-search" type="button" aria-expanded="false" aria-controls="searchPanel">
          搜索
        </button>
        <button id="menuToggle" class="btn-menu-toggle" type="button" aria-expanded="false" aria-controls="mainNav">
          菜单
        </button>
      </div>
    </div>

    <div id="contactPanel" class="contact-panel" aria-label="官方联络通道">
      <div class="container">
        <div class="contact-panel-head">
          <div>
            <strong>官方联络通道 · 咨询、勘误与收录合作</strong>
            <div class="card-meta">欢迎提交套餐资费变更线索、客户端排障反馈或机场收录对接（本站不接受付费删改缺点评价）。</div>
          </div>
          <button id="contactCloseBtn" class="btn btn-secondary btn-sm" type="button">收起 ×</button>
        </div>

        <div class="contact-grid">
          <div class="contact-card">
            <div class="contact-card-head">
              <span class="contact-card-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                  <path d="M22 6l-10 7L2 6"></path>
                </svg>
                Gmail 电子邮箱
              </span>
              <span class="badge badge-blue">正式函件 / 勘误</span>
            </div>
            <p style="margin:0;font-size:0.86rem">适用于资料核验材料投递、商务合作沟通及长篇技术勘误：<code>xintangtang888@gmail.com</code></p>
            <div class="contact-actions-row">
              <a class="btn btn-primary btn-sm" href="mailto:xintangtang888@gmail.com?subject=%5Btiziyun.blog%5D%20%E5%92%A8%E8%AF%A2%E4%B8%8E%E5%8B%98%E8%AF%AF%E5%8F%8D%E9%A6%88">发送 Gmail 邮件 ↗</a>
              <button class="btn btn-secondary btn-sm" type="button" data-copy-text="xintangtang888@gmail.com">复制邮箱地址</button>
            </div>
          </div>

          <div class="contact-card">
            <div class="contact-card-head">
              <span class="contact-card-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M22 2L11 13"></path>
                  <path d="M22 2l-7 20-4-9-9-4 20-7z"></path>
                </svg>
                Telegram 即时联络
              </span>
              <span class="badge badge-cyan">快速响应</span>
            </div>
            <p style="margin:0;font-size:0.86rem">适用于选型咨询、节点变动即时反馈及频道快速对接：<code>@xintangtang</code></p>
            <div class="contact-actions-row">
              <a class="btn btn-primary btn-sm" href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer">打开 Telegram (@xintangtang) ↗</a>
              <button class="btn btn-secondary btn-sm" type="button" data-copy-text="@xintangtang">复制 TG 用户名</button>
              <a class="btn btn-secondary btn-sm" href="${rootPrefix}contact/index.html">联络页面 →</a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div id="searchPanel" class="search-panel">
      <div class="container">
        <div class="search-bar-row">
          <label class="skip-link" for="siteSearchInput">站内搜索</label>
          <input id="siteSearchInput" class="search-input" type="search" placeholder="搜索关键词：机场推荐、性价比、IEPL、Windows、VPN、倍率...">
        </div>
        <div id="siteSearchResults" class="search-results"></div>
      </div>
    </div>
  </header>

  <main id="main-content">
${page.bodyHtml(rootPrefix)}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <h3>梯子云 · tiziyun.blog</h3>
          <p>面向中文用户的机场节点、VPN 代理协议与客户端配置科普门户。所有数据严格区分已核实资料与待核实状态，不虚构评测体验与测速结果。</p>
        </div>
        <div>
          <h4>核心频道</h4>
          <ul class="footer-links">
            <li><a href="${rootPrefix}index.html">网站首页</a></li>
            <li><a href="${rootPrefix}ranking/overall/index.html">综合排行榜</a></li>
            <li><a href="${rootPrefix}ranking/value/index.html">性价比排行榜</a></li>
            <li><a href="${rootPrefix}compare/index.html">机场横向对比</a></li>
            <li><a href="${rootPrefix}guides/index.html">客户端使用教程（30篇）</a></li>
            <li><a href="${rootPrefix}blog/index.html">博客文章中心（100篇）</a></li>
          </ul>
        </div>
        <div>
          <h4>按场景专题</h4>
          <ul class="footer-links">
            <li><a href="${rootPrefix}recommend/budget/index.html">低预算机场</a></li>
            <li><a href="${rootPrefix}recommend/premium/index.html">高端专线机场</a></li>
            <li><a href="${rootPrefix}recommend/beginner/index.html">新手入门专题</a></li>
            <li><a href="${rootPrefix}recommend/ai/index.html">AI 服务节点</a></li>
            <li><a href="${rootPrefix}recommend/streaming/index.html">流媒体解锁专题</a></li>
          </ul>
        </div>
        <div>
          <h4>站点规范与政策</h4>
          <ul class="footer-links">
            <li><a href="${rootPrefix}editorial-policy/index.html">编辑政策</a></li>
            <li><a href="${rootPrefix}about/index.html">关于我们</a></li>
            <li><a href="${rootPrefix}contact/index.html">联系方式</a></li>
            <li><a href="${rootPrefix}privacy-policy/index.html">隐私政策</a></li>
            <li><a href="${rootPrefix}disclaimer/index.html">免责声明</a></li>
            <li><a href="${rootPrefix}sitemap-index.xml">网站地图 (Sitemap)</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 tiziyun.blog · 基于纯静态 HTML/CSS 构建</span>
        <span>最后全站核验更新：${UPDATED_DATE} · 仅作网络技术科普与选购方法参考</span>
      </div>
    </div>
  </footer>

  <script src="${rootPrefix}js/search-index.js" defer></script>
  <script src="${rootPrefix}js/main.js" defer></script>
${extraScriptTags}
</body>
</html>
`;
}
