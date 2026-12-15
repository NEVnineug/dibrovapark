import { page, img, ico, u, esc, m2, btnLead, leadAttrs, leadForm, abs, imgLargest, fmtDate } from '../lib/core.mjs';
import { CONTACTS, VIDEO_ID, METRO_NOTE, FAQ, COMMISSIONING, SITE } from '../lib/content.mjs';
import { ROOM_GROUPS, MIN_AREA, fmtArea, NEWS, LATEST_MONTH, CONSTRUCTION } from '../lib/data.mjs';

const V = '/public/files/gallery/visual/';
const R = '/public/files/gallery/realizovano/';
export const HERO_IMG = V + 'vis_1.jpg';

export const faqHtml = (items) => `<div class="faq">${items.map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><div class="faq__a"><p>${fillLinks(f.a)}</p></div></details>`).join('')}</div>`;
export const fillLinks = (s) => s.replace('{contacts}', u('ua/contacts/')).replace('{construction}', u('ua/gallery/hid-budivnytstva/')).replace('{presentation}', u('ua/about/presentation/')).replace('{buyers}', u('ua/buyers/'));
export const faqLd = (items) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '').replace(/\{\w+\}/g, '') } })) });

export const offersBlock = () => `
<div class="offers">
  <article class="offer offer--featured" data-reveal>
    <span class="tag tag--yellow offer__badge">Максимальна вигода</span>
    <span class="offer__label">100% оплата</span>
    <div class="offer__value">−10%<span class="plus">+</span>−10%</div>
    <h3 class="offer__title">Базова знижка 10% + акційна знижка 10%</h3>
    <p class="offer__text">Максимальна економія для тих, хто готовий одразу закрити угоду за фіксованою ціною. Оплата — протягом 3 банківських днів з моменту укладання договору.</p>
  </article>
  <article class="offer" data-reveal style="--d:.08s">
    <span class="offer__label">Перший внесок від 50%</span>
    <div class="offer__value">−10%</div>
    <h3 class="offer__title">Розтермінування до 36 місяців</h3>
    <p class="offer__text">Баланс вигоди: відчутна знижка, а залишок сплачуєте рівними частинами.</p>
  </article>
  <article class="offer" data-reveal style="--d:.16s">
    <span class="offer__label">Перший внесок від 30%</span>
    <div class="offer__value">−5%</div>
    <h3 class="offer__title">Розстрочка без % на 36 місяців</h3>
    <p class="offer__text">Комфортний старт: мінімальний поріг входу, знижка на старті та повний період виплат.</p>
  </article>
</div>
<ul class="offer-notes" role="list">
  <li>${ico('star')}Додаткова знижка 2% для військових</li>
  <li>${ico('percent')}Розстрочка без %, прив’язка до курсу долара (НБУ)</li>
  <li>${ico('key')}Видача ключів — 2027 рік</li>
</ul>`;

export const leadSection = ({ title = 'Отримайте ціни та планування будинку №7', text = 'Залиште контакти — менеджер відділу продажу надішле актуальні ціни, PDF-презентацію комплексу та прорахує вартість квартири відповідно до обраних умов придбання.', id = 'lead' } = {}) => `
<section class="section" id="${id}" aria-labelledby="${id}-title">
  <div class="container">
    <div class="lead-block">
      <svg class="lead-block__leaf" viewBox="0 0 187 306" aria-hidden="true"><use href="#leaf"/></svg>
      <div>
        <span class="eyebrow">Відділ продажу</span>
        <h2 class="h2 mt-1 balance" id="${id}-title">${title}</h2>
        <p class="lead">${text}</p>
        <ul class="lead-block__list" role="list">
          <li>${ico('check')}Ціни на квартири та pdf-презентація комплексу</li>
          <li>${ico('check')}Прорахунок вартості на спеціальних умовах для будинку №7</li>
          <li>${ico('check')}Запрошення в офіс продажу — з макетом комплексу</li>
        </ul>
        <div class="lead-block__contacts">
          <div>Телефон відділу продажу<br><a href="tel:${CONTACTS.salesTel}" data-track="phone">${CONTACTS.salesPhone}</a></div>
          <div>${esc(CONTACTS.addressShort)}<br>${esc(CONTACTS.hoursShort)}</div>
        </div>
      </div>
      <div class="form-card">
        <p class="form-card__title">Заявка на консультацію</p>
        <p class="form-card__sub">Відповімо в робочий час відділу продажу.</p>
        ${leadForm({ id: id + '-f', topic: 'price', submit: 'Отримати ціни' })}
      </div>
    </div>
  </div>
</section>`;

export function newsCard(n, { sizes = '(min-width: 1000px) 30vw, (min-width: 640px) 45vw, 100vw' } = {}) {
  return `<article class="news-card" data-reveal>
  <div class="news-card__img">${n.image ? img(n.image, { alt: n.title, sizes, max: 960 }) : ''}</div>
  <div class="news-card__meta"><span class="news-card__cat">${esc(n.cat.label)}</span><time datetime="${n.date}">${fmtDate(n.date)}</time></div>
  <h3 class="news-card__title"><a href="${u(n.path)}">${esc(n.title)}</a></h3>
  ${n.lead ? `<p class="news-card__lead">${esc(n.lead)}</p>` : ''}
</article>`;
}

export function homePage() {
  const roomsCards = ROOM_GROUPS.map((g, i) => `
    <article class="room-card" data-reveal style="--d:${i * 0.06}s">
      <div class="room-card__plan">${img(g.sample.plan, { alt: `Планування ${g.sample.title.toLowerCase()} квартири ${g.sample.code}`, sizes: '(min-width: 1100px) 22vw, (min-width: 600px) 45vw, 90vw', max: 640 })}</div>
      <div class="room-card__body">
        <h3 class="room-card__title">${g.rooms === 4 ? '4-кімнатна' : `${g.rooms}-кімнатні`}</h3>
        <p class="room-card__meta">${g.count} ${g.count === 1 ? 'планування' : g.count < 5 ? 'планування' : 'планувань'} у будинку №7</p>
        <p class="room-card__from">${g.min === g.max ? '' : '<span>від</span>'}${fmtArea(g.min)} <span>${m2}</span></p>
        <a class="room-card__link" href="${u('ua/flats/')}?rooms=${g.rooms}#catalog" aria-label="Переглянути ${g.rooms}-кімнатні планування"></a>
      </div>
    </article>`).join('');

  const houses = Array.from({ length: COMMISSIONING.total }, (_, i) => i + 1).map((n) => {
    const done = COMMISSIONING.done.includes(n); const active = COMMISSIONING.active === n;
    return `<li class="house${done ? ' house--done' : active ? ' house--active' : ' house--plan'}"><span>Будинок</span><b>№${n}</b><span>${done ? 'Введено' : active ? 'У продажу' : 'Не введено'}</span></li>`;
  }).join('');

  const latest = LATEST_MONTH;
  const latestYear = CONSTRUCTION[0].year;
  const latestPhotos = latest.sel.slice(0, 5).map((p, i) => `<a href="${imgLargest(p)}" data-gallery="latest" data-caption="Хід будівництва: ${esc(latest.label.toLowerCase())} ${latestYear}">${img(p, { alt: `Хід будівництва ЖК Діброва Парк, ${latest.label.toLowerCase()} ${latestYear}, фото ${i + 1}`, sizes: i === 0 ? '(min-width: 960px) 36vw, 66vw' : '(min-width: 960px) 18vw, 33vw', max: i === 0 ? 1024 : 400 })}</a>`).join('');

  const news = NEWS.filter((n) => n.cat.key !== 'construction').slice(0, 3);

  const mosaicImgs = [
    [R + 'DSC_4871.jpg', 'm-wide m-tall', 'Ландшафтний парк між будинками ЖК Діброва Парк'],
    [R + 'DSC_4441.jpg', '', 'Дитячий майданчик у дворі комплексу'],
    [R + 'DSC_4783.jpg', '', 'Спортивний майданчик з покриттям'],
    [R + 'DSC_4554.jpg', 'm-tall', 'Вид на будинки та двір згори'],
    [R + 'DSC_6703_HDR_2_.jpg', '', 'Прогулянкова алея біля будинків'],
    [R + 'DSC_4878.jpg', 'm-wide', 'Зелені пагорби та прогулянкові доріжки на території комплексу'],
    [R + '_MG_1338.jpg', '', 'Хол під’їзду з ліфтами'],
  ];
  const mosaic = mosaicImgs.map(([p, cls, alt]) => `<a class="${cls}" href="${imgLargest(p)}" data-gallery="realized-home" data-caption="${esc(alt)}">${img(p, { alt, sizes: cls.includes('m-wide') ? '(min-width: 900px) 50vw, 100vw' : '(min-width: 900px) 25vw, 50vw', max: 960 })}</a>`).join('');

  const body = `
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__media">${img(HERO_IMG, { alt: 'ЖК Діброва Парк: житлові будинки та парк з алеями і майданчиками', sizes: '100vw', eager: true, max: 1920 })}</div>
  <div class="hero__body">
    <div class="container hero__grid">
      <div class="hero__content">
        <span class="tag">Житловий комплекс · Київ, Подільський район</span>
        <h1 class="hero__title" id="hero-title"><span class="display">Діброва Парк</span><span class="sr-only"> — житловий комплекс у Києві</span></h1>
        <p class="hero__slogan"><img class="hero__bird" src="${u('assets/img/brand/bird.svg')}" alt="" width="46" height="42">Комфорт — <em>це природньо.</em></p>
        <p class="hero__lead">8 із 10 будинків уже введено в експлуатацію. Власна станція метро «Мостицька»*, торгові центри поруч і 3,6 га зеленої території — для життя в ритмі великого міста.</p>
        <div class="hero__actions">
          ${btnLead('Отримати ціни та планування', { cls: 'btn btn--primary btn--lg' })}
          <a class="btn btn--ghost-light btn--lg" href="${u('ua/flats/')}">Обрати квартиру${ico('arrow')}</a>
        </div>
      </div>
      <aside class="hero__offer" aria-label="Спеціальні умови для будинку №7">
        <div class="hero__offer-top"><span class="tag tag--teal">Будинок №7</span><span class="badge badge--yellow">Акція</span></div>
        <h2>Спеціальні умови оплати для будинку №7</h2>
        <ul>
          <li><span><b>−10% + −10%</b> при 100% оплаті</span></li>
          <li><span><b>0%</b> розстрочка на 36 місяців</span></li>
          <li><span><b>+2%</b> знижки для військових</span></li>
        </ul>
        <a class="link-arrow" href="#offer">Усі умови${ico('arrow')}</a>
      </aside>
    </div>
  </div>
  <div class="hero__facts">
    <div class="container">
      <ul class="facts" role="list">
        <li><b>8 з 10</b><span>будинків уже введено в експлуатацію</span></li>
        <li><b>4 <small>станції</small></b><span>до центру міста від м. «Мостицька»*</span></li>
        <li><b>3,6 <small>га</small></b><span>зеленої території, алеї та майданчики</span></li>
        <li><b>від ${Math.floor(MIN_AREA)} <small>${m2}</small></b><span>оптимальні планування в будинку №7</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="section" id="offer" aria-labelledby="offer-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">Будинок №7 · Висока стадія готовності</span><h2 class="h2 balance" id="offer-title">Спеціальні умови придбання квартир у будинку №7</h2></div>
      <p class="lead">Тривалий період виплат і додаткові знижки залежно від розміру першого внеску. Видача ключів власникам запланована на 2027 рік.</p>
    </div>
    ${offersBlock()}
    <div class="offer-cta">
      ${btnLead('Розрахувати вартість квартири', { cls: 'btn btn--primary btn--lg', topic: 'calc', title: 'Прорахунок вартості квартири' })}
      <a class="link-arrow" href="${u('ua/buyers/')}">Детальні умови та договори${ico('arrow')}</a>
    </div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="concept-title">
  <div class="container concept">
    <div data-reveal>
      <span class="eyebrow">Концепція</span>
      <h2 class="concept__quote mt-2 balance" id="concept-title">Кожна людина прагне комфорту — <em>це природньо.</em></h2>
      <div class="concept__text">
        <p>Природньо відчувати себе впевненим у своїх рішеннях і вчинках, бути собою. Водночас, природньо — це відчувати себе в безпеці, порозумінні з сусідами, гармонії з оточенням.</p>
        <p>Діброва Парк створений на виваженому досвіді фахівців, які знаються на потребах людини, що живе в ритмі великого міста.</p>
      </div>
      <div class="concept__actions">
        ${btnLead('Отримати презентацію', { cls: 'btn btn--dark', topic: 'presentation', title: 'Отримайте презентацію комплексу' })}
        <a class="btn btn--ghost" href="${u('ua/about/')}">Про проєкт${ico('arrow')}</a>
      </div>
    </div>
    <div data-reveal style="--d:.1s">
      <button type="button" class="video-card" data-video="${VIDEO_ID}" aria-label="Переглянути відео про комплекс ЖК Діброва Парк">
        ${img(V + '13_min.jpg', { alt: '', sizes: '(min-width: 980px) 48vw, 100vw', max: 1280 })}
        <span class="video-card__play">${ico('play')}</span>
        <span class="video-card__caption">Переглянути відео про комплекс</span>
      </button>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="pillars-title">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">Все необхідне поруч</span>
      <h2 class="h2 balance" id="pillars-title">Метро, торгові центри та парк — у декількох кроках від дому</h2>
    </div>
    <div class="pillars">
      <article class="pillar" data-reveal>
        <div class="pillar__media">${img(V + '08_min.jpg', { alt: 'ЖК Діброва Парк з висоти пташиного польоту: розташування в Подільському районі', sizes: '(min-width: 900px) 55vw, 100vw' })}</div>
        <div>
          <div class="pillar__num">4<small>станції до центру міста</small></div>
          <h3>Своя станція метро* в декількох кроках — <em>це природньо</em></h3>
          <p>Плануйте свій день, не витрачайте час, стоячи в заторах! Присвятіть його спілкуванню з близькими людьми, проведіть його з користю для себе.</p>
          <p class="pillar__note">${METRO_NOTE}</p>
        </div>
      </article>
      <article class="pillar" data-reveal>
        <div class="pillar__media">${img(V + 'IMG_2258.jpeg', { alt: 'Торговий центр «Dibrovchyk» на території ЖК Діброва Парк', sizes: '(min-width: 900px) 55vw, 100vw' })}</div>
        <div>
          <div class="pillar__num">10&nbsp;520<small>${m2} — два торгові центри</small></div>
          <h3>Свій торговий центр поруч з будинком — <em>це природньо</em></h3>
          <p>Все необхідне — від розваг до вирішення побутових питань — зосереджено в одному місці, залишається тільки насолоджуватися.</p>
          <p>Торговий центр «Dibrovchyk» уже введено в експлуатацію — тут працюватиме великий супермаркет NOVUS.</p>
        </div>
      </article>
      <article class="pillar" data-reveal>
        <div class="pillar__media">${img(V + '09_min.jpg', { alt: 'Алеї, дитячі та спортивні майданчики на території комплексу', sizes: '(min-width: 900px) 55vw, 100vw' })}</div>
        <div>
          <div class="pillar__num">3,6<small>га зеленої території</small></div>
          <h3>Свій оазис на території — <em>це природньо</em></h3>
          <p>Сучасні дитячі та спортивні майданчики, велика кількість зелених насаджень, місця для відпочинку, затишні алеї для вечірніх прогулянок — продумано все, щоб ви могли відволіктися від метушні міста.</p>
          <p class="mt-1"><a class="link-arrow" href="${u('ua/about/#genplan')}">Переглянути генплан${ico('arrow')}</a></p>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="section section--forest" aria-labelledby="status-title">
  <div class="container status">
    <div data-reveal>
      <span class="eyebrow">Готовність комплексу</span>
      <h2 class="h2 mt-1 balance" id="status-title">8 із 10 будинків уже введено в експлуатацію</h2>
      <p class="lead mt-2">Будівництво комплексу наближається до завершення, інфраструктура вже функціонує, забезпечуючи комфортне життя мешканців. Будинок №7 має високу стадію готовності.</p>
      <ul class="houses" role="list" aria-label="Статус будинків комплексу">${houses}</ul>
      <ul class="legend-row" role="list"><li><span class="dot dot--teal"></span>Введено в експлуатацію</li><li><span class="dot dot--yellow"></span>У продажу — будинок №7</li></ul>
      <div class="row mt-3">
        <a class="btn btn--teal" href="${u('ua/gallery/hid-budivnytstva/')}">Хід будівництва${ico('arrow')}</a>
        <a class="btn btn--ghost-light" href="${u('ua/about/#documents')}">Документи та сертифікати</a>
      </div>
    </div>
    <div class="features" data-reveal style="--d:.1s">
      <div class="feature">${ico('bolt')}<h3>Резервне живлення кожного будинку</h3><p>Акумуляторні батареї та інвертори забезпечать роботу критично важливих систем навіть під час тривалих відключень:</p><ul><li>ліфти</li><li>насосне обладнання ГВП і ХВП</li><li>індивідуальний тепловий пункт</li><li>контроль доступу та відеоспостереження</li></ul></div>
      <div class="feature">${ico('flame')}<h3>Нова котельня</h3><p>Сучасне обладнання для надійного та стабільного теплопостачання комплексу.</p></div>
      <div class="feature">${ico('parking')}<h3>Багаторівневі паркінги з укриттями</h3><p>Паркінг оснащений ліфтом, системою доступу та цілодобовою охороною, у ньому передбачене укриття для мешканців ЖК.</p></div>
      <div class="feature">${ico('shop')}<h3>ТЦ «Dibrovchyk» уже працює на комплекс</h3><p>Торговий центр введено в експлуатацію — тут працюватиме великий супермаркет NOVUS. Все необхідне — в кроці від дому.</p></div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="layouts-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">Квартири в будинку №7</span><h2 class="h2 balance" id="layouts-title">Оптимальні планування від ${fmtArea(MIN_AREA)} ${m2}</h2></div>
      <div class="stack" style="--stack:1.25rem"><p class="lead">Оберіть кількість кімнат, перегляньте планування з площами приміщень і поверхові плани — та отримайте ціну на квартиру, що сподобалась.</p><a class="link-arrow" href="${u('ua/flats/')}">Усі планування будинку №7${ico('arrow')}</a></div>
    </div>
    <div class="rooms">${roomsCards}</div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="real-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">Реальні фото</span><h2 class="h2 balance" id="real-title">Комплекс уже живе: двори, алеї та майданчики</h2></div>
      <div class="stack" style="--stack:1.25rem"><p class="lead">8 дитячих та 3 спортивні майданчики, бігові та велодоріжки, понад три гектари зелених алей — так виглядає реалізована частина комплексу.</p><a class="link-arrow" href="${u('ua/gallery/#realized')}">Уся галерея${ico('arrow')}</a></div>
    </div>
    <div class="mosaic" data-reveal>${mosaic}</div>
  </div>
</section>

<section class="section" aria-labelledby="progress-title">
  <div class="container latest">
    <div class="latest__grid" data-reveal>${latestPhotos}</div>
    <div data-reveal style="--d:.1s">
      <span class="eyebrow">Хід будівництва</span>
      <h2 class="h2 mt-1" id="progress-title">${esc(latest.label)} ${latestYear}</h2>
      <p class="lead mt-2">Щомісяця публікуємо фотозвіт з будівельного майданчика — щоб ви бачили реальний темп робіт. Фотоархів ведеться з ${CONSTRUCTION[CONSTRUCTION.length - 1].year} року.</p>
      <div class="row mt-3">
        <a class="btn btn--dark" href="${u('ua/gallery/hid-budivnytstva/')}">Фотозвіти за всі місяці${ico('arrow')}</a>
        ${latest.reportPath ? `<a class="link-arrow" href="${u(latest.reportPath)}">Письмовий звіт${ico('arrow')}</a>` : ''}
      </div>
    </div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="news-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">Новини</span><h2 class="h2" id="news-title">Останні події комплексу</h2></div>
      <div><a class="link-arrow" href="${u('ua/news/')}">Усі новини${ico('arrow')}</a></div>
    </div>
    <div class="news-grid">${news.map((n) => newsCard(n)).join('')}</div>
  </div>
</section>

<section class="section" aria-labelledby="faq-title">
  <div class="container faq-layout">
    <div class="section-head">
      <span class="eyebrow">Часті питання</span>
      <h2 class="h2" id="faq-title">Часті питання про Dibrova Park</h2>
      <p class="lead">Не знайшли відповідь? Зателефонуйте у відділ продажу — <a class="nowrap" href="tel:${CONTACTS.salesTel}" style="font-weight:700" data-track="phone">${CONTACTS.salesPhone}</a>.</p>
    </div>
    ${faqHtml(FAQ)}
  </div>
</section>

${leadSection()}
`;

  const orgLd = {
    '@context': 'https://schema.org', '@type': 'ApartmentComplex', name: 'ЖК Діброва Парк (Dibrova Park)', url: SITE.url + '/',
    description: 'Житловий комплекс у Подільському районі Києва: 10 двосекційних будинків на 23/26 поверхів, 3,6 га зеленої території, торгові центри та паркінги.',
    image: abs('assets/img/brand/og.jpg'), telephone: '+38 067 120 9893',
    address: { '@type': 'PostalAddress', streetAddress: 'вул. Віктора Некрасова (Північно-Сирецька), 57', addressLocality: 'Київ', addressCountry: 'UA' },
    geo: { '@type': 'GeoCoordinates', latitude: CONTACTS.lat, longitude: CONTACTS.lng },
    sameAs: ['https://t.me/dibrovapark_official', 'https://www.instagram.com/dibrovapark/', 'https://www.facebook.com/dibrovapark/', 'https://www.youtube.com/channel/UC3o84gZ7GxM7pBwObYsmxDg'],
  };

  return page({
    path: '',
    title: 'ЖК Діброва Парк — квартири в Києві від забудовника | Офіційний сайт',
    description: 'ЖК Діброва Парк у Подільському районі Києва: 8 із 10 будинків введено в експлуатацію, 3,6 га зелені. Квартири в будинку №7 від 41 м², розстрочка 0% на 36 міс.',
    body, overlay: true, image: HERO_IMG, jsonld: [orgLd, faqLd(FAQ)],
  });
}
