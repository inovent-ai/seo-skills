# Submission guide

Claude has separate plugin and connector listings. OpenAI Platform accepts the plugin package and configures the bundled MCP server in the same dashboard.

| # | Listing | Where | Artifact | Status |
|---|---|---|---|---|
| 1 | Claude plugin | https://claude.ai/directory/manage → Submit new → Plugin | `plugins/inovent-ai-seo-cloud` (this repo) | Ready: `claude plugin validate --strict` and `--profile directory` pass |
| 2 | Claude connector (remote MCP) | https://claude.ai/directory/manage → Submit new → MCP connector | `https://seocloud.inovent.ai/api/mcp` | **Blocked** on the OAuth client (below); tool annotations are fixed but must be deployed |
| 3 | Codex plugin | OpenAI Platform → Plugins | ZIP from `node scripts/build-openai-zip.mjs` | Test the bundled OAuth connection in the dashboard before submitting |
| 4 | ChatGPT app (MCP connector) | OpenAI Platform → Plugins → MCP setup | Bundled server in `submission/openai.mcp.json` | Dashboard setup and OAuth smoke test required |

Pair the Claude listings once both are available. The plugin package declares its remote server in `.mcp.json`.

## Blockers to fix before connector review (server side, inovent-ai-seo)

1. **Tool annotations: fixed, needs deploying.** inovent-ai-seo commit `6e03ff7` (branch `claude/epic-faraday-ygoqzf`) gives all 221 tools a `title` plus explicit `readOnlyHint`, `destructiveHint` and `openWorldHint`. The policy lives in `cloud_api/src/lib/mcpToolAnnotations.ts`; every new write tool must be classified there as destructive or additive, or the tests fail. Production must run this build before review. Confirm with `tools/list` against `https://seocloud.inovent.ai/api/mcp`. Per-tool values: [`tool-annotation-audit.md`](tool-annotation-audit.md).
2. **OAuth client for hosted apps.** SEO Cloud uses Clerk OAuth without Dynamic Client Registration (`docs/seo-cloud/mcp.md`). Choose one:
   - Anthropic-held credentials (`oauth_anthropic_creds`): create a **confidential** Clerk OAuth app with redirect URI `https://claude.ai/api/mcp/auth_callback` and enter its client ID/secret in the portal's *How users authenticate → OAuth sign-in* card. Never put the secret in this repo or in email.
   - Or enable CIMD/DCR on the authorization server. Both are supported by default on Claude.
   - Claude Code uses a loopback redirect (`http://localhost:<any port>/callback`, also `127.0.0.1`) and its own CIMD (`https://claude.ai/oauth/claude-code-client-metadata`). The authorization server must accept any loopback port.
   - The production ChatGPT client uses the registered callback `https://chatgpt.com/connector_platform_oauth_redirect`. Use the exact callback shown in OpenAI Platform if it differs.
3. **Discovery checks** (verify on production): unauthenticated `POST /api/mcp` returns `401` with `WWW-Authenticate: Bearer resource_metadata="https://seocloud.inovent.ai/.well-known/oauth-protected-resource/api/mcp"`, the metadata `resource` equals `https://seocloud.inovent.ai/api/mcp` exactly, the authorization server supports PKCE `S256`, refresh failures return `invalid_grant`, and the Cloudflare edge allows Anthropic's egress range `160.79.104.0/21`.
4. **Reviewer test account.** Verified review and OpenAI review need a sandbox tenant with a sample WEB project (completed audit, saved keywords, competitors, an approved brief). Send access through the portal, not in this repo.

## 1. Claude plugin listing

- Name (permanent): `inovent-ai-seo-cloud`. Display name: **Inovent.AI SEO Cloud**
- GitHub repository: `inovent-ai/seo-skills`, plugin path `plugins/inovent-ai-seo-cloud`
- Requires a paid claude.ai plan. On Team/Enterprise an Owner submits, or grants the *Directory* permission.
- Listing fields are already in `.claude-plugin/plugin.json`: `icon`, `documentationUrl`, `supportUrl`, `privacyPolicyUrl`, `termsOfServiceUrl`.
- Before each submission: `node scripts/validate.mjs && claude plugin validate --strict plugins/inovent-ai-seo-cloud && claude plugin validate plugins/inovent-ai-seo-cloud --profile directory`

## 2. Claude connector listing

| Field | Value |
|---|---|
| Server URL | `https://seocloud.inovent.ai/api/mcp` (Streamable HTTP) |
| Name (≤100) | Inovent.AI SEO Cloud |
| One-liner (≤200) | Run technical audits, keyword research, competitor analysis, rank tracking, local SEO and content workflows from your Inovent.AI SEO Cloud projects. |
| Categories | Marketing, Productivity |
| Documentation | https://github.com/inovent-ai/seo-skills/blob/main/plugins/inovent-ai-seo-cloud/README.md |
| Privacy policy | https://seo.inovent.ai/privacy |
| Terms | https://seo.inovent.ai/terms |
| Support | https://inovent.ai/contact |
| Icon | `plugins/inovent-ai-seo-cloud/.claude-plugin/icon.png` (1024×1024; the OpenAI ZIP uses the same file as its icon and logo) |
| Auth | OAuth 2.0 via Clerk; scopes `openid user:org:read seo:read` (default) + `seo:write` (opt-in) |

Description (≤2,000). Paste the text below; each line starting with "- " is one workflow.

> Inovent.AI SEO Cloud brings your SEO workspace into Claude. Ask in plain language and Claude works from your saved project data.
>
> Requires an Inovent.AI SEO Cloud subscription or free trial.
>
> What you can do:
> - Technical audits: crawl your site, review prioritized issues with affected URLs and PageSpeed results, and compare audits to confirm fixes.
> - Keyword research: find opportunities with volume, difficulty and trends, generate ideas, and build keyword lists.
> - Topic clusters: group keywords into topics, spot coverage gaps and create content briefs.
> - Competitor analysis: discover competitors, see the keywords they rank for and find the gaps you can win.
> - Rank tracking: capture rankings, compare with competitors and set tracking schedules.
> - Content: turn approved briefs into cited article drafts, plan your content calendar and send drafts to your CMS.
> - Traffic: review Google Search Console and Analytics trends by page and query.
> - Opportunities: scan your keyword and Search Console data for quick-win opportunities.
> - Backlinks: monitor referring domains and find and verify link-building prospects.
> - Local SEO: check Google Business Profile reviews, posts and performance, manage citations and map local rankings with geo-grids.
> - AI visibility: track how often AI assistants mention your brand.
> - App Store optimization: research keywords, audit listings and draft improvements for Apple and Google Play.
> - Reports: produce evidence-grounded SEO reports and decision summaries.
>
> Every session reads the project's shared Agent plan, so Claude, other agents and your team work from one checklist with outcomes and next steps.
>
> Built-in safeguards: access is read-only by default. Changes need write permission and a project role that allows them. Paid research, audits and article generation run only when you ask, within your plan's quota. Nothing is published automatically: articles stay drafts for human review.

Test step: run every tool via MCP Inspector or as a custom connector in Claude, e.g. `npx @modelcontextprotocol/inspector --cli https://seocloud.inovent.ai/api/mcp --transport http --method tools/list` with a token.

Escalations: mcp-review@anthropic.com. Client-credential changes: directory@anthropic.com.

## 3. Codex plugin

- Manifest: `plugins/inovent-ai-seo-cloud/.codex-plugin/plugin.json` (includes the `interface` block for the directory card: display name, descriptions, developer, category, capabilities, website/privacy/terms URLs, default prompts, brand color; the ZIP script adds the icon and logo).
- Marketplace for self-distribution: `.agents/plugins/marketplace.json`.
- Per-skill Codex metadata: `skills/*/agents/openai.yaml` (generated, declares the MCP dependency).
- The Codex manifest points to the bundled `.mcp.json`. In this repo that file holds only the server URL, because the Claude directory refuses OpenAI's `extensions` field. The OpenAI OAuth settings are in `submission/openai.mcp.json`, which `node scripts/build-openai-zip.mjs` puts in the ZIP as `.mcp.json`. The same script adds the icon paths to the Codex manifest and skills, because the Claude directory refuses the icon if other text points to it. The OAuth settings declare the production Clerk authorization and token endpoints, the registered ChatGPT client ID, and the three default read scopes. For manual desktop connections and opt-in write access, use [SEO Cloud MCP settings](https://seocloud.inovent.ai/settings/mcp).
- Screenshots: `interface.screenshots` is empty. Add 2–3 PNGs and list them before submission. Keep screenshots outside the plugin folder (for example, upload them in the OpenAI portal) unless Codex requires them in the manifest; the Claude directory flags images the Claude plugin doesn't use.

## 4. ChatGPT app

Run `node scripts/build-openai-zip.mjs` and upload `dist/inovent-ai-seo-cloud-openai.zip` in [OpenAI Platform → Plugins](https://platform.openai.com/plugins). In MCP setup, enter the registered ChatGPT client secret in the dashboard. Complete the OAuth flow with a review tenant and confirm that `list_projects` returns its authorized projects. The ZIP contains only the public client ID.

OpenAI review additionally checks:

- `readOnlyHint`, `destructiveHint` and `openWorldHint` on every tool (done; ships with blocker 1's deploy).
- OAuth sign-in, organization consent and project listing through the dashboard connection.
- Privacy policy, terms, support contact, a verified organization, and test credentials for reviewers (blocker 4).
- Tool descriptions that do not instruct the model to call other tools or override behaviour. Some current descriptions direct call order (for example, `list_projects` says "Call get_capabilities, then…", and the server instructions prescribe a session order). Expect reviewer questions; move sequencing guidance into the skills where possible.

## Known open decisions

- None. The repository and plugin use the proprietary license in `LICENSE`.
