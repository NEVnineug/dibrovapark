/* Site configuration — edit without rebuilding the site. */
window.DP_CONFIG = {
  /* Lead forms are sent here (GET, query params: name, tel, email, text, lang).
     This is the handler used by the previous version of the site; it expects JSON {"result":1}.
     Replace with your CRM / webhook URL if the backend changes. */
  formEndpoint: '/applications/_ajax/call_back.php',

  /* Forms and analytics work for real only on these hosts. Elsewhere (local preview,
     GitHub Pages) forms run in demo mode: validation + success screen, nothing is sent. */
  productionHosts: ['dibrovapark.com.ua', 'www.dibrovapark.com.ua'],

  /* Counters from the previous site. Loaded only on production hosts. Set to null to disable. */
  analytics: {
    gtm: 'GTM-5VJD5B9',
    fbPixel: '418796965415942',
    binotel: null /* call-tracking widget hash from the old site: 'p9n34l0iivwcwagykiv6' */
  },

  salesPhone: '067 120 98 93',
  salesTel: '+380671209893'
};
