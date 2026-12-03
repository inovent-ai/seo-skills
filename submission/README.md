# Submission guide

There are four separate listings. Plugins and connectors are reviewed separately on both platforms.

| # | Listing | Where | Artifact | Status |
|---|---|---|---|---|
| 1 | Claude plugin | https://claude.ai/directory/manage → Submit new → Plugin | `plugins/inovent-seo-cloud` (this repo) | Ready: `claude plugin validate --strict` and `--profile directory` pass |
| 2 | Claude connector (remote MCP) | https://claude.ai/directory/manage → Submit new → MCP connector | `https://seocloud.inovent.ai/api/mcp` | **Blocked** on tool annotations and OAuth client (below) |
| 3 | Codex plugin | OpenAI plugin directory | `plugins/inovent-seo-cloud` (this repo) | Ready to test; verify manifest fields against current Codex docs (see note) |
| 4 | ChatGPT app (MCP connector) | OpenAI Platform → Apps submission | `https://seocloud.inovent.ai/api/mcp` | **Blocked** on the same server items |

Pair the plugin with its connector in each portal once both are listed. The plugin also works on its own: its `.mcp.json` connects users straight to the server.

## Blockers to fix before connector review (server side, inovent-ai-seo)

1. **Tool annotations.** Anthropic requires every tool to have a `title` and an explicit `readOnlyHint` / `destructiveHint`. Today all 221 tools lack `title` and 92 write tools leave `destructiveHint` unset. Full list: [`tool-annotation-audit.md`](tool-annotation-audit.md). The fix belongs in `cloud_api/src/lib/mcpProtocol.ts` (`readTool` / `writeTool` helpers and `McpAdapter.annotations`). Mark deletes, cancels, unpublish and overwrites `destructiveHint: true`, and additive writes `false`. Add `openWorldHint: true` to tools that call external providers or publish (OpenAI checks this). Re-run `scripts/audit-tool-annotations.mjs` until both counts are 0.
2. **OAuth client for hosted apps.** SEO Cloud uses Clerk OAuth without Dynamic Client Registration (`docs/seo-cloud/mcp.md`). Choose one:
   - Anthropic-held credentials (`oauth_anthropic_creds`): create a **confidential** Clerk OAuth app with redirect URI `https://claude.ai/api/mcp/auth_callback` and enter its client ID/secret in the portal's *How users authenticate → OAuth sign-in* card. Never put the secret in this repo or in email.
   - Or enable CIMD/DCR on the authorization server. Both are supported by default on Claude.
   - Claude Code uses a loopback redirect (`http://localhost:<any port>/callback`, also `127.0.0.1`) and its own CIMD (`https://claude.ai/oauth/claude-code-client-metadata`). The authorization server must accept any loopback port.
   - ChatGPT needs its own registered redirect URI (currently `https://chatgpt.com/connector_platform_oauth_redirect`; confirm in the Apps SDK auth docs) or DCR/CIMD.
3. **Discovery checks** (verify on production): unauthenticated `POST /api/mcp` returns `401` with `WWW-Authenticate: Bearer resource_metadata="https://seocloud.inovent.ai/.well-known/oauth-protected-resource/api/mcp"`, the metadata `resource` equals `https://seocloud.inovent.ai/api/mcp` exactly, the authorization server supports PKCE `S256`, refresh failures return `invalid_grant`, and the Cloudflare edge allows Anthropic's egress range `160.79.104.0/21`.
4. **Reviewer test account.** Verified review and OpenAI review need a sandbox tenant with a sample WEB project (completed audit, saved keywords, competitors, an approved brief). Send access through the portal, not in this repo.

## 1. Claude plugin listing

- Name (permanent): `inovent-seo-cloud`. Display name: **Inovent.Ai SEO Cloud**
- GitHub repository: `inovent-ai/seo-skills`, plugin path `plugins/inovent-seo-cloud`
- Requires a paid claude.ai plan. On Team/Enterprise an Owner submits, or grants the *Directory* permission.
- Listing fields are already in `.claude-plugin/plugin.json`: `icon`, `documentationUrl`, `supportUrl`, `privacyPolicyUrl`, `termsOfServiceUrl`.
- Before each submission: `node scripts/validate.mjs && claude plugin validate --strict plugins/inovent-seo-cloud && claude plugin validate plugins/inovent-seo-cloud --profile directory`

## 2. Claude connector listing

| Field | Value |
|---|---|
| Server URL | `https://seocloud.inovent.ai/api/mcp` (Streamable HTTP) |
| Name (≤100) | Inovent.Ai SEO Cloud |
| One-liner (≤200) | Audit, research and plan SEO from your Inovent.Ai SEO Cloud projects, with every action recorded on a durable agent plan. |
| Categories | Marketing, Productivity |
| Documentation | https://github.com/inovent-ai/seo-skills/blob/main/plugins/inovent-seo-cloud/README.md |
| Privacy policy | https://seo.inovent.ai/privacy |
| Terms | https://seo.inovent.ai/terms |
| Support | https://inovent.ai/contact |
| Icon | `plugins/inovent-seo-cloud/assets/icon.png` (1024×1024) |
| Auth | OAuth 2.0 via Clerk; scopes `openid user:org:read seo:read` (default) + `seo:write` (opt-in) |

Description (≤2,000):

> Inovent.Ai SEO Cloud connects Claude to your SEO workspace. Review technical audits with crawl coverage, research and cluster keywords, compare against confirmed competitors, track rankings, check AI visibility, manage local SEO and App Store optimization, turn approved briefs into article drafts, and prepare evidence-grounded reports.
>
> Every session starts by reading the project's durable Agent plan, so work done by Claude, other agents and your team stays in one shared checklist with outcomes and next actions. Read access is the default. Changes require the `seo:write` scope and a project role that allows them. Metered operations such as keyword research, audits and article generation run only on explicit request, against your plan's server-enforced quota. Nothing is published automatically: articles stay internal drafts and publishing creates CMS drafts only.

Test step: run every tool via MCP Inspector or as a custom connector in Claude, e.g. `npx @modelcontextprotocol/inspector --cli https://seocloud.inovent.ai/api/mcp --transport http --method tools/list` with a token.

Escalations: mcp-review@anthropic.com. Client-credential changes: directory@anthropic.com.

## 3. Codex plugin

- Manifest: `plugins/inovent-seo-cloud/.codex-plugin/plugin.json` (includes the `interface` block for the directory card: display name, descriptions, developer, category, capabilities, website/privacy/terms URLs, default prompts, brand color, icon and logo).
- Marketplace for self-distribution: `.agents/plugins/marketplace.json`.
- Per-skill Codex metadata: `skills/*/agents/openai.yaml` (generated, declares the MCP dependency).
- **Note:** OpenAI's developer docs were not reachable from the build environment. The manifest follows the documented Codex plugin format as known at authoring time. Before submitting, compare it with https://developers.openai.com/codex/plugins/build and install it locally in Codex to confirm the skills and MCP server load.
- Screenshots: `interface.screenshots` is empty. Add 2–3 PNGs to `assets/` and list them before submission.

## 4. ChatGPT app

Reuse the connector fields from section 2. OpenAI review additionally checks:

- `readOnlyHint`, `destructiveHint` and `openWorldHint` on every tool (blocker 1).
- OAuth that ChatGPT can complete (blocker 2).
- Privacy policy, terms, support contact, a verified organization, and test credentials for reviewers (blocker 4).
- Tool descriptions that do not instruct the model to call other tools or override behaviour. Some current descriptions direct call order (for example, `list_projects` says "Call get_capabilities, then…", and the server instructions prescribe a session order). Expect reviewer questions; move sequencing guidance into the skills where possible.

## Known open decisions

- **Repository license.** `LICENSE` is the Unlicense (public domain), but every skill's `provenance.license` is `Proprietary` and the plugin manifests say `Proprietary`. Decide which applies before the repo is public. The directory will read `LICENSE`.
- **Skill descriptions.** The `description` lines are short (for example "Review retained technical SEO audit evidence for a project."). Agents use them to decide when to load a skill, so richer trigger wording would improve activation. Change them in `inovent-ai-seo/.agents/skills` (SKILL.md and skill.json must match) and re-sync.
