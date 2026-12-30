import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const manifestPath = path.join(root, 'HANDOFF-MANIFEST.json');
const previous = JSON.parse(await readFile(manifestPath, 'utf8'));
const ignored = new Set([
  '.git',
  '.agents',
  '.specify',
  '.vite',
  'coverage',
  'dist',
  'build',
  'BUILD-MANIFEST.json',
  'DIST-MANIFEST.json',
  'HANDOFF-MANIFEST.json',
  'node_modules',
  'playwright-report',
  'test-results',
]);
const files = [];

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  entries.sort((left, right) => left.name.localeCompare(right.name));

  for (const entry of entries) {
    if (ignored.has(entry.name) && (entry.name !== 'build' || directory === root)) continue;
    if (entry.name === '.DS_Store' || entry.name.startsWith('.env')) continue;
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await walk(absolute);
      continue;
    }
    const body = await readFile(absolute);
    files.push({
      path: path.relative(root, absolute),
      bytes: body.length,
      sha256: createHash('sha256').update(body).digest('hex'),
    });
  }
}

await walk(root);
await writeFile(manifestPath, `${JSON.stringify({
  ...previous,
  state: 'BUILDING',
  generatedAt: new Date().toISOString(),
  files,
}, null, 2)}\n`);

console.log(`Refreshed HANDOFF-MANIFEST.json with ${files.length} files`);
