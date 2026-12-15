import { page, img, ico, u, esc, btnLead, leadForm, imgLargest, crumbs, crumbsLd, ctaBand, fmtDate, abs, imgAbs, strip, truncate } from '../lib/core.mjs';
import { CONTACTS, SOCIALS } from '../lib/content.mjs';
import { NEWS, rewriteBody } from '../lib/data.mjs';
import { newsCard, leadSection } from './home.mjs';

// ---------------- News list ----------------
export function newsListPage() {
  const path = 'ua/news/';
  const C = [['Головна', ''], ['Новини']];
  const [first, ...rest] = NEWS.filter((n) => n.cat.key !== 'construction').slice(0, 1).concat([]);
  const others = NEWS.filter((n) => n !== first);
  const cats = [['all', 'Усі'], ['offers', 'Акції та продаж'], ['news', 'Новини комплексу'], ['construction', 'Хід будівництва']];
  const body = `
<section class="page-hero">
  <svg class="page-hero__leaf" viewBox="0 0 187 306" aria-hidden="true"><use href="#leaf"/></svg>
  <div class="container page-hero__inner">
    ${crumbs(C)}
    <h1>Новини</h1>
    <p class="lead">Акції та умови продажу, новини комплексу та щомісячні звіти про хід будівництва.</p>
  </div>
</section>
<section class="section" style="padding-top:clamp(2.5rem,4vw,4rem)">
  <div class="container">
    <article class="news-card news-feature">
      <div class="news-card__img">${img(first.image, { alt: first.title, sizes: '(min-width: 900px) 55vw, 100vw', max: 960, eager: true })}</div>
      <div class="stack" style="--stack:1rem">
        <div class="news-card__meta"><span class="news-card__cat">${esc(first.cat.label)}</span><time datetime="${first.date}">${fmtDate(first.date)}</time></div>
        <h2 class="news-card__title"><a href="${u(first.path)}">${esc(first.title)}</a></h2>
        ${first.lead ? `<p class="news-card__lead">${esc(first.lead)}</p>` : ''}
        <span class="link-arrow">Читати${ico('arrow')}</span>
      </div>
    </article>
    <div class="tabs" role="group" aria-label="Категорії новин" data-news-filter>
      ${cats.map(([k, l], i) => `<button type="button" class="chip" data-cat="${k}" aria-pressed="${i === 0}">${l}</button>`).join('')}
    </div>
    <div class="news-grid" data-news-grid>${others.map((n, i) => newsCard(n).replace('<article class="news-card"', `<article class="news-card" data-cat="${n.cat.key}"${i >= 12 ? ' data-more hidden' : ''}`)).join('')}</div>
    <div class="center mt-3"><button type="button" class="btn btn--ghost btn--lg" data-news-more>Показати ще</button></div>
  </div>
</section>
${ctaBand()}
`;
  return page({ path, title: 'Новини ЖК Діброва Парк — акції, події, хід будівництва', description: 'Новини ЖК Діброва Парк: спеціальні умови продажу, паркінг, введення будинків в експлуатацію, резервне живлення та щомісячні звіти про хід будівництва.', body, jsonld: [crumbsLd(C)] });
}

// ---------------- News article ----------------
export function newsArticlePage(n) {
  const path = n.path;
  const C = [['Головна', ''], ['Новини', 'ua/news/'], [truncate(n.title, 48)]];
  const related = NEWS.filter((x) => x !== n && x.cat.key !== 'construction').slice(0, 4);
  const desc = truncate(strip(n.body) || n.lead || n.title, 160);
  const body = `
<section class="page-hero" style="padding-bottom:2rem">
  <div class="container page-hero__inner">
    ${crumbs(C)}
    <div class="news-card__meta"><span class="news-card__cat">${esc(n.cat.label)}</span><time datetime="${n.date}">${fmtDate(n.date)}</time></div>
    <h1 class="h2" style="max-width:24ch">${esc(n.title)}</h1>
  </div>
</section>
<section class="section" style="padding-top:clamp(2rem,3vw,3rem)">
  <div class="container article">
    <article>
      ${n.image ? `<figure class="article__cover">${img(n.image, { alt: n.title, sizes: '(min-width: 1000px) 60vw, 100vw', max: 960, eager: true })}</figure>` : ''}
      <div class="prose">${rewriteBody(n.body) || `<p>${esc(n.lead)}</p>`}</div>
      <div class="row mt-3">${btnLead('Отримати консультацію', { cls: 'btn btn--primary', topic: 'consult', title: 'Отримайте консультацію' })}<a class="btn btn--ghost" href="${u('ua/news/')}">${ico('chev-left')}Усі новини</a></div>
    </article>
    <aside>
      <div class="aside-card">
        <span class="tag tag--yellow" style="justify-self:start">Будинок №7</span>
        <p class="h3">Спеціальні умови оплати</p>
        <p>Розстрочка без % на 36 місяців, −10% + −10% при 100% оплаті, +2% військовим.</p>
        ${btnLead('Отримати ціни', { cls: 'btn btn--primary btn--block' })}
        <a class="link-arrow" href="tel:${CONTACTS.salesTel}" data-track="phone">${ico('phone')}${CONTACTS.salesPhone}</a>
      </div>
      ${related.length ? `<div class="related"><h2 class="h4 mt-3">Інші новини</h2>${related.map((r) => `<a href="${u(r.path)}"><span>${fmtDate(r.date)}</span><b>${esc(r.title)}</b></a>`).join('')}</div>` : ''}
    </aside>
  </div>
</section>
`;
  const ld = { '@context': 'https://schema.org', '@type': 'NewsArticle', headline: n.title, datePublished: n.date, image: n.image ? [imgAbs(n.image, 960)] : undefined, mainEntityOfPage: abs(path), publisher: { '@type': 'Organization', name: 'ЖК Діброва Парк' } };
  const dup = NEWS.some((x) => x !== n && x.title === n.title);
  const base = dup ? `${n.title} (${fmtDate(n.date)})` : n.title;
  const title = base.length > 52 ? base : `${base} — ЖК Діброва Парк`;
  return page({ path, title, description: desc, body, image: n.image, jsonld: [crumbsLd(C), ld], type: 'article' });
}

// ---------------- Contacts ----------------
export function contactsPage() {
  const path = 'ua/contacts/';
  const C = [['Головна', ''], ['Контакти']];
  const OFFICE = ['DSC_4909.jpg', 'DSC_4900.jpg', 'DSC_4918.jpg', 'DSC_4932.jpg', 'DSC_4929.jpg', 'DSC_4899.jpg'].map((f) => '/public/files/gallery/sales_office/' + f);
  const mapSrc = `https://www.google.com/maps?q=${CONTACTS.lat},${CONTACTS.lng}&z=16&hl=uk&output=embed`;
  const PANOS = [
    ['Офіс продажу', 'https://www.google.com/maps/embed?pb=!4v1787059733221!6m8!1m7!1sCAoSHENJQUJJaEEzQW9hSzhuR24tRkc5bGxhRElScUs.!2m2!1d50.49088880153676!2d30.4154757864471!3f349.1487742804061!4f0.3178851927976183!5f0.4000000000000002'],
    ['Територія', 'https://www.google.com/maps/embed?pb=!4v1787060618754!6m8!1m7!1sCAoSHENJQUJJaEJZMGxhZFpQNFFYTUFzSDBZMHl4VGg.!2m2!1d50.49087898527005!2d30.41772739379893!3f336.48684917529897!4f-4.871555318851691!5f0.6173638183087221'],
  ];
  const body = `
<section class="page-hero">
  <svg class="page-hero__leaf" viewBox="0 0 187 306" aria-hidden="true"><use href="#leaf"/></svg>
  <div class="container page-hero__inner">
    ${crumbs(C)}
    <h1>Контакти</h1>
    <p class="lead">Запрошуємо відвідати відділ продажу та ознайомитися детальніше з інформацією та цінами. В офісі встановлено макет комплексу.</p>
  </div>
</section>

<section class="section" style="padding-top:clamp(2.5rem,4vw,4rem)">
  <div class="container contacts">
    <div>
      <div class="contact-list">
        <div class="contact-item">
          <h2>Офіс продажу</h2>
          <a class="contact-big" href="tel:${CONTACTS.salesTel}" data-track="phone">${CONTACTS.salesPhone}</a>
          <p class="contact-line">${ico('pin')}<a href="${CONTACTS.mapsLink}" target="_blank" rel="noopener" style="font-weight:600">${esc(CONTACTS.address)}</a></p>
          <dl class="hours">${CONTACTS.hours.map(([d, h]) => `<dt>${d}</dt><dd>${h}</dd>`).join('')}</dl>
          <div class="row mt-1">${btnLead('Записатися на візит', { cls: 'btn btn--primary', topic: 'visit', title: 'Запис на візит до офісу продажу' })}<a class="btn btn--ghost" href="${CONTACTS.routeLink}" target="_blank" rel="noopener">${ico('route')}Маршрут</a></div>
        </div>
        <div class="contact-item">
          <h2>Керуюча компанія</h2>
          <p class="contact-line">${ico('phone')}<a href="tel:${CONTACTS.mgmtTel}">${CONTACTS.mgmtPhone}</a></p>
          <p class="contact-line">${ico('mail')}<a href="mailto:${CONTACTS.mgmtEmail}">${CONTACTS.mgmtEmail}</a></p>
          <dl class="hours">${CONTACTS.mgmtHours.map(([d, h]) => `<dt>${d}</dt><dd>${h}</dd>`).join('')}</dl>
        </div>
        <div class="contact-item">
          <h2>Післяпродажне обслуговування</h2>
          <p class="contact-line">${ico('phone')}<a href="tel:${CONTACTS.serviceTel}">${CONTACTS.servicePhone}</a></p>
          <p class="contact-line">${ico('mail')}<a href="mailto:${CONTACTS.serviceEmail}">${CONTACTS.serviceEmail}</a></p>
        </div>
        <div class="contact-item">
          <h2>Соцмережі</h2>
          <div class="socials" style="color:var(--forest)">${SOCIALS.map((s) => `<a class="social" href="${s.href}" target="_blank" rel="noopener" aria-label="${s.label}">${ico(s.icon)}</a>`).join('')}</div>
        </div>
      </div>
    </div>
    <div class="stack" style="--stack:1rem">
      <div class="map" data-map data-src="${esc(mapSrc)}">
        <div class="map__placeholder">
          ${img(OFFICE[1], { alt: '', sizes: '50vw', max: 960 })}
          <span class="tag tag--solid">${ico('pin')}Офіс продажу</span>
          <p class="h3">${esc(CONTACTS.addressShort)}</p>
          <button type="button" class="btn btn--dark" data-map-load>Показати на карті</button>
        </div>
      </div>
      <div class="row">${PANOS.map(([l, src]) => `<button type="button" class="chip" data-pano="${esc(src)}">${ico('camera')}Панорама: ${l}</button>`).join('')}</div>
    </div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="office-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">Офіс продажу</span><h2 class="h2" id="office-title">Фото офісу продажу</h2></div>
      <p class="lead">Затишний простір для консультацій, макет комплексу та презентаційні матеріали — чекаємо вас щодня.</p>
    </div>
    <div class="scroller">${OFFICE.map((p, i) => `<a class="rounded ratio-32" style="display:block" href="${imgLargest(p)}" data-gallery="office" data-caption="Офіс продажу ЖК Діброва Парк">${img(p, { alt: `Офіс продажу ЖК Діброва Парк, фото ${i + 1}`, sizes: '(min-width: 600px) 420px, 82vw', max: 960, cls: 'cover-img' })}</a>`).join('')}</div>
  </div>
</section>

${leadSection({ title: 'Залиште заявку — ми передзвонимо', text: 'Менеджер відділу продажу відповість на запитання, надішле ціни та презентацію і допоможе спланувати візит до офісу.' })}
`;
  const ld = { '@context': 'https://schema.org', '@type': 'RealEstateAgent', name: 'Офіс продажу ЖК Діброва Парк', telephone: '+38 067 120 9893', address: { '@type': 'PostalAddress', streetAddress: 'вул. Віктора Некрасова (Північно-Сирецька), 57', addressLocality: 'Київ', addressCountry: 'UA' }, geo: { '@type': 'GeoCoordinates', latitude: CONTACTS.lat, longitude: CONTACTS.lng }, openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:00', closes: '18:00' }, { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday', 'Sunday'], opens: '10:00', closes: '17:00' }] };
  return page({ path, title: 'Контакти ЖК Діброва Парк — офіс продажу, телефон, адреса', description: 'Офіс продажу ЖК Діброва Парк: Київ, вул. Віктора Некрасова, 57. Тел. 067 120 98 93. Пн–Пт 10:00–18:00, Сб–Нд 10:00–17:00. Керуюча компанія.', body, jsonld: [crumbsLd(C), ld] });
}

// ---------------- Presentation landing ----------------
export function presentationPage() {
  const path = 'ua/about/presentation/';
  const C = [['Головна', ''], ['Про проєкт', 'ua/about/'], ['Презентація']];
  const body = `
<section class="section" style="padding-top:calc(var(--header-h) + clamp(2rem,4vw,4rem));background:var(--forest);color:#fff;min-height:100svh;display:flex;align-items:center">
  <div class="container">
    <div class="lead-block" style="padding:0;background:none;border-radius:0">
      <div>
        <nav aria-label="Навігаційний ланцюжок"><ol class="crumbs" style="color:rgba(255,255,255,.7)">${C.map(([l, h], i) => `<li>${i < C.length - 1 ? `<a href="${u(h)}">${esc(l)}</a>` : esc(l)}</li>`).join('')}</ol></nav>
        <span class="tag mt-2" style="display:inline-flex">PDF-презентація + ціни</span>
        <h1 class="h1 mt-2 balance">Презентація ЖК Діброва Парк та актуальні ціни</h1>
        <p class="lead">Заповніть коротку форму — ми надішлемо ціни на квартири та pdf-презентацію комплексу, а менеджер відповість на ваші запитання.</p>
        <div class="mt-3 rounded" style="max-width:560px">${img('/public/img/pres_form_bg_new.png', { alt: 'Презентація ЖК Діброва Парк', sizes: '(min-width: 1000px) 560px, 100vw', max: 1216 })}</div>
      </div>
      <div class="form-card">
        <p class="form-card__title">Отримати презентацію</p>
        <p class="form-card__sub">Вкажіть e-mail, щоб отримати презентацію листом.</p>
        ${leadForm({ id: 'p', topic: 'presentation', submit: 'Отримати презентацію', withEmail: true, redirect: 'ua/dyakuyemo/' })}
      </div>
    </div>
  </div>
</section>`;
  return page({ path, title: 'Отримати презентацію та ціни — ЖК Діброва Парк', description: 'Отримайте pdf-презентацію ЖК Діброва Парк та актуальні ціни на квартири в будинку №7. Коротка форма — відповідь від відділу продажу.', body, overlay: true, image: '/public/img/pres_form_bg_new.png', jsonld: [crumbsLd(C)] });
}

// ---------------- Thank you ----------------
export function thanksPage() {
  const body = `
<section class="page-hero" style="min-height:80svh;display:flex;align-items:center">
  <svg class="page-hero__leaf" viewBox="0 0 187 306" aria-hidden="true"><use href="#leaf"/></svg>
  <div class="container page-hero__inner" style="max-width:820px">
    <div class="form-success__icon">${ico('check')}</div>
    <h1 class="h1">Дякуємо! Заявку отримано</h1>
    <p class="lead">Менеджер відділу продажу зв’яжеться з вами найближчим часом. Графік роботи: ${esc(CONTACTS.hoursShort)}.</p>
    <div class="page-hero__actions">
      <a class="btn btn--dark btn--lg" href="${u('ua/flats/')}">Переглянути планування${ico('arrow')}</a>
      <a class="btn btn--ghost btn--lg" href="tel:${CONTACTS.salesTel}" data-track="phone">${ico('phone')}${CONTACTS.salesPhone}</a>
    </div>
    <div class="socials mt-2" style="color:var(--forest)">${SOCIALS.map((s) => `<a class="social" href="${s.href}" target="_blank" rel="noopener" aria-label="${s.label}">${ico(s.icon)}</a>`).join('')}</div>
  </div>
</section>`;
  return page({ path: 'ua/dyakuyemo/', title: 'Дякуємо за заявку — ЖК Діброва Парк', description: 'Заявку отримано. Менеджер відділу продажу ЖК Діброва Парк зв’яжеться з вами найближчим часом.', body, noindex: true });
}

// ---------------- 404 ----------------
export function notFoundPage() {
  const body = `
<section class="page-hero" style="min-height:80svh;display:flex;align-items:center">
  <svg class="page-hero__leaf" viewBox="0 0 187 306" aria-hidden="true"><use href="#leaf"/></svg>
  <div class="container page-hero__inner" style="max-width:820px">
    <span class="tag tag--teal" style="justify-self:start">Помилка 404</span>
    <h1 class="h1">Сторінку не знайдено</h1>
    <p class="lead">Можливо, її було переміщено під час оновлення сайту. Скористайтеся меню або перейдіть до основних розділів.</p>
    <div class="page-hero__actions">
      <a class="btn btn--dark btn--lg" href="${u('')}">На головну${ico('arrow')}</a>
      <a class="btn btn--ghost btn--lg" href="${u('ua/flats/')}">Квартири</a>
      <a class="btn btn--ghost btn--lg" href="${u('ua/contacts/')}">Контакти</a>
    </div>
  </div>
</section>`;
  return page({ path: '', title: 'Сторінку не знайдено — ЖК Діброва Парк', description: 'Сторінку не знайдено.', body, noindex: true });
}
