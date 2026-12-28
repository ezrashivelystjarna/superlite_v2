// Compares every built file (dist/) with a running copy of the site: words, pictures, file types, redirects.
// Usage: node cloudflare/compare.mjs <address> [ip]     e.g. https://ezrashively.com, or http://localhost:8795
// [ip] asks that server directly, for an address this computer should not look up yet.
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import http from 'node:http';
import https from 'node:https';

const base = new URL(process.argv[2]), ip = process.argv[3];
const lib = base.protocol === 'https:' ? https : http;
const agent = new lib.Agent({ keepAlive: true, maxSockets: 16 });
const lookup = ip && ((_h, o, cb) => (o.all ? cb(null, [{ address: ip, family: 4 }]) : cb(null, ip, 4)));
const get = (path) => new Promise((done, fail) => {
  const req = lib.get(new URL(path, base), { agent, lookup, headers: { 'Accept-Encoding': 'identity' }, timeout: 30000 }, (res) => {
    const parts = []; res.on('data', (d) => parts.push(d)); res.on('error', fail);
    res.on('end', () => done({ status: res.statusCode, headers: res.headers, body: Buffer.concat(parts) }));
  });
  req.on('timeout', () => req.destroy(new Error('timeout'))); req.on('error', fail);
});
const files = (await readdir('dist', { recursive: true, withFileTypes: true })).filter((f) => f.isFile() && !f.name.startsWith('.'))
  .map((f) => relative('dist', join(f.parentPath, f.name)).replaceAll('\\', '/')).filter((f) => f !== '404.html');
// a build on Windows can write text files with other line endings; that is not a difference
const plain = (body, f) => (/\.(txt|svg|css|html)$/.test(f) ? Buffer.from(body.toString('latin1').replaceAll('\r\n', '\n'), 'latin1') : body);
const wrong = [], types = {};
const check = async (f) => {
  const path = '/' + encodeURI(f).replace(/(^|\/)index\.html$/, '$1');
  const got = await get(path).catch(() => get(path));
  if (got.status !== 200) wrong.push(`${path}: ${got.status}`);
  else if (!plain(got.body, f).equals(plain(await readFile(join('dist', f)), f))) wrong.push(`${path}: different (${got.body.length} bytes)`);
  (types[f.split('.').pop()] ??= new Set()).add(got.headers['content-type']);
  if (path.endsWith('/') && path !== '/') {
    const bare = await get(path.slice(0, -1));
    if (bare.status !== 301 || new URL(bare.headers.location, base).pathname !== path) wrong.push(`${path.slice(0, -1)}: ${bare.status} ${bare.headers.location}`);
  }
};
const queue = [...files];
await Promise.all(Array.from({ length: 16 }, async () => { while (queue.length) { const f = queue.pop(); await check(f).catch((e) => wrong.push(`${f}: ${e.message}`)); } }));
const none = await get('/no-such-page-here');
if (none.status !== 404) wrong.push(`missing page: ${none.status}`);
agent.destroy();
console.log(`${files.length} files, ${wrong.length} wrong`); wrong.slice(0, 20).forEach((w) => console.log('  ' + w));
console.log(Object.entries(types).map(([k, v]) => `${k}: ${[...v].join(' | ')}`).join('\n'));
process.exitCode = wrong.length ? 1 : 0;
