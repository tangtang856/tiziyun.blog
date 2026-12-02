import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SITE_DOMAIN = "https://tiziyun.blog";

interface AuditIssue {
  file: string;
  level: "FAIL" | "WARN";
  message: string;
}

function walkHtml(dir: string, base = ""): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git" || entry.name === "dist") {
      continue;
    }
    const full = path.join(dir, entry.name);
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      results.push(...walkHtml(full, rel));
    } else if (entry.name.endsWith(".html")) {
      results.push(rel);
    }
  }
  return results;
}

function main(): void {
  const htmlFiles = walkHtml(ROOT);
  const issues: AuditIssue[] = [];
  const titleMap = new Map<string, string[]>();

  for (const rel of htmlFiles) {
    const content = fs.readFileSync(path.join(ROOT, rel), "utf8");

    // 1. Title check
    const titleMatches = [...content.matchAll(/<title>([\s\S]*?)<\/title>/gi)];
    if (titleMatches.length === 0) {
      issues.push({ file: rel, level: "FAIL", message: "Missing <title>" });
    } else {
      const t = titleMatches[0][1].trim();
      if (!t) {
        issues.push({ file: rel, level: "FAIL", message: "Empty <title>" });
      }
      const list = titleMap.get(t) || [];
      list.push(rel);
      titleMap.set(t, list);
    }

    // 2. Meta description check
    const descMatch = content.match(
      /<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']/i
    );
    if (!descMatch || !descMatch[1].trim()) {
      issues.push({ file: rel, level: "FAIL", message: "Missing or empty meta description" });
    }

    // 2b. Meta keywords check on brand profile & review pages (TDK completeness)
    if (rel.startsWith("airport/") || rel.startsWith("review/")) {
      const kwMatch = content.match(
        /<meta\s+name=["']keywords["']\s+content=["']([\s\S]*?)["']/i
      );
      if (!kwMatch || !kwMatch[1].trim()) {
        issues.push({ file: rel, level: "FAIL", message: "Brand page missing meta keywords (TDK)" });
      }
    }

    // 3. Unique H1 check
    const h1Matches = [...content.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
    if (h1Matches.length === 0) {
      issues.push({ file: rel, level: "FAIL", message: "Missing <h1>" });
    } else if (h1Matches.length > 1) {
      issues.push({
        file: rel,
        level: "FAIL",
        message: `Multiple <h1> tags found (${h1Matches.length})`
      });
    }

    // 4. Canonical check
    const canonMatch = content.match(
      /<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i
    );
    if (!canonMatch) {
      issues.push({ file: rel, level: "FAIL", message: "Missing canonical tag" });
    } else {
      const canon = canonMatch[1];
      if (!canon.startsWith(SITE_DOMAIN) || canon.includes("localhost")) {
        issues.push({
          file: rel,
          level: "FAIL",
          message: `Invalid canonical URL: ${canon}`
        });
      }
    }

    // 5. Robots check
    const robotsMatch = content.match(
      /<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i
    );
    if (!robotsMatch) {
      issues.push({ file: rel, level: "FAIL", message: "Missing robots meta tag" });
    } else if (rel === "404.html" && !robotsMatch[1].toLowerCase().includes("noindex")) {
      issues.push({ file: rel, level: "FAIL", message: "404.html must have noindex" });
    }

    // 6. Strict relative path check for local assets and links (NO leading "/")
    const attrMatches = [
      ...content.matchAll(/\b(?:href|src)=["'](\/[^"']*)["']/gi)
    ];
    for (const m of attrMatches) {
      issues.push({
        file: rel,
        level: "FAIL",
        message: `Forbidden root-absolute path starting with '/': ${m[1]}`
      });
    }

    // 7. JSON-LD syntax validation
    const jsonLdMatches = [
      ...content.matchAll(
        /<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi
      )
    ];
    for (const m of jsonLdMatches) {
      try {
        JSON.parse(m[1]);
      } catch (e) {
        issues.push({
          file: rel,
          level: "FAIL",
          message: `Invalid JSON-LD schema: ${String(e)}`
        });
      }
    }
  }

  // Duplicate title check
  for (const [title, files] of titleMap.entries()) {
    if (files.length > 1) {
      issues.push({
        file: files.join(", "),
        level: "FAIL",
        message: `Duplicate <title>: "${title}"`
      });
    }
  }

  // Sitemap & Robots checks
  const sitemapIndexPath = path.join(ROOT, "sitemap-index.xml");
  const sitemapPagesPath = path.join(ROOT, "sitemap-pages.xml");
  const robotsTxtPath = path.join(ROOT, "robots.txt");

  if (!fs.existsSync(sitemapIndexPath) || !fs.existsSync(sitemapPagesPath)) {
    issues.push({
      file: "sitemap",
      level: "FAIL",
      message: "Missing sitemap-index.xml or sitemap-pages.xml"
    });
  } else {
    const pagesXml = fs.readFileSync(sitemapPagesPath, "utf8");
    if (pagesXml.includes("404.html") || pagesXml.includes("localhost")) {
      issues.push({
        file: "sitemap-pages.xml",
        level: "FAIL",
        message: "Sitemap contains 404.html or localhost"
      });
    }
  }

  if (!fs.existsSync(robotsTxtPath)) {
    issues.push({ file: "robots.txt", level: "FAIL", message: "Missing robots.txt" });
  } else {
    const rtxt = fs.readFileSync(robotsTxtPath, "utf8");
    if (!rtxt.includes(`Sitemap: ${SITE_DOMAIN}/sitemap-index.xml`)) {
      issues.push({
        file: "robots.txt",
        level: "FAIL",
        message: "robots.txt missing official Sitemap declaration"
      });
    }
    if (/Disallow:\s*\/(css|js|assets)/i.test(rtxt)) {
      issues.push({
        file: "robots.txt",
        level: "FAIL",
        message: "robots.txt blocks css/js/assets"
      });
    }
  }

  const fails = issues.filter((i) => i.level === "FAIL");
  console.log(`SEO Audit scanned ${htmlFiles.length} HTML files.`);
  if (issues.length > 0) {
    for (const i of issues) {
      console.error(`[${i.level}] ${i.file}: ${i.message}`);
    }
  }
  if (fails.length > 0) {
    process.exit(1);
  }
  console.log("SEO Audit PASSED (0 failures).");
}

main();
