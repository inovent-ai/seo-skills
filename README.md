# Inovent.Ai SEO skills

Submittable artifacts for **Inovent.Ai SEO Cloud** on Claude (Anthropic) and Codex / ChatGPT (OpenAI).

One plugin folder serves both ecosystems: the skills, MCP server config and assets are shared, and each platform reads its own manifest.

```text
.claude-plugin/marketplace.json            Claude marketplace (this repo)
.agents/plugins/marketplace.json           Codex marketplace (this repo)
plugins/inovent-ai-seo-cloud/
  .claude-plugin/plugin.json               Claude plugin manifest (+ directory listing fields)
  .codex-plugin/plugin.json                Codex plugin manifest (+ interface listing fields)
  .mcp.json                                Remote MCP server: https://seocloud.inovent.ai/api/mcp
  skills/<name>/SKILL.md, skill.json       7 skills, copied verbatim from inovent-ai-seo/.agents/skills
  skills/<name>/agents/openai.yaml         Codex skill metadata (generated)
  assets/icon.png, assets/logo.png
  README.md, LICENSE, SOURCE.json, UPSTREAM.md, THIRD_PARTY_NOTICES.md
submission/                                What to paste into each submission portal, plus open blockers
scripts/                                   sync, validate and audit tooling
```

## Install

Claude Code:

```text
/plugin marketplace add inovent-ai/seo-skills
/plugin install inovent-seo-cloud@inovent-ai
```

Codex: `codex plugin marketplace add inovent-ai/seo-skills`, then install **Inovent.Ai SEO Cloud** from `/plugins`.

## Updating skills

The canonical skills live in `inovent-ai/inovent-ai-seo` under `.agents/skills` (validated there against the MCP tool registry). Never edit them here.

```bash
node scripts/sync-skills.mjs ../inovent-ai-seo   # copy skills, regenerate agents/openai.yaml and SOURCE.json
node scripts/validate.mjs                        # consistency + checksum checks
claude plugin validate --strict plugins/inovent-ai-seo-cloud
```

When the skill version changes, bump `version` in both `plugin.json` files and in `.claude-plugin/marketplace.json`. Clients skip updates whose version did not change.

## Submitting

See [`submission/README.md`](submission/README.md).

## License

Proprietary. Copyright (c) 2026 Inovent.Ai LLC. All rights reserved. See [`LICENSE`](LICENSE). The repository is public so AI clients can install the plugin; that does not grant rights to copy, modify or redistribute it.
