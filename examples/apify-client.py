import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

# 1. AI-Readiness Auditor
audit_run = client.actor("klonker/ai-readiness-auditor").call(
    run_input={"domains": ["docs.apify.com"], "maxSitemapUrlsToSample": 5}
)
print("Audit:", client.dataset(audit_run["defaultDatasetId"]).list_items().items)

# 2. Domain Stack Profiler
profile_run = client.actor("klonker/domain-stack-profiler").call(
    run_input={"domains": ["cloudflare.com"], "includeRdap": True, "includeTls": True}
)
print("Profile:", client.dataset(profile_run["defaultDatasetId"]).list_items().items)

# 3. Gov Filings Gateway
gov_run = client.actor("klonker/gov-filings-gateway").call(
    run_input={
        "sources": ["eu_ted", "sec_edgar", "usaspending"],
        "keyword": "software",
        "buyerCountries": ["DEU"],
        "secCiksOrTickers": ["AAPL"],
        "limitPerSource": 5,
    }
)
print("Gov Records:", client.dataset(gov_run["defaultDatasetId"]).list_items().items)

# 4. Bulk Domain Availability & RDAP Checker
rdap_run = client.actor("klonker/domain-availability-rdap").call(
    run_input={
        "baseNames": ["klonker-demo-brand"],
        "tlds": ["com", "io", "ai", "de", "dev"],
        "maxChecks": 10,
    }
)
print("Availability:", client.dataset(rdap_run["defaultDatasetId"]).list_items().items)

# 5. Open Research Papers MCP
papers_run = client.actor("klonker/open-research-papers-mcp").call(
    run_input={
        "query": "retrieval augmented generation",
        "sources": ["openalex", "crossref", "arxiv", "europe_pmc"],
        "yearFrom": 2023,
        "limitPerSource": 5,
    }
)
print("Papers:", client.dataset(papers_run["defaultDatasetId"]).list_items().items)
