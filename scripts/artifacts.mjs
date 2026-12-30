import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = path.resolve(import.meta.dirname, '..');
const [kind, mode] = process.argv.slice(2);
assert.ok(kind === 'build' || kind === 'dist');
const directory = kind === 'build' ? 'build' : 'apps/wind-room/dist';
const manifest = path.join(root, kind.toUpperCase() + '-MANIFEST.json');
const files = [];

async function walk(relative) {
  for (const entry of await readdir(path.join(root, relative), { withFileTypes: true })) {
    const name = relative + '/' + entry.name;
    if (entry.isDirectory()) {
      await walk(name);
    } else if (entry.name !== '.DS_Store') {
      assert.ok(entry.isFile(), name);
      const data = await readFile(path.join(root, name));
      files.push({ path: name, bytes: data.length, sha256: createHash('sha256').update(data).digest('hex') });
    }
  }
}

await walk(directory);
files.sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
const html = await readFile(path.join(root, directory, 'index.html'), 'utf8');
const assets = [...html.matchAll(/(?:src|href)=["'](?:\.\/|\/)?(assets\/[^"'?#]+)/g)].map(match => match[1]);
assert.ok(assets.some(name => name.endsWith('.js')), 'Missing JS entry');
assert.ok(assets.some(name => name.endsWith('.css')), 'Missing CSS entry');
for (const asset of assets) {
  assert.ok(files.some(file => file.path === directory + '/' + asset && file.bytes > 0), asset);
}
const snapshot = { version: 1, directory, files };
if (mode === '--record') {
  await writeFile(manifest, JSON.stringify(snapshot, null, 2) + '\n');
} else {
  assert.deepEqual(snapshot, JSON.parse(await readFile(manifest, 'utf8')));
}
console.log(mode === '--record' ? 'Recorded' : 'Verified', directory, files.length);
