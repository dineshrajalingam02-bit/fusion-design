import { readFile, access, readdir } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { JSDOM, VirtualConsole } from 'jsdom';
import { projects, conceptArchive, team, offices, services, images, clientThirdSlide } from '../content.mjs';

const root = path.resolve(import.meta.dirname, '..');
const files = (await readdir(root)).filter(f => f.endsWith('.html')).concat([...projects, ...conceptArchive].map(p => `projects/${p.slug}.html`));
const script = await readFile(path.join(root, 'assets/site.js'), 'utf8');
const documents = new Map();
let checks = 0;
const ok = (value, message) => { assert.ok(value, message); checks++; };
const eq = (value, expected, message) => { assert.equal(value, expected, message); checks++; };
const errors = [];
function interactive(html, file, width = 1440, query = '') {
  const vc = new VirtualConsole();
  vc.on('jsdomError', error => errors.push(error));
  const dom = new JSDOM(html, { url: `http://localhost/fusion-design/${file}${query}`, runScripts: 'outside-only', virtualConsole: vc, pretendToBeVisual: true });
  const { window } = dom;
  const media = { matches: width <= 760, addEventListener(_name, fn) { this.changed = fn; } };
  window.matchMedia = query => query.includes('reduced-motion') ? { matches: true, addEventListener() {} } : media;
  window.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  window.HTMLDialogElement.prototype.close = function () { this.open = false; this.dispatchEvent(new window.Event('close')); };
  window.eval(script);
  return { dom, window, d: window.document, media };
}

for (const file of files) {
  const html = await readFile(path.join(root, file), 'utf8');
  ok(!/[\u00c2\u00c3\ufffd]|\u00e2\u20ac/.test(html), `${file}: no malformed text encoding`);
  const doc = new JSDOM(html).window.document;
  documents.set(file, doc);
  eq(doc.querySelectorAll('h1').length, 1, `${file}: one h1`);
  ok(doc.title.includes('FDC'), `${file}: branded title`);
  ok(doc.querySelector('meta[name="description"]')?.content.length > 30, `${file}: description`);
  ok(doc.querySelector('meta[name="viewport"]'), `${file}: viewport`);
  eq(doc.documentElement.lang, 'en', `${file}: language`);
  eq(doc.querySelectorAll('main').length, 1, `${file}: main landmark`);
  const ids = [...doc.querySelectorAll('[id]')].map(el => el.id);
  eq(ids.length, new Set(ids).size, `${file}: unique ids`);
  for (const element of doc.querySelectorAll('img')) {
    ok(element.getAttribute('alt') !== null, `${file}: image alt`);
    ok(element.width > 0 && element.height > 0, `${file}: image reserves space`);
  }
  for (const element of doc.querySelectorAll('input,select,textarea')) {
    ok(doc.querySelector(`label[for="${element.id}"]`), `${file}: labeled form control`);
    for (const id of (element.getAttribute('aria-describedby') || '').split(' ').filter(Boolean)) ok(doc.getElementById(id), `${file}: valid describedby`);
  }
  const active = doc.querySelector('#main-navigation [aria-current]');
  if (!['404.html', 'preview-notes.html'].includes(file)) ok(active, `${file}: active navigation`);
  if (file.startsWith('projects/')) eq(active.textContent, 'Projects', `${file}: detail active state`);
  const { d, window, dom, media } = interactive(html, file, 390);
  const toggle = d.querySelector('.menu-toggle');
  const menu = d.querySelector('#main-navigation');
  eq(menu.hidden, true, `${file}: mobile menu starts closed`);
  toggle.click();
  eq(menu.hidden, false, `${file}: mobile menu opens`);
  eq(toggle.getAttribute('aria-expanded'), 'true', `${file}: expanded state`);
  menu.querySelector('a').focus();
  d.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  eq(menu.hidden, true, `${file}: Escape closes menu`);
  eq(d.activeElement, toggle, `${file}: menu focus returns`);
  toggle.click();
  const last = [...menu.querySelectorAll('a')].at(-1);
  last.focus();
  d.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true }));
  eq(d.activeElement, toggle, `${file}: focus cycles in open menu`);
  media.matches = false; media.changed();
  eq(menu.hidden, false, `${file}: desktop resize restores navigation`);
  eq(d.body.classList.contains('menu-open'), false, `${file}: desktop scroll unlocked`);
  dom.window.close();
}

eq(new Set([...documents.values()].map(doc => doc.title)).size, files.length, 'Unique page titles');
eq(new Set([...documents.values()].map(doc => doc.querySelector('meta[name="description"]').content)).size, files.length, 'Unique descriptions');

{
  const teamDoc = documents.get('team.html');
  eq(teamDoc.querySelectorAll('.team-member').length, team.length, 'Every supplied team member is present');
  for (const member of team) ok(teamDoc.querySelector('.team-grid').textContent.includes(member.name), `Team includes ${member.name}`);
  const contact = documents.get('contact.html');
  eq(contact.querySelectorAll('.office-grid article').length, offices.length, 'Every office is present');
  ok(!contact.querySelector('.office-grid').textContent.includes('Bengaluru'), 'Removed Bengaluru office is absent');
  ok(contact.querySelector('a[href="mailto:fusionsdesignz@gmail.com"]'), 'Client email link is available');
  ok(contact.querySelector('a[href="https://wa.me/919840335335"]'), 'Client WhatsApp link is available');
  const serviceDoc = documents.get('services.html');
  eq([...serviceDoc.querySelectorAll('.service-detail')].map(el => el.id).join(','), 'architecture,construction,interiors,hvac', 'Client service order is preserved');
  for (const service of services) {
    eq(serviceDoc.querySelectorAll(`#${service.id} .service-description br`).length, service.expertise ? 0 : 1, `${service.id}: requested description format retained`);
    eq(serviceDoc.querySelectorAll(`#${service.id} .service-sectors li`).length, 4, `${service.id}: all four sectors retained`);
  }
  ok(!serviceDoc.body.textContent.includes('await client confirmation'), 'Services no longer show an obsolete confirmation notice');
  eq(documents.get('index.html').querySelectorAll('.home-projects .project-card').length, 3, 'Homepage presents a curated selection');
  ok(documents.get('index.html').querySelectorAll('[data-hero-slide]')[2].querySelector('img').getAttribute('src').includes(clientThirdSlide), 'Third homepage slide uses the supplied kitchen image');
  const usedClientImages = new Set([...projects.flatMap(project => project.gallery), clientThirdSlide]);
  for (const key of Object.keys(images).filter(key => key.startsWith('client/'))) ok(usedClientImages.has(key), `${key}: supplied image is used on the website`);
  for (const project of projects) {
    ok(project.gallery.every(key => key.startsWith('client/')), `${project.slug}: client project gallery contains supplied assets`);
    if (project.status === 'Upcoming') ok(documents.get(`projects/${project.slug}.html`).body.textContent.includes('Upcoming'), `${project.slug}: upcoming status remains visible`);
  }
}

{
  const { dom, d, window } = interactive(await readFile(path.join(root, 'index.html'), 'utf8'), 'index.html');
  const hero = d.querySelector('[data-hero]');
  const visible = () => [...hero.querySelectorAll('[data-hero-slide]')].filter(slide => !slide.hidden);
  eq(visible().length, 1, 'Exactly one initial hero slide');
  eq(hero.querySelector('.hero-controls').hidden, false, 'Hero controls progressively enabled');
  eq(hero.querySelector('.hero-playback').textContent, 'Play', 'Reduced-motion preference starts slideshow paused');
  hero.querySelector('.hero-next').click();
  ok(visible()[0].textContent.includes('Create'), 'Next hero slide displayed');
  eq(hero.querySelector('.hero-position').textContent, '02 / 03', 'Hero live position updated');
  hero.querySelector('[data-hero-index="2"]').click();
  ok(visible()[0].textContent.includes('Live'), 'Direct hero selection');
  hero.querySelector('.hero-controls').dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
  ok(visible()[0].textContent.includes('Design'), 'Keyboard hero selection wraps');
  eq(visible().length, 1, 'Only active hero slide exposed');
  hero.querySelector('.hero-previous').click();
  eq(hero.querySelector('[aria-pressed="true"]').dataset.heroIndex, '2', 'Previous hero selection wraps');
  const folds = [...d.querySelectorAll('.studio-fold')];
  eq(folds.filter(fold => fold.open).length, 1, 'One studio fold initially open');
  folds[1].querySelector('summary').click();
  eq(folds[0].open, false, 'Previous studio fold closes');
  eq(folds[1].open, true, 'Selected studio fold opens');
  folds[1].querySelector('summary').click();
  eq(folds[1].open, true, 'Active studio fold remains available');
  dom.window.close();
}

{
  const { dom, d, window } = interactive(await readFile(path.join(root, 'about.html'), 'utf8'), 'about.html');
  const tabs = [...d.querySelectorAll('[role="tab"]')];
  const panels = [...d.querySelectorAll('[role="tabpanel"]')];
  eq(panels.filter(panel => !panel.hidden).length, 1, 'One initial About panel');
  tabs[1].click();
  eq(tabs[1].getAttribute('aria-selected'), 'true', 'About tab click updates selected state');
  eq(panels[1].hidden, false, 'About mission content exposed');
  tabs[1].dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
  eq(d.activeElement, tabs[2], 'About tabs keyboard navigation');
  eq(panels[2].hidden, false, 'About vision content exposed');
  tabs[2].dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Home', bubbles: true, cancelable: true }));
  eq(d.activeElement, tabs[0], 'About tabs Home key');
  eq(tabs.filter(tab => tab.tabIndex === 0).length, 1, 'About tabs use one tab stop');
  dom.window.close();
}

{
  const css = await readFile(path.join(root, 'assets/site.css'), 'utf8');
  const dom = new JSDOM(`<style>${css}</style>`);
  ok(dom.window.document.styleSheets[0].cssRules.length > 100, 'Stylesheet parses into complete rule set');
  ok(css.includes('@media(prefers-reduced-motion:reduce)'), 'Reduced motion styles present');
  ok(css.includes('@media(max-width:480px)'), 'Small mobile breakpoint present');
  dom.window.close();
}

for (const [file, doc] of documents) {
  for (const el of doc.querySelectorAll('[href],[src],[srcset]')) {
    const values = [el.getAttribute('href'), el.getAttribute('src'), ...(el.getAttribute('srcset') || '').split(',').map(v => v.trim().split(' ')[0])].filter(Boolean);
    for (const value of values) {
      if (/^(https?:|mailto:|tel:|data:)/.test(value)) continue;
      const url = new URL(value, `http://local/${file}`);
      const target = decodeURIComponent(url.pathname.slice(1));
      const resolved = path.resolve(root, target);
      ok(resolved.startsWith(root + path.sep), `${file}: link stays inside root`);
      await access(resolved);
      checks++;
      if (url.hash && documents.has(target)) ok(documents.get(target).getElementById(url.hash.slice(1)), `${file}: valid anchor ${value}`);
    }
  }
}

{
  const { dom, d } = interactive(await readFile(path.join(root, 'projects.html'), 'utf8'), 'projects.html');
  eq(d.querySelector('.filter-bar').hidden, false, 'Filters progressively enabled');
  for (const button of d.querySelectorAll('[data-filter]')) {
    button.click();
    const category = button.dataset.filter;
    const isStatus = ['Ongoing', 'Completed', 'Upcoming'].includes(category);
    const visible = [...d.querySelectorAll('.project-card')].filter(card => !card.hidden);
    eq(visible.length, projects.filter(p => isStatus ? p.status === category : category === 'All' || p.category === category).length, `Correct ${category} count`);
    ok(visible.every(card => isStatus ? card.dataset.status === category : category === 'All' || card.dataset.category === category), `Correct ${category} results`);
    if (category === 'Constructions') eq(d.querySelector('#constructions-projects').hidden, false, 'Constructions heading is visible when selected');
    if (isStatus) {
      eq(d.querySelector(`[data-project-status="${category}"]`).hidden, false, `${category} category is available even without projects`);
      if (!visible.length) {
        ok(d.querySelector(`[data-project-status="${category}"] h2`), `${category} heading is present`);
        eq(d.querySelector(`[data-project-status="${category}"] .project-empty-state`), null, `${category} has no placeholder text`);
      }
    }
    if (category === 'Upcoming') {
      eq(d.querySelector('[aria-labelledby="collection-title"]').hidden, true, 'Upcoming filter hides the regular collection');
      eq(d.querySelector('#upcoming-projects').hidden, false, 'Upcoming section stays visible');
    }
    eq(d.querySelectorAll('[aria-pressed="true"]').length, 1, 'One active filter');
    ok(d.querySelector('#filter-count').textContent.startsWith(String(visible.length)), 'Live count updated');
  }
  d.querySelector('[data-filter="All"]').click();
  eq(d.querySelectorAll('.project-card[hidden]').length, 0, 'All filter restores projects');
  eq(d.querySelectorAll('[data-project-status][hidden]').length, 0, 'All filter shows every requested status heading');
  eq(d.querySelector('#constructions-projects').hidden, false, 'All filter shows Constructions heading');
  dom.window.close();
}

for (const p of projects) {
  const file = `projects/${p.slug}.html`;
  const { dom, d, window } = interactive(await readFile(path.join(root, file), 'utf8'), file);
  const links = [...d.querySelectorAll('[data-lightbox]')];
  const dialog = d.querySelector('dialog');
  links[0].click();
  eq(dialog.open, true, `${p.slug}: gallery opens`);
  eq(dialog.querySelector('img').src, links[0].href, `${p.slug}: first gallery image`);
  dialog.querySelector('[data-next]').click();
  eq(dialog.querySelector('img').src, links[1 % links.length].href, `${p.slug}: next image`);
  dialog.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowLeft' }));
  eq(dialog.querySelector('img').src, links[0].href, `${p.slug}: keyboard previous`);
  dialog.querySelector('[data-prev]').click();
  eq(dialog.querySelector('img').src, links.at(-1).href, `${p.slug}: wraps gallery`);
  dialog.querySelector('[data-close]').click();
  eq(dialog.open, false, `${p.slug}: gallery closes`);
  eq(d.activeElement, links[0], `${p.slug}: gallery focus returned`);
  dom.window.close();
}

{
  const { dom, d, window } = interactive(await readFile(path.join(root, 'contact.html'), 'utf8'), 'contact.html', 390, '?service=interiors');
  const form = d.querySelector('form');
  const submit = () => form.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
  eq(form.elements.service.value, 'interiors', 'Service inquiry preselection');
  submit();
  eq(d.querySelectorAll('[aria-invalid="true"]').length, 3, 'Required fields validated');
  eq(d.activeElement, form.elements.name, 'First invalid field focused');
  form.elements.name.value = '   '; form.elements.email.value = 'invalid'; form.elements.message.value = 'too short';
  submit();
  eq(d.querySelectorAll('[aria-invalid="true"]').length, 3, 'Whitespace, email, minimum length validated');
  form.elements.name.value = '<img src=x onerror=alert(1)>';
  form.elements.email.value = 'preview@example.com';
  form.elements.message.value = 'A light-filled family home with warm materials.';
  submit();
  eq(d.querySelector('#inquiry-review').hidden, false, 'Valid inquiry opens review');
  eq(form.hidden, true, 'Form hidden while reviewing');
  ok(d.querySelector('#review-details').textContent.includes('<img src=x onerror=alert(1)>'), 'User input shown as literal text');
  eq(d.querySelectorAll('#review-details img').length, 0, 'User input is not executed as HTML');
  ok(d.querySelector('#inquiry-review').textContent.includes('Nothing has been sent'), 'Accurate preview feedback');
  let downloaded = false;
  window.URL.createObjectURL = blob => { eq(blob.type, 'text/plain;charset=utf-8', 'Download is a text brief'); return 'blob:test'; };
  window.URL.revokeObjectURL = () => {};
  window.HTMLAnchorElement.prototype.click = function () { downloaded = this.download === 'fdc-project-inquiry.txt'; };
  d.querySelector('#download-inquiry').click();
  ok(downloaded, 'Brief download action creates named file');
  d.querySelector('#edit-inquiry').click();
  eq(form.hidden, false, 'Edit restores form');
  eq(form.elements.message.value, 'A light-filled family home with warm materials.', 'Edit preserves draft');
  dom.window.close();
}

{
  const dom = new JSDOM(await readFile(path.join(root, 'index.html'), 'utf8'), { url: 'http://localhost/fusion-design/', runScripts: 'outside-only', pretendToBeVisual: true });
  const { window } = dom;
  window.matchMedia = () => ({ matches: false, addEventListener() {} });
  const timers = new Map();
  let sequence = 0;
  window.setTimeout = (callback, delay) => { const id = ++sequence; timers.set(id, { callback, delay }); return id; };
  window.clearTimeout = id => timers.delete(id);
  window.eval(script);
  const hero = window.document.querySelector('[data-hero]');
  const position = () => hero.querySelector('.hero-position').textContent;
  const tick = () => {
    eq(timers.size, 1, 'Only one slideshow timer is active');
    const [id, timer] = [...timers][0];
    eq(timer.delay, 6000, 'Slideshow interval allows six seconds between changes');
    timers.delete(id); timer.callback();
  };
  tick(); eq(position(), '02 / 03', 'Autoplay advances to second slide');
  const outgoing = hero.querySelector('.hero-fade-out');
  ok(outgoing, 'Outgoing slide remains visible for crossfade');
  eq(outgoing.getAttribute('aria-hidden'), 'true', 'Outgoing visual copy is hidden from assistive technology');
  outgoing.dispatchEvent(new window.Event('animationend'));
  eq(hero.querySelector('.hero-fade-out'), null, 'Outgoing visual copy removed after fade completes');
  tick(); eq(position(), '03 / 03', 'Autoplay advances to third slide');
  tick(); eq(position(), '01 / 03', 'Autoplay loops to first slide');
  hero.dispatchEvent(new window.MouseEvent('mouseenter'));
  eq(timers.size, 1, 'Hover does not interrupt autoplay');
  tick(); eq(position(), '02 / 03', 'Autoplay continues while pointer rests on banner');
  hero.dispatchEvent(new window.MouseEvent('mouseleave'));
  eq(timers.size, 1, 'Leaving banner resumes automatic changes');
  hero.querySelector('.hero-playback').click();
  eq(timers.size, 0, 'Pause button stops autoplay');
  hero.querySelector('.hero-playback').click();
  eq(timers.size, 1, 'Play button resumes autoplay');
  hero.querySelector('.hero-next').focus();
  eq(timers.size, 0, 'Keyboard focus pauses automatic changes');
  hero.querySelector('.hero-next').blur();
  eq(timers.size, 1, 'Autoplay resumes after focus leaves banner');
  hero.dispatchEvent(new window.Event('pointerdown', { bubbles: true }));
  hero.querySelector('.hero-next').focus();
  hero.querySelector('.hero-next').click();
  eq(timers.size, 1, 'Pointer click and resulting focus do not stop autoplay');
  tick();
  eq(position(), '01 / 03', 'Automatic rotation continues after manual pointer selection');
  window.document.querySelector('.brand').focus();
  Object.defineProperty(window.document, 'hidden', { configurable: true, value: true });
  window.document.dispatchEvent(new window.Event('visibilitychange'));
  eq(timers.size, 0, 'Hidden tab pauses autoplay');
  dom.window.close();
}

ok(errors.length === 0, `No JavaScript runtime errors: ${errors.map(e => e.message).join(', ')}`);
console.log(`PASS: ${checks} structure, link, accessibility, and DOM interaction checks across ${files.length} pages.`);
console.log('DOM checks do not verify rendered layout, image crops, native dialog Escape behavior, or actual downloaded file contents. Browser visual QA is still required.');

if (process.argv.includes('--http')) {
  const base = 'http://localhost/fusion-design/';
  const resources = [...new Set([...files, 'assets/site.css?v=2', 'assets/site.js?v=2', ...Object.keys((await import('../content.mjs')).images).flatMap(key => [`assets/${key}.jpg`, `assets/${key}-small.jpg`]), 'assets/montserrat-variable.ttf'])];
  for (const resource of resources) {
    const response = await fetch(base + resource);
    eq(response.status, 200, `${resource}: HTTP 200`);
    ok((await response.arrayBuffer()).byteLength > 0, `${resource}: nonempty HTTP body`);
  }
  const missing = await fetch(base + 'missing-page');
  eq(missing.status, 404, 'Unknown URL returns HTTP 404');
  ok((await missing.text()).includes('A different'), 'Custom 404 page served');
  for (const resource of ['content.mjs', 'client-portfolio.mjs', 'tools/build.mjs', 'package.json', 'node_modules/jsdom/package.json']) {
    eq((await fetch(base + resource)).status, 403, `${resource}: source is not served`);
  }
  console.log(`PASS: ${resources.length} local page/asset HTTP responses, custom 404, and development-source restrictions.`);
}
