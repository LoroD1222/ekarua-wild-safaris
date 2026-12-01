import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

// Export provenance only. Page placement is verified against the fresh frame images.
const originals = process.env.FIGMA_ASSET_EXPORTS || '/tmp/ekarua-audit-assets';
const hashes = new Map();
for (const name of await fs.readdir(originals)) {
  const bytes = await fs.readFile(path.join(originals, name));
  hashes.set(crypto.createHash('sha256').update(bytes).digest('hex').slice(0, 10), name);
}
const assets = [];
for (const name of await fs.readdir('public/figma')) {
  const hash = name.match(/-([a-f0-9]{10})\./)?.[1];
  if (hashes.has(hash)) assets.push({ local: name, original: hashes.get(hash), provenance: 'original export SHA-256 suffix', note: name.endsWith('.webp') ? 'Locally encoded WebP derivative; not byte-identical to the original PNG' : 'Export identity; placement reviewed separately' });
}
await fs.writeFile('reports/final-production-audit/source/asset-verification.json', JSON.stringify({ method: 'Match source export SHA-256 to local provenance names; no inference about ambiguous repeated node slots', matchedAssets: assets.length, assets }, null, 2));
console.log('Verified export provenance:', assets.length);
