import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

interface IndexNowConfig {
  host: string;
  endpoint: string;
  key: string;
  keyLocation: string;
  maxRetries: number;
  retryDelayMs: number;
}

function loadConfig(): IndexNowConfig {
  const cfgPath = path.join(process.cwd(), "indexnow.config.json");
  const raw = JSON.parse(fs.readFileSync(cfgPath, "utf8")) as IndexNowConfig;
  const envKey = process.env.INDEXNOW_KEY?.trim();
  const key = envKey || raw.key;
  return {
    ...raw,
    key,
    keyLocation: `https://${raw.host}/${key}.txt`
  };
}

function verifyLocalKeyFile(cfg: IndexNowConfig): void {
  const keyFilePath = path.join(process.cwd(), `${cfg.key}.txt`);
  if (!fs.existsSync(keyFilePath)) {
    throw new Error(`Key verification file missing: ${keyFilePath}`);
  }
  const content = fs.readFileSync(keyFilePath, "utf8").trim();
  if (content !== cfg.key) {
    throw new Error(
      `Key file mismatch: expected "${cfg.key}", found "${content}".`
    );
  }
}

function parseSitemapUrls(): string[] {
  const xmlPath = path.join(process.cwd(), "sitemap-pages.xml");
  if (!fs.existsSync(xmlPath)) return [];
  const xml = fs.readFileSync(xmlPath, "utf8");
  const matches = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)];
  return matches.map((m) => m[1].trim()).filter(Boolean);
}

function filePathToCanonicalUrl(filePath: string, host: string): string | null {
  const normalized = filePath.replace(/\\/g, "/");
  if (!normalized.endsWith(".html")) return null;
  if (normalized === "404.html" || normalized.startsWith("dist/")) return null;
  if (normalized === "index.html") return `https://${host}/`;
  if (normalized.endsWith("/index.html")) {
    return `https://${host}/${normalized.slice(0, -"index.html".length)}`;
  }
  return `https://${host}/${normalized}`;
}

function getGitChangedUrls(host: string): string[] {
  try {
    const out = execSync("git diff --name-only HEAD~1 HEAD", {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"]
    });
    const urls = out
      .split(/\r?\n/)
      .map((line: string) => filePathToCanonicalUrl(line.trim(), host))
      .filter((u): u is string => Boolean(u));
    return [...new Set(urls)];
  } catch {
    return [];
  }
}

function appendLog(entry: Record<string, unknown>): void {
  const logDir = path.join(process.cwd(), "logs");
  fs.mkdirSync(logDir, { recursive: true });
  const logFile = path.join(logDir, "indexnow.log");
  fs.appendFileSync(logFile, JSON.stringify(entry) + "\n", "utf8");
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function submitWithRetry(
  cfg: IndexNowConfig,
  urls: string[],
  dryRun: boolean
): Promise<void> {
  if (urls.length === 0) {
    console.log("No URLs queued for IndexNow submission. Exiting cleanly.");
    return;
  }

  for (const u of urls) {
    const parsed = new URL(u);
    if (parsed.hostname !== cfg.host) {
      throw new Error(`Invalid URL host "${parsed.hostname}" (expected "${cfg.host}").`);
    }
  }

  const payload = {
    host: cfg.host,
    key: cfg.key,
    keyLocation: cfg.keyLocation,
    urlList: urls
  };

  if (dryRun) {
    console.log("[DRY RUN] IndexNow payload validated:");
    console.log(JSON.stringify(payload, null, 2));
    appendLog({ timestamp: new Date().toISOString(), mode: "dry-run", urls });
    return;
  }

  let attempt = 0;
  let lastError = "";
  while (attempt <= cfg.maxRetries) {
    attempt += 1;
    try {
      const res = await fetch(cfg.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const bodyText = await res.text();
      const record = {
        timestamp: new Date().toISOString(),
        attempt,
        status: res.status,
        urlsCount: urls.length,
        urls,
        response: bodyText.slice(0, 500)
      };
      appendLog(record);

      if (res.status === 200 || res.status === 202) {
        console.log(
          `IndexNow accepted (${res.status}) for ${urls.length} URL(s). Note: HTTP ${res.status} only confirms notification receipt, not guaranteed Bing indexing.`
        );
        return;
      }

      lastError = `HTTP ${res.status}: ${bodyText}`;
      if (res.status !== 429 && res.status < 500) {
        throw new Error(`Non-retryable IndexNow response: ${lastError}`);
      }
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
      appendLog({
        timestamp: new Date().toISOString(),
        attempt,
        error: lastError,
        urls
      });
    }

    if (attempt <= cfg.maxRetries) {
      const delay = cfg.retryDelayMs * attempt;
      console.warn(`Attempt ${attempt} failed (${lastError}). Retrying in ${delay}ms...`);
      await sleep(delay);
    }
  }

  throw new Error(`IndexNow submission failed after retries: ${lastError}`);
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const cfg = loadConfig();
  verifyLocalKeyFile(cfg);

  const dryRun = args.includes("--dry-run");
  const verifyOnly = args.includes("--verify-only");

  if (verifyOnly) {
    console.log(`IndexNow key verified locally: ${cfg.key} -> ${cfg.keyLocation}`);
    return;
  }

  let urls: string[] = [];
  const urlIdx = args.indexOf("--url");
  if (urlIdx !== -1 && args[urlIdx + 1]) {
    urls = [args[urlIdx + 1]];
  } else if (args.includes("--urls")) {
    const idx = args.indexOf("--urls");
    urls = args.slice(idx + 1).filter((a) => !a.startsWith("--"));
  } else if (args.includes("--git-diff")) {
    urls = getGitChangedUrls(cfg.host);
  } else if (args.includes("--all-from-sitemap")) {
    urls = parseSitemapUrls();
  } else {
    console.log(`Usage:
  npm run indexnow -- --verify-only
  npm run indexnow -- --url https://tiziyun.blog/blog/how-to-choose-airport/ [--dry-run]
  npm run indexnow -- --urls https://tiziyun.blog/ https://tiziyun.blog/compare/ [--dry-run]
  npm run indexnow -- --git-diff [--dry-run]
  npm run indexnow -- --all-from-sitemap [--dry-run]  (manual initial sync only)`);
    return;
  }

  await submitWithRetry(cfg, urls, dryRun);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
