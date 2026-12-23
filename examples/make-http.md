# Make.com HTTP Module Examples

Use Make's **HTTP -> Make a request** module with **Parse response = Yes**, method **POST**, and header `Authorization: Bearer <YOUR_APIFY_TOKEN>`.

## 1. AI-Readiness Auditor

- **URL:** `https://klonker--ai-readiness-auditor.apify.actor/api/run`
- **Body type:** Raw (`application/json`)

```json
{
  "domains": ["docs.apify.com"],
  "maxSitemapUrlsToSample": 5,
  "maxChildSitemaps": 5
}
```

## 2. Domain Stack Profiler

- **URL:** `https://klonker--domain-stack-profiler.apify.actor/api/run`
- **Body type:** Raw (`application/json`)

```json
{
  "domains": ["cloudflare.com", "example.com"],
  "includeRdap": true,
  "includeTls": true
}
```

## 3. Gov Filings Gateway

- **URL:** `https://klonker--gov-filings-gateway.apify.actor/api/run`
- **Body type:** Raw (`application/json`)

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
- **Body type:** Raw (`application/json`)

```json
{
  "baseNames": ["klonker-demo-brand"],
  "tlds": ["com", "io", "ai", "de", "dev"],
  "maxChecks": 10
}
```

## 5. Open Research Papers MCP

- **URL:** `https://klonker--open-research-papers-mcp.apify.actor/api/run`
- **Body type:** Raw (`application/json`)

```json
{
  "query": "retrieval augmented generation",
  "sources": ["openalex", "crossref", "arxiv", "europe_pmc"],
  "yearFrom": 2023,
  "limitPerSource": 5
}
```
