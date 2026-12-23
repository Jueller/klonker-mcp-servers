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
