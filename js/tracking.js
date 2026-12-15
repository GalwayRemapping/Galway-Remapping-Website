// Google Ads conversion tracking (account AW-16832279612)
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'AW-16832279612');

(function () {
  var SEND_TO = {
    whatsapp: 'AW-16832279612/COuOCJeOks0dELzooNo-', // "WhatsApp click"
    phone:    'AW-16832279612/BJxYCJqOks0dELzooNo-', // "Website phone click"
    form:     'AW-16832279612/QzQ5CLTx15AaELzooNo-'  // "Contact" (quote form submitted)
  };

  // Clicks on WhatsApp and phone links anywhere on the page
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('wa.me/') !== -1 || href.indexOf('api.whatsapp.com') !== -1) {
      gtag('event', 'conversion', { send_to: SEND_TO.whatsapp });
    } else if (href.indexOf('tel:') === 0) {
      gtag('event', 'conversion', { send_to: SEND_TO.phone });
    }
  }, true);

  // Quote form submitted: Formspree redirects to the thank-you page.
  // Dealer applications are sent with ?from=dealer and are not counted as leads.
  var path = location.pathname.replace(/\.html$/, '');
  if (path === '/thank-you' && new URLSearchParams(location.search).get('from') !== 'dealer') {
    gtag('event', 'conversion', { send_to: SEND_TO.form });
  }
})();
