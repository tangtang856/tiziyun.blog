import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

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
  const broken: string[] = [];
  let checkedLinks = 0;

  for (const rel of htmlFiles) {
    const fileDir = path.dirname(path.join(ROOT, rel));
    const content = fs.readFileSync(path.join(ROOT, rel), "utf8");
    const matches = [...content.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)];

    for (const m of matches) {
      const target = m[1].trim();
      if (
        !target ||
        target.startsWith("http://") ||
        target.startsWith("https://") ||
        target.startsWith("mailto:") ||
        target.startsWith("tel:") ||
        target.startsWith("javascript:")
      ) {
        continue;
      }

      checkedLinks += 1;
      const [filePart, hashPart] = target.split("#");

      if (!filePart) {
        // Same-page anchor
        if (hashPart && !new RegExp(`id=["']${hashPart}["']`).test(content)) {
          broken.push(`${rel} -> #${hashPart} (missing anchor id on same page)`);
        }
        continue;
      }

      const resolved = path.resolve(fileDir, filePart);
      if (!fs.existsSync(resolved)) {
        broken.push(`${rel} -> ${target} (target file not found: ${resolved})`);
        continue;
      }

      if (hashPart && resolved.endsWith(".html")) {
        const targetHtml = fs.readFileSync(resolved, "utf8");
        if (!new RegExp(`id=["']${hashPart}["']`).test(targetHtml)) {
          broken.push(`${rel} -> ${target} (missing anchor #${hashPart})`);
        }
      }
    }
  }

  console.log(`Link check verified ${checkedLinks} internal references across ${htmlFiles.length} HTML files.`);
  if (broken.length > 0) {
    for (const b of broken) {
      console.error(`[BROKEN] ${b}`);
    }
    process.exit(1);
  }
  console.log("Link Check PASSED (0 broken internal links).");
}

main();
