# Inovent.AI SEO Cloud

Evidence-grounded SEO workflows for [Inovent.AI SEO Cloud](https://seo.inovent.ai), packaged for Claude and Codex. The plugin connects your agent to the SEO Cloud MCP server and adds ten skills that read your saved project evidence first, record their work on the project's durable **Agent plan**, and ask before starting any metered research, crawl or generation.

## What it includes

| Skill | What it does |
|---|---|
| `project-setup` | Reviews a website project's business context, site overview, keywords and competitors, and proposes confirmed setup changes. |
| `seo-audit` | Summarizes a saved technical audit (or starts one on request) with coverage limits and prioritized findings. |
| `keyword-research` | Analyzes saved keyword evidence, identifies gaps, and runs bounded keyword research when you authorize it. |
| `keyword-clustering` | Reviews saved topic clusters and runs a cluster proposal from selected keywords. |
| `competitor-analysis` | Compares your project with confirmed competitors from saved or newly requested analysis. |
| `content-draft` | Turns an approved brief into an internal article draft and reports evidence and validation status. Never publishes. |
| `seo-report` | Prepares a report from retained project evidence, with source windows and freshness. |
| `ai-visibility` | Reviews AI Visibility trends, answers and citations; starts a metered snapshot or retries failed answers on request. |
| `local-seo` | Reviews local profile, citations, geo-grid rankings and Google Business Profile data; runs a geo-grid scan on request. |
| `backlinks` | Reviews backlink profile, referring domains and link-gap candidates; starts a metered sync, discovery or verification on request. Sends no outreach. |

MCP server: `https://seocloud.inovent.ai/api/mcp` (Streamable HTTP, OAuth).

## Setup

1. You need an Inovent.AI SEO Cloud subscription or free trial ([start a free trial](https://seocloud.inovent.ai/start)).
2. Install the plugin, then sign in when your client prompts for the SEO Cloud connection and choose your tenant during consent.
3. Read access uses the `openid`, `user:org:read` and `seo:read` scopes. Changes and metered operations also require `seo:write` and a project role that permits them.

Install in Claude Code:

```text
/plugin marketplace add inovent-ai/seo-skills
/plugin install inovent-ai-seo-cloud@inovent-ai
```

Install in Codex: add this repository as a plugin marketplace (`codex plugin marketplace add inovent-ai/seo-skills`), then install **Inovent.AI SEO Cloud** from `/plugins`.

Try: *"List my SEO Cloud projects, then summarize the latest technical audit for the one I choose."*

## Safety and costs

- Reading saved evidence never starts crawls, syncs or provider queries.
- Metered operations (keyword research, competitor gap analysis, audits, article generation) run only when you ask, and the server enforces your plan's quota.
- Generated articles stay internal drafts for human review. Publishing creates CMS drafts only through an explicit request.

## Data and third parties

Your AI app (Claude, ChatGPT or Codex) does the writing and analysis with its own model, and every result returns to it. Reading saved project evidence sends nothing to third parties. A skill sends data to an outside service only when you ask it to start new work.

**SEO Cloud AI is off for these skills by default.** Rows marked *if enabled* apply only when an organization owner or admin turns on **SEO Cloud AI for MCP clients** in SEO Cloud under Settings > MCP. The SEO.Ai MCP plan never includes SEO Cloud AI.

| Skill | Third parties | What is sent, and when |
|---|---|---|
| `project-setup` | None | Reads saved project data and business context only. |
| `seo-audit` | Your own website; Google PageSpeed Insights | A new audit crawls your site and sends page URLs to PageSpeed Insights. Reviewing a saved audit sends nothing. |
| `keyword-research` | DataForSEO; SEO Cloud's AI provider (if enabled) | Keyword research sends your terms, location and language to DataForSEO. If enabled, SEO Cloud AI keyword ideas send your seed topic and business context to the AI provider. Search Console figures come from data already synced. |
| `keyword-clustering` | SEO Cloud's AI provider (if enabled) | None by default. If enabled, a cluster proposal sends the selected keywords and generating briefs sends cluster keywords and project context. |
| `competitor-analysis` | DataForSEO | Competitor discovery, ranked-keyword and keyword-gap runs send your domain, competitor domains and target location. |
| `content-draft` | Perplexity and SEO Cloud's AI provider (if enabled) | None by default: your AI app writes the draft and saves it. If enabled, SEO Cloud article generation sends the brief, keywords and business context for research and writing. |
| `seo-report` | SEO Cloud's AI provider (if enabled) | None by default: evidence snapshots use no AI. If enabled, narrative and decision-report analysis send summarized project evidence (audit, keyword, traffic and backlink figures). |
| `ai-visibility` | The AI engines you monitor (Perplexity, OpenAI, Anthropic, Google Gemini or xAI); SEO Cloud's AI provider (if enabled) | A snapshot run sends your monitoring prompts to each selected engine. If enabled, SEO Cloud AI also reads the answers to pull out brands and topics. Reviewing saved runs sends nothing. |
| `local-seo` | DataForSEO; Google Places; Google Business Profile | A geo-grid scan sends your keyword and grid coordinates to DataForSEO. A place lookup sends your business name or place ID to Google Places. Business Profile reads use the Google account you connected. |
| `backlinks` | DataForSEO; prospect websites | A backlink sync or link-gap discovery sends your domain and saved competitor domains to DataForSEO. Prospect verification requests each prospect page. No outreach is sent. |

**SEO Cloud's AI provider** is the model service SEO Cloud uses for AI generation. It is currently OpenAI, and Inovent.AI may route requests to Microsoft Azure AI Foundry, Google Gemini, Anthropic, Perplexity or xAI. See the [privacy policy](https://seo.inovent.ai/privacy) for how each provider handles data.

## Links

- Privacy policy: https://seo.inovent.ai/privacy
- Terms of service: https://seo.inovent.ai/terms
- Support: https://inovent.ai/contact

## License

Proprietary. Copyright (c) 2026 Inovent.AI LLC. All rights reserved. Use is permitted only with Inovent.AI SEO Cloud under the terms in [`LICENSE`](LICENSE).
