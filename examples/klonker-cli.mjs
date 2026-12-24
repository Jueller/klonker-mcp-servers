#!/usr/bin/env node
/**
 * Klonker Data Tools — Zero-Dependency CLI Wrapper (Node.js 18+)
 *
 * Calls the 5 hosted Apify Standby /api/run endpoints directly over HTTP without
 * loading any MCP tool schemas into your LLM prompt context (ideal for Claude Code,
 * Codex, terminal scripts, and CI pipelines).
 *
 * Setup:
 *   export APIFY_TOKEN="apify_api_..."        # macOS / Linux
 *   $env:APIFY_TOKEN="apify_api_..."          # Windows PowerShell
 *   Get an Apify token: https://console.apify.com/settings/integrations
 *
 * Examples:
 *   node examples/klonker-cli.mjs audit docs.apify.com --sample 0
 *   node examples/klonker-cli.mjs stack casper.com allbirds.com
 *   node examples/klonker-cli.mjs gov "cloud security" --countries DEU --tickers AAPL --limit 3
 *   node examples/klonker-cli.mjs rdap klonker-demo --tlds com,io,ai,de,dev
 *   node examples/klonker-cli.mjs papers "retrieval augmented generation" --year-from 2024 --oa
 *   node examples/klonker-cli.mjs audit docs.apify.com --dry-run
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ENDPOINTS = {
  audit: {
    url: 'https://klonker--ai-readiness-auditor.apify.actor/api/run',
    maxBatch: 50,
    desc: 'AI-Readiness & Technical SEO Auditor (robots.txt, llms.txt, sitemaps, canonicals)',
  },
  stack: {
    url: 'https://klonker--domain-stack-profiler.apify.actor/api/run',
    maxBatch: 100,
    desc: 'Domain Tech-Stack, Ad Pixels, DNS-TXT SaaS, SPF/DMARC, TLS & RDAP Profiler',
  },
  gov: {
    url: 'https://klonker--gov-filings-gateway.apify.actor/api/run',
    maxBatch: null,
    desc: 'EU TED v3, SEC EDGAR & USASpending Gov Gateway (+ optional BYOK SAM.gov)',
  },
  rdap: {
    url: 'https://klonker--domain-availability-rdap.apify.actor/api/run',
    maxBatch: null,
    desc: 'Bulk Domain Availability & RDAP/DNS Checker (~1,205 TLDs)',
  },
  papers: {
    url: 'https://klonker--open-research-papers-mcp.apify.actor/api/run',
    maxBatch: null,
    desc: 'Open Research Papers MCP (OpenAlex, Crossref, arXiv & Europe PMC / PubMed)',
  },
};

const RETRYABLE_STATUSES = new Set([429, 503]);

function printHelp() {
  console.log(`Klonker Data Tools — Zero-Dependency CLI (Node 18+)

Usage:
  node klonker-cli.mjs <command> [args...] [options]

Commands:
  audit  <domain...>   ${ENDPOINTS.audit.desc}
                       Options: --sample <0-50> (default 5), --sampling <first|spread> (default spread), --child-sitemaps <1-20>
  stack  <domain...>   ${ENDPOINTS.stack.desc}
                       Options: --no-rdap, --no-tls
  gov    [keyword]     ${ENDPOINTS.gov.desc}
                       Options: --sources <csv>, --countries <ISO3 csv>, --tickers <csv>, --limit <1-50>, --page <1-100>
  rdap   <name...>     ${ENDPOINTS.rdap.desc}
                       Options: --tlds <csv> (default com,io,ai,de,co,dev), --domains <csv>, --max <1-100>
  papers <query>       ${ENDPOINTS.papers.desc}
                       Options: --sources <csv>, --year-from <YYYY>, --limit <1-25>, --oa

Global Options:
  --json '<payload>'   Send a raw JSON body directly to the selected command endpoint
  --timeout <ms>       HTTP timeout in ms (default 120000)
  --retries <0-5>      Retries on transient HTTP 429/503 responses (default 3)
  --jsonl              Stream compact JSONL lines (automatic for multi-batch runs)
  --compact            Output single-line JSON (useful for piping into jq)
  --dry-run            Print the request URL(s) and JSON payload(s) without calling Apify
  -h, --help           Show this help message

Notes:
  - Large domain lists passed to 'audit' (>50) or 'stack' (>100) are chunked automatically and
    streamed immediately as JSONL (one JSON line per completed batch) so paid results are never lost.
  - Transient HTTP 429/503 responses are retried automatically; if a later batch still aborts,
    stderr lists the exact remaining unprocessed domains so you can resume cleanly.
  - Set APIFY_TOKEN in your environment ($0 charged on network errors or WAF blocks).`);
}

export function parseArgs(argv) {
  const positionals = [];
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      flags.help = true;
    } else if (
      arg === '--no-rdap' ||
      arg === '--no-tls' ||
      arg === '--oa' ||
      arg === '--compact' ||
      arg === '--jsonl' ||
      arg === '--dry-run'
    ) {
      flags[arg.slice(2)] = true;
    } else if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const next = argv[i + 1];
      if (next === undefined || next.startsWith('--')) {
        throw new Error(`Missing value for option --${key}`);
      }
      flags[key] = next;
      i += 1;
    } else {
      positionals.push(arg);
    }
  }
  return { positionals, flags };
}

function parseCsv(value) {
  return String(value || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function parseIntFlag(value, name, min, max) {
  const n = Number(value);
  if (!Number.isInteger(n) || n < min || n > max) {
    throw new Error(`--${name} must be an integer between ${min} and ${max}`);
  }
  return n;
}

function chunkArray(items, size) {
  const chunks = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

export function buildPayloads(cmd, positionals, flags) {
  if (flags.json !== undefined) {
    let parsed;
    try {
      parsed = JSON.parse(flags.json);
    } catch (err) {
      throw new Error(`Invalid JSON passed to --json: ${err.message}`);
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('--json payload must be a JSON object');
    }
    return [parsed];
  }

  if (cmd === 'audit') {
    if (positionals.length === 0) throw new Error('Usage: klonker-cli.mjs audit <domain...> [--sample 5] [--sampling first|spread]');
    const sample = flags.sample !== undefined ? parseIntFlag(flags.sample, 'sample', 0, 50) : 5;
    const childSitemaps = flags['child-sitemaps'] !== undefined
      ? parseIntFlag(flags['child-sitemaps'], 'child-sitemaps', 1, 20)
      : 5;
    const sampling = flags.sampling !== undefined ? String(flags.sampling).trim() : undefined;
    if (sampling !== undefined && sampling !== 'first' && sampling !== 'spread') {
      throw new Error('--sampling must be "first" or "spread"');
    }
    return chunkArray(positionals, ENDPOINTS.audit.maxBatch).map((domains) => {
      const payload = {
        domains,
        maxSitemapUrlsToSample: sample,
        maxChildSitemaps: childSitemaps,
      };
      if (sampling !== undefined) payload.sitemapSampling = sampling;
      return payload;
    });
  }

  if (cmd === 'stack') {
    if (positionals.length === 0) throw new Error('Usage: klonker-cli.mjs stack <domain...> [--no-rdap] [--no-tls]');
    return chunkArray(positionals, ENDPOINTS.stack.maxBatch).map((domains) => ({
      domains,
      includeRdap: !flags['no-rdap'],
      includeTls: !flags['no-tls'],
    }));
  }

  if (cmd === 'gov') {
    const payload = {
      sources: flags.sources ? parseCsv(flags.sources) : ['eu_ted', 'sec_edgar', 'usaspending'],
      limitPerSource: flags.limit !== undefined ? parseIntFlag(flags.limit, 'limit', 1, 50) : 3,
    };
    if (flags.page !== undefined) {
      payload.page = parseIntFlag(flags.page, 'page', 1, 100);
    }
    if (positionals.length > 0) payload.keyword = positionals.join(' ');
    if (flags.countries) payload.buyerCountries = parseCsv(flags.countries);
    if (flags.tickers) payload.secCiksOrTickers = parseCsv(flags.tickers);
    if (!payload.keyword && !payload.secCiksOrTickers && !payload.buyerCountries) {
      throw new Error('Provide a keyword, --countries, or --tickers (e.g. klonker-cli.mjs gov "cloud" --countries DEU)');
    }
    return [payload];
  }

  if (cmd === 'rdap') {
    const payload = {};
    if (flags.domains) {
      payload.domains = parseCsv(flags.domains);
    } else {
      if (positionals.length === 0) {
        throw new Error('Usage: klonker-cli.mjs rdap <baseName...> [--tlds com,io,ai,de,co,dev] or --domains a.com,b.io');
      }
      payload.baseNames = positionals;
      payload.tlds = flags.tlds ? parseCsv(flags.tlds) : ['com', 'io', 'ai', 'de', 'co', 'dev'];
    }
    if (flags.max !== undefined) payload.maxChecks = parseIntFlag(flags.max, 'max', 1, 100);
    return [payload];
  }

  if (cmd === 'papers') {
    if (positionals.length === 0) throw new Error('Usage: klonker-cli.mjs papers <query> [--year-from 2024] [--oa]');
    const payload = {
      query: positionals.join(' '),
      sources: flags.sources ? parseCsv(flags.sources) : ['openalex', 'crossref', 'arxiv', 'europe_pmc'],
      limitPerSource: flags.limit !== undefined ? parseIntFlag(flags.limit, 'limit', 1, 25) : 5,
    };
    if (flags['year-from'] !== undefined) {
      payload.yearFrom = parseIntFlag(flags['year-from'], 'year-from', 1900, 2100);
    }
    if (flags.oa) payload.openAccessOnly = true;
    return [payload];
  }

  throw new Error(`Unknown command "${cmd}". Run with --help to see available commands.`);
}

function computeRetryDelayMs(retryAfterHeader, attempt) {
  if (retryAfterHeader) {
    const secs = Number(String(retryAfterHeader).trim());
    if (Number.isFinite(secs) && secs > 0) {
      return Math.min(Math.max(Math.round(secs * 1000), 250), 15000);
    }
  }
  return Math.min(1000 * 2 ** attempt, 10000);
}

const defaultSleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function callEndpoint(url, payload, token, timeoutMs, options = {}) {
  const maxRetries = options.maxRetries ?? 3;
  const fetchFn = options.fetchFn ?? fetch;
  const sleepFn = options.sleepFn ?? defaultSleep;
  const onStderr = options.onStderr ?? ((msg) => console.error(msg));

  let lastError = null;
  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    const res = await fetchFn(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(timeoutMs),
    });
    const text = await res.text();
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = { rawBody: text.slice(0, 500) };
    }
    if (res.ok) {
      return parsed;
    }

    const detail = parsed?.error?.message || parsed?.error || parsed?.message || res.statusText;
    lastError = new Error(`HTTP ${res.status} from ${url}: ${detail}`);

    if (RETRYABLE_STATUSES.has(res.status) && attempt < maxRetries) {
      const delayMs = computeRetryDelayMs(res.headers?.get?.('retry-after'), attempt);
      onStderr(
        `Transient HTTP ${res.status} (${detail}); retrying batch (attempt ${attempt + 1}/${maxRetries}) in ${delayMs}ms...`,
      );
      await sleepFn(delayMs);
      continue;
    }

    throw lastError;
  }

  throw lastError ?? new Error(`Request to ${url} failed`);
}

export async function runBatches({
  url,
  payloads,
  token,
  timeoutMs,
  maxRetries = 3,
  jsonl = false,
  indent = 2,
  fetchFn = fetch,
  sleepFn = defaultSleep,
  onStdout = (line) => console.log(line),
  onStderr = (line) => console.error(line),
}) {
  const streamJsonl = jsonl || payloads.length > 1;

  if (!streamJsonl && payloads.length === 1) {
    const data = await callEndpoint(url, payloads[0], token, timeoutMs, {
      maxRetries,
      fetchFn,
      sleepFn,
      onStderr,
    });
    onStdout(JSON.stringify(data, null, indent));
    return { completedBatches: 1, totalBatches: 1, remainingDomains: [] };
  }

  let completedBatches = 0;
  for (let i = 0; i < payloads.length; i += 1) {
    try {
      const data = await callEndpoint(url, payloads[i], token, timeoutMs, {
        maxRetries,
        fetchFn,
        sleepFn,
        onStderr,
      });
      completedBatches += 1;
      // Flush every paid batch immediately as compact JSONL so later failures never discard completed work
      onStdout(
        JSON.stringify({
          batch: i + 1,
          batchCount: payloads.length,
          ...data,
        }),
      );
    } catch (err) {
      const remainingDomains = payloads
        .slice(i)
        .flatMap((p) => (Array.isArray(p.domains) ? p.domains : []));
      onStderr(
        `Batch ${i + 1}/${payloads.length} failed after retries: ${err.message}`,
      );
      onStderr(
        `Already emitted ${completedBatches}/${payloads.length} completed batch(es) to stdout as JSONL.`,
      );
      if (remainingDomains.length > 0) {
        onStderr(
          `Remaining unprocessed domains (${remainingDomains.length}): ${JSON.stringify(remainingDomains)}`,
        );
      }
      const abortErr = new Error(err.message);
      abortErr.completedBatches = completedBatches;
      abortErr.remainingDomains = remainingDomains;
      throw abortErr;
    }
  }

  return { completedBatches, totalBatches: payloads.length, remainingDomains: [] };
}

async function main() {
  const { positionals, flags } = parseArgs(process.argv.slice(2));
  if (flags.help || positionals.length === 0) {
    printHelp();
    process.exit(0);
  }

  const [cmd, ...rest] = positionals;
  const endpoint = ENDPOINTS[cmd];
  if (!endpoint) {
    throw new Error(`Unknown command "${cmd}". Valid commands: ${Object.keys(ENDPOINTS).join(', ')}`);
  }

  const timeoutMs = flags.timeout !== undefined ? parseIntFlag(flags.timeout, 'timeout', 5000, 300000) : 120000;
  const maxRetries = flags.retries !== undefined ? parseIntFlag(flags.retries, 'retries', 0, 5) : 3;
  const payloads = buildPayloads(cmd, rest, flags);
  const indent = flags.compact ? 0 : 2;

  if (flags['dry-run']) {
    console.log(JSON.stringify({ dryRun: true, url: endpoint.url, batchCount: payloads.length, payloads }, null, indent));
    return;
  }

  const token = (process.env.APIFY_TOKEN || '').trim();
  if (!token) {
    throw new Error('Missing APIFY_TOKEN env var. Get an Apify token at https://console.apify.com/settings/integrations');
  }

  await runBatches({
    url: endpoint.url,
    payloads,
    token,
    timeoutMs,
    maxRetries,
    jsonl: Boolean(flags.jsonl),
    indent,
  });
}

const isEntrypoint =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (isEntrypoint) {
  main().catch((err) => {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  });
}
