const WHATSAPP_NUMBER = '977XXXXXXXXXX';

export function openWhatsApp(message = '') {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener');
}

export function initWhatsAppButton(selector) {
  const el = document.querySelector(selector);
  if (!el) return;
  el.addEventListener('click', (e) => {
    e.preventDefault();
    openWhatsApp('Hello HIMALVIBE, I would like to plan a trip.');
  });
}

// Floating button injection
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.createElement('a');
  btn.href = '#';
  btn.className = 'wa-float';
  btn.setAttribute('aria-label', 'Chat on WhatsApp');
  btn.textContent = 'WhatsApp';
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    openWhatsApp('Hello HIMALVIBE, I would like to plan a trip.');
  });
  document.body.appendChild(btn);
});
