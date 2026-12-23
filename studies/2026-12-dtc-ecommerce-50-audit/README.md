# 50 Top Global & European DTC E-Commerce Brands: Raw-HTTP AI-Readiness, Shopify `llms.txt`, DMARC & Security Audit (Dec 23, 2026)

On **December 23, 2026 (22:43–22:44 UTC)**, we audited **50 well-known global and European direct-to-consumer (DTC) e-commerce storefronts** (40 global + 10 European/DACH brands) using pure HTTP, DNS, port-443 TLS, and direct IANA RDAP — **zero headless browsers, zero proxies, zero PII collected**.

All 50 domains were checked with both [`klonker/ai-readiness-auditor`](https://apify.com/klonker/ai-readiness-auditor) and [`klonker/domain-stack-profiler`](https://apify.com/klonker/domain-stack-profiler) in **55.8 seconds total** (100 combined audits, **0 PII leaks verified**).

Full machine-readable dataset: **[ecommerce-50-audit-2026-12.csv](./ecommerce-50-audit-2026-12.csv)**

---

## Key Findings

1. **70% (35/50) serve a real `/llms.txt`, but 25 of those 35 (71%) are Shopify's auto-generated 5.7 KB template:**
   - 25 stores serve the same ~5.6–5.8 KB, 8-link `# Agent Instructions` file that Shopify now generates automatically (pointing shopping agents to the Shop skill and Universal Commerce Protocol / WebMCP).
   - Only **9 of 50 brands (18%)** serve a custom-authored `/llms.txt` (`nomadgoods.com` leads with 106 KB / 461 links, followed by `awaytravel.com` at 39.8 KB / 107 links, `fashionnova.com` 58 links, `vuoriclothing.com` 57 links, `rituals.com` 52 links, `chubbiesshorts.com` 41 links, `oatly.com` 31 links, `pura.com` 22 links, and `on.com` 5 links). `liquid-iv.com` serves a shorter 1.6 KB / 8-link file.
   - **1 brand (`huel.com`) returns HTTP 200 OK with an HTML shell for `/llms.txt`**, which naive status-code-only checkers count as valid.
2. **12% (6/50) still run `DMARC p=none` (zero spoofing enforcement):**
   - `21/50` enforce `p=reject`, `23/50` enforce `p=quarantine`, and `6/50` (`chubbiesshorts.com`, `fellowproducts.com`, `nativecos.com`, `kith.com`, `purelei.com`, `on.com`) remain on monitoring-only `p=none`.
   - **2 brands (`colourpop.com`, `fromourplace.com`)** publish SPF records without an explicit `-all` or `~all` terminator (defaulting to RFC 7208 neutral `?all`). Three others (`ruggable.com`, `huel.com`, `rituals.com`) use `v=spf1 redirect=...` managed SPF delegation.
3. **12% (6/50) block raw-HTTP storefront fetches with `403` or `429` even when `robots.txt` allows crawling:**
   - All three `HTTP 429` responses (`bombas.com`, `drinkag1.com`, `air-up.com`) came from Vercel-fronted headless storefronts triggering bot/rate challenges on raw HTTP.
   - All three `HTTP 403` responses (`warbyparker.com`, `ridge.com`, `manscaped.com`) came from Cloudflare WAF rules (notably, `ridge.com` returned `403` on `/` while still serving Shopify's 5.7 KB `/llms.txt`).
   - `yfood.eu` timed out on raw HTTP (`status: 0`, `$0` billed by our fail-closed runner).
4. **Almost zero brands block AI shopping/search bots in `robots.txt`:**
   - Across all 49 reachable sites, only **1 brand (`manscaped.com`)** explicitly disallowed an AI crawler at root — and only `Bytespider`.
   - Conversely, **3 brands (`carawayhome.com`, `liquid-iv.com`, `purelei.com`)** explicitly added `User-agent: OAI-SearchBot` allow rules, and `mejuri.com` explicitly allowed `GPTBot`.
5. **Broken sitemap URLs, missing security headers, and stack concentration:**
   - Sampling just **5 URLs per XML sitemap** already surfaced live `HTTP 404` URLs on **2 major stores** (`huel.com/pages/nhs-discount` and `drsquatch.com/products/coffee-soap`).
   - **13 of 49 reachable sites (27%)** scored under `50/100` on HTTP security headers (`HSTS`, `CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
   - **Infrastructure concentration:** `42/50` (84%) sit behind Cloudflare, `38/50` (76%) were detected as Shopify (`23` exposing live theme release names in HTML), and email is split between Google Workspace (`28/50`, 56%) and Microsoft 365 (`15/50`, 30%).

---

## Full 50-Brand Dataset (Dec 23, 2026)

| Domain | HTTP | Shopify | CDN | Mail | DMARC | SecHdr | TLS (d) | AI Score | llms.txt | Broken (5 sampled) |
|---|---:|---|---|---|---:|---:|---:|---:|---|---:|
| allbirds.com | 200 | Yes | Cloudflare | Microsoft 365 | quarantine | 80 | 73 | 100 | Shopify default (5.7KB) | 0 |
| gymshark.com | 200 | Yes | Cloudflare | Proofpoint | reject | 80 | 56 | 100 | Shopify default (5.7KB) | 0 |
| brooklinen.com | 200 | Yes | Cloudflare | Mimecast | quarantine | 80 | 60 | 100 | Shopify default (5.7KB) | 0 |
| bombas.com | 429 | No | Vercel | Google Workspace | reject | 0 | 81 | 20 | No | 0 |
| glossier.com | 200 | Yes | Cloudflare | Google Workspace | reject | 80 | 64 | 100 | Shopify default (5.7KB) | 0 |
| ruggable.com | 200 | Yes | Cloudflare | Mimecast | quarantine | 25 | 48 | 85 | No | 0 |
| chubbiesshorts.com | 200 | Yes | Cloudflare | Microsoft 365 | none | 40 | 57 | 100 | Custom (41 links) | 0 |
| colourpop.com | 200 | Yes | Cloudflare | Custom / Other MX | reject | 80 | 60 | 100 | Shopify default (5.7KB) | 0 |
| kyliecosmetics.com | 200 | Yes | Cloudflare | Google Workspace | reject | 80 | 60 | 100 | Shopify default (5.7KB) | 0 |
| mvmt.com | 200 | Yes | Cloudflare | Microsoft 365 | reject | 80 | 58 | 100 | Shopify default (5.7KB) | 0 |
| pura.com | 200 | Yes | Cloudflare | Google Workspace | quarantine | 65 | 75 | 100 | Custom (22 links) | 0 |
| beistravel.com | 200 | Yes | Cloudflare | Microsoft 365 | quarantine | 80 | 59 | 100 | Shopify default (5.7KB) | 0 |
| awaytravel.com | 200 | Yes | Cloudflare | Google Workspace | quarantine | 80 | 58 | 100 | Custom (107 links) | 0 |
| casper.com | 200 | Yes | Cloudflare | Google Workspace | reject | 80 | 71 | 100 | Shopify default (5.7KB) | 0 |
| warbyparker.com | 403 | No | Cloudflare | Google Workspace | reject | 50 | 119 | 20 | No | 0 |
| ridge.com | 403 | No | Cloudflare | Google Workspace | reject | 25 | 62 | 50 | Shopify default (5.7KB) | 0 |
| vuoriclothing.com | 200 | Yes | Netlify | Microsoft 365 | reject | 65 | 50 | 100 | Custom (57 links) | 0 |
| aloyoga.com | 200 | Yes | Cloudflare | Microsoft 365 | reject | 80 | 59 | 100 | Shopify default (5.7KB) | 0 |
| rothys.com | 200 | Yes | Cloudflare | Google Workspace | quarantine | 80 | 61 | 100 | Shopify default (5.7KB) | 0 |
| everlane.com | 200 | Yes | Cloudflare | Google Workspace | reject | 80 | 40 | 100 | Shopify default (5.7KB) | 0 |
| mejuri.com | 200 | Yes | Cloudflare | Google Workspace | reject | 65 | 32 | 85 | No | 0 |
| hexclad.com | 200 | Yes | Cloudflare | Google Workspace | quarantine | 80 | 59 | 85 | No | 0 |
| carawayhome.com | 200 | Yes | Cloudflare | Google Workspace | quarantine | 40 | 49 | 85 | No | 0 |
| fromourplace.com | 200 | Yes | Cloudflare | Google Workspace | reject | 80 | 63 | 100 | Shopify default (5.7KB) | 0 |
| fellowproducts.com | 200 | Yes | Cloudflare | Google Workspace | none | 80 | 65 | 100 | Shopify default (5.7KB) | 0 |
| drinkag1.com | 429 | No | Vercel | Google Workspace | reject | 0 | 48 | 20 | No | 0 |
| huel.com | 200 | Yes | Vercel | Google Workspace | reject | 40 | 69 | 80 | Fake 200 HTML | 1 |
| liquid-iv.com | 200 | Yes | Cloudflare | Microsoft 365 | reject | 80 | 37 | 100 | Yes (1.6KB, 8 links) | 0 |
| drinkolipop.com | 200 | Yes | Cloudflare | Microsoft 365 | quarantine | 80 | 60 | 100 | Shopify default (5.7KB) | 0 |
| deathwishcoffee.com | 200 | Yes | Cloudflare | Custom / Other MX | quarantine | 65 | 60 | 100 | Shopify default (5.7KB) | 0 |
| beardbrand.com | 200 | Yes | Cloudflare | Google Workspace | quarantine | 80 | 60 | 100 | Shopify default (5.7KB) | 0 |
| drsquatch.com | 200 | Yes | Cloudflare | Custom / Other MX | quarantine | 40 | 30 | 80 | No | 1 |
| manscaped.com | 403 | No | Cloudflare | Microsoft 365 | quarantine | 75 | 74 | 33 | No | 0 |
| nativecos.com | 200 | Yes | Cloudflare | Google Workspace | none | 80 | 61 | 100 | Shopify default (5.7KB) | 0 |
| oatly.com | 200 | No | - | Microsoft 365 | reject | 0 | 91 | 100 | Custom (31 links) | 0 |
| kith.com | 200 | Yes | Cloudflare | Google Workspace | none | 65 | 43 | 100 | Shopify default (5.7KB) | 0 |
| stevemadden.com | 200 | Yes | Cloudflare | Microsoft 365 | quarantine | 65 | 61 | 100 | Shopify default (5.7KB) | 0 |
| fashionnova.com | 200 | Yes | Cloudflare | Google Workspace | quarantine | 65 | 34 | 100 | Custom (58 links) | 0 |
| peakdesign.com | 200 | Yes | Cloudflare | Google Workspace | reject | 65 | 62 | 85 | No | 0 |
| nomadgoods.com | 200 | Yes | Cloudflare | Google Workspace | quarantine | 40 | 31 | 100 | Custom (461 links) | 0 |
| snocks.com | 200 | Yes | Cloudflare | Google Workspace | reject | 80 | 33 | 100 | Shopify default (5.7KB) | 0 |
| waterdrop.com | 200 | Yes | Cloudflare | Google Workspace | quarantine | 80 | 59 | 100 | Shopify default (5.7KB) | 0 |
| air-up.com | 429 | No | Vercel | Google Workspace | quarantine | 0 | 85 | 20 | No | 0 |
| yfood.eu | 0 | No | - | Microsoft 365 | reject | - | - | 0 | No | 0 |
| purelei.com | 200 | Yes | Cloudflare | Google Workspace | none | 65 | 59 | 100 | Shopify default (5.7KB) | 0 |
| kapten-son.com | 200 | No | Cloudflare | Microsoft 365 | quarantine | 25 | 69 | 85 | No | 0 |
| emma-sleep.com | 200 | Yes | Cloudflare | Microsoft 365 | quarantine | 80 | 49 | 100 | Shopify default (5.7KB) | 0 |
| on.com | 200 | No | Cloudflare | Google Workspace | none | 80 | 57 | 100 | Custom (5 links) | 0 |
| canyon.com | 200 | No | Cloudflare | Microsoft 365 | quarantine | 40 | 41 | 85 | No | 0 |
| rituals.com | 200 | No | - | Mimecast | quarantine | 85 | 67 | 90 | Custom (52 links) | 0 |

---

## Methodology & Honest Limitations

- **Snapshot Date:** December 23, 2026 (22:43–22:44 UTC). WAF rules, TLS renewal dates, and sitemap URLs change over time.
- **No Headless Browsers:** All HTTP checks used plain HTTP/HTTPS requests (capped at 512 KB per HTML page, 2 MB per sitemap). Sites fronted by strict Cloudflare/Vercel bot challenges (`403`/`429`) therefore cannot expose HTML CMS fingerprints or security headers via raw HTTP — which is itself a key finding for non-browser AI retrieval crawlers.
- **Sampling Depth:** Each domain sampled up to `5` URLs from discovered XML sitemaps (`maxChildSitemaps: 3`), so actual broken-link totals across full multi-thousand-SKU catalogs may be higher.
- **TLS Expiry:** Short remaining validity windows (30–45 days) are normal for automated 90-day Let's Encrypt or Google Trust Services certificates and only indicate risk when auto-renewal fails.
- **100% Non-PII:** Zero personal emails, phone numbers, WHOIS/RDAP registrant contacts, or DMARC `rua`/`ruf` addresses were collected or stored.

---

## Run This Exact Audit on Your Own Domains

- **Free 19-node n8n Cloud Workflow (parallel Actor #1 + Actor #2, 0 `$env` vars):** [b2b-domain-qualification-ai-readiness-pipeline.json](../../templates/n8n/b2b-domain-qualification-ai-readiness-pipeline.json)
- **Single-URL Apify MCP Gateway (Claude Code / Cursor):**
  `https://mcp.apify.com/?tools=klonker/ai-readiness-auditor,klonker/domain-stack-profiler`
- **Direct Standby REST Endpoints** (both work on Apify's free `$5/month` credit tier; auditing 50 domains costs ~$0.55 total, `$0` on unreachable hosts):
  - `POST https://klonker--ai-readiness-auditor.apify.actor/api/run`
  - `POST https://klonker--domain-stack-profiler.apify.actor/api/run`
