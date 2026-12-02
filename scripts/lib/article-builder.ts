import {
  PageDef,
  PUBLISH_DATE,
  UPDATED_DATE,
  buildArticleSchema,
  renderBreadcrumbHtml,
  escapeHtml
} from "./site-config.js";

export interface ArticleConfig {
  filePath: string;
  canonicalPath: string;
  title: string;
  description: string;
  h1: string;
  sectionLabel: string;
  sectionHubPath?: string;
  sectionNav: PageDef["activeNav"];
  searchCategory: string;
  searchKeywords: string;
  directAnswer: string;
  toc: { id: string; label: string }[];
  relatedLinks: { label: string; relPath: string }[];
  contentHtml: (root: string) => string;
}

export interface NavLinkItem {
  dirLabel?: string;
  title: string;
  relPath: string;
}

export interface ArticleNavContext {
  prev?: NavLinkItem;
  next?: NavLinkItem;
  hub?: { label: string; relPath: string };
  siblings?: { label: string; relPath: string }[];
}

export function renderPagerHtml(root: string, ctx?: ArticleNavContext): string {
  if (!ctx || (!ctx.prev && !ctx.next && !ctx.hub)) return "";
  const prevHtml = ctx.prev
    ? `<a class="pager-link" href="${root}${ctx.prev.relPath}">
        <span class="pager-dir">← ${escapeHtml(ctx.prev.dirLabel || "上一篇")}</span>
        <span class="pager-title">${escapeHtml(ctx.prev.title)}</span>
      </a>`
    : `<div></div>`;
  const nextHtml = ctx.next
    ? `<a class="pager-link pager-link-next" href="${root}${ctx.next.relPath}">
        <span class="pager-dir">${escapeHtml(ctx.next.dirLabel || "下一篇")} →</span>
        <span class="pager-title">${escapeHtml(ctx.next.title)}</span>
      </a>`
    : `<div></div>`;

  const hubBar = ctx.hub
    ? `<div class="pager-hub-bar">
        <a href="${root}${ctx.hub.relPath}">← ${escapeHtml(ctx.hub.label)}</a>
        <span>
          <a href="${root}compare/index.html">14 家机场横向对比</a> ·
          <a href="#main-content">↑ 回到顶部</a>
        </span>
      </div>`
    : "";

  return `
            <nav class="pager-nav" aria-label="上下篇跳转">
              ${prevHtml}
              ${nextHtml}
            </nav>
            ${hubBar}`;
}

export function buildArticlePage(cfg: ArticleConfig, navCtx?: ArticleNavContext): PageDef {
  const bcItems = cfg.sectionHubPath
    ? [
        { label: "首页", relPath: "index.html", canonicalPath: "/" },
        {
          label: cfg.sectionLabel,
          relPath: cfg.sectionHubPath,
          canonicalPath: `/${cfg.sectionHubPath.replace(/index\.html$/, "")}`
        },
        { label: cfg.h1.split("：")[0], canonicalPath: cfg.canonicalPath }
      ]
    : [
        { label: "首页", relPath: "index.html", canonicalPath: "/" },
        { label: cfg.sectionLabel },
        { label: cfg.h1.split("：")[0], canonicalPath: cfg.canonicalPath }
      ];

  const tags = cfg.searchKeywords
    .split(/\s+/)
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 5);

  const hubHref =
    cfg.sectionHubPath ||
    (cfg.sectionNav === "guides" ? "guides/index.html" : "blog/index.html");

  // Merge manual relatedLinks + auto same-category siblings (deduped)
  const seenPaths = new Set<string>([cfg.filePath]);
  const mergedLinks: { label: string; relPath: string }[] = [];
  for (const l of [...cfg.relatedLinks, ...(navCtx?.siblings || [])]) {
    if (!seenPaths.has(l.relPath)) {
      seenPaths.add(l.relPath);
      mergedLinks.push(l);
    }
  }

  return {
    filePath: cfg.filePath,
    canonicalPath: cfg.canonicalPath,
    title: cfg.title,
    description: cfg.description,
    keywords: cfg.searchKeywords.replace(/\s+/g, ","),
    h1: cfg.h1,
    activeNav: cfg.sectionNav,
    searchMeta: {
      category: cfg.searchCategory,
      keywords: cfg.searchKeywords
    },
    breadcrumbs: bcItems,
    schemas: [
      buildArticleSchema({
        title: cfg.title,
        description: cfg.description,
        canonicalPath: cfg.canonicalPath,
        type: "BlogPosting"
      })
    ],
    bodyHtml: (root) => `
    <section class="section">
      <div class="container">
        ${renderBreadcrumbHtml(bcItems, root)}
        <div class="article-layout">
          <article class="article-main">
            <div class="card-meta" style="margin-bottom:0.55rem">
              <span class="badge badge-blue">${escapeHtml(cfg.searchCategory)}</span>
              <span>发布：${PUBLISH_DATE}</span>
              <span>更新：${UPDATED_DATE}</span>
            </div>
            <h1>${escapeHtml(cfg.h1)}</h1>

            <div class="tag-list" style="margin-bottom:1rem">
              <a class="badge badge-cyan" href="${root}${hubHref}">← 返回${escapeHtml(cfg.sectionLabel)}目录</a>
              ${tags.map((t) => `<span class="badge"># ${escapeHtml(t)}</span>`).join("")}
            </div>

            <div class="article-summary-card">
              <div>
                <strong>核心结论速览</strong>
                <p style="margin:0.35rem 0 0">${escapeHtml(cfg.directAnswer)}</p>
              </div>
              <div class="summary-meta-box">
                <div><strong>所属频道：</strong>${escapeHtml(cfg.searchCategory)}</div>
                <div><strong>章节要点：</strong>${cfg.toc.length} 个核心模块</div>
                <div><strong>扩展工具：</strong><a href="${root}compare/index.html">14 家机场横向对比</a></div>
                <div><strong>费用核算：</strong><a href="${root}ranking/value/index.html">每 GB 单价计算器</a></div>
              </div>
            </div>

            ${cfg.contentHtml(root)}

            <details class="param-drawer" open style="margin-top:1.25rem">
              <summary>同专题与延展阅读推荐（${mergedLinks.length} 篇） ▾</summary>
              <div class="table-wrap" style="margin-bottom:0.5rem">
                <table style="min-width:0">
                  <thead>
                    <tr>
                      <th>延展主题</th>
                      <th>直达入口</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${mergedLinks
                      .map(
                        (l) => `
                    <tr>
                      <td>${escapeHtml(l.label)}</td>
                      <td><a href="${root}${l.relPath}">立即查看 →</a></td>
                    </tr>`
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
            </details>

            ${renderPagerHtml(root, navCtx)}

            <hr style="border:none;border-top:1px solid var(--border-color);margin:1.35rem 0">
            <p class="card-meta">
              资料说明：本文由 tiziyun.blog 基于公开网络协议规范与常见客户端文档整理，不包含虚构测速结果。如有错漏，欢迎通过 <a href="${root}contact/index.html">联系页面</a> 反馈勘误。
            </p>
          </article>

          <aside class="article-sidebar">
            <div class="card">
              <h3>本文章节目录</h3>
              <ul class="toc-list">
                ${cfg.toc.map((t) => `<li><a href="#${t.id}">${escapeHtml(t.label)}</a></li>`).join("\n                ")}
              </ul>
            </div>
            <div class="card">
              <h3>关联推荐与同专题文章</h3>
              <ul class="toc-list">
                ${mergedLinks
                  .map((l) => `<li><a href="${root}${l.relPath}">${escapeHtml(l.label)}</a></li>`)
                  .join("\n                ")}
              </ul>
            </div>
            <div class="card">
              <h3>快捷频道入口</h3>
              <ul class="toc-list">
                <li><a href="${root}ranking/overall/index.html">14 家机场综合排行</a></li>
                <li><a href="${root}ranking/value/index.html">每 GB 性价比计算器</a></li>
                <li><a href="${root}compare/index.html">机场横向对比工具</a></li>
                <li><a href="${root}guides/index.html">全部 30 篇使用教程</a></li>
                <li><a href="${root}blog/index.html">全部 100 篇博客文章</a></li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>`
  };
}
