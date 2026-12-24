/**
 * Production-ready TypeScript / ESM SDK examples for all 5 Klonker Data Tools Actors.
 *
 * Install: npm install apify-client
 * Set env: export APIFY_TOKEN="apify_api_..."  (PowerShell: $env:APIFY_TOKEN="...")
 * Get free token ($5/month free credits): https://console.apify.com/settings/integrations
 */
import { ApifyClient } from 'apify-client';

const token = process.env.APIFY_TOKEN;
if (!token) {
    throw new Error('Missing APIFY_TOKEN env var. Get a free token at https://console.apify.com/settings/integrations');
}

const client = new ApifyClient({ token });
// Optional hard per-run USD spend-cap (minimum $0.05 on all Klonker Actors)
const DEFAULT_RUN_OPTS = { maxTotalChargeUsd: 0.50, timeout: 120 };

async function runActorItems<T = Record<string, unknown>>(
    actorId: string,
    input: Record<string, unknown>,
): Promise<T[]> {
    const run = await client.actor(actorId).call(input, DEFAULT_RUN_OPTS);
    if (run.status !== 'SUCCEEDED') {
        throw new Error(`Actor ${actorId} finished with status=${run.status} (check spend-cap or run log)`);
    }
    if (!run.defaultDatasetId) return [];

    // Paginate cleanly across the dataset so larger batches are never silently truncated
    const allItems: T[] = [];
    let offset = 0;
    const limit = 1000;
    while (true) {
        const page = await client.dataset(run.defaultDatasetId).listItems({ offset, limit });
        allItems.push(...(page.items as T[]));
        if (page.items.length < limit) break;
        offset += page.items.length;
    }
    return allItems;
}

async function main() {
    // 1. AI-Readiness & Technical SEO Auditor
    console.log('Audit:', await runActorItems('klonker/ai-readiness-auditor', {
        domains: ['docs.apify.com'],
        maxSitemapUrlsToSample: 5,
    }));

    // 2. Domain Tech-Stack, Ad Pixels, DNS/DMARC & SSL Profiler
    console.log('Profile:', await runActorItems('klonker/domain-stack-profiler', {
        domains: ['cloudflare.com'],
        includeRdap: true,
        includeTls: true,
    }));

    // 3. Gov Filings Gateway (EU TED v3, SEC EDGAR, USASpending + optional BYOK SAM.gov)
    console.log('Gov Records:', await runActorItems('klonker/gov-filings-gateway', {
        sources: ['eu_ted', 'sec_edgar', 'usaspending'],
        keyword: 'software',
        buyerCountries: ['DEU'],
        secCiksOrTickers: ['AAPL'],
        limitPerSource: 5,
    }));

    // 4. Bulk Domain Availability & RDAP Checker (~1,205 TLDs)
    console.log('Availability:', await runActorItems('klonker/domain-availability-rdap', {
        baseNames: ['klonker-demo-brand'],
        tlds: ['com', 'io', 'ai', 'de', 'dev'],
        maxChecks: 10,
    }));

    // 5. Open Research Papers MCP (OpenAlex, Crossref, arXiv & Europe PMC / PubMed -> slug "europe_pmc")
    console.log('Papers:', await runActorItems('klonker/open-research-papers-mcp', {
        query: 'retrieval augmented generation',
        sources: ['openalex', 'crossref', 'arxiv', 'europe_pmc'],
        yearFrom: 2023,
        limitPerSource: 5,
    }));
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
