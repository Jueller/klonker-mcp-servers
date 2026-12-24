# 50 Top Global & European DTC E-Commerce Brands: Raw-HTTP AI-Readiness, Shopify `llms.txt`, DNS-TXT SaaS & DMARC Audit (Dec 24, 2026)

On **December 24, 2026**, we audited **50 well-known global and European direct-to-consumer (DTC) e-commerce storefronts** (40 global + 10 European/DACH brands) using pure HTTP, DNS/TXT, port-443 TLS, and direct IANA RDAP — **zero headless browsers, zero proxies, zero contact PII collected**.

All 50 domains were audited with live builds of [`klonker/ai-readiness-auditor`](https://apify.com/klonker/ai-readiness-auditor) (`v1.0.14`) and [`klonker/domain-stack-profiler`](https://apify.com/klonker/domain-stack-profiler) (`v1.0.13`) — **0 false PII redactions, 0 PII leaks verified**.

Full machine-readable dataset (45 columns incl. `llms_txt_is_platform_default`, `dns_txt_verified_services`, `ad_pixels`, and exact broken 404 URLs): **[ecommerce-50-audit-2026-12.csv](./ecommerce-50-audit-2026-12.csv)**

---

## Key Findings

1. **70% (35/50) serve a valid `/llms.txt`, but 25 of those 35 (71%) are Shopify's auto-generated ~5.6 KB template:**
   - 25 stores serve Shopify's identical platform-generated `# Agent Instructions` file (flagged automatically via `llms_txt_is_platform_default: true` and scored separately at `88–93/100` rather than `100/100`).
   - Only **10 of 50 brands (20%)** serve a custom-authored `/llms.txt` (`nomadgoods.com` leads with 103.6 KB / 461 links, followed by `awaytravel.com` at 38.9 KB / 107 links, `fashionnova.com` 58 links, `vuoriclothing.com` 57 links, `rituals.com` 52 links, `chubbiesshorts.com` 41 links, `oatly.com` 31 links, `pura.com` 22 links, `liquid-iv.com` 8 links, and `on.com` 5 links).
   - Only **6 of 50 brands** reached a `100/100` AI-Readiness score — all 6 have custom `/llms.txt` files.
   - **1 brand (`huel.com`) returns HTTP 200 OK with an HTML shell for `/llms.txt`**, which status-code-only checkers falsely count as valid.
2. **14% (7/50) return `403` or `429` to plain raw HTTP on `/`, yet DNS-TXT still reveals 6–19 SaaS tools on all 7:**
   - **3 Vercel headless storefronts** (`bombas.com`, `drinkag1.com`, `air-up.com`) returned `HTTP 429` to unauthenticated raw HTTP.
   - **4 Cloudflare-fronted storefronts** (`warbyparker.com`, `ridge.com`, `hexclad.com`, `manscaped.com`) returned `HTTP 403` on `/` during the stack-profiler pass (note: `ridge.com` passed Cloudflare normally during the separate AI-readiness pass, reflecting real-world edge challenge variance across requests).
   - *Important methodological caveat:* An unauthenticated raw-HTTP `403`/`429` shows how strict edge bot rules react to non-browser fetchers, **not** proof that verified-IP crawlers like `GPTBot` are blocked.
   - Even when HTML is blocked (`403`/`429`), **DNS-TXT verification still surfaced 6–19 verified SaaS & commerce signals on 100% of blocked sites** (e.g., `bombas.com`: 19 services including Shopify, Stripe, OpenAI, Anthropic, Meta, Pinterest; `manscaped.com`: 17 services) and identified **7 additional Shopify merchants** beyond HTML detection (**44/50 = 88% Shopify** overall: `37` via HTML + `7` via DNS-TXT).
3. **12% (6/50) still run `DMARC p=none` (zero spoofing enforcement):**
   - `21/50` enforce `p=reject`, `23/50` enforce `p=quarantine`, and `6/50` (`chubbiesshorts.com`, `fellowproducts.com`, `nativecos.com`, `kith.com`, `purelei.com`, `on.com`) remain on monitoring-only `p=none`.
   - **3 brands (`ruggable.com`, `huel.com`, `rituals.com`)** use delegated `v=spf1 redirect=...` policies (classified accurately as `redirect`), while **2 brands (`colourpop.com`, `fromourplace.com`)** omit `-all`/`~all` (RFC 7208 neutral).
4. **Almost zero brands block AI bots at root in `robots.txt`:**
   - Across all sites with readable `robots.txt`, only **1 brand (`manscaped.com`)** disallowed an AI bot at root (`Bytespider` only). Sites where `robots.txt` itself was blocked by WAF (`403`/`429`) or timed out (`yfood.eu`) are marked honestly as `unknown_fetch_blocked` in the CSV rather than `allowed`.
5. **Broken sitemap URLs & HTTP security headers (clean `HTTP 200` denominator):**
   - Sampling just **5 URLs per XML sitemap** turned up verified live `HTTP 404` URLs on **2 major brands**: `https://huel.com/pages/nhs-discount` (`404`) and `https://www.drsquatch.com/products/coffee-soap` (`404`).
   - Excluding `403`/`429` error pages and timeouts, **9 of 42 `HTTP 200` storefronts (21%)** scored below `50/100` on standard HTTP security headers (`HSTS`, `CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
   - **Infrastructure concentration:** `42/50` (84%) run behind Cloudflare; `22` Shopify stores expose live theme/release names in raw HTML (e.g., `casper.com`: `Release-26-47-121726-1187`); email splits between Google Workspace (`28/50`, 56%) and Microsoft 365 (`15/50`, 30%).

---

## Full 50-Brand Dataset (Dec 24, 2026)

| Domain | HTTP | Shopify | CDN | DNS-TXT SaaS | Mail | DMARC | SecHdr (200 only) | TLS (d) | AI Score | llms.txt | Verified 404s (5 sampled) |
|---|---:|---|---|---:|---|---|---:|---:|---:|---|---:|
| allbirds.com | 200 | Yes | Cloudflare | 5 | Microsoft 365 | quarantine | 80 | 73 | 93 | Shopify default (5.7KB) | 0 |
| gymshark.com | 200 | Yes | Cloudflare | 13 | Proofpoint | reject | 80 | 56 | 93 | Shopify default (5.6KB) | 0 |
| brooklinen.com | 200 | Yes | Cloudflare | 6 | Mimecast | quarantine | 80 | 60 | 93 | Shopify default (5.6KB) | 0 |
| bombas.com | 429 | Yes (DNS) | Vercel | 19 | Google Workspace | reject | n/a (WAF) | 81 | 20 | No | 0 |
| glossier.com | 200 | Yes | Cloudflare | 14 | Google Workspace | reject | 80 | 64 | 93 | Shopify default (5.6KB) | 0 |
| ruggable.com | 200 | Yes | Cloudflare | 11 | Mimecast | quarantine | 25 | 48 | 85 | No | 0 |
| chubbiesshorts.com | 200 | Yes | Cloudflare | 14 | Microsoft 365 | none | 40 | 57 | 100 | Custom (6.1KB, 41 links) | 0 |
| colourpop.com | 200 | Yes | Cloudflare | 5 | Custom / Other MX | reject | 80 | 60 | 93 | Shopify default (5.6KB) | 0 |
| kyliecosmetics.com | 200 | Yes | Cloudflare | 4 | Google Workspace | reject | 80 | 60 | 93 | Shopify default (5.7KB) | 0 |
| mvmt.com | 200 | Yes | Cloudflare | 8 | Microsoft 365 | reject | 80 | 58 | 93 | Shopify default (5.5KB) | 0 |
| pura.com | 200 | Yes | Cloudflare | 10 | Google Workspace | quarantine | 65 | 74 | 100 | Custom (2.3KB, 22 links) | 0 |
| beistravel.com | 200 | Yes | Cloudflare | 4 | Microsoft 365 | quarantine | 80 | 59 | 93 | Shopify default (5.6KB) | 0 |
| awaytravel.com | 200 | Yes | Cloudflare | 13 | Google Workspace | quarantine | 80 | 58 | 100 | Custom (38.9KB, 107 links) | 0 |
| casper.com | 200 | Yes | Cloudflare | 13 | Google Workspace | reject | 80 | 71 | 93 | Shopify default (5.6KB) | 0 |
| warbyparker.com | 403 | No | Cloudflare | 11 | Google Workspace | reject | n/a (WAF) | 118 | 35 | No | 0 |
| ridge.com | 403 | Yes (DNS) | Cloudflare | 6 | Google Workspace | reject | n/a (WAF) | 62 | 88 | Shopify default (5.6KB) | 0 |
| vuoriclothing.com | 200 | Yes | Netlify | 14 | Microsoft 365 | reject | 65 | 49 | 100 | Custom (7.9KB, 57 links) | 0 |
| aloyoga.com | 200 | Yes | Cloudflare | 16 | Microsoft 365 | reject | 80 | 59 | 93 | Shopify default (5.6KB) | 0 |
| rothys.com | 200 | Yes | Cloudflare | 10 | Google Workspace | quarantine | 80 | 61 | 93 | Shopify default (5.5KB) | 0 |
| everlane.com | 200 | Yes | Cloudflare | 11 | Google Workspace | reject | 80 | 39 | 88 | Shopify default (5.7KB) | 0 |
| mejuri.com | 200 | Yes | Cloudflare | 15 | Google Workspace | reject | 65 | 32 | 85 | No | 0 |
| hexclad.com | 403 | Yes (DNS) | Cloudflare | 6 | Google Workspace | quarantine | n/a (WAF) | 59 | 20 | No | 0 |
| carawayhome.com | 200 | Yes | Cloudflare | 9 | Google Workspace | quarantine | 40 | 49 | 85 | No | 0 |
| fromourplace.com | 200 | Yes | Cloudflare | 12 | Google Workspace | reject | 80 | 62 | 93 | Shopify default (5.7KB) | 0 |
| fellowproducts.com | 200 | Yes | Cloudflare | 5 | Google Workspace | none | 80 | 65 | 93 | Shopify default (5.7KB) | 0 |
| drinkag1.com | 429 | No | Vercel | 12 | Google Workspace | reject | n/a (WAF) | 48 | 20 | No | 0 |
| huel.com | 200 | Yes | Vercel | 14 | Google Workspace | reject | 40 | 69 | 80 | Fake 200 HTML | 1 |
| liquid-iv.com | 200 | Yes | Cloudflare | 8 | Microsoft 365 | reject | 80 | 37 | 100 | Custom (1.6KB, 8 links) | 0 |
| drinkolipop.com | 200 | Yes | Cloudflare | 12 | Microsoft 365 | quarantine | 80 | 60 | 93 | Shopify default (5.6KB) | 0 |
| deathwishcoffee.com | 200 | Yes | Cloudflare | 8 | Custom / Other MX | quarantine | 65 | 60 | 93 | Shopify default (5.6KB) | 0 |
| beardbrand.com | 200 | Yes | Cloudflare | 6 | Google Workspace | quarantine | 80 | 59 | 93 | Shopify default (5.7KB) | 0 |
| drsquatch.com | 200 | Yes | Cloudflare | 16 | Custom / Other MX | quarantine | 40 | 30 | 80 | No | 1 |
| manscaped.com | 403 | Yes (DNS) | Cloudflare | 17 | Microsoft 365 | quarantine | n/a (WAF) | 74 | 33 | No | 0 |
| nativecos.com | 200 | Yes | Cloudflare | 5 | Google Workspace | none | 80 | 61 | 93 | Shopify default (5.7KB) | 0 |
| oatly.com | 200 | Yes (DNS) | - | 10 | Microsoft 365 | reject | 0 | 90 | 85 | Custom (4.3KB, 31 links) | 0 |
| kith.com | 200 | Yes | Cloudflare | 2 | Google Workspace | none | 65 | 42 | 93 | Shopify default (5.6KB) | 0 |
| stevemadden.com | 200 | Yes | Cloudflare | 9 | Microsoft 365 | quarantine | 65 | 60 | 93 | Shopify default (5.7KB) | 0 |
| fashionnova.com | 200 | Yes | Cloudflare | 11 | Google Workspace | quarantine | 65 | 34 | 95 | Custom (5.4KB, 58 links) | 0 |
| peakdesign.com | 200 | Yes | Cloudflare | 16 | Google Workspace | reject | 65 | 61 | 85 | No | 0 |
| nomadgoods.com | 200 | Yes | Cloudflare | 8 | Google Workspace | quarantine | 40 | 31 | 100 | Custom (103.6KB, 461 links) | 0 |
| snocks.com | 200 | Yes | Cloudflare | 11 | Google Workspace | reject | 80 | 32 | 93 | Shopify default (5.6KB) | 0 |
| waterdrop.com | 200 | Yes | Cloudflare | 10 | Google Workspace | quarantine | 80 | 59 | 93 | Shopify default (5.6KB) | 0 |
| air-up.com | 429 | Yes (DNS) | Vercel | 12 | Google Workspace | quarantine | n/a (WAF) | 85 | 20 | No | 0 |
| yfood.eu | 0 | No | - | 8 | Microsoft 365 | reject | n/a (timeout) | - | 0 | No | 0 |
| purelei.com | 200 | Yes | Cloudflare | 9 | Google Workspace | none | 65 | 59 | 93 | Shopify default (5.6KB) | 0 |
| kapten-son.com | 200 | No | Cloudflare | 12 | Microsoft 365 | quarantine | 25 | 68 | 85 | No | 0 |
| emma-sleep.com | 200 | Yes | Cloudflare | 13 | Microsoft 365 | quarantine | 80 | 49 | 93 | Shopify default (5.7KB) | 0 |
| on.com | 200 | Yes (DNS) | Cloudflare | 6 | Google Workspace | none | 80 | 57 | 85 | Custom (0.8KB, 5 links) | 0 |
| canyon.com | 200 | No | Cloudflare | 9 | Microsoft 365 | quarantine | 40 | 41 | 85 | No | 0 |
| rituals.com | 200 | No | - | 13 | Mimecast | quarantine | 85 | 67 | 90 | Custom (7.4KB, 52 links) | 0 |

---

## Methodology, Scoring & Honest Limitations

- **Snapshot Date:** December 24, 2026 (live builds `klonker/ai-readiness-auditor@1.0.14` and `klonker/domain-stack-profiler@1.0.13`). Edge WAF rules, TLS renewal dates, and sitemap URLs change over time.
- **Sample Selection:** Hand-picked cohort of 50 prominent global & European DTC brands (heavily Shopify-weighted); results reflect DTC storefront norms rather than the web at large.
- **No Headless Browsers:** All HTTP checks used plain HTTP/HTTPS requests. Sites returning `403`/`429` at the edge WAF cannot expose HTML themes or security headers to unauthenticated raw-HTTP fetchers (and are excluded from the `SecHdr` denominator and marked `unknown_fetch_blocked` for `robots.txt` when `robots.txt` is also blocked).
- **AI-Readiness Score Summary:** Evaluates homepage reachability, `robots.txt` AI crawler access, `/llms.txt` quality (Shopify platform defaults are flagged and scored lower than custom-authored files), XML sitemap discovery (note: `liquid-iv.com` scored `100/100` because 4 XML sitemap files were discovered even though `0` child URLs were sampled), canonical presence, and sampled broken URLs.
- **CSV Column Notes (`r/TechSEO` Clarity):**
  - `partially_disallowed` (`38/50` stores) reflects standard e-commerce `robots.txt` disallows on `/cart`, `/checkout`, `/account`, etc., not root-level product page blocks.
  - `broken_404_5xx_count` counts **strictly verified HTTP `404`/`410`/`5xx` pages only**, whereas the Actor's raw `issues` flag (`BROKEN_URLS_DETECTED`) also triggers when sampled URLs return `403` WAF blocks or network timeouts.
  - `ridge.com` returned `403` during the stack-profiler pass while allowing the AI-readiness pass (`88/100`), reflecting real-world Cloudflare edge challenge variance across separate requests.
- **Exact Apify Cost Breakdown (for 50 domains):**
  - **Without sitemap URL sampling (`maxSitemapUrlsToSample: 0`):** `50 × ($0.006 + $0.005)` = **`~$0.55` Free tier** (`~$0.32` Gold+).
  - **With 5 sampled sitemap URLs per domain (`maxSitemapUrlsToSample: 5`):** adds up to `5 × $0.0015` per reachable domain = **`~$0.90` Free tier** (`~$0.50` Gold+).
  - `ai-readiness-auditor` bills `$0` on HTTP timeouts (like `yfood.eu`) and WAF blocks (`401`/`403`/`429`/`503`), whereas `domain-stack-profiler` bills whenever DNS/RDAP enrichment succeeds (as on `yfood.eu`, which returned 8 DNS-TXT SaaS signals + DMARC) and bills `$0` only when HTTP, DNS, and RDAP all fail.
- **Zero Contact PII:** Zero personal emails, phone numbers, WHOIS/RDAP registrant contacts, or DMARC `rua`/`ruf` addresses were collected or stored.

---

## Run This Audit on Your Own Domains

- **Free 19-node n8n Cloud Workflow (parallel enrichment + AI audit, 0 `$env` vars):** [b2b-domain-qualification-ai-readiness-pipeline.json](../../templates/n8n/b2b-domain-qualification-ai-readiness-pipeline.json)
- **Single-URL Apify MCP Gateway (Claude Code / Cursor):**
  `https://mcp.apify.com/?tools=klonker/ai-readiness-auditor,klonker/domain-stack-profiler`
- **Direct Standby REST Endpoints:**
  - `POST https://klonker--ai-readiness-auditor.apify.actor/api/run`
  - `POST https://klonker--domain-stack-profiler.apify.actor/api/run`
