#!/usr/bin/env node
// Audits the SEO Cloud MCP tool registry against directory annotation rules.
// Build cloud_api in the inovent-ai-seo repo first (npm ci && npx tsc -p cloud_api), then:
//   node scripts/audit-tool-annotations.mjs [path-to-inovent-ai-seo] > submission/tool-annotation-audit.md
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.resolve(process.argv[2] ?? path.join(root, '../inovent-ai-seo'));
const { MCP_TOOLS } = await import(pathToFileURL(path.join(source, 'cloud_api/dist/src/lib/mcpProtocol.js')).href);
let rev = 'unknown';
try { rev = execFileSync('git', ['-C', source, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim(); } catch {}
const fmt = (v) => (v === undefined ? '—' : String(v));
const hasTitle = (t) => Boolean(t.title ?? t.annotations?.title);
const missingDestructive = (t) => typeof t.annotations?.destructiveHint !== 'boolean';
const missingOpenWorld = (t) => typeof t.annotations?.openWorldHint !== 'boolean';
const rows = MCP_TOOLS.map((t) => {
  const a = t.annotations ?? {}, issues = [];
  if (!hasTitle(t)) issues.push('title');
  if (missingDestructive(t)) issues.push('destructiveHint');
  if (missingOpenWorld(t)) issues.push('openWorldHint');
  if (t.name.length > 64) issues.push('name > 64 chars');
  return `| \`${t.name}\` | ${t.title ?? a.title ?? '—'} | ${fmt(a.readOnlyHint)} | ${fmt(a.destructiveHint)} | ${fmt(a.openWorldHint)} | ${issues.join(', ') || 'ok'} |`;
});
process.stdout.write(`# MCP tool annotation audit

Generated from the compiled \`cloud_api\` tool registry (inovent-ai-seo @ ${rev}, ${MCP_TOOLS.length} tools) by \`scripts/audit-tool-annotations.mjs\`.

The Claude Connectors Directory requires every tool to have a \`title\` and an explicit \`readOnlyHint\` or \`destructiveHint\`. OpenAI app review checks the same hints (plus \`openWorldHint\`).

- Tools missing \`title\`: **${MCP_TOOLS.filter((t) => !hasTitle(t)).length} / ${MCP_TOOLS.length}**
- Tools missing an explicit \`destructiveHint\`: **${MCP_TOOLS.filter(missingDestructive).length}**
- Tools missing an explicit \`openWorldHint\`: **${MCP_TOOLS.filter(missingOpenWorld).length}**
- Tool names over 64 characters: **${MCP_TOOLS.filter((t) => t.name.length > 64).length}**

| Tool | Title | readOnlyHint | destructiveHint | openWorldHint | Missing |
|---|---|---|---|---|---|
${rows.join('\n')}
`);
