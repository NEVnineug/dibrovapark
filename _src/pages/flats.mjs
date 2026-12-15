import { page, img, ico, u, esc, m2, btnLead, imgLargest, imgSrc, crumbs, crumbsLd, ctaBand } from '../lib/core.mjs';
import { FAQ } from '../lib/content.mjs';
import { LAYOUTS, FLOORS, LAYOUT_BY_FLAT, fmtArea, compressFloors, fileUrl, MIN_AREA } from '../lib/data.mjs';
import { offersBlock, faqHtml, faqLd, leadSection } from './home.mjs';

export function flatsPage() {
  const path = 'ua/flats/';
  const C = [['Головна', ''], ['Квартири']];

  const cards = LAYOUTS.map((l) => `
  <article class="plan-card" data-plan-card data-rooms="${l.rooms}" data-block="${l.block}" data-area="${l.total}" id="${l.slug}">
    <div class="plan-card__top"><span class="plan-card__type">${esc(l.title)}</span><span class="badge badge--muted">Секція ${l.block} · ${esc(l.code)}</span></div>
    <div class="plan-card__img">${img(l.plan, { alt: `Планування: ${l.title.toLowerCase()} квартира ${l.code}, ${fmtArea(l.total)} м²`, sizes: '(min-width: 1200px) 22vw, (min-width: 640px) 45vw, 90vw', max: 640 })}</div>
    <div class="plan-card__body">
      <dl class="plan-card__areas"><div><dt>Загальна площа</dt><dd>${fmtArea(l.total)} ${m2}</dd></div><div><dt>Житлова</dt><dd>${fmtArea(l.living)} ${m2}</dd></div></dl>
      <p class="plan-card__floors">Поверхи: ${esc(l.floorsText)}</p>
      <div class="plan-card__actions">
        <button type="button" class="btn btn--primary btn--sm" data-lead="price" data-lead-title="Дізнатися ціну квартири" data-lead-plan="${esc(`${l.title} ${l.code} · ${fmtArea(l.total)} м² · секція ${l.block}`)}" data-lead-img="${imgSrc(l.plan, 640)}">Дізнатися ціну</button>
        <button type="button" class="icon-btn" data-plan-open="${l.slug}" aria-label="Детальніше про планування ${esc(l.code)}">${ico('expand')}</button>
      </div>
    </div>
    <button type="button" class="plan-card__open" data-plan-open="${l.slug}" aria-label="Відкрити планування ${esc(l.code)}" tabindex="-1"></button>
  </article>`).join('');

  const layoutsJson = LAYOUTS.map((l) => ({
    slug: l.slug, code: l.code, title: l.title, block: l.block, total: fmtArea(l.total), living: fmtArea(l.living),
    floors: l.floorsText, plan: imgLargest(l.plan), thumb: imgSrc(l.plan, 640), pdf: l.pdfRel ? fileUrl(l.pdfRel) : null,
    rooms: l.roomsList.map((r) => [r.n, r.name, r.area]),
  }));
  const floorsJson = FLOORS.map((f) => ({
    block: f.block, label: compressFloors(f.floorNums), plan: imgLargest(f.plan), w: f.w, h: f.h, pdf: f.pdfRel ? fileUrl(f.pdfRel) : null,
    polys: f.polys.map((p) => ({ d: p.path, slug: LAYOUT_BY_FLAT[p.flat] })).filter((p) => p.slug),
    marks: f.marks.map((m) => ({ c: m.code.replace(/C/g, 'С'), a: m.area, t: m.top, l: m.left })),
  }));

  const blocks = [...new Set(FLOORS.map((f) => f.block))];
  const firstA = FLOORS.find((f) => f.block === blocks[0]);

  const body = `
<section class="page-hero page-hero--image">
  <div class="page-hero__media">${img('/public/files/gallery/visual/14_min.jpg', { alt: 'Будинки ЖК Діброва Парк', sizes: '100vw', eager: true, max: 1920 })}</div>
  <div class="container page-hero__inner">
    ${crumbs(C)}
    <span class="tag" style="justify-self:start">У продажу — будинок №7</span>
    <h1>Квартири та планування</h1>
    <p class="lead">${LAYOUTS.length} планувань 1–4-кімнатних квартир площею від ${fmtArea(MIN_AREA)} ${m2} у будинку №7: висока стадія готовності, видача ключів — 2027 рік. Квартири в будинках №1–6, 8 і 9 — продано.</p>
    <div class="page-hero__actions">
      <a class="btn btn--primary btn--lg" href="#catalog">Переглянути планування${ico('arrow-down')}</a>
      ${btnLead('Отримати ціни', { cls: 'btn btn--ghost-light btn--lg', icon: '' })}
    </div>
  </div>
</section>

<section class="section" id="catalog" aria-labelledby="catalog-title">
  <div class="container catalog">
    <div class="section-head section-head--split" style="margin-bottom:0">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">Каталог планувань</span><h2 class="h2" id="catalog-title">Оберіть своє планування</h2></div>
      <p class="lead">Ціни на квартири надсилаємо за запитом — натисніть «Дізнатися ціну» на картці, і менеджер прорахує вартість з урахуванням спеціальних умов.</p>
    </div>
    <div class="filters" role="group" aria-label="Фільтр планувань" data-filters>
      <div class="filters__group"><span class="filters__label">Кімнат</span>
        <div class="chips">${['all', 1, 2, 3, 4].map((r) => `<button type="button" class="chip" data-filter="rooms" data-value="${r}" aria-pressed="${r === 'all'}">${r === 'all' ? 'Усі' : r === 4 ? '4' : r}</button>`).join('')}</div>
      </div>
      <div class="filters__group"><span class="filters__label">Секція</span>
        <div class="chips">${['all', ...blocks].map((b) => `<button type="button" class="chip" data-filter="block" data-value="${b}" aria-pressed="${b === 'all'}">${b === 'all' ? 'Усі' : b}</button>`).join('')}</div>
      </div>
      <div class="filters__group"><label class="filters__label" for="sort">Сортування</label>
        <select class="select" id="sort" data-sort><option value="rooms">За кількістю кімнат</option><option value="asc">Площа: від меншої</option><option value="desc">Площа: від більшої</option></select>
      </div>
      <p class="filters__count" aria-live="polite">Знайдено: <b data-count>${LAYOUTS.length}</b></p>
    </div>
    <div class="plans" data-plans>${cards}</div>
    <p class="empty" data-empty hidden>За обраними параметрами планувань немає. Змініть фільтр або <button type="button" class="link-arrow" data-lead="price" style="display:inline">залиште заявку</button> — підберемо варіант.</p>
    <p class="note">Площі вказано за даними поверхових планів забудовника. Наявність конкретних квартир та ціни уточнюйте у відділі продажу.</p>
  </div>
</section>

<section class="section section--paper" id="floors" aria-labelledby="floors-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">Поверхові плани</span><h2 class="h2" id="floors-title">Подивіться квартиру на плані поверху</h2></div>
      <p class="lead">Оберіть секцію та поверх, а потім натисніть на квартиру на плані, щоб побачити її планування та площі приміщень.</p>
    </div>
    <div class="floorpick" data-floorpick>
      <div class="floorpick__side">
        <div class="stack" style="--stack:.6rem"><span class="filters__label">Секція</span>
          <div class="chips">${blocks.map((b, i) => `<button type="button" class="chip" data-fp-block="${b}" aria-pressed="${i === 0}">Секція ${b}</button>`).join('')}</div>
        </div>
        <div class="stack" style="--stack:.6rem"><span class="filters__label">Поверх</span><div class="floorlist" data-fp-floors></div></div>
      </div>
      <div>
        <div class="floorplan"><div class="floorplan__canvas" data-fp-canvas>
          <img src="${imgLargest(firstA.plan)}" width="${firstA.w}" height="${firstA.h}" alt="План поверху" data-fp-img>
          <svg viewBox="0 0 ${firstA.w} ${firstA.h}" preserveAspectRatio="none" data-fp-svg role="group" aria-label="Квартири на поверсі"></svg>
          <div class="floorplan__marks" data-fp-marks aria-hidden="true"></div>
        </div></div>
        <div class="floorplan__hint"><span>Будинок №7 · <span data-fp-title></span></span><a class="link-arrow" href="#" data-fp-pdf target="_blank" rel="noopener">${ico('download')}План поверху (PDF)</a></div>
      </div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="cond-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">Умови придбання</span><h2 class="h2 balance" id="cond-title">Розстрочка 0% або максимальна знижка</h2></div>
      <p class="lead">Оберіть зручний формат оплати — менеджер прорахує вартість квартири відповідно до обраних умов.</p>
    </div>
    ${offersBlock()}
    <div class="offer-cta">${btnLead('Розрахувати вартість', { cls: 'btn btn--primary btn--lg', topic: 'calc', title: 'Прорахунок вартості квартири' })}<a class="link-arrow" href="${u('ua/buyers/')}">Умови та договори${ico('arrow')}</a></div>
  </div>
</section>

${leadSection({ title: 'Підберемо квартиру під ваш бюджет', id: 'lead' })}

<dialog class="modal modal--wide" id="plan-modal" aria-labelledby="plan-modal-title">
  <div class="modal__inner">
    <button type="button" class="modal__close" data-close aria-label="Закрити">${ico('close')}</button>
    <div data-plan-body></div>
  </div>
</dialog>
<script type="application/json" id="layouts-data">${JSON.stringify(layoutsJson).replace(/</g, '\\u003c')}</script>
<script type="application/json" id="floors-data">${JSON.stringify(floorsJson).replace(/</g, '\\u003c')}</script>
`;

  return page({
    path, title: 'Квартири в ЖК Діброва Парк — планування та ціни | Будинок №7',
    description: `Планування 1–4-кімнатних квартир у будинку №7 ЖК Діброва Парк від ${fmtArea(MIN_AREA)} м²: площі приміщень, поверхові плани, PDF. Розстрочка без % на 36 місяців, знижки до 10% + 10%.`,
    body, overlay: true, image: '/public/files/gallery/visual/14_min.jpg', jsonld: [crumbsLd(C)],
  });
}
