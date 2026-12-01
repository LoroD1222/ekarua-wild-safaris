import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const directory = process.argv[2] || 'reports/final-production-audit/evidence/10-final';
const report = JSON.parse(await fs.readFile(path.join(directory, 'report.json'), 'utf8'));
const routes = ['home', 'safaris', 'itinerary', 'reviews', 'about', 'climbing', 'zanzibar'];
for (const size of [...new Set(report.map(row => row.size))]) {
  const entries = [];
  let height = 0;
  for (const [index, route] of routes.entries()) {
    const input = await sharp(path.join(directory, `${route}-${size}.png`)).resize({ width: 210 }).png().toBuffer();
    height = Math.max(height, (await sharp(input).metadata()).height + 30);
    entries.push({ input, left: index * 220, top: 30 });
    entries.push({ input: Buffer.from(`<svg width="210" height="25"><text x="6" y="18" fill="black" font-size="16">${route} ${size}</text></svg>`), left: index * 220, top: 0 });
  }
  await sharp({ create: { width: 1540, height, channels: 3, background: 'white' } }).composite(entries).png().toFile(path.join(directory, `all-pages-${size}.png`));
}
