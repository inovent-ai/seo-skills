#!/usr/bin/env node
// Builds the ZIP to upload to OpenAI Platform: the plugin folder, plus the OpenAI-only settings
// that the Claude directory refuses inside it:
//   - .mcp.json is replaced by submission/openai.mcp.json (OpenAI's `extensions` block)
//   - the icon paths are added to the Codex manifest and to each skill's agents/openai.yaml
// Usage: node scripts/build-openai-zip.mjs [output.zip]
import { execFileSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.resolve(process.argv[2] ?? path.join(root, 'dist/inovent-ai-seo-cloud-openai.zip'));
// Inserts text after the one line that matches, and stops the build if that line is missing.
const insertAfter = async (file, line, text) => {
  const before = await readFile(file, 'utf8');
  const after = before.replace(line, (match) => match + text);
  if (after === before) throw new Error(`Could not add the icon to ${file}`);
  await writeFile(file, after);
};
const stage = await mkdtemp(path.join(os.tmpdir(), 'openai-plugin-'));
try {
  await cp(path.join(root, 'plugins/inovent-ai-seo-cloud'), stage, { recursive: true });
  await cp(path.join(root, 'submission/openai.mcp.json'), path.join(stage, '.mcp.json'));
  await insertAfter(path.join(stage, '.codex-plugin/plugin.json'), /^    "brandColor": .*\n/m,
    '    "composerIcon": "./.claude-plugin/icon.png",\n    "logo": "./.claude-plugin/icon.png",\n');
  for (const skill of await readdir(path.join(stage, 'skills'))) {
    await insertAfter(path.join(stage, 'skills', skill, 'agents/openai.yaml'), /^  short_description: .*\n/m,
      '  icon_small: "../../.claude-plugin/icon.png"\n  icon_large: "../../.claude-plugin/icon.png"\n');
  }
  await mkdir(path.dirname(out), { recursive: true });
  await rm(out, { force: true });
  execFileSync('zip', ['-qrX', out, '.', '-x', '*.DS_Store'], { cwd: stage });
  console.log(`Built ${out}`);
} finally {
  await rm(stage, { recursive: true, force: true });
}
