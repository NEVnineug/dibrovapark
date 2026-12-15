import fs from 'node:fs';
import { page, img, ico, u, esc, btnLead, imgLargest, crumbs, crumbsLd, ctaBand, IMAGES } from '../lib/core.mjs';
import { CONSTRUCTION, LATEST_MONTH } from '../lib/data.mjs';

const byPrefix = (pre) => Object.keys(IMAGES).filter((k) => k.startsWith(pre)).sort();
const VISUAL_ORDER = ['vis_1', '13_min', '08_min', '12_min', '09_min', '14_min', '10_min', '01_min', 'IMG_2258', 'IMG_2259', '02_min', '03_min', '04_min', '05_min', '06_min', '11_min', '15_min', '16_min'];

export function galleryPage() {
  const path = 'ua/gallery/';
  const C = [['Головна', ''], ['Галерея']];
  const visual = byPrefix('/public/files/gallery/visual/').sort((a, b) => {
    const ia = VISUAL_ORDER.findIndex((k) => a.includes('/' + k)); const ib = VISUAL_ORDER.findIndex((k) => b.includes('/' + k));
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });
  const realized = [...byPrefix('/public/files/gallery/realizovano/new_realizovano/'), ...byPrefix('/public/files/gallery/realizovano/').filter((k) => !k.includes('new_realizovano'))];
  const office = byPrefix('/public/files/gallery/sales_office/');
  const maket = byPrefix('/public/files/gallery/maket/');

  const tabs = [
    { id: 'visual', label: 'Візуалізації', items: visual, alt: 'Візуалізація ЖК Діброва Парк' },
    { id: 'realized', label: 'Реалізоване', items: realized, alt: 'Реальне фото ЖК Діброва Парк' },
    { id: 'office', label: 'Офіс продажу', items: office, alt: 'Офіс продажу ЖК Діброва Парк' },
    { id: 'maket', label: 'Макет', items: maket, alt: 'Макет ЖК Діброва Парк у відділі продажу' },
  ];

  const body = `
<section class="page-hero page-hero--image">
  <div class="page-hero__media">${img('/public/files/gallery/realizovano/DSC_4878.jpg', { alt: 'Реальне фото: парк у дворі ЖК Діброва Парк', sizes: '100vw', eager: true, max: 1440 })}</div>
  <div class="container page-hero__inner">
    ${crumbs(C)}
    <h1>Галерея</h1>
    <p class="lead">Візуалізації проєкту, реальні фото збудованої частини комплексу, офіс продажу та макет — ${tabs.reduce((s, t) => s + t.items.length, 0)} фото.</p>
  </div>
</section>

<section class="section" aria-label="Фото">
  <div class="container" data-tabs>
    <div class="tabs-row">
    <div class="tabs" role="tablist" aria-label="Розділи галереї">
      ${tabs.map((t, i) => `<button type="button" class="chip" role="tab" id="tab-${t.id}" aria-controls="panel-${t.id}" aria-selected="${i === 0}" data-tab="${t.id}">${t.label} <span class="chip__count">${t.items.length}</span></button>`).join('')}
    </div>
    <a class="chip chip--link" href="${u('ua/gallery/hid-budivnytstva/')}">Хід будівництва ${ico('arrow')}</a>
    </div>
    ${tabs.map((t, i) => `<div class="tabpanel" role="tabpanel" id="panel-${t.id}" aria-labelledby="tab-${t.id}"${i === 0 ? '' : ' hidden'}>
      <div class="gallery">${t.items.map((p, j) => `<a class="gallery__item" href="${imgLargest(p)}" data-gallery="${t.id}" data-caption="${esc(t.label)}">${img(p, { alt: `${t.alt}, фото ${j + 1}`, sizes: '(min-width: 900px) 31vw, 48vw', max: 960 })}</a>`).join('')}</div>
    </div>`).join('')}
  </div>
</section>

${ctaBand({ title: 'Хочете побачити комплекс наживо?', text: 'Запрошуємо до відділу продажу: макет комплексу, консультація та прорахунок вартості квартири.', primary: 'Записатися на візит', topic: 'visit' })}
`;
  return page({
    path, title: 'Галерея ЖК Діброва Парк — візуалізації та реальні фото',
    description: 'Фото ЖК Діброва Парк: візуалізації проєкту, реальні фото дворів, алей і майданчиків збудованої частини, офіс продажу та макет комплексу.',
    body, overlay: true, image: '/public/files/gallery/realizovano/DSC_4878.jpg', jsonld: [crumbsLd(C)],
  });
}

export function constructionPage() {
  const path = 'ua/gallery/hid-budivnytstva/';
  const C = [['Головна', ''], ['Галерея', 'ua/gallery/'], ['Хід будівництва']];
  const L = LATEST_MONTH;

  const monthCard = (m, y) => {
    const name = `${m.label} ${y.year}`;
    if (!m.sel.length) {
      return `<article class="month" id="${m.key}"><div class="month__cover" style="display:grid;place-items:center;background:var(--paper)"><span class="muted">${ico('file')}</span></div>
        <div class="month__head"><h3 class="month__title">${esc(name)}</h3></div>
        ${m.reportPath ? `<a class="link-arrow" href="${u(m.reportPath)}">Письмовий звіт${ico('arrow')}</a>` : '<p class="muted small">Фотозвіт відсутній</p>'}</article>`;
    }
    const g = `m${m.id}`;
    const cap = `Хід будівництва: ${m.label.toLowerCase()} ${y.year}`;
    return `<article class="month" id="${m.key}" data-reveal>
      <a class="month__cover" href="${imgLargest(m.sel[0])}" data-gallery="${g}" data-caption="${esc(cap)}">${img(m.sel[0], { alt: `${cap}, фото 1`, sizes: '(min-width: 1000px) 30vw, (min-width: 640px) 45vw, 92vw', max: 1024 })}<span class="month__count">${ico('camera')}${m.sel.length}</span></a>
      <div class="month__head"><h3 class="month__title">${esc(name)}</h3>${m.reportPath ? `<a class="link-arrow small" href="${u(m.reportPath)}">Звіт${ico('arrow')}</a>` : ''}</div>
      <div class="month__thumbs">${m.sel.slice(1, 5).map((p, i) => `<a href="${imgLargest(p)}" data-gallery="${g}" data-caption="${esc(cap)}">${img(p, { alt: `${cap}, фото ${i + 2}`, sizes: '90px', max: 400 })}</a>`).join('')}</div>
      ${m.sel.slice(5).map((p) => `<a href="${imgLargest(p)}" data-gallery="${g}" data-caption="${esc(cap)}" hidden></a>`).join('')}
    </article>`;
  };

  const body = `
<section class="page-hero">
  <svg class="page-hero__leaf" viewBox="0 0 187 306" aria-hidden="true"><use href="#leaf"/></svg>
  <div class="container page-hero__inner">
    ${crumbs(C)}
    <h1>Хід будівництва</h1>
    <p class="lead">Щомісячні фотозвіти з будівельного майданчика ЖК Діброва Парк з ${CONSTRUCTION[CONSTRUCTION.length - 1].year} року. Останній звіт — ${L.label.toLowerCase()} ${CONSTRUCTION[0].year}.</p>
    <div class="page-hero__actions">${btnLead('Отримати консультацію', { cls: 'btn btn--primary btn--lg', topic: 'consult', title: 'Консультація щодо будинку №7' })}</div>
  </div>
</section>

<section class="section" aria-label="Фотозвіти" style="padding-top:clamp(2.5rem,4vw,4rem)">
  <div class="container" data-tabs data-tabs-hash>
    <div class="tabs" role="tablist" aria-label="Рік">
      ${CONSTRUCTION.map((y, i) => `<button type="button" class="chip" role="tab" id="tab-y${y.year}" aria-controls="panel-y${y.year}" aria-selected="${i === 0}" data-tab="y${y.year}">${y.year}</button>`).join('')}
    </div>
    ${CONSTRUCTION.map((y, i) => `<div class="tabpanel" role="tabpanel" id="panel-y${y.year}" aria-labelledby="tab-y${y.year}" data-months="${y.months.map((m) => m.key).join(' ')}"${i === 0 ? '' : ' hidden'}>
      <h2 class="sr-only">Фотозвіти за ${y.year} рік</h2>
      <div class="months">${y.months.map((m) => monthCard(m, y)).join('')}</div>
    </div>`).join('')}
    <p class="note mt-3">На сторінці наведено добірку фото з кожного щомісячного звіту.</p>
  </div>
</section>

${ctaBand({ title: 'Будинок №7 — на фінішній прямій', text: 'Висока стадія готовності, видача ключів — 2027 рік. Дізнайтеся ціни та спеціальні умови оплати.', primary: 'Отримати ціни' })}
`;
  return page({
    path, title: 'Хід будівництва ЖК Діброва Парк — фотозвіти щомісяця',
    description: `Хід будівництва ЖК Діброва Парк: щомісячні фотозвіти з ${CONSTRUCTION[CONSTRUCTION.length - 1].year} року. Останній звіт — ${L.label.toLowerCase()} ${CONSTRUCTION[0].year}. Будинок №7 — висока стадія готовності.`,
    body, image: L.sel[0], jsonld: [crumbsLd(C)],
  });
}
