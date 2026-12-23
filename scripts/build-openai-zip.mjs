#!/usr/bin/env node
// Builds the ZIP to upload to OpenAI Platform: the plugin folder with the openai/ folder copied over it.
// openai/ holds everything only OpenAI reads (.codex-plugin, .mcp.json with OpenAI's sign-in settings
// and each skill's agents/openai.yaml). The Claude directory refuses those inside the plugin folder.
// Usage: node scripts/build-openai-zip.mjs [output.zip]
import { execFileSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.resolve(process.argv[2] ?? path.join(root, 'dist/inovent-ai-seo-cloud-openai.zip'));
const stage = await mkdtemp(path.join(os.tmpdir(), 'openai-plugin-'));
try {
  await cp(path.join(root, 'plugins/inovent-ai-seo-cloud'), stage, { recursive: true });
  await cp(path.join(root, 'openai'), stage, { recursive: true });
  await mkdir(path.dirname(out), { recursive: true });
  await rm(out, { force: true });
  execFileSync('zip', ['-qrX', out, '.', '-x', '*.DS_Store'], { cwd: stage });
  console.log(`Built ${out}`);
} finally {
  await rm(stage, { recursive: true, force: true });
}
