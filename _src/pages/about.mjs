import { page, img, ico, u, esc, m2, btnLead, imgLargest, crumbs, crumbsLd, ctaBand } from '../lib/core.mjs';
import { LEGEND, DOCS, METRO_NOTE, CONTACTS, VIDEO_ID } from '../lib/content.mjs';
import { docItem } from './buyers.mjs';

const MAKET = ['_MG_1741.jpg', '_MG_1703.jpg', '_MG_1705.jpg', '_MG_1708.jpg', '_MG_1706.jpg', '_MG_1717.jpg', '_MG_1722.jpg', '_MG_1730.jpg', '_MG_1772.jpg'].map((f) => '/public/files/gallery/maket/' + f);
const MAKET_CAPTIONS = ['10 двосекційних будинків на 23/26 поверхів', '10 двосекційних будинків на 23/26 поверхів', '2 власних торгових центри', '2 власних торгових центри', '2 власних торгових центри', '4 наземних паркінги на 1300 паркомісць', '4 наземних паркінги на 1300 паркомісць', 'Дитячі та спортивні майданчики; бігові та велодоріжки', 'Понад три гектари зелених алей'];

export function aboutPage() {
  const path = 'ua/about/';
  const C = [['Головна', ''], ['Про проєкт']];
  const GEN = '/public/files/genplan/gen_new_sm_min_nw.png';

  const body = `
<section class="page-hero page-hero--image">
  <div class="page-hero__media">${img('/public/files/gallery/visual/12_min.jpg', { alt: 'Центральна площа та парк ЖК Діброва Парк', sizes: '100vw', eager: true, max: 1920 })}</div>
  <div class="container page-hero__inner">
    ${crumbs(C)}
    <h1>Про проєкт</h1>
    <p class="lead">Діброва Парк створений на виваженому досвіді фахівців, які знаються на потребах людини, що живе в ритмі великого міста: власне метро поруч, торгові центри, парк і продумана інфраструктура в одному районі.</p>
    <div class="page-hero__actions">
      <a class="btn btn--primary btn--lg" href="#genplan">Генплан${ico('arrow-down')}</a>
      ${btnLead('Отримати презентацію', { cls: 'btn btn--ghost-light btn--lg', topic: 'presentation', title: 'Отримайте презентацію комплексу', icon: '' })}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="facts-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">Комплекс у цифрах</span><h2 class="h2 balance" id="facts-title">Місто, в якому все поруч</h2></div>
      <p class="lead">Житловий комплекс у Подільському районі Києва, на вулиці Некрасова (Північно-Сирецькій). Поєднання власної інфраструктури, зелених зон та швидкого доступу до центру міста.</p>
    </div>
    <div class="stats" data-reveal>
      <div class="stat"><b>10</b><span>двосекційних будинків на 23/26 поверхів</span></div>
      <div class="stat"><b>3,6 <small>га</small></b><span>зеленої території, понад три гектари алей</span></div>
      <div class="stat"><b>10&nbsp;520 <small>${m2}</small></b><span>два торгові центри</span></div>
      <div class="stat"><b>1300</b><span>паркомісць у 4 наземних паркінгах</span></div>
      <div class="stat"><b>8 + 3</b><span>дитячих та спортивних майданчики</span></div>
      <div class="stat"><b>8&nbsp;540 <small>${m2}</small></b><span>торгово-офісний центр</span></div>
      <div class="stat"><b>4</b><span>станції метро до центру від «Мостицької»*</span></div>
      <div class="stat"><b>8 з 10</b><span>будинків уже введено в експлуатацію</span></div>
    </div>
    <p class="note mt-2">${METRO_NOTE}</p>
  </div>
</section>

<section class="section section--paper" id="genplan" aria-labelledby="genplan-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">Генплан</span><h2 class="h2" id="genplan-title">Генеральний план комплексу</h2></div>
      <p class="lead">Житлові будинки, ТРЦ, дитячі та спортивні майданчики, зони відпочинку, амфітеатр, пішохідні зони та велодоріжки, наземні паркінги — у межах однієї ділянки.</p>
    </div>
    <div class="genplan">
      <a class="genplan__img" href="${imgLargest(GEN)}" data-gallery="genplan" data-caption="Генплан ЖК Діброва Парк" data-reveal>
        ${img(GEN, { alt: 'Генплан ЖК Діброва Парк з житловими будинками, ТРЦ, майданчиками та паркінгами', sizes: '(min-width: 1000px) 56vw, 100vw', max: 1300 })}
        <span class="btn btn--primary btn--sm genplan__zoom">${ico('expand')}Збільшити</span>
      </a>
      <div data-reveal style="--d:.1s">
        <h3 class="h4" style="margin-bottom:.75rem">Умовні позначення</h3>
        <ul class="legend" role="list">${LEGEND.map(([icon, label]) => `<li><img src="${u('assets/img/genplan-icons/' + icon)}" alt="" width="26" height="26" loading="lazy">${esc(label)}</li>`).join('')}</ul>
        <p class="legend-note">* Згідно розпорядження КМДА від 11.07.2018 про проєкт будівництва.</p>
      </div>
    </div>
  </div>
</section>

<section class="section" id="maket" aria-labelledby="maket-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">Макет комплексу</span><h2 class="h2 balance" id="maket-title">Побачте весь комплекс на власні очі</h2></div>
      <div class="stack" style="--stack:1.25rem"><p class="lead">У відділі продажу ЖК Діброва Парк встановлено макет, що з точністю до дрібниць демонструє архітектурні особливості житлового комплексу. Чекаємо вас, щоб побачити все на власні очі!</p>
        <div class="row">${btnLead('Записатися на візит', { cls: 'btn btn--dark', topic: 'visit', title: 'Запис на візит до офісу продажу' })}<a class="link-arrow" href="${CONTACTS.routeLink}" target="_blank" rel="noopener">${ico('route')}Прокласти маршрут</a></div>
      </div>
    </div>
    <div class="scroller" data-reveal>
      ${MAKET.map((p, i) => `<a class="rounded ratio-32" href="${imgLargest(p)}" data-gallery="maket" data-caption="${esc(MAKET_CAPTIONS[i])}" style="display:block;position:relative">${img(p, { alt: `Макет ЖК Діброва Парк: ${MAKET_CAPTIONS[i].toLowerCase()}`, sizes: '(min-width: 600px) 420px, 82vw', max: 960, cls: 'cover-img' })}<span class="badge badge--dark mosaic__label">${esc(MAKET_CAPTIONS[i])}</span></a>`).join('')}
    </div>
  </div>
</section>

<section class="section section--paper" id="developer" aria-labelledby="dev-title">
  <div class="container dev">
    <div class="dev__logo" data-reveal>${img('/public/files/uchasniki/IB_Alliance.png', { alt: 'Логотип IB Alliance', sizes: '320px', max: 400 })}</div>
    <div data-reveal style="--d:.08s">
      <span class="eyebrow">Девелопер</span>
      <h2 class="h2 mt-1" id="dev-title">IB Alliance</h2>
      <p class="lead mt-2">IB Alliance — девелоперська компанія, яка створена командою вітчизняних та іноземних фахівців з управління інвестиційними проєктами в галузі житлової нерухомості. Команда володіє ключовою компетенцією у створенні комфортного житла, що відповідає високим вимогам сучасних стандартів якості життя.</p>
      <p class="mt-2 muted">IB Alliance бере участь у реалізації ЖК «Зарічний» та ЖК «Great».</p>
      <a class="link-arrow mt-2" href="https://iballiance.com.ua/?utm_source=dibrovapark.com.ua&amp;utm_medium=referral&amp;utm_campaign=dibrovapark-page-developer" target="_blank" rel="noopener">Сайт IB Alliance${ico('arrow')}</a>
    </div>
  </div>
</section>

<section class="section" id="documents" aria-labelledby="docs-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">Документація</span><h2 class="h2" id="docs-title">Дозвільні документи та сертифікати</h2></div>
      <p class="lead">Ліцензія, дозвіл на виконання будівельних робіт та сертифікати про введення будинків в експлуатацію. Зразки договорів — на сторінці <a class="accent" style="font-weight:700" href="${u('ua/buyers/#contracts')}">Умови покупки</a>.</p>
    </div>
    <div class="docs">${DOCS.map(docItem).join('')}</div>
  </div>
</section>

${ctaBand({ title: 'Отримайте презентацію комплексу', text: 'PDF-презентація ЖК Діброва Парк та актуальні ціни на квартири в будинку №7 — надішлемо після короткої заявки.', primary: 'Отримати презентацію', topic: 'presentation' })}
`;
  return page({
    path, title: 'Про проєкт ЖК Діброва Парк — генплан, девелопер, документація',
    description: 'ЖК Діброва Парк: 10 двосекційних будинків на 23/26 поверхів, генплан, макет комплексу, девелопер IB Alliance, дозвільні документи та сертифікати.',
    body, overlay: true, image: '/public/files/gallery/visual/12_min.jpg', jsonld: [crumbsLd(C)],
  });
}
