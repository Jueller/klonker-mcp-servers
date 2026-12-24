<p align="center">
  <img src="assets/icons/klonker-brand.png" alt="Klonker Data Tools" width="96" height="96" />
</p>

# Klonker Data Tools — Hosted Standby MCP Servers & n8n Templates

Official public manifests (`server.json`), client connection guides, n8n workflow templates, and brand assets for **Klonker Data Tools** hosted **256 MB RAM Apify Standby MCP** servers.

All 5 servers are engineered for **sub-second latency**, **100% Non-PII / GDPR-clean outputs**, strict **`robots.txt` (§ 44b UrhG)** compliance, **public & official open-data endpoints only** (zero Google properties scraped), and **Pay-Per-Event ($0 on error)** pricing.

---

## Hosted Standby MCP Catalog (5 Live Servers)

| Icon | Server | MCP Tool | Direct Standby MCP Endpoint | Apify Global MCP Gateway | Apify Store |
|---|---|---|---|---|---|
| <img src="assets/icons/ai-readiness-auditor.png" width="32" /> | **AI-Readiness & Technical SEO Auditor** | `audit_domain_ai_readiness` | `https://klonker--ai-readiness-auditor.apify.actor/mcp` | `https://mcp.apify.com/?tools=klonker/ai-readiness-auditor` | [Open in Apify Store](https://apify.com/klonker/ai-readiness-auditor) |
| <img src="assets/icons/domain-stack-profiler.png" width="32" /> | **Domain Tech-Stack, DNS/RDAP & SSL Profiler** | `profile_domain_tech_stack` | `https://klonker--domain-stack-profiler.apify.actor/mcp` | `https://mcp.apify.com/?tools=klonker/domain-stack-profiler` | [Open in Apify Store](https://apify.com/klonker/domain-stack-profiler) |
| <img src="assets/icons/gov-filings-gateway.png" width="32" /> | **EU TED, SEC EDGAR & USASpending Gov Gateway** | `query_public_procurement_and_filings` | `https://klonker--gov-filings-gateway.apify.actor/mcp` | `https://mcp.apify.com/?tools=klonker/gov-filings-gateway` | [Open in Apify Store](https://apify.com/klonker/gov-filings-gateway) |
| <img src="assets/icons/domain-availability-rdap.png" width="32" /> | **Bulk Domain Availability & Non-PII RDAP/DNS Checker** | `check_domain_availability_rdap` | `https://klonker--domain-availability-rdap.apify.actor/mcp` | `https://mcp.apify.com/?tools=klonker/domain-availability-rdap` | [Open in Apify Store](https://apify.com/klonker/domain-availability-rdap) |
| <img src="assets/icons/open-research-papers-mcp.png" width="32" /> | **Open Research Papers MCP (OpenAlex, Crossref, arXiv & PubMed)** | `search_open_research_papers` | `https://klonker--open-research-papers-mcp.apify.actor/mcp` | `https://mcp.apify.com/?tools=klonker/open-research-papers-mcp` | [Open in Apify Store](https://apify.com/klonker/open-research-papers-mcp) |

---

## Quick Connect (Claude Desktop, Claude Code & Cursor)

### Option 1 — Direct Standby MCP (Dedicated Streamable HTTP Endpoints)

Add to your `claude_desktop_config.json`, `.mcp.json`, or `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "klonker-ai-readiness-auditor": {
      "url": "https://klonker--ai-readiness-auditor.apify.actor/mcp",
      "headers": { "Authorization": "Bearer <YOUR_APIFY_TOKEN>" }
    },
    "klonker-domain-stack-profiler": {
      "url": "https://klonker--domain-stack-profiler.apify.actor/mcp",
      "headers": { "Authorization": "Bearer <YOUR_APIFY_TOKEN>" }
    },
    "klonker-gov-filings-gateway": {
      "url": "https://klonker--gov-filings-gateway.apify.actor/mcp",
      "headers": { "Authorization": "Bearer <YOUR_APIFY_TOKEN>" }
    },
    "klonker-domain-availability-rdap": {
      "url": "https://klonker--domain-availability-rdap.apify.actor/mcp",
      "headers": { "Authorization": "Bearer <YOUR_APIFY_TOKEN>" }
    },
    "klonker-open-research-papers-mcp": {
      "url": "https://klonker--open-research-papers-mcp.apify.actor/mcp",
      "headers": { "Authorization": "Bearer <YOUR_APIFY_TOKEN>" }
    }
  }
}
```

### Option 2 — Apify Global MCP Gateway (Single Connection for All 5 Tools)

```json
{
  "mcpServers": {
    "klonker-apify-gateway": {
      "url": "https://mcp.apify.com/?tools=klonker/ai-readiness-auditor,klonker/domain-stack-profiler,klonker/gov-filings-gateway,klonker/domain-availability-rdap,klonker/open-research-papers-mcp",
      "headers": {
        "Authorization": "Bearer <YOUR_APIFY_TOKEN>"
      }
    }
  }
}
```

> Get a free Apify API token (includes **$5/month free platform credits**) at [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations).

---

## Open Data Studies

- **[50 Top Global & European DTC E-Commerce Brands Audit (Dec 23, 2026)](studies/2026-12-dtc-ecommerce-50-audit/README.md)** — Raw-HTTP AI-Readiness, Shopify auto-generated vs. custom `/llms.txt`, DMARC/SPF, TLS & broken sitemap URLs audited in 55.8s without a browser ([CSV dataset](studies/2026-12-dtc-ecommerce-50-audit/ecommerce-50-audit-2026-12.csv)).

---

## Ready-to-Import n8n Workflow Templates (n8n Cloud & Self-Hosted)

Zero `$env` variables — all 6 templates use native n8n **Bearer Auth (`httpBearerAuth`)** credentials, 60-second Standby timeouts, and graceful error handling:

- **Flagship Multi-Actor Pipeline:** [templates/n8n/b2b-domain-qualification-ai-readiness-pipeline.json](templates/n8n/b2b-domain-qualification-ai-readiness-pipeline.json) — Parallel B2B Domain Qualification, Tech-Stack/DMARC/SSL + AI-Readiness ICP Scoring, 3-Way Priority Routing & Executive Digest (combines Actors #1 & #2)
1. [templates/n8n/ai-readiness-auditor-workflow.json](templates/n8n/ai-readiness-auditor-workflow.json) — Weekly AI-Readiness, `llms.txt` & Broken-Link SEO Monitor with Severity Routing
2. [templates/n8n/domain-stack-profiler-workflow.json](templates/n8n/domain-stack-profiler-workflow.json) — Real-Time B2B Domain Tech-Stack, Shopify-Theme, DMARC & SSL Risk Enricher Webhook
3. [templates/n8n/gov-filings-gateway-workflow.json](templates/n8n/gov-filings-gateway-workflow.json) — Daily EU TED v3, SEC EDGAR & USASpending Procurement & Filings Digest
4. [templates/n8n/domain-availability-rdap-workflow.json](templates/n8n/domain-availability-rdap-workflow.json) — Bulk Domain Availability & Expiring-Soon RDAP Checker Webhook
5. [templates/n8n/open-research-papers-mcp-workflow.json](templates/n8n/open-research-papers-mcp-workflow.json) — Weekly Open Research Radar (OpenAlex, Crossref, arXiv & PubMed)

See also:
- [examples/make-http.md](examples/make-http.md) — Make.com HTTP module payloads
- [examples/apify-client.ts](examples/apify-client.ts) — TypeScript SDK examples
- [examples/apify-client.py](examples/apify-client.py) — Python SDK examples

---

## Official MCP Registry Manifests

Schema version `2025-12-11` (`remotes[].type: "streamable-http"`):

- [servers/ai-readiness-auditor/server.json](servers/ai-readiness-auditor/server.json)
- [servers/domain-stack-profiler/server.json](servers/domain-stack-profiler/server.json)
- [servers/gov-filings-gateway/server.json](servers/gov-filings-gateway/server.json)
- [servers/domain-availability-rdap/server.json](servers/domain-availability-rdap/server.json)
- [servers/open-research-papers-mcp/server.json](servers/open-research-papers-mcp/server.json)

---

## Compliance & Fair Billing Guarantees

- **100% Non-PII (GDPR / DSGVO Hygiene):** Zero personal emails, phone numbers, registrant vCards, or officer contact data ever leave any server.
- **RFC 9309 `robots.txt` (§ 44b UrhG):** Strict origin-level `robots.txt` enforcement.
- **Public Endpoints & SSRF Safe:** Queries public and official open-data endpoints only; private/RFC1918/metadata IPs blocked on every hop.
- **Zero-Waste Pay-Per-Event:** `$0` charged on unreachable targets, empty datasets, or validation errors.
- **Hard Spend-Cap (`maxTotalChargeUsd`):** Every Actor supports Apify's built-in `maxTotalChargeUsd` per-run USD ceiling (minimum `$0.05`) in Console UI, TypeScript/Python SDKs (`{ maxTotalChargeUsd: 0.50 }` / `max_total_charge_usd=0.50`), and Apify Run REST API (`?maxTotalChargeUsd=0.50`), stopping cleanly when reached without overcharging. For Standby `/api/run` & `/mcp`, pair batch-size limits with Apify Console monthly spending limits (*Billing → Limits*).
