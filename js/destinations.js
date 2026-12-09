const destinations = [
  { id: 'everest', name: 'Everest Region', desc: 'Home of the world’s highest peak and epic treks.', location: 'Solukhumbu, Nepal', season: 'Mar–May, Sep–Nov', category: 'trekking', img: '../assets/images/everest.png' },
  { id: 'annapurna', name: 'Annapurna Region', desc: 'Diverse landscapes and rich culture.', location: 'Kaski/Manang, Nepal', season: 'Mar–May, Sep–Nov', category: 'trekking', img: '../assets/images/annapurna.jpg' },
  { id: 'pokhara', name: 'Pokhara', desc: 'Lakeside serenity beneath the Annapurnas.', location: 'Gandaki, Nepal', season: 'Year-round', category: 'culture', img: 'https://placehold.co/600x400/B96848/FFFFFF?text=Pokhara' },
  { id: 'mustang', name: 'Upper Mustang', desc: 'Forbidden kingdom of ancient Tibet.', location: 'Mustang, Nepal', season: 'May–Oct', category: 'culture', img: 'https://placehold.co/600x400/D9A441/173D35?text=Mustang' },
  { id: 'chitwan', name: 'Chitwan', desc: 'Wildlife safari in the Terai plains.', location: 'Bagmati, Nepal', season: 'Oct–Mar', category: 'wildlife', img: 'https://placehold.co/600x400/263746/D9A441?text=Chitwan' },
  { id: 'kathmandu', name: 'Kathmandu', desc: 'Ancient temples and vibrant streets.', location: 'Bagmati, Nepal', season: 'Year-round', category: 'culture', img: 'https://placehold.co/600x400/173D35/F6F3EA?text=Kathmandu' },
  { id: 'langtang', name: 'Langtang', desc: 'Hidden gem close to Kathmandu.', location: 'Bagmati, Nepal', season: 'Mar–May, Sep–Nov', category: 'trekking', img: 'https://placehold.co/600x400/D9A441/173D35?text=Langtang' },
  { id: 'manaslu', name: 'Manaslu', desc: 'Remote circuit around the eighth highest peak.', location: 'Gandaki, Nepal', season: 'Sep–Nov', category: 'trekking', img: 'https://placehold.co/600x400/263746/D9A441?text=Manaslu' },
];

function renderDestinations(filter = 'all', query = '') {
  const grid = document.getElementById('destGrid');
  if (!grid) return;
  const q = query.toLowerCase();
  const filtered = destinations.filter(d =>
    (filter === 'all' || d.category === filter) &&
    (d.name.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q))
  );
  grid.innerHTML = filtered.map(d => `
    <article class="card dest-card">
      <div class="card__img" style="background-image:url('${d.img}')"></div>
      <div class="card__body">
        <h3>${d.name}</h3>
        <p>${d.desc}</p>
        <p><strong>Location:</strong> ${d.location}</p>
        <p><strong>Best season:</strong> ${d.season}</p>
        <a class="btn btn--primary" href="destination.html?id=${d.id}">Explore destination</a>
      </div>
    </article>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderDestinations();
  const search = document.getElementById('destSearch');
  if (search) search.addEventListener('input', (e) => {
    const active = document.querySelector('.filter-btn.active');
    renderDestinations(active ? active.dataset.cat : 'all', e.target.value);
  });
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const search = document.getElementById('destSearch');
      renderDestinations(btn.dataset.cat, search ? search.value : '');
    });
  });
});

window.destinations = destinations;
