import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

// 1. AI-Readiness Auditor
const auditRun = await client.actor('klonker/ai-readiness-auditor').call({
    domains: ['docs.apify.com'],
    maxSitemapUrlsToSample: 5,
});
console.log('Audit:', await client.dataset(auditRun.defaultDatasetId).listItems());

// 2. Domain Stack Profiler
const profileRun = await client.actor('klonker/domain-stack-profiler').call({
    domains: ['cloudflare.com'],
    includeRdap: true,
    includeTls: true,
});
console.log('Profile:', await client.dataset(profileRun.defaultDatasetId).listItems());

// 3. Gov Filings Gateway
const govRun = await client.actor('klonker/gov-filings-gateway').call({
    sources: ['eu_ted', 'sec_edgar', 'usaspending'],
    keyword: 'software',
    buyerCountries: ['DEU'],
    secCiksOrTickers: ['AAPL'],
    limitPerSource: 5,
});
console.log('Gov Records:', await client.dataset(govRun.defaultDatasetId).listItems());
