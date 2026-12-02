import fs from "node:fs";
import path from "node:path";
import { AIRPORTS, UNVERIFIED_TEXT } from "../src/data/airports.js";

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
  const errors: string[] = [];
  const mainBodyHashes = new Map<string, string[]>();

  // 1. Validate unified airport database integrity
  for (const a of AIRPORTS) {
    if (!a.id || !a.slug || !a.name || !a.description) {
      errors.push(`Airport entry missing required fields: ${a.id}`);
    }
    if (a.testStatus === "tested" && (!a.lastVerified || a.lastVerified === UNVERIFIED_TEXT)) {
      errors.push(`Airport "${a.slug}" marked tested without valid lastVerified date`);
    }
    if (a.sources.length === 0) {
      errors.push(`Airport "${a.slug}" missing sources array`);
    }
  }

  // 2. Validate HTML page content quality
  for (const rel of htmlFiles) {
    const content = fs.readFileSync(path.join(ROOT, rel), "utf8");

    // Check unreplaced template variables
    if (/\{\{[^}]+\}\}/.test(content)) {
      errors.push(`${rel}: contains unreplaced {{variable}} placeholder`);
    }

    // Check accidental localhost or test domains
    if (/\blocalhost\b|127\.0\.0\.1:4321|example\.com/i.test(content)) {
      // Allow 127.0.0.1:7897 inside macOS proxy tutorial code block, block localhost/example.com
      if (/\blocalhost\b|example\.com/i.test(content)) {
        errors.push(`${rel}: contains localhost or example.com reference`);
      }
    }

    // Check blank/thin main content
    const mainMatch = content.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    if (!mainMatch) {
      errors.push(`${rel}: missing <main> block`);
    } else {
      const textOnly = mainMatch[1]
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      if (textOnly.length < 150) {
        errors.push(`${rel}: main content too short (${textOnly.length} chars)`);
      }
      const key = textOnly.slice(0, 400);
      const list = mainBodyHashes.get(key) || [];
      list.push(rel);
      mainBodyHashes.set(key, list);
    }
  }

  for (const [, files] of mainBodyHashes.entries()) {
    if (files.length > 1) {
      errors.push(`Duplicate main content detected across: ${files.join(", ")}`);
    }
  }

  console.log(`Content validation checked ${AIRPORTS.length} airport entries and ${htmlFiles.length} HTML files.`);
  if (errors.length > 0) {
    for (const e of errors) {
      console.error(`[FAIL] ${e}`);
    }
    process.exit(1);
  }
  console.log("Content Validation PASSED (0 errors).");
}

main();
