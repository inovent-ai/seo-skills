#!/usr/bin/env node
// Structural checks for the submittable plugin. Run: node scripts/validate.mjs
// (Also run `claude plugin validate --strict plugins/inovent-ai-seo-cloud` for Anthropic's checks.)
import { createHash } from 'node:crypto';
import { access, readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plugin = path.join(root, 'plugins/inovent-ai-seo-cloud');
const errors = [];
const fail = (msg) => errors.push(msg);
const json = async (file) => JSON.parse(await readFile(path.join(root, file), 'utf8'));
const exists = (file) => access(file).then(() => true, () => false);

const claude = await json('plugins/inovent-ai-seo-cloud/.claude-plugin/plugin.json');
const codex = await json('openai/.codex-plugin/plugin.json');
const mcp = await json('plugins/inovent-ai-seo-cloud/.mcp.json');
const openaiMcp = await json('openai/.mcp.json');
const claudeMarket = await json('.claude-plugin/marketplace.json');
const codexMarket = await json('.agents/plugins/marketplace.json');
const source = await json('skills-source.json');

const rootLicense = await readFile(path.join(root, 'LICENSE'), 'utf8');
if (!/Proprietary License/.test(rootLicense)) fail('Root LICENSE must be the Inovent.AI proprietary license.');
if (rootLicense !== await readFile(path.join(plugin, 'LICENSE'), 'utf8').catch(() => '')) fail('plugins/inovent-ai-seo-cloud/LICENSE must match the root LICENSE.');
for (const manifest of [claude, codex]) if (manifest.license !== 'Proprietary') fail('Plugin manifests must declare license Proprietary.');
for (const rel of [codex.interface?.composerIcon, codex.interface?.logo]) {
  if (rel && !(await exists(path.join(plugin, rel)))) fail(`Missing asset ${rel}.`);
}
if (claude.name !== codex.name) fail('Claude and Codex plugin names differ.');
if (claude.version !== codex.version) fail('Claude and Codex plugin versions differ.');
for (const market of [claudeMarket, codexMarket]) {
  const entry = market.plugins.find((p) => p.name === claude.name);
  if (!entry) fail(`Marketplace ${market.name} does not list ${claude.name}.`);
}
const claudeEntry = claudeMarket.plugins.find((p) => p.name === claude.name);
if (claudeEntry && claudeEntry.version !== claude.version) fail('Claude marketplace version differs from plugin.json.');
const server = mcp.mcpServers?.['inovent-ai-seo-cloud'];
if (codex.mcpServers !== './.mcp.json' || server?.type !== 'http' || server.url !== 'https://seocloud.inovent.ai/api/mcp') {
  fail('Codex must reference the shared .mcp.json with the production HTTP server.');
}
// The Claude directory refuses fields outside its allowed lists from organizations that aren't Verified.
const only = (label, value, allowed) => {
  for (const key of Object.keys(value ?? {})) if (!allowed.includes(key)) fail(`${label}: the Claude directory refuses the field "${key}".`);
};
only('plugin.json', claude, ['$schema', 'name', 'displayName', 'version', 'description', 'author', 'homepage', 'repository', 'license', 'keywords',
  'metadata', 'icon', 'documentationUrl', 'supportUrl', 'privacyPolicyUrl', 'termsOfServiceUrl', 'categories', 'tags', 'contributors', '_comment', '$comment']);
only('.mcp.json', mcp, ['mcpServers', '$schema', 'description', '_comment', '//']);
for (const [name, entry] of Object.entries(mcp.mcpServers ?? {})) {
  only(`.mcp.json ${name}`, entry, ['type', 'url', 'headers', 'timeout', 'alwaysLoad', 'oauth', 'name', 'title', 'displayName', 'description']);
  only(`.mcp.json ${name}.oauth`, entry.oauth, ['clientId', 'callbackPort', 'authServerMetadataUrl', 'scopes']);
}
// Everything only OpenAI reads lives in openai/; scripts/build-openai-zip.mjs adds it to the OpenAI ZIP.
const openaiServer = openaiMcp.mcpServers?.['inovent-ai-seo-cloud'];
if (openaiServer?.type !== server?.type || openaiServer?.url !== server?.url) fail('openai/.mcp.json must declare the same server as .mcp.json.');
const oauth = openaiServer?.extensions?.['com.openai']?.auth;
if (oauth?.type !== 'oauth'
  || oauth.authorizationUrl !== 'https://clerk.inovent.ai/oauth/authorize'
  || oauth.tokenUrl !== 'https://clerk.inovent.ai/oauth/token') {
  fail('Declare required OAuth with the production Clerk authorization and token URLs.');
}
const client = oauth?.client;
if (client?.mode !== 'provided' || !/^[A-Za-z0-9]+$/.test(client.clientId ?? '')
  || client.tokenEndpointAuthMethod !== 'client_secret_basic') {
  fail('Use the registered ChatGPT OAuth client ID with client_secret_basic.');
}
const readScopes = ['openid', 'seo:read', 'user:org:read'];
if (JSON.stringify([...(oauth?.defaultScopes ?? [])].sort()) !== JSON.stringify(readScopes)
  || (oauth?.baseScopes ?? []).some((scope) => !readScopes.includes(scope))) {
  fail('The bundled OAuth connection must request only the three read scopes.');
}
for (const entry of [server, openaiServer]) {
  if (Object.keys(entry?.headers ?? {}).length || /"(?:client_?secret|bearer_?token|api_?key)"\s*:/i.test(JSON.stringify(entry ?? {}))) {
    fail('Keep OAuth secrets and fixed credentials out of the MCP manifests.');
  }
}
if (claude.icon && !(await exists(path.join(plugin, claude.icon)))) fail(`Missing asset ${claude.icon}.`);
// The Claude directory accepts no image or font except the icon, and refuses text that names an image,
// a settings or agent file, a Claude Code option, a variable or a package manager, or gives install steps.
const mediaFile = /\.(?:png|jpe?g|gif|webp|svg|ico|bmp|avif|woff2?|ttf|otf|eot)\b/i;
const refusedText = [mediaFile, /allowed-?tools/i, /\.mcp\.json|plugin\.json|settings\.json|(?:CLAUDE|AGENTS|SKILL)\.md/i,
  /\.codex|\.agents|\.env\b/i, /\$\{|\$[A-Z_]{2,}/, /\b(?:npm|npx|pnpm|yarn|pip|uvx|brew|curl|wget)\b/i, /plugin (?:marketplace add|install )/i];
for (const entry of await readdir(plugin, { recursive: true, withFileTypes: true })) {
  const file = path.join(entry.parentPath, entry.name), rel = path.relative(plugin, file);
  if (/(?:^|[\\/])(?:\.codex-plugin|agents)$/.test(rel)) fail(`${rel}: OpenAI-only files belong in openai/.`);
  if (!entry.isFile()) continue;
  if (mediaFile.test(entry.name)) {
    if (rel !== path.normalize(claude.icon ?? '')) fail(`${rel}: the Claude directory accepts no image or font except the icon.`);
    continue;
  }
  // The icon path and the listing's link fields are the only places plugin.json may name a file.
  const text = rel === path.join('.claude-plugin', 'plugin.json')
    ? JSON.stringify({ ...claude, icon: undefined, documentationUrl: undefined }) : await readFile(file, 'utf8');
  for (const pattern of refusedText) {
    const hit = text.match(pattern);
    if (hit) fail(`${rel}: the Claude directory refuses the text "${hit[0]}".`);
  }
}
// The Claude directory scanner reads image bytes as text and refuses files whose compressed
// data happens to spell a download-and-run command. Re-export (for example at another
// compression level) until this passes.
const shellPattern = /(curl|wget|iwr|irm|iex|bash|powershell|invoke-|\|\s*(ba|z)?sh\b|\bsh\s+-c|chmod|\/bin\/)/i;
for (const rel of ['.claude-plugin/icon.png']) {
  const bytes = await readFile(path.join(plugin, rel)).catch(() => null);
  const hit = bytes?.toString('latin1').match(shellPattern);
  if (hit) fail(`${rel} contains bytes that read as a shell command (${JSON.stringify(hit[0])}); re-export it.`);
}
for (const url of [claude.privacyPolicyUrl, claude.termsOfServiceUrl, codex.interface?.privacyPolicyURL, codex.interface?.termsOfServiceURL]) {
  if (!url?.startsWith('https://')) fail(`Policy URL must be https: ${url}`);
}

const skillDir = path.join(plugin, 'skills');
const skills = (await readdir(skillDir, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name).sort();
if (skills.length !== source.skills.length) fail('Skill count differs from skills-source.json; run scripts/sync-skills.mjs.');
for (const name of skills) {
  const dir = path.join(skillDir, name);
  const md = await readFile(path.join(dir, 'SKILL.md'));
  const meta = JSON.parse(await readFile(path.join(dir, 'skill.json'), 'utf8'));
  const front = md.toString('utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  const field = (k) => front.match(new RegExp(`^${k}:\\s*(.*)$`, 'm'))?.[1]?.trim();
  if (field('name') !== name || meta.name !== name) fail(`${name}: name mismatch between folder, SKILL.md and skill.json.`);
  if (field('description') !== meta.description) fail(`${name}: description mismatch between SKILL.md and skill.json.`);
  if (meta.version !== claude.version) fail(`${name}: skill version ${meta.version} differs from plugin version ${claude.version}.`);
  if (!(await exists(path.join(root, 'openai/skills', name, 'agents/openai.yaml')))) fail(`${name}: missing openai/skills/${name}/agents/openai.yaml (run scripts/sync-skills.mjs).`);
  const recorded = source.skills.find((s) => s.name === name);
  const hash = createHash('sha256').update(md).digest('hex');
  if (!recorded || recorded.files['SKILL.md'] !== hash) fail(`${name}: SKILL.md differs from the synced source; edit skills in inovent-ai-seo/.agents/skills and re-sync.`);
}

if (errors.length) { console.error(errors.map((e) => `✗ ${e}`).join('\n')); process.exit(1); }
console.log(`✓ ${skills.length} skills, Claude + Codex manifests and marketplaces are consistent (v${claude.version}).`);
