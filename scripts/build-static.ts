import fs from "node:fs";
import path from "node:path";
import { AIRPORTS } from "../src/data/airports.js";
import {
  PageDef,
  SITE_DOMAIN,
  SearchEntry,
  UPDATED_DATE,
  renderPageHtml
} from "./lib/site-config.js";
import { ArticleConfig, buildArticlePage } from "./lib/article-builder.js";
import { getCorePages } from "./lib/pages-core.js";
import { getEditorialBundles } from "./lib/pages-editorial.js";
import { getGuidesHubPage, getNew25TutorialConfigs } from "./lib/tutorials-data.js";
import { getBlogPart1Configs } from "./lib/blogs-part1.js";
import {
  EXISTING_5_BLOGS_META,
  buildBlogHubPage,
  getBlogPart2Configs
} from "./lib/blogs-part2.js";

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, "dist");

function ensureDir(dirPath: string): void {
  fs.mkdirSync(dirPath, { recursive: true });
}

function writeOut(relPath: string, content: string): void {
  const rootTarget = path.join(ROOT_DIR, relPath);
  ensureDir(path.dirname(rootTarget));
  fs.writeFileSync(rootTarget, content, "utf8");

  const distTarget = path.join(DIST_DIR, relPath);
  ensureDir(path.dirname(distTarget));
  fs.writeFileSync(distTarget, content, "utf8");
}

function copyDirToDist(relDir: string): void {
  const srcDir = path.join(ROOT_DIR, relDir);
  if (!fs.existsSync(srcDir)) return;
  const dstDir = path.join(DIST_DIR, relDir);
  ensureDir(dstDir);
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const dstPath = path.join(dstDir, entry.name);
    if (entry.isDirectory()) {
      copyDirToDist(path.join(relDir, entry.name));
    } else {
      fs.copyFileSync(srcPath, dstPath);
    }
  }
}

function copyFileToDist(relFile: string): void {
  const src = path.join(ROOT_DIR, relFile);
  if (!fs.existsSync(src)) return;
  const dst = path.join(DIST_DIR, relFile);
  ensureDir(path.dirname(dst));
  fs.copyFileSync(src, dst);
}

function buildConnectedSeries(
  configs: ArticleConfig[],
  opts: {
    prevLabel: string;
    nextLabel: string;
    hub: { label: string; relPath: string };
    maxSiblings: number;
  }
): PageDef[] {
  const total = configs.length;
  return configs.map((cfg, idx) => {
    const prevCfg = configs[(idx - 1 + total) % total];
    const nextCfg = configs[(idx + 1) % total];

    // Pick rotating same-category siblings (fallback to adjacent items) so link equity spreads evenly
    const sameCat = configs.filter(
      (c) => c.filePath !== cfg.filePath && c.searchCategory === cfg.searchCategory
    );
    const pool = sameCat.length >= opts.maxSiblings ? sameCat : configs.filter((c) => c.filePath !== cfg.filePath);
    const selfPosInSame = sameCat.findIndex((c) => c.filePath === nextCfg.filePath);
    const startOffset = selfPosInSame >= 0 ? selfPosInSame : idx % Math.max(1, pool.length);
    const siblings: { label: string; relPath: string }[] = [];
    for (let k = 0; k < Math.min(opts.maxSiblings, pool.length); k++) {
      const target = pool[(startOffset + k) % pool.length];
      siblings.push({ label: target.h1.split("：")[0], relPath: target.filePath });
    }

    return buildArticlePage(cfg, {
      prev: {
        dirLabel: opts.prevLabel,
        title: prevCfg.h1.split("：")[0],
        relPath: prevCfg.filePath
      },
      next: {
        dirLabel: opts.nextLabel,
        title: nextCfg.h1.split("：")[0],
        relPath: nextCfg.filePath
      },
      hub: opts.hub,
      siblings
    });
  });
}

function main(): void {
  if (fs.existsSync(DIST_DIR)) {
    fs.rmSync(DIST_DIR, { recursive: true, force: true });
  }
  ensureDir(DIST_DIR);

  // Clean previously generated dynamic directories to avoid stale pages
  for (const staleDir of ["airport", "review", "guides", "blog"]) {
    const p = path.join(ROOT_DIR, staleDir);
    if (fs.existsSync(p)) {
      fs.rmSync(p, { recursive: true, force: true });
    }
  }

  const editorial = getEditorialBundles();
  const blogPart1 = getBlogPart1Configs();
  const blogPart2 = getBlogPart2Configs();
  const allBlogMetas = [...EXISTING_5_BLOGS_META, ...blogPart1.metas, ...blogPart2.metas];

  const allGuideConfigs = [...editorial.guideConfigs, ...getNew25TutorialConfigs()];
  const allBlogConfigs = [...editorial.blogConfigs, ...blogPart1.configs, ...blogPart2.configs];
  const allGlossaryConfigs = editorial.glossaryConfigs;

  const connectedGuides = buildConnectedSeries(allGuideConfigs, {
    prevLabel: "上一篇教程",
    nextLabel: "下一篇教程",
    hub: { label: `返回全部 ${allGuideConfigs.length} 篇教程目录`, relPath: "guides/index.html" },
    maxSiblings: 3
  });

  const connectedBlogs = buildConnectedSeries(allBlogConfigs, {
    prevLabel: "上一篇文章",
    nextLabel: "下一篇文章",
    hub: { label: `返回全部 ${allBlogConfigs.length} 篇博客目录`, relPath: "blog/index.html" },
    maxSiblings: 4
  });

  const connectedGlossary = buildConnectedSeries(allGlossaryConfigs, {
    prevLabel: "上一个词条",
    nextLabel: "下一个词条",
    hub: { label: "返回首页知识百科", relPath: "index.html" },
    maxSiblings: 4
  });

  const allPages: PageDef[] = [
    ...getCorePages(),
    ...editorial.staticPages,
    ...connectedGuides,
    getGuidesHubPage(),
    ...connectedBlogs,
    buildBlogHubPage(allBlogMetas),
    ...connectedGlossary
  ];

  // 1. Emit js/airports-data.js from single source of truth src/data/airports.ts
  const airportsJs = `/* Auto-synced from src/data/airports.ts - Do not edit manually */\nwindow.TIZIYUN_AIRPORTS = ${JSON.stringify(AIRPORTS, null, 2)};\n`;
  writeOut("js/airports-data.js", airportsJs);

  // 2. Emit js/search-index.js from page definitions
  const searchEntries: SearchEntry[] = allPages
    .filter((p) => p.includeInSitemap !== false && p.searchMeta)
    .map((p) => ({
      title: p.h1,
      path: p.filePath,
      category: p.searchMeta!.category,
      keywords: p.searchMeta!.keywords
    }));
  const searchJs = `/* Auto-synced search index */\nwindow.TIZIYUN_SEARCH_INDEX = ${JSON.stringify(searchEntries, null, 2)};\n`;
  writeOut("js/search-index.js", searchJs);

  // 3. Emit pure HTML pages
  for (const page of allPages) {
    const html = renderPageHtml(page);
    writeOut(page.filePath, html);
  }

  // 4. Emit robots.txt
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_DOMAIN}/sitemap-index.xml
`;
  writeOut("robots.txt", robotsTxt);

  // 5. Emit sitemap-pages.xml & sitemap-index.xml (exclude 404 / noindex)
  const indexablePages = allPages.filter(
    (p) =>
      p.includeInSitemap !== false &&
      !(p.robots || "").toLowerCase().includes("noindex")
  );
  const uniqueUrls = new Set<string>();
  const urlItems: string[] = [];

  for (const p of indexablePages) {
    const loc = `${SITE_DOMAIN}${p.canonicalPath}`;
    if (uniqueUrls.has(loc)) continue;
    uniqueUrls.add(loc);
    const lastmod = p.lastMod || UPDATED_DATE;
    urlItems.push(`  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`);
  }

  const sitemapPagesXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlItems.join("\n")}
</urlset>
`;
  writeOut("sitemap-pages.xml", sitemapPagesXml);

  const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_DOMAIN}/sitemap-pages.xml</loc>
    <lastmod>${UPDATED_DATE}</lastmod>
  </sitemap>
</sitemapindex>
`;
  writeOut("sitemap-index.xml", sitemapIndexXml);

  // 6. Copy static CSS, JS, assets, and IndexNow key verification txt into dist/
  copyDirToDist("css");
  copyDirToDist("js");
  copyDirToDist("assets");
  copyFileToDist("7f3c9a2e4b814d6fa912c0e5b7d83a14.txt");

  console.log(
    `Build complete: ${allPages.length} HTML pages generated (${indexablePages.length} indexable in sitemap), mirrored to dist/.`
  );
}

main();
