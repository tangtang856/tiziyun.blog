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
import { getCorePages } from "./lib/pages-core.js";
import { getEditorialPages } from "./lib/pages-editorial.js";
import { getTutorialPages } from "./lib/tutorials-data.js";
import { getBlogPart1Pages } from "./lib/blogs-part1.js";
import {
  EXISTING_5_BLOGS_META,
  buildBlogHubPage,
  getBlogPart2Pages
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

  const blogPart1 = getBlogPart1Pages();
  const blogPart2 = getBlogPart2Pages();
  const allBlogMetas = [...EXISTING_5_BLOGS_META, ...blogPart1.metas, ...blogPart2.metas];

  const allPages: PageDef[] = [
    ...getCorePages(),
    ...getEditorialPages(),
    ...getTutorialPages(),
    ...blogPart1.pages,
    ...blogPart2.pages,
    buildBlogHubPage(allBlogMetas)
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
