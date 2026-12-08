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

1. You need an Inovent.AI SEO Cloud account ([start a free trial](https://seocloud.inovent.ai/start)).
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

## Links

- Privacy policy: https://seo.inovent.ai/privacy
- Terms of service: https://seo.inovent.ai/terms
- Support: https://inovent.ai/contact
