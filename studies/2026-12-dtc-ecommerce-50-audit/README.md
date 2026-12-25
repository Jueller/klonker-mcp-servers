# 50 Top Global & European DTC E-Commerce Brands: Raw-HTTP AI-Readiness, Shopify `llms.txt`, DNS-TXT SaaS & DMARC Audit (Dec 24, 2026)

On **December 24, 2026**, we audited **50 well-known global and European direct-to-consumer (DTC) e-commerce storefronts** (40 global + 10 European/DACH brands) using pure HTTP, DNS/TXT, port-443 TLS, and direct IANA RDAP — **zero headless browsers, zero proxies, zero contact PII collected**.

All 50 domains were audited with current production builds of [`klonker/ai-readiness-auditor`](https://apify.com/klonker/ai-readiness-auditor) (`v1.0.21`) and [`klonker/domain-stack-profiler`](https://apify.com/klonker/domain-stack-profiler) (`v1.0.18`) — **0 errors, 0 false WAF broken-link flags, 0 PII leaks verified**.

Full machine-readable dataset (47 columns incl. `llms_txt_is_platform_default`, `unknown_ai_bots_count`, `blocked_urls_count`, `dns_txt_verified_services`, `ad_pixels`, and exact verified 404 URLs): **[ecommerce-50-audit-2026-12.csv](./ecommerce-50-audit-2026-12.csv)**

---

## Key Findings

1. **70% (35/50) serve a valid `/llms.txt`, but 25 of those 35 (71%) are Shopify's auto-generated ~5.5–5.7 KB template:**
   - 25 stores serve Shopify's identical platform-generated `# Agent Instructions` file (flagged automatically via `llms_txt_is_platform_default: true` and scored at `88–93/100` rather than `100/100`).
   - Only **10 of 50 brands (20%)** serve a custom-authored `/llms.txt` (`nomadgoods.com` leads with 103.6 KB / 461 links, followed by `awaytravel.com` at 38.9 KB / 107 links, `fashionnova.com` 58 links, `vuoriclothing.com` 57 links, `rituals.com` 52 links, `chubbiesshorts.com` 41 links, `oatly.com` 31 links, `pura.com` 22 links, `liquid-iv.com` 8 links, and `on.com` 5 links).
   - **9 of 50 brands** reached a `100/100` AI-Readiness score — all 9 have custom `/llms.txt` files (`rituals.com` scored `90/100` due to a missing homepage canonical).
   - **1 brand (`huel.com`) returns HTTP 200 OK with an HTML shell for `/llms.txt`**, which status-code-only checkers falsely count as valid.
2. **10% (5/50) hit WAF edge blocks (`403`/`429`) on raw HTTP in this snapshot (+ 1 timeout on `yfood.eu`; edge blocks vary between 5–7/50 across runs), yet DNS-TXT still surfaces 8–19 historical/active vendor indicators on 100% of them:**
   - **2 Cloudflare-fronted storefronts** (`warbyparker.com`, `manscaped.com`) returned `HTTP 403` on `/`.
   - **3 edge-protected storefronts** (`bombas.com`, `drinkag1.com`, `air-up.com`) returned WAF `429` on `/robots.txt`, so the RFC 9309 guard intentionally skipped fetching `/` rather than assuming crawl permission.
   - **Zero invented findings on WAF blocks:** `ai-readiness-auditor` (`v1.0.21`) cleanly reports all 5 WAF-blocked domains as `score: null`, `issues: FETCH_BLOCKED_BY_WAF`, `broken: 0`, and charges **`$0`**.
   - *Important methodological caveats:* An unauthenticated raw-HTTP `403`/`429` shows how strict edge bot rules react to non-browser fetchers (and varies across runs/IPs, typically **5–7/50** on this cohort), **not** proof that verified-IP crawlers like `GPTBot` are blocked. Likewise, DNS-TXT verification records (`dns_txt_verified_services`) are **historical or active domain-verification vendor indicators** — some entries may reflect legacy or unused tools still left in DNS.
   - Even when HTML is blocked (`403`/`429`) or times out (`yfood.eu`), **DNS-TXT records still surfaced 8–19 vendor verification indicators on all 6 non-200 sites** (`bombas.com`: 19 vendors including Shopify, Stripe, OpenAI, Anthropic, Meta, Pinterest; `manscaped.com`: 17; `drinkag1.com`: 12; `air-up.com`: 12; `warbyparker.com`: 11; `yfood.eu`: 8) and identified **3 additional Shopify merchants behind the WAF** (**42/50 = 84% Shopify** overall: `39` via HTTP 200 HTML/headers + `3` via DNS-TXT fallback on blocked domains, without falsely flagging non-Shopify homepages like `oatly.com` or `on.com`).
3. **12% (6/50) still run `DMARC p=none` (zero spoofing enforcement):**
   - `21/50` enforce `p=reject`, `23/50` enforce `p=quarantine`, and `6/50` (`chubbiesshorts.com`, `fellowproducts.com`, `nativecos.com`, `kith.com`, `purelei.com`, `on.com`) remain on monitoring-only `p=none`.
   - **3 brands (`ruggable.com`, `huel.com`, `rituals.com`)** use delegated `v=spf1 redirect=...` policies (classified accurately as `redirect`), while **2 brands (`colourpop.com`, `fromourplace.com`)** omit `-all`/`~all` (RFC 7208 neutral).
4. **Almost zero brands block AI bots at root in `robots.txt` (12 AI bots checked):**
   - Across all sites with readable `robots.txt`, only **1 brand (`manscaped.com`)** disallowed an AI bot at root (`Bytespider` only) across the 12 tracked crawlers (including `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `Claude-User`, `Claude-SearchBot`, `PerplexityBot`, `Google-Extended`, `Bytespider`).
   - Sites where `robots.txt` itself was WAF-blocked (`bombas.com`, `warbyparker.com`, `drinkag1.com`, `air-up.com`) or timed out (`yfood.eu`) are reported natively by the Actor as `unknown` (`unknown_ai_bots_count: 12`) rather than `allowed`.
5. **Broken sitemap URLs (verified live 404s) & HTTP security headers (`HTTP 200` denominator):**
   - Sampling **5 spread URLs per XML sitemap** (`217` URLs checked across 50 brands) surfaced **3 broken URLs — all 3 confirmed live HTTP `404`s (0 WAF false positives):**
     - `https://www.allbirds.com/pages/menu-image-list/men-menu` (`404`)
     - `https://www.drsquatch.com/products/coffee-soap` (`404`)
     - `https://www.stevemadden.com/pages/discounts/teacher-discount` (`404`)
   - Excluding WAF-blocked pages and `yfood.eu` (timeout), **9 of 44 `HTTP 200` storefronts (20%)** scored below `50/100` on standard HTTP security headers (`HSTS`, `CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
   - **Infrastructure concentration:** `42/50` (84%) run behind Cloudflare; **27 Shopify stores** expose live theme/release names in raw HTML (e.g., `casper.com`: `Release-26-47-121726-1187`, `aloyoga.com`: `EM Prod v2026.12.R22 (2026-12-10) [15c65d5]`); email splits between Google Workspace (`28/50`, 56%) and Microsoft 365 (`15/50`, 30%).

---

## Full 50-Brand Dataset (Dec 24, 2026)

| Domain | HTTP | Shopify | CDN | DNS-TXT SaaS | Mail | DMARC | SecHdr (200 only) | TLS (d) | AI Score | llms.txt | Verified 404s (5 sampled) |
|---|---:|---|---|---:|---|---|---:|---:|---:|---|---:|
| allbirds.com | 200 | Yes | Cloudflare | 5 | Microsoft 365 | quarantine | 80 | 72 | 88 | Shopify default (5.7KB) | 1 |
| gymshark.com | 200 | Yes | Cloudflare | 13 | Proofpoint | reject | 80 | 55 | 93 | Shopify default (5.6KB) | 0 |
| brooklinen.com | 200 | Yes | Cloudflare | 6 | Mimecast | quarantine | 80 | 59 | 93 | Shopify default (5.6KB) | 0 |
| bombas.com | 0 | Yes (DNS) | - | 19 | Google Workspace | reject | n/a (WAF) | 80 | n/a (WAF) | n/a (WAF) | 0 |
| glossier.com | 200 | Yes | Cloudflare | 14 | Google Workspace | reject | 80 | 63 | 93 | Shopify default (5.6KB) | 0 |
| ruggable.com | 200 | Yes | Cloudflare | 11 | Mimecast | quarantine | 25 | 47 | 85 | No | 0 |
| chubbiesshorts.com | 200 | Yes | Cloudflare | 14 | Microsoft 365 | none | 40 | 56 | 100 | Custom (6.1KB, 41 links) | 0 |
| colourpop.com | 200 | Yes | Cloudflare | 5 | Custom / Other MX | reject | 80 | 59 | 93 | Shopify default (5.6KB) | 0 |
| kyliecosmetics.com | 200 | Yes | Cloudflare | 4 | Google Workspace | reject | 80 | 59 | 93 | Shopify default (5.7KB) | 0 |
| mvmt.com | 200 | Yes | Cloudflare | 8 | Microsoft 365 | reject | 80 | 57 | 93 | Shopify default (5.5KB) | 0 |
| pura.com | 200 | Yes | Cloudflare | 10 | Google Workspace | quarantine | 65 | 73 | 100 | Custom (2.3KB, 22 links) | 0 |
| beistravel.com | 200 | Yes | Cloudflare | 4 | Microsoft 365 | quarantine | 80 | 58 | 93 | Shopify default (5.6KB) | 0 |
| awaytravel.com | 200 | Yes | Cloudflare | 13 | Google Workspace | quarantine | 80 | 57 | 100 | Custom (38.9KB, 107 links) | 0 |
| casper.com | 200 | Yes | Cloudflare | 13 | Google Workspace | reject | 80 | 70 | 93 | Shopify default (5.6KB) | 0 |
| warbyparker.com | 403 | No | Cloudflare | 11 | Google Workspace | reject | n/a (WAF) | 118 | n/a (WAF) | n/a (WAF) | 0 |
| ridge.com | 200 | Yes | Cloudflare | 6 | Google Workspace | reject | 65 | 61 | 93 | Shopify default (5.6KB) | 0 |
| vuoriclothing.com | 200 | Yes | Netlify | 14 | Microsoft 365 | reject | 65 | 49 | 100 | Custom (7.9KB, 57 links) | 0 |
| aloyoga.com | 200 | Yes | Cloudflare | 16 | Microsoft 365 | reject | 80 | 58 | 93 | Shopify default (5.6KB) | 0 |
| rothys.com | 200 | Yes | Cloudflare | 10 | Google Workspace | quarantine | 80 | 60 | 93 | Shopify default (5.5KB) | 0 |
| everlane.com | 200 | Yes | Cloudflare | 11 | Google Workspace | reject | 80 | 39 | 93 | Shopify default (5.7KB) | 0 |
| mejuri.com | 200 | Yes | Cloudflare | 15 | Google Workspace | reject | 65 | 31 | 85 | No | 0 |
| hexclad.com | 200 | Yes | Cloudflare | 6 | Google Workspace | quarantine | 80 | 58 | 85 | No | 0 |
| carawayhome.com | 200 | Yes | Cloudflare | 9 | Google Workspace | quarantine | 40 | 48 | 85 | No | 0 |
| fromourplace.com | 200 | Yes | Cloudflare | 12 | Google Workspace | reject | 80 | 62 | 93 | Shopify default (5.7KB) | 0 |
| fellowproducts.com | 200 | Yes | Cloudflare | 5 | Google Workspace | none | 80 | 64 | 93 | Shopify default (5.7KB) | 0 |
| drinkag1.com | 0 | No | - | 12 | Google Workspace | reject | n/a (WAF) | 47 | n/a (WAF) | n/a (WAF) | 0 |
| huel.com | 200 | Yes | Vercel | 14 | Google Workspace | reject | 40 | 68 | 85 | Fake 200 HTML | 0 |
| liquid-iv.com | 200 | Yes | Cloudflare | 8 | Microsoft 365 | reject | 80 | 36 | 100 | Custom (1.6KB, 8 links) | 0 |
| drinkolipop.com | 200 | Yes | Cloudflare | 12 | Microsoft 365 | quarantine | 80 | 59 | 93 | Shopify default (5.6KB) | 0 |
| deathwishcoffee.com | 200 | Yes | Cloudflare | 8 | Custom / Other MX | quarantine | 65 | 59 | 93 | Shopify default (5.6KB) | 0 |
| beardbrand.com | 200 | Yes | Cloudflare | 6 | Google Workspace | quarantine | 80 | 58 | 93 | Shopify default (5.7KB) | 0 |
| drsquatch.com | 200 | Yes | Cloudflare | 16 | Custom / Other MX | quarantine | 40 | 29 | 80 | No | 1 |
| manscaped.com | 403 | Yes (DNS) | Cloudflare | 17 | Microsoft 365 | quarantine | n/a (WAF) | 73 | n/a (WAF) | n/a (WAF) | 0 |
| nativecos.com | 200 | Yes | Cloudflare | 5 | Google Workspace | none | 80 | 60 | 93 | Shopify default (5.7KB) | 0 |
| oatly.com | 200 | No | - | 10 | Microsoft 365 | reject | 0 | 90 | 100 | Custom (4.3KB, 31 links) | 0 |
| kith.com | 200 | Yes | Cloudflare | 2 | Google Workspace | none | 65 | 42 | 93 | Shopify default (5.6KB) | 0 |
| stevemadden.com | 200 | Yes | Cloudflare | 9 | Microsoft 365 | quarantine | 65 | 60 | 88 | Shopify default (5.7KB) | 1 |
| fashionnova.com | 200 | Yes | Cloudflare | 11 | Google Workspace | quarantine | 65 | 33 | 100 | Custom (5.4KB, 58 links) | 0 |
| peakdesign.com | 200 | Yes | Cloudflare | 16 | Google Workspace | reject | 65 | 61 | 85 | No | 0 |
| nomadgoods.com | 200 | Yes | Cloudflare | 8 | Google Workspace | quarantine | 40 | 30 | 100 | Custom (103.6KB, 461 links) | 0 |
| snocks.com | 200 | Yes | Cloudflare | 11 | Google Workspace | reject | 80 | 32 | 93 | Shopify default (5.6KB) | 0 |
| waterdrop.com | 200 | Yes | Cloudflare | 10 | Google Workspace | quarantine | 80 | 58 | 93 | Shopify default (5.6KB) | 0 |
| air-up.com | 0 | Yes (DNS) | - | 12 | Google Workspace | quarantine | n/a (WAF) | 84 | n/a (WAF) | n/a (WAF) | 0 |
| yfood.eu | 0 | No | - | 8 | Microsoft 365 | reject | n/a (timeout) | - | 0 | No | 0 |
| purelei.com | 200 | Yes | Cloudflare | 9 | Google Workspace | none | 65 | 58 | 93 | Shopify default (5.6KB) | 0 |
| kapten-son.com | 200 | No | Cloudflare | 12 | Microsoft 365 | quarantine | 25 | 68 | 85 | No | 0 |
| emma-sleep.com | 200 | Yes | Cloudflare | 13 | Microsoft 365 | quarantine | 80 | 48 | 93 | Shopify default (5.7KB) | 0 |
| on.com | 200 | No | Cloudflare | 6 | Google Workspace | none | 80 | 56 | 100 | Custom (0.8KB, 5 links) | 0 |
| canyon.com | 200 | No | Cloudflare | 9 | Microsoft 365 | quarantine | 40 | 40 | 85 | No | 0 |
| rituals.com | 200 | No | - | 13 | Mimecast | quarantine | 85 | 66 | 90 | Custom (7.4KB, 52 links) | 0 |

---

## Methodology, Scoring & Honest Limitations

- **Snapshot Date & Run Variance:** December 24, 2026 (production builds `klonker/ai-readiness-auditor@1.0.21` and `klonker/domain-stack-profiler@1.0.18`). Edge WAF rules, TLS renewal dates, and sitemap URLs change over time — across repeated raw-HTTP runs on this cohort, WAF edge block counts vary between **5–7/50** depending on origin IP and edge bot-score thresholds.
- **DNS-TXT Caveat:** DNS-TXT verification records (`dns_txt_verified_services`) show that a domain was verified with a given vendor at some point; organizations frequently leave old verification TXT records in DNS after churning, so treat them as historical/active vendor indicators rather than proof of current active billing.
- **Sample Selection:** Hand-picked cohort of 50 prominent global & European DTC brands (heavily Shopify-weighted); results reflect DTC storefront norms rather than the web at large.
- **No Headless Browsers & Strict RFC 9309:** All HTTP checks used plain HTTP/HTTPS requests. Sites returning `403`/`429` at the edge WAF cannot expose HTML themes or security headers to unauthenticated raw-HTTP fetchers:
  - `bombas.com`, `drinkag1.com`, and `air-up.com` returned WAF `429` on `/robots.txt`, so the RFC 9309 guard intentionally skipped fetching `/` (`http_status: 0` in the profiler, `FETCH_BLOCKED_BY_WAF` / `score: null` / `$0` in the auditor).
  - `warbyparker.com` and `manscaped.com` returned HTTP `403` on `/`, likewise excluded from the `SecHdr` denominator and scored `null` (`$0`) by the auditor.
  - Only `yfood.eu` experienced a genuine HTTP network timeout (`HOMEPAGE_UNREACHABLE_OR_ERROR`, `$0` on the auditor; `8` DNS-TXT SaaS signals + `DMARC reject` still returned by the profiler).
- **AI-Readiness Score Summary:** Evaluates homepage reachability, `robots.txt` access across 12 AI crawlers, `/llms.txt` quality (Shopify platform defaults are flagged and scored lower than custom-authored files), XML sitemap discovery (with spread sampling of 5 URLs per domain), canonical presence, and verified broken URLs (`404`/`410`/`5xx` only — WAF `403`/`429` blocks on sampled URLs are tracked separately in `blocked_urls_count` and never billed or misreported as broken).
- **CSV Column Notes (`r/TechSEO` Clarity):**
  - `partially_disallowed` (`42/50` stores) reflects standard e-commerce `robots.txt` disallows on `/cart`, `/checkout`, `/account`, etc., not root-level product page blocks.
  - `broken_404_5xx_count` and the Actor's `BROKEN_URLS_DETECTED` issue flag align cleanly on all **3 confirmed HTTP `404`s** (strictly `404`/`410`/`5xx` responses; WAF `403`/`429` blocks are excluded and tracked separately).
- **Exact Apify Cost Breakdown (for 50 domains):**
  - **Without sitemap URL sampling (`maxSitemapUrlsToSample: 0`):** ~44 reachable domains on `ai-readiness-auditor` (`$0` on the 5 WAF blocks + 1 timeout) + 50 domains on `domain-stack-profiler` = **`~$0.51` Free tier** (`~$0.29` Gold+).
  - **With 5 sampled sitemap URLs per domain (`maxSitemapUrlsToSample: 5`):** adds `217 × $0.0015` = **`~$0.84` Free tier** (`~$0.47` Gold+).
  - `ai-readiness-auditor` bills `$0` on HTTP timeouts (`yfood.eu`) and WAF blocks (`401`/`403`/`429`/`503`), whereas `domain-stack-profiler` bills whenever DNS/RDAP enrichment succeeds (returning 8–19 DNS-TXT SaaS signals + DMARC on all 6 non-200 domains) and bills `$0` only when HTTP, DNS, and RDAP all fail.
- **Zero Contact PII:** Zero personal emails, phone numbers, WHOIS/RDAP registrant contacts, or DMARC `rua`/`ruf` addresses were collected or stored.

---

## Run This Audit on Your Own Domains

- **Free 19-node n8n Cloud Workflow (parallel enrichment + AI audit, 0 `$env` vars):** [b2b-domain-qualification-ai-readiness-pipeline.json](../../templates/n8n/b2b-domain-qualification-ai-readiness-pipeline.json)
- **Bulk Apify Dataset Enrichment (up to 10,000 domains/run via `datasetId` + `passthroughFields`):** [`klonker/domain-stack-profiler`](https://apify.com/klonker/domain-stack-profiler)
- **Single-URL Apify MCP Gateway (Claude Code / Cursor):**
  `https://mcp.apify.com/?tools=klonker/ai-readiness-auditor,klonker/domain-stack-profiler`
- **Direct Standby REST Endpoints:**
  - `POST https://klonker--ai-readiness-auditor.apify.actor/api/run`
  - `POST https://klonker--domain-stack-profiler.apify.actor/api/run`
