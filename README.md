<p align="center">
  <img src="assets/icons/klonker-brand.png" alt="Klonker Data Tools" width="96" height="96" />
</p>

# Klonker Data Tools — Hosted Standby MCP Servers & n8n Templates

Official public MCP manifests (`server.json`), Claude/Cursor configs, a zero-dependency Node CLI (`examples/klonker-cli.mjs`), SDK examples, 10 ready-to-import **n8n Cloud & self-hosted templates**, and open raw-HTTP benchmark studies for **Klonker Data Tools** — 5 lightweight, pure-HTTP data tools hosted on **Apify Standby MCP** (256 MB containers, zero headless browsers, zero proxies).

> **Repo transparency:** This repository contains the open manifests, client configs, n8n workflow JSONs, SDK examples, and public datasets. The hosted Actor runtimes themselves run on Apify Cloud (closed-source SaaS infrastructure).

---

## Live MCP Tools & Transparent Pricing

All 5 servers run on Apify's **Pay-Per-Event (PPE)** model and work on Apify's **Free Plan (`$5/month` free credits, no credit card required)** — enough for roughly **370 to 2,500 free lookups every month** (`~370` on AI-Readiness at the default 5 sampled URLs/domain, `~830` with `maxSitemapUrlsToSample: 0`, up to `~2,500` on RDAP).

| Icon | Tool & MCP Name | What It Saves You | Free Tier Price | Gold+ Tier Price\* | Direct Standby `/mcp` & Store |
|---|---|---|---|---|---|
| <img src="assets/icons/ai-readiness-auditor.png" width="28" /> | **AI-Readiness & Technical SEO Auditor**<br>`audit_domain_ai_readiness` | `robots.txt` for 12 AI bots, `/llms.txt` (flags Shopify defaults + `/docs/llms.txt` fallback), streaming `.xml.gz` sitemaps (`0–50` URLs/domain via balanced `spread` sampling + up to `100` `detailUrls`), broken links & HTML5 canonicals | `$0.006` / domain<br>+ `$0.0015` / sampled URL | `$0.0035` / domain<br>+ `$0.0008` / sampled URL | [Apify Store](https://apify.com/klonker/ai-readiness-auditor)<br>`https://klonker--ai-readiness-auditor.apify.actor/mcp` |
| <img src="assets/icons/domain-stack-profiler.png" width="28" /> | **Domain Tech-Stack, Ad Pixels & DNS/SSL Profiler**<br>`profile_domain_tech_stack` | CMS/Shopify theme, Meta/Google/TikTok/LinkedIn ad pixels, Klaviyo/HubSpot/Stripe, DNS-TXT SaaS signals (even on 403/429 WAF sites), SPF/DMARC, TLS expiry & RDAP | `$0.005` / domain | `$0.0028` / domain | [Apify Store](https://apify.com/klonker/domain-stack-profiler)<br>`https://klonker--domain-stack-profiler.apify.actor/mcp` |
| <img src="assets/icons/gov-filings-gateway.png" width="28" /> | **EU TED, SEC EDGAR & USASpending Gov Gateway**<br>`query_public_procurement_and_filings` | Normalizes EU TED v3 tenders, SEC EDGAR filings, USASpending awards + optional BYOK SAM.gov into one unified JSON schema | `$0.0045` / record | `$0.0025` / record | [Apify Store](https://apify.com/klonker/gov-filings-gateway)<br>`https://klonker--gov-filings-gateway.apify.actor/mcp` |
| <img src="assets/icons/domain-availability-rdap.png" width="28" /> | **Bulk Domain Availability & RDAP/DNS Checker**<br>`check_domain_availability_rdap` | `baseNames × tlds` expansion via cached IANA RDAP (~1,205 TLDs) + DNS fallback + expiry watchlists (up to 100 checks/call) | `$0.002` / domain | `$0.0015` / domain | [Apify Store](https://apify.com/klonker/domain-availability-rdap)<br>`https://klonker--domain-availability-rdap.apify.actor/mcp` |
| <img src="assets/icons/open-research-papers-mcp.png" width="28" /> | **Open Research Papers MCP**<br>`search_open_research_papers` | Queries & DOI-deduplicates OpenAlex, Crossref, arXiv & Europe PMC / PubMed (`europe_pmc`) into one feed (up to 100 papers/call) | `$0.003` / paper | `$0.0015` / paper | [Apify Store](https://apify.com/klonker/open-research-papers-mcp)<br>`https://klonker--open-research-papers-mcp.apify.actor/mcp` |

*\*Apify automatically applies tiered discounts based on your Apify subscription plan (`Free` -> `Bronze` -> `Silver` -> `Gold / Platinum / Diamond`). Standard batch runs add Apify's one-time `$0.00005` actor-start fee; target network failures, empty results, and `unknown` domain checks are billed `$0`.*

---

## Example Prompt & Real JSON Output

**Prompt in Claude Code / Cursor:**
> *"Profile `casper.com` for CMS, Shopify theme, ad pixels, DNS-TXT verified SaaS tools, SPF/DMARC, TLS expiry, and RDAP expiry."*

**Compact live output (`profile_domain_tech_stack`):**
```json
{
  "domain": "casper.com",
  "http": { "reachable": true, "status": 200, "securityHeaders": { "score": 80 } },
  "cms": "Shopify",
  "cdn": "Cloudflare",
  "shopify": { "isShopify": true, "themeName": "Release-26-47-121726-1187" },
  "technologies": [
    { "name": "Shopify", "category": "ecommerce" },
    { "name": "Attentive", "category": "marketing" },
    { "name": "Yotpo", "category": "marketing" },
    { "name": "Shop Pay", "category": "payments" }
  ],
  "dns": {
    "mailProvider": "Google Workspace",
    "spf": { "policy": "soft_fail" },
    "dmarc": { "policy": "reject" },
    "emailSecurityScore": 90,
    "verifiedServices": ["1Password", "Anthropic", "Atlassian", "DocuSign", "Google", "Meta", "Pinterest", "Salesforce", "Shopify"]
  },
  "tls": { "authorized": true, "daysUntilExpiry": 70, "issuerOrganization": "Let's Encrypt" },
  "rdap": { "available": true, "registrar": "NameCheap, Inc.", "expiresDate": "2027-07-08T00:00:00Z" }
}
```

---

## Quick Connect (2-Minute Setup)

1. Get a free Apify API token (**`$5/month` free credits**) at [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations).
2. Each of the 5 servers exposes **exactly 1 focused tool** — pick the integration mode that best fits your context budget:

### Option A — Single-Tool `/mcp` Endpoints or Zero-Dependency CLI (Minimal Token Overhead)

For **Claude Code** or **Cursor** sessions where you want zero extra tool-schema tokens in your prompt:

- **Zero-Dependency CLI (`0` MCP schema tokens, Node 18+, auto-chunks `>50` / `>100` domains)** — see [examples/klonker-cli.mjs](examples/klonker-cli.mjs):

```bash
export APIFY_TOKEN="apify_api_..."
node examples/klonker-cli.mjs audit docs.apify.com --sample 0
node examples/klonker-cli.mjs stack casper.com allbirds.com
node examples/klonker-cli.mjs rdap mybrand --tlds com,io,ai,de,dev
```

- **Attach only the 1–2 individual `/mcp` servers you need** — copy single entries from [examples/cursor-mcp.json](examples/cursor-mcp.json) (e.g., `https://klonker--domain-stack-profiler.apify.actor/mcp`).

### Option B — Single Apify Global MCP Gateway (All 5 Tools in 1 Entry)

**Claude Code 1-Command CLI (OAuth or Bearer Token):**

```bash
claude mcp add --transport http klonker "https://mcp.apify.com/?tools=klonker/ai-readiness-auditor,klonker/domain-stack-profiler,klonker/gov-filings-gateway,klonker/domain-availability-rdap,klonker/open-research-papers-mcp"
```

Then run `/mcp` inside Claude Code -> **Authenticate** to sign in with Apify OAuth (no manual token copy needed), or pass `--header "Authorization: Bearer <YOUR_APIFY_TOKEN>"`.

**Config JSON — Works in Claude Code (`.mcp.json`) & Cursor (`.cursor/mcp.json`)** — see [examples/apify-global-mcp.json](examples/apify-global-mcp.json):

```json
{
  "mcpServers": {
    "klonker-apify-gateway": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=klonker/ai-readiness-auditor,klonker/domain-stack-profiler,klonker/gov-filings-gateway,klonker/domain-availability-rdap,klonker/open-research-papers-mcp",
      "headers": {
        "Authorization": "Bearer <YOUR_APIFY_TOKEN>"
      }
    }
  }
}
```

### Option C — Claude Desktop (`mcp-remote` Bridge for Local `claude_desktop_config.json`)

Local `claude_desktop_config.json` files require a `stdio` command (`mcp-remote` bridges to Streamable HTTP with headers; native HTTP URLs are only supported via Claude's web Connectors UI) — see [examples/claude-desktop.json](examples/claude-desktop.json):

```json
{
  "mcpServers": {
    "klonker-apify-gateway": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://mcp.apify.com/?tools=klonker/ai-readiness-auditor,klonker/domain-stack-profiler,klonker/gov-filings-gateway,klonker/domain-availability-rdap,klonker/open-research-papers-mcp",
        "--header",
        "Authorization: Bearer <YOUR_APIFY_TOKEN>"
      ]
    }
  }
}
```

---

## Budget & Spend Protection

- **SDK / REST Batch Runs (`maxTotalChargeUsd`):** Pass `{ maxTotalChargeUsd: 0.50 }` (TS), `max_total_charge_usd=Decimal("0.50")` (Python), or `?maxTotalChargeUsd=0.50` on Apify's Run-Sync API (minimum `$0.05`). Apify stops cleanly if the cap is reached.
- **Standby `/mcp` & `/api/run` Loops:** Standby calls do not accept a per-HTTP-request `maxTotalChargeUsd` query parameter. To protect autonomous agent loops, pair small batch limits with an account-wide monthly spending limit in *Apify Console -> Billing -> Limits*.

---

## Open Data Studies

- **[50 Top Global & European DTC E-Commerce Brands Audit (Dec 2026)](studies/2026-12-dtc-ecommerce-50-audit/README.md)** — Raw-HTTP AI-Readiness, Shopify auto-generated vs. custom `/llms.txt`, ad pixels, DNS-TXT SaaS signals, DMARC/SPF, TLS & broken sitemap URLs audited without a headless browser ([CSV dataset](studies/2026-12-dtc-ecommerce-50-audit/ecommerce-50-audit-2026-12.csv)).

---

## Ready-to-Import n8n Workflow Templates (n8n Cloud & Self-Hosted)

Zero `$env` variables — all **10 templates** (1 end-to-end Google Sheets + Slack + OpenAI bulk pipeline + 4 lightweight multi-track / bulk core pipelines + 5 single-actor starters) use native n8n credentials (`httpBearerAuth`, OAuth2), graceful `onError: continueRegularOutput` handling, and `240s` / `timeoutMs: 8000` batch hardening:

- **End-to-End Bulk B2B Enrichment Pipeline (Google Sheets + Slack + OpenAI — 50-Domain Loop):** [templates/n8n/bulk-b2b-domain-enrichment-sheets-slack-openai.json](templates/n8n/bulk-b2b-domain-enrichment-sheets-slack-openai.json) — Reads `status = pending` leads from Google Sheets, auto-chunks into 50-domain Apify Standby batches via `SplitInBatches`, upserts every batch incrementally back to Google Sheets, drafts optional strictly Non-PII B2B technical audit notes via OpenAI (`gpt-4o-mini`, with deterministic fallback), and posts Hot-Lead alerts + an Executive Run Summary to Slack
- **Flagship Pipeline #1 (B2B Qualification + AI-Readiness — up to 50 domains/run):** [templates/n8n/b2b-domain-qualification-ai-readiness-pipeline.json](templates/n8n/b2b-domain-qualification-ai-readiness-pipeline.json) — Parallel B2B Domain Qualification (Tech-Stack, Ad Pixels, DNS-TXT SaaS, DMARC/SSL + AI-Readiness ICP Scoring, 3-Way Priority Routing & Executive Digest)
- **Bulk CRM Pipeline (500 to 10,000+ Leads — Auto-Chunking 50-Domain Loop):** [templates/n8n/bulk-crm-domain-enrichment-50-batch-loop.json](templates/n8n/bulk-crm-domain-enrichment-50-batch-loop.json) — Accepts any Google Sheets / HubSpot / Airtable / CSV lead list, auto-chunks into 50-domain API batches via `SplitInBatches`, writes flat CRM rows incrementally after every batch, and compiles one final rollup summary
- **Flagship Pipeline #2 (Gov Procurement & SEC Filings Radar):** [templates/n8n/gov-procurement-sec-filings-radar.json](templates/n8n/gov-procurement-sec-filings-radar.json) — Dual-track EU TED + USASpending + SEC EDGAR Radar with CPV noise filtering, 3-day rolling window, top-5 urgent alerts & executive digest
- **Flagship Pipeline #3 (AI & Biotech Open Research Radar):** [templates/n8n/weekly-ai-biotech-research-radar.json](templates/n8n/weekly-ai-biotech-research-radar.json) — Dual-track cross-source DOI deduplication across OpenAlex, Crossref, arXiv & Europe PMC with impact scoring & top-5 breakthrough alerts
1. [templates/n8n/ai-readiness-auditor-workflow.json](templates/n8n/ai-readiness-auditor-workflow.json) — Weekly AI-Readiness, `llms.txt` & Broken-Link SEO Monitor
2. [templates/n8n/domain-stack-profiler-workflow.json](templates/n8n/domain-stack-profiler-workflow.json) — Real-Time B2B Domain Tech-Stack, SPF/DMARC & SSL Enricher Webhook
3. [templates/n8n/gov-filings-gateway-workflow.json](templates/n8n/gov-filings-gateway-workflow.json) — Daily EU TED v3, SEC EDGAR & USASpending Digest (3-day rolling window)
4. [templates/n8n/domain-availability-rdap-workflow.json](templates/n8n/domain-availability-rdap-workflow.json) — Bulk Domain Availability & Expiring-Soon RDAP Webhook
5. [templates/n8n/open-research-papers-mcp-workflow.json](templates/n8n/open-research-papers-mcp-workflow.json) — Weekly Open Research Radar (OpenAlex, Crossref, arXiv & Europe PMC / PubMed)

See also:
- [examples/klonker-cli.mjs](examples/klonker-cli.mjs) — Zero-dependency Node 18+ CLI wrapper (`0` MCP schema tokens, auto-chunks large domain lists)
- [examples/make-http.md](examples/make-http.md) — Make.com HTTP module guide (timeout tips, Iterator array shape & spend-cap options)
- [examples/apify-client.ts](examples/apify-client.ts) — TypeScript SDK examples (with status checks & pagination)
- [examples/apify-client.py](examples/apify-client.py) — Python SDK examples (`apify-client` v2 & v3 compatible)

---

## Official MCP Registry & Glama Grade-A Listings

All 5 servers publish schema `2025-12-11` (`remotes[].type: "streamable-http"`) to the Official MCP Registry and are verified **Grade A (5/5)** on [Glama](https://glama.ai/mcp/servers) (where you can inspect each server's quality score, browse its tool schema, and test it via [Glama MCP Inspector](https://glama.ai/mcp/inspector)):

- [servers/ai-readiness-auditor/server.json](servers/ai-readiness-auditor/server.json) (`v1.0.24`) — <a href="https://glama.ai/mcp/connectors/io.github.Jueller/klonker-ai-readiness-auditor"><img src="https://glama.ai/mcp/connectors/io.github.Jueller/klonker-ai-readiness-auditor/badges/score.svg" width="110" height="20" alt="Glama MCP Score — Klonker AI-Readiness Auditor" /></a>
- [servers/domain-stack-profiler/server.json](servers/domain-stack-profiler/server.json) (`v1.0.21`) — <a href="https://glama.ai/mcp/connectors/io.github.Jueller/klonker-domain-stack-profiler"><img src="https://glama.ai/mcp/connectors/io.github.Jueller/klonker-domain-stack-profiler/badges/score.svg" width="110" height="20" alt="Glama MCP Score — Klonker Domain Stack Profiler" /></a>
- [servers/gov-filings-gateway/server.json](servers/gov-filings-gateway/server.json) (`v1.0.16`) — <a href="https://glama.ai/mcp/connectors/io.github.Jueller/klonker-gov-filings-gateway"><img src="https://glama.ai/mcp/connectors/io.github.Jueller/klonker-gov-filings-gateway/badges/score.svg" width="110" height="20" alt="Glama MCP Score — Klonker Gov Filings Gateway" /></a>
- [servers/domain-availability-rdap/server.json](servers/domain-availability-rdap/server.json) (`v1.0.12`) — <a href="https://glama.ai/mcp/connectors/io.github.Jueller/klonker-domain-availability-rdap"><img src="https://glama.ai/mcp/connectors/io.github.Jueller/klonker-domain-availability-rdap/badges/score.svg" width="110" height="20" alt="Glama MCP Score — Klonker Domain Availability RDAP" /></a>
- [servers/open-research-papers-mcp/server.json](servers/open-research-papers-mcp/server.json) (`v1.0.16`) — <a href="https://glama.ai/mcp/connectors/io.github.Jueller/klonker-open-research-papers-mcp"><img src="https://glama.ai/mcp/connectors/io.github.Jueller/klonker-open-research-papers-mcp/badges/score.svg" width="110" height="20" alt="Glama MCP Score — Klonker Open Research Papers MCP" /></a>

---

## Privacy, Crawling Hygiene & Hosting

- **Zero Contact PII:** No personal emails, phone numbers, street addresses, WHOIS/RDAP registrant vCards, DMARC `rua`/`ruf` mailboxes, or procurement officer contacts are emitted. *(Note: `open-research-papers-mcp` returns public bibliographic author credits `authors[]` from scientific APIs, with zero contact details.)*
- **`robots.txt` Opt-Outs:** Honors machine-readable `robots.txt` directives (RFC 9309 / § 44b UrhG TDM opt-outs) using linear-time wildcard matching.
- **Public Endpoints & SSRF Guards:** Queries public web/DNS/RDAP and official open-data APIs only; blocks private/RFC1918/metadata IPs on every redirect hop.
- **Platform Hosting & DPA:** All Actors execute on **Apify Cloud** (`apify.com`). Data processing agreements (DPA), retention settings, and platform security controls are governed by [Apify's Trust & Privacy documentation](https://apify.com/privacy-policy). Klonker Data Tools maintains zero external databases outside your own Apify account runs.
