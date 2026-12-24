import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
// Optional hard per-run USD spend-cap (minimum $0.05 on all Klonker Actors)
const runOpts = { maxTotalChargeUsd: 0.50 };

// 1. AI-Readiness Auditor
const auditRun = await client.actor('klonker/ai-readiness-auditor').call(
    {
        domains: ['docs.apify.com'],
        maxSitemapUrlsToSample: 5,
    },
    runOpts,
);
console.log('Audit:', await client.dataset(auditRun.defaultDatasetId).listItems());

// 2. Domain Stack Profiler
const profileRun = await client.actor('klonker/domain-stack-profiler').call(
    {
        domains: ['cloudflare.com'],
        includeRdap: true,
        includeTls: true,
    },
    runOpts,
);
console.log('Profile:', await client.dataset(profileRun.defaultDatasetId).listItems());

// 3. Gov Filings Gateway
const govRun = await client.actor('klonker/gov-filings-gateway').call(
    {
        sources: ['eu_ted', 'sec_edgar', 'usaspending'],
        keyword: 'software',
        buyerCountries: ['DEU'],
        secCiksOrTickers: ['AAPL'],
        limitPerSource: 5,
    },
    runOpts,
);
console.log('Gov Records:', await client.dataset(govRun.defaultDatasetId).listItems());

// 4. Bulk Domain Availability & RDAP Checker
const rdapRun = await client.actor('klonker/domain-availability-rdap').call(
    {
        baseNames: ['klonker-demo-brand'],
        tlds: ['com', 'io', 'ai', 'de', 'dev'],
        maxChecks: 10,
    },
    runOpts,
);
console.log('Availability:', await client.dataset(rdapRun.defaultDatasetId).listItems());

// 5. Open Research Papers MCP
const papersRun = await client.actor('klonker/open-research-papers-mcp').call(
    {
        query: 'retrieval augmented generation',
        sources: ['openalex', 'crossref', 'arxiv', 'europe_pmc'],
        yearFrom: 2023,
        limitPerSource: 5,
    },
    runOpts,
);
console.log('Papers:', await client.dataset(papersRun.defaultDatasetId).listItems());
