"""Production-ready Python SDK examples for all 5 Klonker Data Tools Actors.

Install: pip install apify-client
Set env: export APIFY_TOKEN="apify_api_..."  (PowerShell: $env:APIFY_TOKEN="...")
Get free token ($5/month free credits): https://console.apify.com/settings/integrations
"""

from decimal import Decimal
import os
import sys
from apify_client import ApifyClient

TOKEN = os.environ.get("APIFY_TOKEN")
if not TOKEN:
    sys.exit("Missing APIFY_TOKEN env var. Get a free token at https://console.apify.com/settings/integrations")

client = ApifyClient(TOKEN)
# Optional hard per-run USD spend-cap (minimum $0.05 on all Klonker Actors; Decimal works in apify-client v2 & v3)
MAX_CHARGE_USD = Decimal("0.50")


def run_actor_items(actor_id: str, run_input: dict, max_charge_usd: Decimal = MAX_CHARGE_USD) -> list[dict]:
    """Call an Apify Actor with spend-cap + timeout, verify SUCCEEDED status, and return all dataset items."""
    run = client.actor(actor_id).call(
        run_input=run_input,
        max_total_charge_usd=max_charge_usd,
        timeout_secs=120,
    )
    if not run:
        raise RuntimeError(f"Actor {actor_id} returned an empty run object")

    # Supports both apify-client v2 (dict) and v3 (Pydantic model)
    status = run.get("status") if isinstance(run, dict) else getattr(run, "status", None)
    dataset_id = run.get("defaultDatasetId") if isinstance(run, dict) else getattr(run, "default_dataset_id", None)

    if status != "SUCCEEDED":
        raise RuntimeError(f"Actor {actor_id} finished with status={status!r} (check spend-cap or run log)")
    if not dataset_id:
        return []

    return list(client.dataset(dataset_id).iterate_items())


if __name__ == "__main__":
    # 1. AI-Readiness & Technical SEO Auditor
    print("Audit:", run_actor_items(
        "klonker/ai-readiness-auditor",
        {"domains": ["docs.apify.com"], "maxSitemapUrlsToSample": 5},
    ))

    # 2. Domain Tech-Stack, Ad Pixels, DNS/DMARC & SSL Profiler
    print("Profile:", run_actor_items(
        "klonker/domain-stack-profiler",
        {"domains": ["cloudflare.com"], "includeRdap": True, "includeTls": True},
    ))

    # 3. Gov Filings Gateway (EU TED v3, SEC EDGAR, USASpending + optional BYOK SAM.gov)
    print("Gov Records:", run_actor_items(
        "klonker/gov-filings-gateway",
        {
            "sources": ["eu_ted", "sec_edgar", "usaspending"],
            "keyword": "software",
            "buyerCountries": ["DEU"],
            "secCiksOrTickers": ["AAPL"],
            "limitPerSource": 5,
        },
    ))

    # 4. Bulk Domain Availability & RDAP Checker (~1,205 TLDs)
    print("Availability:", run_actor_items(
        "klonker/domain-availability-rdap",
        {
            "baseNames": ["klonker-demo-brand"],
            "tlds": ["com", "io", "ai", "de", "dev"],
            "maxChecks": 10,
        },
    ))

    # 5. Open Research Papers MCP (OpenAlex, Crossref, arXiv & Europe PMC / PubMed -> slug "europe_pmc")
    print("Papers:", run_actor_items(
        "klonker/open-research-papers-mcp",
        {
            "query": "retrieval augmented generation",
            "sources": ["openalex", "crossref", "arxiv", "europe_pmc"],
            "yearFrom": 2023,
            "limitPerSource": 5,
        },
    ))
