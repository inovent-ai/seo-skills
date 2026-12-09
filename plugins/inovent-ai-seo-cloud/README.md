# Inovent.Ai SEO Cloud

Evidence-grounded SEO workflows for [Inovent.Ai SEO Cloud](https://seo.inovent.ai), packaged for Claude and Codex. The plugin connects your agent to the SEO Cloud MCP server and adds seven skills that read your saved project evidence first, record their work on the project's durable **Agent plan**, and ask before starting any metered research, crawl or generation.

## What it includes

| Skill | What it does |
|---|---|
| `inovent-project-setup` | Reviews a website project's business context, site overview, keywords and competitors, and proposes confirmed setup changes. |
| `inovent-seo-audit` | Summarizes a saved technical audit (or starts one on request) with coverage limits and prioritized findings. |
| `inovent-keyword-research` | Analyzes saved keyword evidence, identifies gaps, and runs bounded keyword research when you authorize it. |
| `inovent-keyword-clustering` | Reviews saved topic clusters and runs a cluster proposal from selected keywords. |
| `inovent-competitor-analysis` | Compares your project with confirmed competitors from saved or newly requested analysis. |
| `inovent-content-draft` | Turns an approved brief into an internal article draft and reports evidence and validation status. Never publishes. |
| `inovent-seo-report` | Prepares a report from retained project evidence, with source windows and freshness. |

MCP server: `https://seocloud.inovent.ai/api/mcp` (Streamable HTTP, OAuth).

## Setup

1. You need an Inovent.Ai SEO Cloud subscription or free trial ([start a free trial](https://seocloud.inovent.ai/start)).
2. Install the plugin, then sign in when your client prompts for the SEO Cloud connection and choose your tenant during consent.
3. Read access uses the `openid`, `user:org:read` and `seo:read` scopes. Changes and metered operations also require `seo:write` and a project role that permits them.

Install in Claude Code:

```text
/plugin marketplace add inovent-ai/seo-skills
/plugin install inovent-seo-cloud@inovent-ai
```

Install in Codex: add this repository as a plugin marketplace (`codex plugin marketplace add inovent-ai/seo-skills`), then install **Inovent.Ai SEO Cloud** from `/plugins`.

Try: *"List my SEO Cloud projects, then summarize the latest technical audit for the one I choose."*

## Safety and costs

- Reading saved evidence never starts crawls, syncs or provider queries.
- Metered operations (keyword research, competitor gap analysis, audits, article generation) run only when you ask, and the server enforces your plan's quota.
- Generated articles stay internal drafts for human review. Publishing creates CMS drafts only through an explicit request.

## Data and third parties

Reading saved project evidence sends nothing to third parties. A skill sends data to an outside service only when you ask it to start new work. Results always return to the AI app you are using (Claude, ChatGPT or Codex).

| Skill | Third parties | What is sent, and when |
|---|---|---|
| `inovent-project-setup` | None | Reads saved project data and business context only. |
| `inovent-seo-audit` | Your own website; Google PageSpeed Insights | A new audit crawls your site and sends page URLs to PageSpeed Insights. Reviewing a saved audit sends nothing. |
| `inovent-keyword-research` | DataForSEO; SEO Cloud's AI provider | Keyword research sends your terms, location and language to DataForSEO. AI keyword ideas send your seed topic and business context to the AI provider. Search Console figures come from data already synced. |
| `inovent-keyword-clustering` | SEO Cloud's AI provider | A cluster proposal sends the selected keywords. Generating briefs sends cluster keywords and project context. |
| `inovent-competitor-analysis` | DataForSEO | Competitor discovery, ranked-keyword and keyword-gap runs send your domain, competitor domains and target location. |
| `inovent-content-draft` | Perplexity; SEO Cloud's AI provider | Generating a draft sends the brief, keywords and business context for research and writing. |
| `inovent-seo-report` | SEO Cloud's AI provider | Narrative and decision reports send summarized project evidence (audit, keyword, traffic and backlink figures). Reading saved reports sends nothing. |

**SEO Cloud's AI provider** is the model service SEO Cloud uses for AI generation. It is currently OpenAI, and Inovent.Ai may route requests to Microsoft Azure AI Foundry, Google Gemini, Anthropic, Perplexity or xAI. See the [privacy policy](https://seo.inovent.ai/privacy) for how each provider handles data.

## Links

- Privacy policy: https://seo.inovent.ai/privacy
- Terms of service: https://seo.inovent.ai/terms
- Support: https://inovent.ai/contact

## License

Proprietary. Copyright (c) 2026 Inovent.Ai LLC. All rights reserved. Use is permitted only with Inovent.Ai SEO Cloud under the terms in [`LICENSE`](LICENSE).
