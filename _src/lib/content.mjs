// Site content. Every fact here comes from the original dibrovapark.com.ua
// (home, about, buyers, contacts, gallery and news pages, crawled Dec 2026).

export const SITE = {
  url: 'https://dibrovapark.com.ua',
  name: 'ЖК Діброва Парк',
  year: 2026,
  version: Date.now().toString(36),
};

export const NAV = [
  { label: 'Про проєкт', href: 'ua/about/' },
  { label: 'Квартири', href: 'ua/flats/' },
  { label: 'Умови покупки', href: 'ua/buyers/' },
  { label: 'Галерея', href: 'ua/gallery/' },
  { label: 'Хід будівництва', href: 'ua/gallery/hid-budivnytstva/' },
  { label: 'Новини', href: 'ua/news/' },
  { label: 'Контакти', href: 'ua/contacts/' },
];

export const CONTACTS = {
  salesPhone: '067 120 98 93',
  salesTel: '+380671209893',
  address: 'м. Київ, вул. Віктора Некрасова (Північно-Сирецька), 57',
  addressShort: 'вул. Віктора Некрасова, 57',
  hoursShort: 'Пн–Пт 10:00–18:00, Сб–Нд 10:00–17:00',
  hours: [['Пн–Пт', '10:00 – 18:00'], ['Сб', '10:00 – 17:00'], ['Нд', '10:00 – 17:00']],
  mapsLink: 'https://goo.gl/maps/f1MGMPyaNQbiVTTp6',
  routeLink: 'https://goo.gl/maps/HgpvqSSx5bEEMDus5',
  lat: 50.490771,
  lng: 30.415769,
  mgmtPhone: '044 363 09 70',
  mgmtTel: '+380443630970',
  mgmtEmail: 'office@dibrova-park.com.ua',
  mgmtHours: [['Пн–Пт', '09:00 – 18:00'], ['Перерва', '13:00 – 14:00'], ['Сб–Нд', 'вихідні']],
  servicePhone: '063 204 44 64',
  serviceTel: '+380632044464',
  serviceEmail: 'o.sokolova@projects.kiev.ua',
};

export const SOCIALS = [
  { label: 'Telegram', icon: 'telegram', href: 'https://t.me/dibrovapark_official' },
  { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/dibrovapark/' },
  { label: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/dibrovapark/' },
  { label: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/channel/UC3o84gZ7GxM7pBwObYsmxDg' },
];

export const VIDEO_ID = 'qwJ0B_gH2tc';

export const METRO_NOTE = '* Станція метро «Мостицька» будується відповідно до проєкту будівництва, затвердженого Розпорядженням КМДА від 11 липня 2018 року № 1216.';

// Purchase conditions for building №7 (Покупцям + news 30.10.2026)
export const CONDITIONS = {
  installment: [
    'розстрочка без % на 36 місяців',
    'знижка 10% за умови першого внеску від 50%',
    'знижка 5% за умови першого внеску від 30%',
    'прив’язка до курсу долара (НБУ)',
  ],
  full: [
    'базова знижка 10% + акційна знижка 10%',
    'оплата протягом 3 банківських днів з моменту укладання договору',
  ],
  military: 'Додаткова знижка 2% для військових',
};

export const COMMISSIONING = {
  done: [1, 2, 3, 4, 5, 6, 8, 9],
  active: 7,
  total: 10,
};

// Genplan legend (Про проект → Генплан)
export const LEGEND = [
  ['icon_house.svg', 'Житловий будинок'],
  ['icon_trc_new.svg', 'ТРЦ'],
  ['icon_isnyucha_zabudova.svg', 'Існуюча забудова'],
  ['icon_det_maydan.svg', 'Дитячий майданчик'],
  ['icon_sport_maydan.svg', 'Спортивний майданчик'],
  ['icon_zona_relax.svg', 'Зона відпочинку'],
  ['icon_pishohodna_zona.svg', 'Пішохідна зона'],
  ['icon_velo_dorijka.svg', 'Велосипедні доріжки'],
  ['icon_veloparking.svg', 'Велопарковка'],
  ['icon_nazemnuy_parking_trc.svg', 'Наземний паркінг ТРЦ'],
  ['icon_nazemnuy_parking.svg', 'Наземний паркінг'],
  ['icon_maydan_for_parking.svg', 'Майданчик для паркування'],
  ['icon_nejuloy_fond.svg', 'Нежитловий фонд'],
  ['icon_kotelnya.svg', 'Котельня'],
  ['icon_amfiteatr.svg', 'Амфітеатр'],
  ['icon_teplopunkt.png', 'Теплопункт'],
  ['icon_maydan_for_tresh.svg', 'Майданчик для сміття'],
  ['icon_arrow_red.svg', 'Вхід в житловий будинок'],
  ['icon_arrow_orange.svg', 'Вхід в нежитловий фонд'],
  ['icon_arrow_green.svg', 'В’їзд в паркінг'],
  ['icon_meja_zem_dil.svg', 'Межа земельної ділянки'],
  ['icon_napryam_ruhu.svg', 'Напрямок руху'],
  ['icon_metro.svg', 'Станція метро «Мостицька»*'],
];

export const DOCS = [
  { title: 'Ліцензія ТОВ «Стандарт Констракшн-2»', file: 'assets/docs/licensiz_tov_standart.pdf', kind: 'PDF' },
  { title: 'Дозвіл на виконання будівельних робіт', file: 'assets/docs/dozvil_09_08_19.pdf', kind: 'PDF' },
  { title: 'Сертифікат про введення в експлуатацію — будинок №1', file: 'assets/docs/sertificate-bud1.pdf', kind: 'PDF' },
  { title: 'Сертифікат про введення в експлуатацію — будинок №2', file: 'assets/docs/sertificate-bud2.pdf', kind: 'PDF' },
  { title: 'Сертифікат про введення в експлуатацію — будинок №5', file: 'assets/docs/sertificate_bud5.pdf', kind: 'PDF' },
  { title: 'Сертифікат про введення в експлуатацію — будинок №6', file: 'assets/docs/sertificate-bud6.pdf', kind: 'PDF' },
  { title: 'Сертифікат про введення в експлуатацію — будинок №8', file: 'assets/docs/sertificate-bud8.pdf', kind: 'PDF' },
  { title: 'Сертифікат про введення в експлуатацію — будинок №9', file: 'assets/docs/sertificate_bud9.pdf', kind: 'PDF' },
  { title: 'Сертифікат про введення в експлуатацію — паркінг', file: 'assets/docs/sertyficate-parking.pdf', kind: 'PDF' },
];

export const CONTRACTS = [
  { group: 'Попередній договір купівлі-продажу', items: [
    { title: 'Фонд «ІНВЕСТІМ ГРУП»', file: 'assets/docs/contracts/pd-investim-grup.doc', kind: 'DOC' },
    { title: 'Фонд «ІСТЕЙТ»', file: 'assets/docs/contracts/pd-istejt.doc', kind: 'DOC' },
  ] },
  { group: 'Договір купівлі-продажу деривативу', items: [
    { title: 'Фонд «ІНВЕСТІМ ГРУП»', file: 'assets/docs/contracts/deryvatyv-investim-grup.docx', kind: 'DOCX' },
    { title: 'Фонд «ІСТЕЙТ»', file: 'assets/docs/contracts/deryvatyv-istejt.docx', kind: 'DOCX' },
  ] },
  { group: 'Договір купівлі-продажу майнових прав', items: [
    { title: 'Договір купівлі-продажу майнових прав', file: 'assets/docs/contracts/dkp-mainovykh-prav.docx', kind: 'DOCX' },
  ] },
];

export const FAQ = [
  {
    q: 'Де знаходиться житловий комплекс?',
    a: 'Комплекс знаходиться в Києві на вулиці Некрасова (Північно-Сирецькій) у Подільському районі. У декількох кроках від ЖК відкриється станція метро «Мостицька»*, від якої до центру міста знадобиться проїхати лише 4 станції. Розташування ЖК «Dibrova Park» на карті — у розділі <a href="{contacts}">Контакти</a>.',
  },
  {
    q: 'Коли введення в експлуатацію?',
    a: 'Будинки №1, 2, 3, 4, 5, 6, 8 і 9 уже введено в експлуатацію — це 8 із 10 будинків комплексу. Будинок №7 має високу стадію готовності, видача ключів власникам запланована на 2027 рік. Щомісячний фотозвіт — у розділі <a href="{construction}">Хід будівництва</a>.',
  },
  {
    q: 'Які ціни на квартири?',
    a: 'Щоб дізнатися ціни, заповніть <a href="{presentation}">коротку форму</a> — менеджер надішле ціни на квартири та pdf-презентацію комплексу і прорахує вартість відповідно до обраних умов придбання.',
  },
  {
    q: 'Які умови розстрочки в будинку №7?',
    a: 'Розстрочка без % на 36 місяців з прив’язкою до курсу долара (НБУ). За першого внеску від 50% діє знижка 10%, від 30% — знижка 5%. За 100% оплати — базова знижка 10% + акційна знижка 10%. Детальніше — на сторінці <a href="{buyers}">Умови покупки</a>.',
  },
  {
    q: 'Чи є знижка для військових?',
    a: 'Так. Для військових діє додаткова знижка 2% — як при розстрочці, так і при 100% оплаті.',
  },
  {
    q: 'Що працюватиме під час відключень світла?',
    a: 'Усі будинки комплексу забезпечуються резервним живленням на основі акумуляторних батарей та інверторів: ліфт (по 1 пасажирському ліфту в кожній секції), насосне обладнання гарячого та холодного водопостачання, ІТП (опалення), система контролю доступу та відеоспостереження. У разі тривалих відключень до системи буде інтегровано генератори.',
  },
  {
    q: 'Чи є паркінг?',
    a: 'На генплані комплексу — 4 наземні паркінги на 1300 паркомісць. Паркінг №2 відкрито для бронювання: введення в експлуатацію заплановане на 4 квартал 2027 року, паркінг оснащений ліфтом, системою доступу та цілодобовою охороною, у ньому передбачене укриття для мешканців. При купівлі від двох паркомісць діє знижка.',
  },
  {
    q: 'Хто забудовник?',
    a: 'Девелопер — IB Alliance, компанія, створена командою вітчизняних та іноземних фахівців з управління інвестиційними проєктами в галузі житлової нерухомості. IB Alliance бере участь у реалізації ЖК «Зарічний» та ЖК «Great».',
  },
  {
    q: 'Чи можна побачити комплекс наживо?',
    a: 'Так. Запрошуємо до відділу продажу за адресою: вул. Віктора Некрасова, 57. Тут встановлено макет, що з точністю до дрібниць демонструє архітектурні особливості комплексу. Графік: Пн–Пт 10:00–18:00, Сб–Нд 10:00–17:00.',
  },
];
