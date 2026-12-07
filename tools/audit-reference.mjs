// Read-only inventory of the user-supplied capture. Never executes its scripts.
import { readFile, readdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { JSDOM } from 'jsdom';

const directory = path.resolve('reference');
const manifest = JSON.parse(await readFile(path.join(directory, 'manifest.json'), 'utf8'));
const mapping = Object.entries(manifest.mapping);
const report = { source: manifest.seed_url, capturedAt: manifest.captured_at, assets: [], pages: [], findings: [] };
for (const name of await readdir(path.join(directory, 'assets'))) {
  const location = path.join(directory, 'assets', name);
  if (!(await stat(location)).isFile()) continue;
  const bytes = await readFile(location);
  const source = mapping.find(([, value]) => value.local_path === `assets/${name}`);
  report.assets.push({ file: `assets/${name}`, bytes: bytes.length, type: source?.[1].content_type || 'unknown', source: source?.[0] || null, sha256: createHash('sha256').update(bytes).digest('hex') });
}
for (const file of ['index.html', 'about.html']) {
  const d = new JSDOM(await readFile(path.join(directory, file), 'utf8')).window.document;
  const missing = [];
  for (const el of d.querySelectorAll('[src],[href]')) {
    const url = el.getAttribute('src') || el.getAttribute('href');
    if (!url || /^(https?:|#|mailto:|callto:|tel:)/.test(url)) continue;
    try { await stat(path.resolve(directory, url.split('#')[0])); } catch { missing.push(url); }
  }
  report.pages.push({ file, title: d.title, headings: [...d.querySelectorAll('h1,h2,h3')].map(el => el.textContent.trim()), sections: [...d.querySelectorAll('section')].map(el => el.className), styles: [...d.querySelectorAll('link[rel=stylesheet]')].map(el => el.href), scripts: [...d.querySelectorAll('script[src]')].map(el => el.src), missingLocalReferences: [...new Set(missing)] });
}
report.findings = [
  'The supplied index uses the dark theme; it does not have the light-mode wrapper.',
  'Main art direction: charcoal, bronze, Montserrat, vertical uppercase hero word, right-offset photograph, overlapping caption, manual carousel indicators.',
  'Home contains folding studio content, image services, architecture and interior galleries, process, testimonials, newsletter, news, and large footer.',
  'About contains a wide banner, tabbed text/image introduction, service grid, counters, team, FAQ, and shared footer.',
  'Captured behavior depends on jQuery, Bootstrap/Popper, Slick, Isotope/imagesLoaded, Magnific Popup, Nice Select, appear, and WOW. Custom script provides sticky header, dropdowns, portfolio filters, linked process sliders, gallery interactions, counters, scroll-to-top, and a preloader.',
  'The About HTML retains original asset paths that are absent from this capture. The manifest maps the hashed homepage assets only.',
  'The rebuilt site uses original HTML/CSS/JS, separately obtained Montserrat, and the existing licensed illustrative photography. Template scripts and proprietary images are not shipped as Fusions assets.',
  'Unverified counters, team members, testimonials, news entries, and newsletter subscriptions are omitted from Fusions.',
  'Visual browser verification could not run because the browser access host is unavailable.',
];
await writeFile('review/reference-audit.json', JSON.stringify(report, null, 2));
console.log(`Audited ${report.assets.length} assets and ${report.pages.length} pages. Full inventory: review/reference-audit.json`);
console.log(report.pages.map(p => `${p.file}: ${p.missingLocalReferences.length} missing local references`).join('\n'));
