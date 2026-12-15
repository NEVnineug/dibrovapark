// Core helpers: escaping, URLs, images, icons, page shell.
import fs from 'node:fs';
import path from 'node:path';
import { SITE, NAV, CONTACTS, SOCIALS } from './content.mjs';

export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');
const DATA = path.join(ROOT, '_src', 'data');
export const readJSON = (f) => JSON.parse(fs.readFileSync(path.join(DATA, f), 'utf8'));
export const IMAGES = readJSON('images.json');
export const LOGO = fs.readFileSync(path.join(DATA, 'logo.svg'), 'utf8');
const MARK = fs.readFileSync(path.join(DATA, 'mark.svg'), 'utf8');
const LEAF_D = [...MARK.matchAll(/ d="([^"]+)"/g)][1][1];

export const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const attr = esc;
export const m2 = 'м<sup>2</sup>';
export const strip = (h = '') => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
export const truncate = (s, n) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s);

const MONTHS_GEN = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
export const fmtDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS_GEN[m - 1]} ${y}`; };

// ---- URL context (relative links so the site works on any sub-path) ----
let CURRENT = '';
export const setCurrent = (p) => { CURRENT = p; };
export const prefix = () => (CURRENT ? '../'.repeat(CURRENT.split('/').filter(Boolean).length) : './');
/** Internal URL: u('ua/flats/') or u('assets/css/main.css') */
export const u = (p = '') => {
  if (/^(https?:|mailto:|tel:|#)/.test(p)) return p;
  const pre = prefix();
  const clean = p.replace(/^\//, '');
  return clean === '' ? pre : pre + clean;
};
export const abs = (p = '') => SITE.url + '/' + p.replace(/^\//, '');

// ---- Images ----
export function imgData(src) {
  const d = IMAGES[src];
  if (!d) throw new Error('Image not in manifest: ' + src);
  const widths = Object.keys(d.files).map(Number).sort((a, b) => a - b);
  return { ...d, widths };
}
export const imgSrc = (src, want = 1280) => {
  const d = imgData(src);
  const w = d.widths.filter((x) => x <= want).pop() || d.widths[0];
  return u(d.files[w]);
};
export const imgLargest = (src) => { const d = imgData(src); return u(d.files[d.widths[d.widths.length - 1]]); };
export const imgAbs = (src, want = 1280) => { const d = imgData(src); const w = d.widths.filter((x) => x <= want).pop() || d.widths[0]; return abs(d.files[w]); };

/** Responsive <img>. opts: alt, sizes, cls, eager, max (largest width used as src) */
export function img(src, { alt = '', sizes = '100vw', cls = '', eager = false, max = 1280, style = '' } = {}) {
  const d = imgData(src);
  const srcset = d.widths.map((w) => `${u(d.files[w])} ${w}w`).join(', ');
  const w = d.widths.filter((x) => x <= max).pop() || d.widths[0];
  const h = Math.round((d.h * w) / d.w);
  return `<img src="${u(d.files[w])}" srcset="${srcset}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ''}${style ? ` style="${style}"` : ''} ${eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"'}>`;
}

// ---- Icons ----
const ICONS = {
  arrow: '<path d="M4 12h16M14 6l6 6-6 6"/>',
  'arrow-down': '<path d="M12 4v16M6 14l6 6 6-6"/>',
  'chev-left': '<path d="M15 5l-7 7 7 7"/>',
  'chev-right': '<path d="M9 5l7 7-7 7"/>',
  phone: '<path d="M5 4h3.2l1.6 4.2-2.1 1.3a11 11 0 0 0 6.8 6.8l1.3-2.1L20 15.8V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 0 1 5 4z"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>',
  check: '<path d="M4.5 12.5l4.8 4.8L19.5 7"/>',
  download: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.2a7 7 0 1 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.6"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="1.5"/><path d="M4 7l8 6 8-6"/>',
  metro: '<path d="M3.5 19 7.6 5.5 12 14.2l4.4-8.7L20.5 19"/><path d="M2.5 19h5M16.5 19h5"/>',
  shop: '<path d="M4 9h16l-1.2 10.2a1.5 1.5 0 0 1-1.5 1.3H6.7a1.5 1.5 0 0 1-1.5-1.3z"/><path d="M8.5 11V7.5a3.5 3.5 0 0 1 7 0V11"/>',
  tree: '<path d="M12 21v-7"/><path d="M12 14c-4.4 0-7-2.3-7-5.3 0-2.3 1.7-3.7 3.4-3.9C9 3.3 10.4 2.5 12 2.5s3 .8 3.6 2.3c1.7.2 3.4 1.6 3.4 3.9 0 3-2.6 5.3-7 5.3z"/><path d="M12 14l-2.8-2.8M12 11.5l2.6-2.6"/>',
  bolt: '<path d="M13.5 2.5 5 13.5h6.2l-1 8L19 10.5h-6.3z"/>',
  flame: '<path d="M12 21a6 6 0 0 0 6-6c0-3.6-2.5-5.6-4-8.5-.7 2-1.8 3-3 3.5C11.3 7.6 10.5 5 9 3.5 8.5 7 6 9.4 6 15a6 6 0 0 0 6 6z"/>',
  parking: '<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M10 16.5v-9h3.3a2.9 2.9 0 0 1 0 5.8H10"/>',
  shield: '<path d="M12 3 4.5 6v5.6c0 4.6 3.2 8 7.5 9.4 4.3-1.4 7.5-4.8 7.5-9.4V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
  bike: '<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l3.5-7h5.5L18 16M9.5 9 12 16h2.5M13.5 6.5h2.5"/>',
  play2: '<circle cx="12" cy="4.8" r="1.9"/><path d="M12 7v7M7.5 10h9M9 21l3-7 3 7"/>',
  ball: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 2.6 3 14.4 0 17M12 3.5c-3 2.6-3 14.4 0 17"/>',
  file: '<path d="M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8z"/><path d="M14 3.5V8h4.5M9 13h6M9 16.5h4"/>',
  camera: '<rect x="3" y="6.5" width="18" height="13" rx="2"/><circle cx="12" cy="13" r="3.4"/><path d="M8.5 6.5 10 4.5h4l1.5 2"/>',
  plan: '<rect x="3.5" y="3.5" width="17" height="17" rx="1"/><path d="M3.5 11h7v9.5M14.5 3.5V12h6"/>',
  percent: '<path d="M18.5 5.5l-13 13"/><circle cx="7.5" cy="7.5" r="2.3"/><circle cx="16.5" cy="16.5" r="2.3"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8.5-8.5M16.5 6.5l2 2M14 9l1.8 1.8"/>',
  route: '<path d="M9.5 4 3.5 6v14l6-2 5 2 6-2V4l-6 2z"/><path d="M9.5 4v14M14.5 6v14"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/>',
  home: '<path d="M3.5 11 12 3.5l8.5 7.5V20a.5.5 0 0 1-.5.5h-5v-6h-6v6H4a.5.5 0 0 1-.5-.5z"/>',
  layers: '<path d="m12 3.5 8.5 4.5-8.5 4.5L3.5 8z"/><path d="m3.5 12 8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5"/>',
  chat: '<path d="M4 5.5h16v11H9l-5 4z"/>',
  ruble: '<path d="M7 20V4h6a4 4 0 0 1 0 8H5M5 16h9"/>',
  users: '<circle cx="9" cy="8" r="3.3"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.6c2.8-.3 5 1.6 5 4.4"/>',
  telegram: '<path d="M21.2 4.3 2.9 11.4c-.9.4-.9 1.6 0 1.9l4.6 1.5 1.8 5.5c.2.7 1.1.9 1.6.4l2.6-2.5 4.8 3.5c.6.4 1.4.1 1.6-.6L22.5 5.5c.2-.9-.6-1.6-1.3-1.2zM9.6 14.4l8.4-7.3-6.6 8.4-.3 3z" fill="currentColor" stroke="none"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/>',
  facebook: '<path d="M13.5 21v-7.5H16l.4-3H13.5V8.7c0-.9.3-1.5 1.5-1.5h1.6V4.5c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.2H8v3h2.5V21z" fill="currentColor" stroke="none"/>',
  youtube: '<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z" fill="currentColor" stroke="none"/>',
};
export const ico = (name, cls = '') => `<svg class="ico${cls ? ' ' + cls : ''}${name === 'arrow' ? ' ico--arrow' : ''}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;
const sprite = () => `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(ICONS)
  .map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('')}<symbol id="leaf" viewBox="0 0 187 306"><path fill="currentColor" d="${LEAF_D}"/></symbol></defs></svg>`;

// ---- Lead buttons ----
/** data-lead attributes open the lead modal with a given context. */
export const leadAttrs = ({ topic = 'price', title = '', plan = '', img: im = '' } = {}) =>
  `data-lead="${esc(topic)}"${title ? ` data-lead-title="${esc(title)}"` : ''}${plan ? ` data-lead-plan="${esc(plan)}"` : ''}${im ? ` data-lead-img="${esc(im)}"` : ''}`;
export const btnLead = (label, { cls = 'btn btn--primary', topic = 'price', title = '', plan = '', icon = 'arrow' } = {}) =>
  `<button type="button" class="${cls}" ${leadAttrs({ topic, title, plan })}>${esc(label)}${icon ? ico(icon) : ''}</button>`;

// ---- Reusable form ----
export function leadForm({ id = 'f', topic = 'price', submit = 'Отримати ціни', withEmail = false, withMessage = false, redirect = '' } = {}) {
  return `<form class="form" data-lead-form novalidate data-topic="${esc(topic)}"${redirect ? ` data-redirect="${esc(u(redirect))}"` : ''}>
  <div class="field"><label for="${id}-name">Ім’я</label><input class="input" id="${id}-name" name="name" type="text" autocomplete="name" placeholder="Як до вас звертатися" required minlength="2"><span class="field__error">Вкажіть ім’я</span></div>
  <div class="field"><label for="${id}-tel">Телефон</label><input class="input" id="${id}-tel" name="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="+38 (0__) ___-__-__" required><span class="field__error">Вкажіть коректний номер телефону</span></div>
  ${withEmail ? `<div class="field"><label for="${id}-email">E-mail <span class="muted">(необов’язково)</span></label><input class="input" id="${id}-email" name="email" type="email" autocomplete="email" placeholder="name@mail.com"><span class="field__error">Перевірте e-mail</span></div>` : ''}
  ${withMessage ? `<div class="field"><label for="${id}-msg">Повідомлення <span class="muted">(необов’язково)</span></label><textarea class="input" id="${id}-msg" name="message" rows="3" placeholder="Ваше запитання"></textarea></div>` : ''}
  <fieldset class="field" style="border:0;padding:0;margin:0"><legend class="field__label" style="margin-bottom:.35rem">Як зручніше зв’язатися?</legend>
    <div class="form__chips">
      <label class="chip"><input type="radio" name="contact" value="Дзвінок" checked>Дзвінок</label>
      <label class="chip"><input type="radio" name="contact" value="Telegram">Telegram</label>
      <label class="chip"><input type="radio" name="contact" value="Viber">Viber</label>
    </div>
  </fieldset>
  <div class="hp" aria-hidden="true"><label>Не заповнюйте це поле<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
  <button class="btn btn--primary btn--lg btn--block" type="submit">${esc(submit)}${ico('arrow')}</button>
  <p class="form__status" role="status" aria-live="polite"></p>
  <p class="form__consent">Натискаючи кнопку, ви погоджуєтеся на обробку персональних даних для зв’язку з вами щодо ЖК «Діброва Парк».</p>
</form>`;
}

// ---- Shell parts ----
function header(path, overlay) {
  const navItems = NAV.map((n) => `<li><a class="nav__link" href="${u(n.href)}"${isActive(path, n.href) ? ' aria-current="page"' : ''}>${esc(n.label)}</a></li>`).join('');
  const mItems = NAV.map((n) => `<li><a href="${u(n.href)}"${isActive(path, n.href) ? ' aria-current="page"' : ''}>${esc(n.label)}${ico('arrow')}</a></li>`).join('');
  return `<header class="header${overlay ? ' header--overlay' : ''}" data-header>
  <div class="container header__inner">
    <a class="logo" href="${u('')}" aria-label="Dibrova Park — на головну">${LOGO}</a>
    <nav class="nav" aria-label="Головне меню"><ul class="nav__list">${navItems}</ul></nav>
    <div class="header__actions">
      <a class="header__phone" href="tel:${CONTACTS.salesTel}" data-track="phone">${ico('phone')}<span>${CONTACTS.salesPhone}<small>Відділ продажу</small></span></a>
      <a class="header__call" href="tel:${CONTACTS.salesTel}" aria-label="Зателефонувати у відділ продажу" data-track="phone">${ico('phone')}</a>
      <button type="button" class="btn btn--primary btn--sm header__cta" ${leadAttrs({ topic: 'price' })}>Отримати ціни</button>
      <button type="button" class="burger" aria-label="Відкрити меню" aria-expanded="false" aria-controls="mnav" data-burger><span></span></button>
    </div>
  </div>
</header>
<div class="mnav" id="mnav" data-mnav>
  <nav aria-label="Мобільне меню"><ul class="mnav__list">${mItems}</ul></nav>
  <div class="mnav__cta">
    <button type="button" class="btn btn--primary btn--lg" ${leadAttrs({ topic: 'price' })}>Отримати ціни та презентацію${ico('arrow')}</button>
    <a class="btn btn--ghost btn--lg" href="tel:${CONTACTS.salesTel}" data-track="phone">${ico('phone')}${CONTACTS.salesPhone}</a>
  </div>
  <div class="mnav__meta"><span>Офіс продажу: ${esc(CONTACTS.address)}</span><span>${esc(CONTACTS.hoursShort)}</span></div>
</div>`;
}
const isActive = (path, href) => href && (path === href || (href !== '' && path.startsWith(href) && !(href === 'ua/gallery/' && path.startsWith('ua/gallery/hid-budivnytstva/'))));

function footer() {
  const col = (title, items) => `<div><h2>${title}</h2><ul>${items.map(([l, h]) => `<li><a href="${u(h)}">${esc(l)}</a></li>`).join('')}</ul></div>`;
  return `<footer class="footer">
  <div class="container">
    <div class="footer__top">
      <div>
        <a class="logo" href="${u('')}" aria-label="Dibrova Park — на головну">${LOGO}</a>
        <a class="footer__phone" href="tel:${CONTACTS.salesTel}" data-track="phone">${CONTACTS.salesPhone}</a>
        <p>Офіс продажу: ${esc(CONTACTS.address)}<br>${esc(CONTACTS.hoursShort)}</p>
        <div class="socials">${SOCIALS.map((s) => `<a class="social" href="${s.href}" target="_blank" rel="noopener" aria-label="${s.label}">${ico(s.icon)}</a>`).join('')}</div>
      </div>
      ${col('Комплекс', [['Про проєкт', 'ua/about/'], ['Генплан', 'ua/about/#genplan'], ['Девелопер', 'ua/about/#developer'], ['Документація', 'ua/about/#documents'], ['Презентація', 'ua/about/presentation/']])}
      ${col('Покупцям', [['Квартири та планування', 'ua/flats/'], ['Умови покупки', 'ua/buyers/'], ['Паркінг', 'ua/buyers/#parking'], ['Хід будівництва', 'ua/gallery/hid-budivnytstva/'], ['Новини', 'ua/news/']])}
      <div><h2>Контакти</h2><ul>
        <li><a href="${u('ua/contacts/')}">Офіс продажу</a></li>
        <li>Керуюча компанія: <a href="tel:${CONTACTS.mgmtTel}">${CONTACTS.mgmtPhone}</a></li>
        <li>Післяпродажне обслуговування: <a href="tel:${CONTACTS.serviceTel}">${CONTACTS.servicePhone}</a></li>
        <li><a href="${u('ua/gallery/')}">Галерея</a></li>
      </ul></div>
    </div>
    <div class="footer__bottom">
      <span>© ${SITE.year} ЖК «Dibrova Park». Всі права захищено.</span>
      <span>Наведена на сайті інформація має ознайомчий характер.</span>
    </div>
  </div>
</footer>`;
}

function leadModal() {
  return `<dialog class="modal" id="lead-modal" aria-labelledby="lead-title">
  <div class="modal__inner">
    <button type="button" class="modal__close" data-close aria-label="Закрити">${ico('close')}</button>
    <div data-lead-body>
      <span class="tag tag--teal modal__eyebrow" data-lead-eyebrow>Відділ продажу</span>
      <h2 class="form-card__title" id="lead-title" data-lead-heading>Отримайте ціни та презентацію</h2>
      <p class="form-card__sub" data-lead-sub>Менеджер надішле актуальні ціни, PDF-презентацію комплексу та прорахує вартість під обрані умови оплати.</p>
      <div class="modal__context" data-lead-context hidden></div>
      ${leadForm({ id: 'm', submit: 'Надіслати заявку' })}
    </div>
  </div>
</dialog>
<div class="lightbox" data-lightbox role="dialog" aria-modal="true" aria-label="Перегляд фото" hidden>
  <div class="lightbox__bar"><span data-lb-count></span><button type="button" class="lightbox__btn" data-lb-close aria-label="Закрити">${ico('close')}</button></div>
  <div class="lightbox__stage" data-lb-stage>
    <button type="button" class="lightbox__btn lightbox__nav lightbox__nav--prev" data-lb-prev aria-label="Попереднє фото">${ico('chev-left')}</button>
    <img alt="" data-lb-img>
    <button type="button" class="lightbox__btn lightbox__nav lightbox__nav--next" data-lb-next aria-label="Наступне фото">${ico('chev-right')}</button>
  </div>
  <div class="lightbox__caption" data-lb-caption></div>
</div>
<div class="actionbar" data-actionbar>
  <a class="btn btn--ghost" href="tel:${CONTACTS.salesTel}" data-track="phone">${ico('phone')}Дзвінок</a>
  <button type="button" class="btn btn--primary" ${leadAttrs({ topic: 'price' })}>Отримати ціни</button>
</div>`;
}

export function ctaBand({ title = 'Оберіть квартиру в будинку №7', text = 'Надішлемо актуальні ціни, PDF-презентацію та прорахуємо вартість на спеціальних умовах.', primary = 'Отримати ціни', topic = 'price', secondary = null } = {}) {
  return `<section class="cta-band" aria-label="Заявка">
  <img class="cta-band__bird" src="${u('assets/img/brand/bird.svg')}" alt="" width="220" height="200" loading="lazy">
  <div class="container cta-band__inner">
    <div><h2 class="h2 balance">${title}</h2><p class="lead">${text}</p></div>
    <div class="cta-band__actions">
      ${btnLead(primary, { cls: 'btn btn--dark btn--lg', topic })}
      ${secondary ? secondary : `<a class="btn btn--ghost btn--lg" href="tel:${CONTACTS.salesTel}" data-track="phone">${ico('phone')}${CONTACTS.salesPhone}</a>`}
    </div>
  </div>
</section>`;
}

export function crumbs(items) {
  return `<nav aria-label="Навігаційний ланцюжок"><ol class="crumbs">${items.map(([l, h], i) => `<li>${h !== undefined && i < items.length - 1 ? `<a href="${u(h)}">${esc(l)}</a>` : `<span aria-current="page">${esc(l)}</span>`}</li>`).join('')}</ol></nav>`;
}
export const crumbsLd = (items) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(href ?? '') })),
});

// ---- Page shell ----
export function page({ path: p, title, description, body, overlay = false, image = null, jsonld = [], noindex = false, type = 'website' }) {
  setCurrent(p);
  description = truncate(description, 160);
  const canonical = abs(p);
  const og = image ? imgAbs(image, 1280) : abs('assets/img/brand/og.jpg');
  const ld = [].concat(jsonld).filter(Boolean).map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n');
  return `<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta name="theme-color" content="#0D3B30">
<meta property="og:type" content="${type}">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="ЖК Діброва Парк">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${og}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${u('assets/img/brand/favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${u('assets/img/brand/favicon-32.png')}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${u('assets/img/brand/apple-touch-icon.png')}">
<link rel="manifest" href="${u('site.webmanifest')}">
<link rel="preload" href="${u('assets/fonts/gilroy-extrabold.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${u('assets/fonts/gilroy-medium.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${u('assets/css/main.css')}?v=${SITE.version}">
<script>document.documentElement.classList.add('js')</script>
${ld}
</head>
<body>
<a class="skip-link" href="#main">Перейти до змісту</a>
${sprite()}
${header(p, overlay)}
<main id="main">
${body}
</main>
${footer()}
${leadModal()}
<script src="${u('assets/js/config.js')}?v=${SITE.version}"></script>
<script src="${u('assets/js/main.js')}?v=${SITE.version}" defer></script>
</body>
</html>
`;
}

export function redirectPage(to) {
  setCurrent('__redirect__');
  return (from) => {
    setCurrent(from);
    const target = u(to);
    return `<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><title>Переадресація…</title>
<meta name="robots" content="noindex, follow"><link rel="canonical" href="${abs(to)}">
<meta http-equiv="refresh" content="0; url=${target}">
<script>location.replace(${JSON.stringify(target)} + (location.hash && ${JSON.stringify(!to.includes('#'))} ? location.hash : ''))</script>
</head><body><p><a href="${target}">Перейти на сторінку</a></p></body></html>`;
  };
}
