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

## What the SEO Cloud server's tools can do

The plugin connects to the SEO Cloud MCP server, which provides about 220 tools. Most of them only read your saved project data. These tools can change things outside the conversation:

- **Publish to your website.** If you have connected a CMS (WordPress, Ghost, Webflow or Shopify) in SEO Cloud, `publish_article` sends an approved article to it as a draft post, and `update_publication` updates that draft. `unpublish_article` moves a post that is live on your site back to draft, which takes it off your site. Nothing is published live automatically: you publish the draft in your CMS yourself.
- **Delete and remove.** `delete_ai_visibility_prompt` deletes a saved AI Visibility prompt, `delete_watched_local_profile` deletes a watched Google business listing, and `remove_keywords_from_list` removes keywords from a keyword list. `cancel_job`, `cancel_rank_snapshot`, `cancel_geo_grid` and `autopilot_run_cancel` stop work that is running. Other write tools can overwrite saved project records: article drafts, App Store listing drafts, cluster assignments, keyword and tracking settings, business details, schedules and the project plan. No tool deletes a project, your account or anything on your website.
- **Spend your plan's credits.** No tool buys anything, adds a payment method or changes your subscription. But metered tools use the research credits and quota in your SEO Cloud plan each time they run: keyword research, competitor analysis, technical audits, rank snapshots, geo-grid scans, Google Places lookups and watched-listing refreshes, backlink syncs, link-gap discovery and prospect verification, AI Visibility runs, App Store research and, where SEO Cloud AI is enabled, article and cluster generation. Saving a rank-tracking, geo-grid, AI Visibility, App Store monitoring or Autopilot schedule keeps using credits on that schedule until you pause it.
- **Send.** No tool sends email, messages or link-building outreach, posts to Google Business Profile, replies to reviews or submits App Store listings. Publishing to your connected CMS is the only thing the server sends outside SEO Cloud on your behalf.
- **Change access.** No tool adds or removes users, changes roles, creates API keys, connects or disconnects accounts, or changes billing. Write tools work only with the `seo:write` scope, which you grant when you sign in, and a project role that allows the change. Owner and admin settings, such as automatic calendar drafts and Autopilot Act mode, still need an owner or admin.

The skills ask before running metered work, and they publish or delete only when you ask them to.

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
