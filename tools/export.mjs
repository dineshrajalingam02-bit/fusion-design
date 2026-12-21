import { cp, mkdir, readdir, copyFile, readFile, access } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

// Only public website files enter the deployment output. Source and references stay local.
const root = path.resolve(import.meta.dirname, '..');
const output = path.join(root, 'dist');
await mkdir(output, { recursive: true });
const pages = (await readdir(root)).filter(name => name.endsWith('.html'));
for (const page of pages) await copyFile(path.join(root, page), path.join(output, page));
for (const directory of ['assets', 'projects']) {
  await cp(path.join(root, directory), path.join(output, directory), { recursive: true });
}
for (const blocked of ['reference', 'reference-2', 'review', 'tools', 'node_modules', 'content.mjs', 'client-portfolio.mjs', 'package.json', '.htaccess']) {
  let exists = false;
  try { await access(path.join(output, blocked)); exists = true; } catch {}
  assert.equal(exists, false, `Deployment must exclude ${blocked}`);
}
const projectPages = (await readdir(path.join(output, 'projects'))).filter(name => name.endsWith('.html'));
for (const file of [...pages, ...projectPages.map(name => `projects/${name}`)]) {
  const html = await readFile(path.join(output, file), 'utf8');
  assert.ok(html.includes('Fusions'), `${file} must contain the website`);
  for (const match of html.matchAll(/(?:src|href)="([^"#][^"]*)"/g)) {
    if (/^(https?:|mailto:|tel:|data:)/.test(match[1])) continue;
    const url = new URL(match[1], `http://local/${file}`);
    await access(path.join(output, decodeURIComponent(url.pathname)));
  }
}
console.log(`Vercel output ready: dist/ (${pages.length + projectPages.length} pages, assets and project galleries).`);
