# Make.com HTTP Module Setup Guide

All 5 Klonker Actors work in Make.com using the standard **HTTP -> Make a request** module (no custom app install required).

## Quick Module Settings

1. **Get a free Apify API token** ($5/month free credits) at [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations). Store it in a Make variable/keychain instead of hardcoding it across scenarios.
2. **Method:** `POST`
3. **Headers:**
   - `Authorization`: `Bearer <YOUR_APIFY_TOKEN>`
   - `Content-Type`: `application/json`
4. **Body type:** `Raw` -> Content type: `JSON (application/json)`
5. **Parse response:** `Yes`
6. **Timeout & Batch Size (Important for Make.com!):**
   - Make.com's default HTTP module timeout is **40 seconds** (expand *Show advanced settings -> Timeout* up to `300` seconds if needed).
   - Keep Standby `/api/run` batches to **1–10 domains per request** so every call completes well under Make's 40s window.
7. **Iterating over results:**
   - Standby `/api/run` returns a JSON envelope whose array field depends on the Actor — pass `{{data.results}}` for **AI-Readiness Auditor**, **Domain Stack Profiler**, and **Bulk Domain Availability & RDAP**, `{{data.records}}` for **Gov Filings Gateway**, and `{{data.papers}}` for **Open Research Papers MCP** into Make's **Flow Control -> Iterator** module.
   - Standard Apify Run-Sync (`.../run-sync-get-dataset-items`) returns a top-level JSON array `[ { ... }, { ... } ]` directly (pass `{{data}}` into the Iterator).

### Example Standby `/api/run` Response Shape (for Make Iterator)

```json
{
  "results": [
    {
      "domain": "cloudflare.com",
      "http": { "reachable": true, "status": 200, "securityHeaders": { "score": 80 } },
      "cms": null,
      "cdn": "Cloudflare",
      "technologies": [{ "name": "Cloudflare", "category": "cdn" }],
      "dns": {
        "mailProvider": "Google Workspace",
        "spf": { "policy": "soft_fail" },
        "dmarc": { "policy": "reject" },
        "emailSecurityScore": 90,
        "verifiedServices": ["Google", "Atlassian"]
      },
      "tls": { "daysUntilExpiry": 62, "authorized": true }
    }
  ],
  "errors": [],
  "billing": { "domainsCharged": 1, "chargeLimitReached": false }
}
```

### Hard Per-Run Spend-Cap (`maxTotalChargeUsd`)

- **Option A — Apify Run-Sync API (Hard Per-Run USD Cap):**
  Use `POST https://api.apify.com/v2/acts/klonker~domain-stack-profiler/run-sync-get-dataset-items?maxTotalChargeUsd=0.50` (minimum `$0.05`) with the exact same JSON body below. If the cap is reached mid-batch, Apify stops cleanly and returns the partial dataset array without overcharging.
- **Option B — Standby `/api/run` (Sub-Second Latency):**
  Use the Standby URLs below, keep batch sizes bounded (`1–10` items), and set a monthly spending cap in *Apify Console -> Billing -> Limits*.

---

## 1. AI-Readiness Auditor

- **URL:** `https://klonker--ai-readiness-auditor.apify.actor/api/run`
- **Cost tip:** `maxSitemapUrlsToSample: 5` (default) samples up to 5 sitemap URLs per domain (`$0.0015` Free each). Set to `0` for root + `robots.txt` + `llms.txt` + sitemap index only.

```json
{
  "domains": ["docs.apify.com"],
  "maxSitemapUrlsToSample": 5,
  "maxChildSitemaps": 5
}
```

## 2. Domain Stack Profiler

- **URL:** `https://klonker--domain-stack-profiler.apify.actor/api/run`

```json
{
  "domains": ["cloudflare.com", "allbirds.com"],
  "includeRdap": true,
  "includeTls": true
}
```

## 3. Gov Filings Gateway

- **URL:** `https://klonker--gov-filings-gateway.apify.actor/api/run`

```json
{
  "sources": ["eu_ted", "sec_edgar", "usaspending"],
  "keyword": "software",
  "buyerCountries": ["DEU"],
  "secCiksOrTickers": ["AAPL"],
  "limitPerSource": 5
}
```

## 4. Bulk Domain Availability & RDAP Checker

- **URL:** `https://klonker--domain-availability-rdap.apify.actor/api/run`

```json
{
  "baseNames": ["klonker-demo-brand"],
  "tlds": ["com", "io", "ai", "de", "dev"],
  "maxChecks": 10
}
```

## 5. Open Research Papers MCP

- **URL:** `https://klonker--open-research-papers-mcp.apify.actor/api/run`
- **Note:** Use `"europe_pmc"` for Europe PMC / PubMed.

```json
{
  "query": "retrieval augmented generation",
  "sources": ["openalex", "crossref", "arxiv", "europe_pmc"],
  "yearFrom": 2023,
  "limitPerSource": 5
}
```

---

## Error Handling in Make.com

Add an **Error Handler** (`Resume` or `Ignore`) on the HTTP module for transient `429`/`5xx` or timeout errors. On `401` check your `Bearer` token; on `402` check your Apify monthly credit limit. Unreachable target domains return `$0` billed inside `errors[]` (or `reachable: false`).
