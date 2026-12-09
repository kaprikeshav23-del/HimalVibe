// HIMALVIBE main entry point
// Shared helpers and initialization hooks.

document.addEventListener('DOMContentLoaded', () => {
  const wa = document.getElementById('waBtn');
  if (wa) {
    wa.addEventListener('click', (e) => {
      e.preventDefault();
      const msg = 'Hello HIMALVIBE, I would like to plan a trip.';
      const phone = '977XXXXXXXXXX';
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
  }
  const sf = document.getElementById('searchForm');
  if (sf) {
    sf.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = sf.querySelector('input').value.trim();
      if (q) window.location.hash = '#destinations';
    });
  }
});
