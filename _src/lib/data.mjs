// Derived data: house 7 layouts catalog, news, construction archive.
import fs from 'node:fs';
import path from 'node:path';
import { readJSON, ROOT, u, esc } from './core.mjs';

const num = (s) => parseFloat(String(s).replace(',', '.'));
export const fmtArea = (n) => n.toFixed(2).replace('.', ',').replace(/,?0+$/, (m) => (m.startsWith(',') ? '' : m)).replace(/,$/, '');

function parseFloors(str) {
  const out = new Set();
  String(str).split(',').map((t) => t.trim()).filter(Boolean).forEach((t) => {
    const m = t.match(/^(\d+)\s*-\s*(\d+)$/);
    if (m) for (let i = +m[1]; i <= +m[2]; i++) out.add(i);
    else if (/^\d+$/.test(t)) out.add(+t);
  });
  return [...out].sort((a, b) => a - b);
}
export function compressFloors(nums) {
  const r = [];
  for (let i = 0; i < nums.length; i++) {
    let j = i;
    while (j + 1 < nums.length && nums[j + 1] === nums[j] + 1) j++;
    r.push(j > i ? `${nums[i]}–${nums[j]}` : `${nums[i]}`);
    i = j;
  }
  return r.join(', ');
}

const pdfPath = (p) => {
  if (!p) return null;
  const m = p.match(/\/flats\/7\/([ab])\/(.+\.pdf)$/);
  if (!m) return null;
  const rel = `assets/docs/plans/${m[1]}/${m[2]}`;
  return fs.existsSync(path.join(ROOT, rel)) ? rel : null;
};
export const fileUrl = (rel) => u(rel.split('/').map((s, i) => (i < 3 ? s : encodeURIComponent(s))).join('/'));

const ROOM_WORD = { 1: '1-кімнатна', 2: '2-кімнатна', 3: '3-кімнатна', 4: '4-кімнатна' };

// ---------------- House 7 ----------------
const H7 = readJSON('house7.json');
const MARKS = readJSON('layouts.json')['7'];

export const FLOORS = H7.floors.map((f) => {
  const blockMarks = MARKS[f.block] || MARKS[f.block === 'А' ? 'A' : f.block] || [];
  const mk = blockMarks.find((x) => x.id === f.id);
  return {
    ...f,
    floorNums: parseFloors(f.floors),
    pdfRel: pdfPath(f.pdf),
    marks: mk ? mk.flats : [],
  };
}).sort((a, b) => (a.block === b.block ? a.floorNums[0] - b.floorNums[0] : a.block.localeCompare(b.block, 'uk')));

const byType = new Map();
for (const fl of FLOORS) {
  for (const p of fl.polys) {
    const f = H7.flats[p.flat];
    if (!f) continue;
    const code = f.type.replace(/C/g, 'С');
    if (!byType.has(code)) {
      byType.set(code, {
        code, rooms: parseInt(code, 10), block: fl.block, total: num(f.total), living: num(f.living),
        roomsList: f.rooms, plan: f.plan, pdfRel: pdfPath(f.pdf), floors: new Set(), flats: [],
      });
    }
    const t = byType.get(code);
    fl.floorNums.forEach((n) => t.floors.add(n));
    t.flats.push(p.flat);
  }
}
export const LAYOUTS = [...byType.values()].map((t) => {
  const floors = [...t.floors].sort((a, b) => a - b);
  return {
    ...t,
    floors,
    floorsText: compressFloors(floors),
    title: ROOM_WORD[t.rooms] || `${t.rooms}-кімнатна`,
    slug: 'l-' + t.code.toLowerCase().replace('с', 's').replace('*', 'x'),
  };
}).sort((a, b) => a.rooms - b.rooms || a.total - b.total);

export const LAYOUT_BY_FLAT = {};
LAYOUTS.forEach((l) => l.flats.forEach((id) => { LAYOUT_BY_FLAT[id] = l.slug; }));

export const ROOM_GROUPS = [1, 2, 3, 4].map((r) => {
  const ls = LAYOUTS.filter((l) => l.rooms === r);
  return { rooms: r, count: ls.length, min: Math.min(...ls.map((l) => l.total)), max: Math.max(...ls.map((l) => l.total)), sample: ls[0] };
}).filter((g) => g.count);

export const MIN_AREA = Math.min(...LAYOUTS.map((l) => l.total));

// ---------------- News ----------------
const RAW_NEWS = readJSON('news.json');
const catOf = (t) => {
  if (/^Хід будівництва/i.test(t)) return { key: 'construction', label: 'Хід будівництва' };
  if (/умов|знижк|акці|розстроч|розтермін|продаж|бронюванн|ціни|вигідн|промо|кешбек/i.test(t)) return { key: 'offers', label: 'Акції та продаж' };
  return { key: 'news', label: 'Новини комплексу' };
};
export const NEWS = RAW_NEWS.map((n) => {
  let lead = n.lead || '';
  if (lead.startsWith(n.title)) lead = lead.slice(n.title.length).trim();
  return { ...n, lead, cat: catOf(n.title), path: `ua/news/11/${n.slug}/` };
});
export const NEWS_BY_SLUG = Object.fromEntries(NEWS.map((n) => [n.slug, n]));

/** Rewrite links inside imported news HTML for the new site structure. */
export function rewriteBody(html) {
  html = html.replace(/(<li[^>]*>(?:\s|&nbsp;|<(?:p|span|strong|b)[^>]*>)*)(?:[–—-]|&ndash;|&mdash;)\s*(?:&nbsp;)?/g, '$1');
  return html.replace(/href="([^"]*)"/g, (m, href) => {
    let h = href.replace(/&amp;/g, '&').replace(/^https?:\/\/(www\.)?dibrovapark\.com\.ua/, '');
    // CMS editor artefacts like "real_admin/edit/…/Text%20https:/host/…" → recover the embedded URL
    const embedded = decodeURIComponent(h).match(/https?:\/\/?([^\s]+)$/);
    if (!/^https?:/.test(h) && embedded) h = 'https://' + embedded[1].replace(/^\/+/, '');
    if (/^(tel:|mailto:)/.test(h)) return `href="${esc(h)}"`;
    if (/^https?:/.test(h)) return `href="${esc(h)}" target="_blank" rel="noopener"`;
    if (h.startsWith('/public/files/docs/')) {
      const name = h.split('/').pop();
      if (fs.existsSync(path.join(ROOT, 'assets/docs', name))) return `href="${u('assets/docs/' + name)}" target="_blank" rel="noopener"`;
      return `href="https://dibrovapark.com.ua${esc(h)}" target="_blank" rel="noopener"`;
    }
    if (h.startsWith('/public/')) return `href="https://dibrovapark.com.ua${esc(h)}" target="_blank" rel="noopener"`;
    if (h.startsWith('/ua/flats')) return `href="${u('ua/flats/')}"`;
    if (h.startsWith('/ua/gallery/hid-budivnytstva')) return `href="${u('ua/gallery/hid-budivnytstva/')}"`;
    const nm = h.match(/^\/ua\/news\/11\/([^/?#]+)\/?/);
    if (nm) return `href="${u(NEWS_BY_SLUG[nm[1]] ? `ua/news/11/${nm[1]}/` : 'ua/news/')}"`;
    const map = { '/ua/buyers/': 'ua/buyers/', '/ua/contacts/': 'ua/contacts/', '/ua/about/': 'ua/about/', '/ua/gallery/': 'ua/gallery/', '/ua/news/': 'ua/news/', '/ua/about/presentation/': 'ua/about/presentation/' };
    const key = Object.keys(map).find((k) => h.startsWith(k));
    if (key) return `href="${u(map[key])}"`;
    if (h === '/' || h === '/ua/') return `href="${u('')}"`;
    return `href="${esc(h)}"`;
  });
}

// ---------------- Construction ----------------
const RAW_CONS = readJSON('construction.json');
export const CONSTRUCTION = RAW_CONS.map((y) => ({
  ...y,
  months: y.months.map((m) => {
    const rep = m.report && m.report.match(/\/ua\/news\/11\/([^/]+)\//);
    return { ...m, sel: m.sel || [], total: m.photos.length, reportPath: rep && NEWS_BY_SLUG[rep[1]] ? `ua/news/11/${rep[1]}/` : null, key: `m-${m.id}` };
  }),
}));
export const LATEST_MONTH = CONSTRUCTION[0].months.find((m) => m.sel.length);
