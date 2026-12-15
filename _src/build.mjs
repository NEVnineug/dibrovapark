// Static site generator for the Dibrova Park website.
// Usage: node _src/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, abs, redirectPage, setCurrent } from './lib/core.mjs';
import { NEWS, CONSTRUCTION } from './lib/data.mjs';
import { homePage } from './pages/home.mjs';
import { flatsPage } from './pages/flats.mjs';
import { buyersPage } from './pages/buyers.mjs';
import { aboutPage } from './pages/about.mjs';
import { galleryPage, constructionPage } from './pages/gallery.mjs';
import { newsListPage, newsArticlePage, contactsPage, presentationPage, thanksPage, notFoundPage } from './pages/misc.mjs';

const write = (rel, content) => {
  const file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
};
const writePage = (p, html) => write(p ? `${p}index.html` : 'index.html', html);

// Clean previously generated page folders (keep assets & sources)
for (const dir of ['ua']) fs.rmSync(path.join(ROOT, dir), { recursive: true, force: true });

// Each entry renders lazily, after the current path is set, so relative URLs get the right depth.
const pages = [
  ['', homePage],
  ['ua/flats/', flatsPage],
  ['ua/buyers/', buyersPage],
  ['ua/about/', aboutPage],
  ['ua/about/presentation/', presentationPage],
  ['ua/gallery/', galleryPage],
  ['ua/gallery/hid-budivnytstva/', constructionPage],
  ['ua/news/', newsListPage],
  ['ua/contacts/', contactsPage],
  ['ua/dyakuyemo/', thanksPage],
  ...NEWS.map((n) => [n.path, () => newsArticlePage(n)]),
];
for (const [p, render] of pages) { setCurrent(p); writePage(p, render()); }
setCurrent('');

// 404 (served from any URL → uses a <base> set at runtime)
setCurrent('');
write('404.html', notFoundPage().replace('<head>\n', `<head>\n<script>(function(){var p=location.pathname.split('/');var b=/github\\.io$/.test(location.hostname)&&p[1]?'/'+p[1]+'/':'/';document.write('<base href="'+b+'">')})()</script>\n`).replace(/<link rel="canonical"[^>]*>\n/, ''));

// Old URLs of the previous site → new structure
const redirects = {
  'ua/': '',
  'ua/about/247/': 'ua/about/#genplan',
  'ua/about/100/': 'ua/about/#developer',
  'ua/about/248/': 'ua/about/#documents',
  'ua/flats/filter/': 'ua/flats/#catalog',
  'ua/flats/planlist/': 'ua/flats/#catalog',
  'ua/gallery/134/': 'ua/gallery/',
  'ua/gallery/realizovane/': 'ua/gallery/#realized',
  'ua/gallery/maket/': 'ua/about/#maket',
  'ua/news/11/': 'ua/news/',
};
for (const y of CONSTRUCTION) {
  redirects[`ua/gallery/hid-budivnytstva/${y.id}/`] = `ua/gallery/hid-budivnytstva/#y${y.year}`;
  for (const m of y.months) redirects[`ua/gallery/hid-budivnytstva/${y.id}/${m.id}/`] = `ua/gallery/hid-budivnytstva/#${m.key}`;
}
for (const [from, to] of Object.entries(redirects)) { setCurrent(from); writePage(from, redirectPage(to)(from)); }

// sitemap / robots / manifest
setCurrent('');
const today = new Date().toISOString().slice(0, 10);
const sm = pages.filter(([p]) => p !== 'ua/dyakuyemo/').map(([p]) => {
  const n = NEWS.find((x) => x.path === p);
  const prio = p === '' ? '1.0' : n ? '0.5' : '0.8';
  return `<url><loc>${abs(p)}</loc><lastmod>${n ? n.date : today}</lastmod><priority>${prio}</priority></url>`;
}).join('\n');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sm}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /_src/\nDisallow: /ua/dyakuyemo/\n\nSitemap: ${abs('sitemap.xml')}\n`);
write('site.webmanifest', JSON.stringify({ name: 'ЖК Діброва Парк', short_name: 'Діброва Парк', lang: 'uk', start_url: './', display: 'standalone', background_color: '#FFFFFF', theme_color: '#0D3B30', icons: [{ src: 'assets/img/brand/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'assets/img/brand/icon-512.png', sizes: '512x512', type: 'image/png' }] }, null, 2));
write('.nojekyll', '');

// Static assets from sources
fs.mkdirSync(path.join(ROOT, 'assets/css'), { recursive: true });
fs.mkdirSync(path.join(ROOT, 'assets/js'), { recursive: true });
const css = fs.readFileSync(path.join(ROOT, '_src/styles/main.css'), 'utf8');
const minCss = css
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\s*([{};,>])\s*/g, '$1')
  .replace(/;}/g, '}')
  .trim();
write('assets/css/main.css', minCss + '\n');
for (const f of ['main.js', 'config.js']) fs.copyFileSync(path.join(ROOT, '_src/scripts', f), path.join(ROOT, 'assets/js', f));

console.log(`Built ${pages.length} pages + ${Object.keys(redirects).length} redirects`);
