import fs from 'node:fs/promises';
import { spawn } from 'node:child_process';

const root = process.env.AUDIT_OUTPUT || 'reports/final-production-audit';
const phase = process.argv[2] || 'final';
const rows = JSON.parse(await fs.readFile(root + '/' + phase + '/audit.json', 'utf8'));
const urls = [...new Set(rows.flatMap(row => row.elements.map(element => element.href)).filter(href => /^https?:/.test(href || '')))];
const results = await Promise.all(urls.map(async url => {
  const response = await new Promise(resolve => {
    const child = spawn('curl', ['-sS', '-L', '--max-time', '20', '-o', '/dev/null', '-w', '%{http_code}\n%{url_effective}\n%{num_redirects}', url]);
    let output = '';
    let error = '';
    child.stdout.on('data', data => { output += data; });
    child.stderr.on('data', data => { error += data; });
    child.on('close', code => resolve({ code, output, error }));
  });
  const [status, destination, redirects] = response.output.split('\n');
  console.log(status, url);
  return { url, status: Number(status), destination, redirects: Number(redirects), error: response.error };
}));
await fs.writeFile(root + '/external-links.json', JSON.stringify(results, null, 2));
