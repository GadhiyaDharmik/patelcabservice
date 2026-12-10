// Lead tracking + floating contact buttons for Patel Cab Service.
// Sends a GA4 event for every call, WhatsApp and booking-form action so they
// can be marked as Key Events in GA4 and imported into Google Ads as conversions.
(function () {
  var PHONE = '+919879677359';

  function track(name, params) {
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', name, Object.assign({
          page_path: location.pathname,
          transport_type: 'beacon'
        }, params || {}));
      }
    } catch (e) { /* never block the click */ }
  }

  // Capture phase so it fires before any handler that navigates away.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var label = (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 60);
    if (href.indexOf('tel:') === 0) {
      track('call_click', { link_text: label });
    } else if (/wa\.me|api\.whatsapp\.com/.test(href)) {
      track('whatsapp_click', { link_text: label });
    }
  }, true);

  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || !f.id) return;
    if (f.id === 'reservationForm' || f.id === 'contactForm') {
      track(f.id === 'reservationForm' ? 'booking_form_submit' : 'contact_form_submit');
    }
  }, true);

  function addFloatingButtons() {
    if (document.querySelector('.call-btn')) return; // page already has them
    var wa = document.createElement('a');
    wa.href = 'https://wa.me/' + PHONE + '?text=Hi,%20I%20would%20like%20to%20book%20a%20cab.';
    wa.className = 'float-btn wa-btn';
    wa.setAttribute('aria-label', 'Book via WhatsApp');
    wa.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="#fff" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.5-.3.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.1.1.7-.1 1.3z"/></svg>';
    var call = document.createElement('a');
    call.href = 'tel:' + PHONE;
    call.className = 'float-btn call-btn';
    call.setAttribute('aria-label', 'Call for Cab');
    call.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" stroke="#1a1c1e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.38a2 2 0 0 1 1.72-2.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.77a16 16 0 0 0 6.32 6.32l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
    document.body.appendChild(wa);
    document.body.appendChild(call);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addFloatingButtons);
  } else {
    addFloatingButtons();
  }
})();
