import { page, img, ico, u, esc, btnLead, crumbs, crumbsLd, ctaBand } from '../lib/core.mjs';
import { CONDITIONS, CONTRACTS, COMMISSIONING, FAQ, CONTACTS } from '../lib/content.mjs';
import { offersBlock, faqHtml, faqLd, leadSection } from './home.mjs';

const leafSvg = () => `<svg class="page-hero__leaf" viewBox="0 0 187 306" aria-hidden="true"><use href="#leaf"/></svg>`;
export const docItem = (d) => `<a class="doc" href="${u(d.file)}" target="_blank" rel="noopener" ${d.file.endsWith('.pdf') ? '' : 'download'}>
  <span class="doc__ico">${d.kind}</span><span><b>${esc(d.title)}</b><span>${d.kind === 'PDF' ? 'Відкрити PDF' : 'Завантажити документ'}</span></span>
  <span class="doc__dl">${ico('download')}</span></a>`;

export function buyersPage() {
  const path = 'ua/buyers/';
  const C = [['Головна', ''], ['Умови покупки']];
  const faq = FAQ.filter((f) => /розстрочки|військових|паркінг|ціни/i.test(f.q));

  const houses = Array.from({ length: 9 }, (_, i) => i + 1).map((n) => {
    const done = COMMISSIONING.done.includes(n);
    return `<li class="doc" style="cursor:default"><span class="doc__ico" style="${done ? '' : 'background:var(--yellow);color:var(--ink)'}">${done ? ico('check') : ico('key')}</span><span><b>Будинок №${n}</b><span>${done ? 'Введено в експлуатацію' : 'Висока стадія готовності · видача ключів — 2027 рік'}</span></span></li>`;
  }).join('');

  const body = `
<section class="page-hero">
  ${leafSvg()}
  <div class="container page-hero__inner">
    ${crumbs(C)}
    <h1>Умови покупки</h1>
    <p class="lead">Спеціальні умови для будинку №7: розстрочка без % на 36 місяців, знижки до 10% за першого внеску та базова + акційна знижка при 100% оплаті. Для військових — додаткові 2%.</p>
    <div class="page-hero__actions">
      ${btnLead('Розрахувати вартість', { cls: 'btn btn--primary btn--lg', topic: 'calc', title: 'Прорахунок вартості квартири' })}
      <a class="btn btn--ghost btn--lg" href="#contracts">Договори</a>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="terms-title">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Будинок №7</span><h2 class="h2" id="terms-title">Формати оплати</h2></div>
    ${offersBlock()}
    <div class="split split--top mt-4">
      <div class="stack" data-reveal>
        <h3 class="h3">Умови продажу при розстрочці</h3>
        <ul class="checklist" role="list">${CONDITIONS.installment.map((c) => `<li>${ico('check')}${esc(c[0].toUpperCase() + c.slice(1))}</li>`).join('')}<li>${ico('star')}${esc(CONDITIONS.military)}</li></ul>
      </div>
      <div class="stack" data-reveal style="--d:.08s">
        <h3 class="h3">Умови продажу при 100% оплаті</h3>
        <ul class="checklist" role="list">${CONDITIONS.full.map((c) => `<li>${ico('check')}${esc(c[0].toUpperCase() + c.slice(1))}</li>`).join('')}<li>${ico('star')}${esc(CONDITIONS.military)}</li></ul>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="steps-title">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Як придбати квартиру</span><h2 class="h2" id="steps-title">Три кроки до власної квартири</h2></div>
    <ol class="steps" role="list">
      <li class="step" data-reveal><h3>Залиште заявку</h3><p>Отримайте ціни на квартири та pdf-презентацію комплексу — або зателефонуйте: <a href="tel:${CONTACTS.salesTel}" style="font-weight:700;color:var(--ink)" data-track="phone">${CONTACTS.salesPhone}</a>.</p></li>
      <li class="step" data-reveal style="--d:.08s"><h3>Отримайте прорахунок</h3><p>Менеджер офісу продажу проконсультує та прорахує вартість квартири відповідно до обраних умов придбання.</p></li>
      <li class="step" data-reveal style="--d:.16s"><h3>Укладіть договір</h3><p>Оформлення — в офісі продажу за адресою ${esc(CONTACTS.addressShort)}, де встановлено макет комплексу.</p></li>
    </ol>
  </div>
</section>

<section class="section" id="contracts" aria-labelledby="contracts-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">Документи</span><h2 class="h2" id="contracts-title">Зразки договорів</h2></div>
      <p class="lead">Ознайомтеся з договорами заздалегідь. Документи дозвільного характеру та сертифікати — у розділі <a class="accent" style="font-weight:700" href="${u('ua/about/#documents')}">Документація</a>.</p>
    </div>
    <div class="stack" style="--stack:2rem">
      ${CONTRACTS.map((g) => `<div class="stack" style="--stack:.85rem"><h3 class="h4">${esc(g.group)}</h3><div class="docs">${g.items.map(docItem).join('')}</div></div>`).join('')}
    </div>
  </div>
</section>

<section class="section section--forest" id="parking" aria-labelledby="parking-title">
  <div class="container split">
    <div data-reveal>
      <span class="eyebrow">Паркінг</span>
      <h2 class="h2 mt-1 balance" id="parking-title">Паркінг №2 відкрито для бронювання</h2>
      <p class="lead mt-2">Введення в експлуатацію паркінгу заплановане на 4 квартал 2027 року. Більше паркомісць — більша знижка: при купівлі від двох паркомісць діє акційна знижка, розмір якої уточнюйте в офісі продажу.</p>
      <div class="row mt-3">
        ${btnLead('Забронювати паркомісце', { cls: 'btn btn--primary', topic: 'parking', title: 'Бронювання паркомісця' })}
        <a class="link-arrow" href="${u('ua/news/11/11221/')}">Акційні умови${ico('arrow')}</a>
      </div>
    </div>
    <div class="features" data-reveal style="--d:.1s">
      <div class="feature">${ico('layers')}<h3>Ліфт</h3><p>Паркінг оснащений ліфтом.</p></div>
      <div class="feature">${ico('key')}<h3>Система доступу</h3><p>Паркінг обладнаний системою доступу.</p></div>
      <div class="feature">${ico('shield')}<h3>Цілодобова охорона</h3><p>Цілодобова охорона паркінгу.</p></div>
      <div class="feature">${ico('home')}<h3>Укриття</h3><p>У паркінгу передбачене укриття для мешканців ЖК.</p></div>
    </div>
  </div>
</section>

<section class="section" id="commissioning" aria-labelledby="comm-title">
  <div class="container">
    <div class="section-head section-head--split">
      <div class="stack" style="--stack:1rem"><span class="eyebrow">Введення в експлуатацію</span><h2 class="h2" id="comm-title">Будинки №1–6, 8 і 9 — введено в експлуатацію</h2></div>
      <p class="lead">Будинок №7 має високу стадію готовності, видача ключів власникам запланована на 2027 рік. Сертифікати — у розділі <a class="accent" style="font-weight:700" href="${u('ua/about/#documents')}">Документація</a>.</p>
    </div>
    <ul class="docs" role="list" style="list-style:none;padding:0">${houses}</ul>
  </div>
</section>

<section class="section section--paper" aria-labelledby="faq-title">
  <div class="container faq-layout">
    <div class="section-head"><span class="eyebrow">Питання та відповіді</span><h2 class="h2" id="faq-title">Про оплату та паркінг</h2></div>
    ${faqHtml(faq)}
  </div>
</section>

${leadSection({ title: 'Прорахуємо вартість квартири на ваших умовах' })}
`;
  return page({
    path, title: 'Умови покупки квартири в ЖК Діброва Парк — розстрочка 0%, знижки',
    description: 'Умови покупки в будинку №7 ЖК Діброва Парк: розстрочка 0% на 36 місяців, −10% + −10% при 100% оплаті, +2% військовим. Зразки договорів, паркінг.',
    body, jsonld: [crumbsLd(C), faqLd(faq)],
  });
}
