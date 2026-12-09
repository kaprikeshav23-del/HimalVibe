const tours = [
  { id:'ebc', title:'Everest Base Camp Trek', duration:14, location:'Solukhumbu, Nepal', difficulty:'Challenging', price:1499, category:'trekking', season:'Mar–May, Sep–Nov',
    desc:'Iconic trek to the base of Everest.',
    img:'https://placehold.co/800x400/173D35/D9A441?text=EBC',
    overview:'A classic Himalayan trek through Sherpa villages and high-altitude trails to Everest Base Camp.',
    highlights:['Views of Everest, Lhotse, Ama Dablam','Namche Bazaar & Tengboche Monastery','Kala Patthar sunrise'],
    itinerary:['Day 1: Arrive Kathmandu','Day 2: Fly to Lukla, trek to Phakding','Day 3: Trek to Namche Bazaar','Day 4: Acclimatization','Day 5: Trek to Tengboche','Day 6: Trek to Dingboche','Day 7: Acclimatization','Day 8: Trek to Lobuche','Day 9: Trek to Gorak Shep & EBC','Day 10: Kala Patthar, trek Pheriche','Day 11: Trek Namche','Day 12: Trek Lukla','Day 13: Fly Kathmandu','Day 14: Departure'],
    included:['Airport transfers','Domestic flights','Teahouse accommodation','Meals on trek','Guide & porter','Permits'],
    excluded:['International flights','Travel insurance','Personal expenses','Tips'],
    equipment:['Down jacket','Trekking boots','Sleeping bag','Trekking poles'],
    gallery:['https://placehold.co/400x300/173D35/D9A441?text=1','https://placehold.co/400x300/263746/F6F3EA?text=2','https://placehold.co/400x300/B96848/FFFFFF?text=3']
  },
  { id:'abc', title:'Annapurna Base Camp Trek', duration:10, location:'Kaski/Manang, Nepal', difficulty:'Moderate', price:1199, category:'trekking', season:'Mar–May, Sep–Nov',
    desc:'Scenic trek through diverse terrain.', img:'https://placehold.co/800x400/263746/F6F3EA?text=ABC',
    overview:'A rewarding trek into the Annapurna Sanctuary with varied landscapes.',
    highlights:['Annapurna Sanctuary','Hot springs at Jhinu','Gurung villages'],
    itinerary:['Day 1: Pokhara','Day 2: Nayapul to Tikhedhunga','Day 3: Ghorepani','Day 4: Poon Hill sunrise','Day 5: Tadapani','Day 6: Chhomrong','Day 7: Dovan','Day 8: MBC','Day 9: ABC','Day 10: Return'],
    included:['Transfers','Teahouse stays','Meals','Guide','Permits'],
    excluded:['Flights','Insurance','Personal gear'],
    equipment:['Jacket','Boots','Sleeping bag'],
    gallery:['https://placehold.co/400x300/263746/F6F3EA?text=1','https://placehold.co/400x300/173D35/D9A441?text=2']
  },
  { id:'kv', title:'Kathmandu Valley Tour', duration:4, location:'Kathmandu, Nepal', difficulty:'Easy', price:599, category:'tour', season:'Year-round',
    desc:'Cultural highlights of the valley.', img:'https://placehold.co/800x400/B96848/FFFFFF?text=KV',
    overview:'Explore UNESCO heritage sites and living culture.',
    highlights:['Pashupatinath','Boudhanath','Patan Durbar Square'],
    itinerary:['Day 1: Arrival','Day 2: Pashupatinath & Boudhanath','Day 3: Patan & Bhaktapur','Day 4: Departure'],
    included:['Hotel','Breakfast','Guide','Transfers'],
    excluded:['Lunch/dinner','Entrance fees'],
    equipment:['Comfortable shoes','Light jacket'],
    gallery:['https://placehold.co/400x300/B96848/FFFFFF?text=1']
  },
  { id:'pa', title:'Pokhara Adventure Tour', duration:5, location:'Pokhara, Nepal', difficulty:'Easy', price:699, category:'tour', season:'Year-round',
    desc:'Lakeside and mountain views.', img:'https://placehold.co/800x400/D9A441/173D35?text=PA',
    overview:'Adventure and relaxation by Phewa Lake.',
    highlights:['Paragliding','Sarangkot sunrise','Peace Pagoda'],
    itinerary:['Day 1: Arrival','Day 2: Sarangkot','Day 3: Paragliding','Day 4: Davis Falls','Day 5: Departure'],
    included:['Hotel','Breakfast','Activities','Transfers'],
    excluded:['Lunch/dinner','Personal expenses'],
    equipment:['Casual wear','Sunscreen'],
    gallery:['https://placehold.co/400x300/D9A441/173D35?text=1']
  },
  { id:'um', title:'Upper Mustang Trek', duration:12, location:'Mustang, Nepal', difficulty:'Moderate', price:1899, category:'trekking', season:'May–Oct',
    desc:'Ancient Tibetan kingdom.', img:'https://placehold.co/800x400/173D35/F6F3EA?text=UM',
    overview:'Journey into the restricted Lo Kingdom.',
    highlights:['Lo Manthang walled city','Cave monasteries','Desert landscapes'],
    itinerary:['Day 1: Jomsom','Day 2: Kagbeni','Day 3: Chele','Day 4: Syangboche','Day 5: Ghami','Day 6: Tsarang','Day 7: Lo Manthang','Day 8: Explore','Day 9: Drakmar','Day 10: Ghiling','Day 11: Chhusang','Day 12: Jomsom'],
    included:['Permits','Guide','Teahouse','Meals'],
    excluded:['Flights','Insurance'],
    equipment:['Warm layers','Boots'],
    gallery:['https://placehold.co/400x300/173D35/F6F3EA?text=1']
  },
  { id:'cs', title:'Chitwan Jungle Safari', duration:3, location:'Chitwan, Nepal', difficulty:'Easy', price:499, category:'safari', season:'Oct–Mar',
    desc:'Wildlife safari experience.', img:'https://placehold.co/800x400/263746/D9A441?text=CS',
    overview:'Wildlife encounters in Chitwan National Park.',
    highlights:['Jeep safari','Canoe ride','Tharu culture'],
    itinerary:['Day 1: Arrival','Day 2: Jungle activities','Day 3: Departure'],
    included:['Resort','Meals','Activities'],
    excluded:['Drinks','Tips'],
    equipment:['Light clothing','Insect repellent'],
    gallery:['https://placehold.co/400x300/263746/D9A441?text=1']
  },
];

function openWA(msg){ const phone = '977XXXXXXXXXX'; window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`,'_blank','noopener'); }
window.openWA=openWA;

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const t = tours.find(x=>x.id===id);
  const el = document.getElementById('tourDetail');
  if (!el) return;
  if (!t) { el.innerHTML='<h2>Tour not found</h2>'; return; }
  document.title = t.title + ' — HIMALVIBE';
  el.innerHTML = `
    <div class="tour-banner" style="background-image:url('${t.img}')"></div>
    <h1>${t.title}</h1>
    <p><strong>Location:</strong> ${t.location} | <strong>Duration:</strong> ${t.duration} days | <strong>Difficulty:</strong> ${t.difficulty} | <strong>Best season:</strong> ${t.season}</p>
    <p><strong>Sample price:</strong> $${t.price} (sample only)</p>
    <h2>Overview</h2><p>${t.overview}</p>
    <h2>Highlights</h2><ul>${t.highlights.map(h=>'<li>'+h+'</li>').join('')}</ul>
    <h2>Itinerary</h2><ul>${t.itinerary.map(i=>'<li>'+i+'</li>').join('')}</ul>
    <h2>Included</h2><ul>${t.included.map(i=>'<li>'+i+'</li>').join('')}</ul>
    <h2>Excluded</h2><ul>${t.excluded.map(i=>'<li>'+i+'</li>').join('')}</ul>
    <h2>Equipment</h2><ul>${t.equipment.map(i=>'<li>'+i+'</li>').join('')}</ul>
    <h2>Gallery</h2><div class="gallery">${t.gallery.map(g=>'<div style="background-image:url(\''+g+'\')"></div>').join('')}</div>
    <h2>Related Tours</h2><div class="grid grid--3">${tours.filter(x=>x.id!==t.id).slice(0,3).map(r=>'<article class="card"><div class="card__img" style="background-image:url(\''+r.img+'\')"></div><div class="card__body"><h3>'+r.title+'</h3><a class="btn btn--primary" href="tour.html?id='+r.id+'">View Details</a></div></article>').join('')}</div>
    <h2>WhatsApp Enquiry</h2>
    <form class="contact-form" id="waForm">
      <input name="name" placeholder="Customer name" required />
      <input name="date" type="date" required />
      <input name="travellers" type="number" min="1" placeholder="Number of travellers" required />
      <input name="tour" value="${t.title}" readonly />
      <textarea name="message" placeholder="Additional message" rows="4"></textarea>
      <button type="submit" class="btn btn--gold">Send via WhatsApp</button>
    </form>
  `;
  const form = document.getElementById('waForm');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const msg = `Tour: ${fd.get('tour')}\nName: ${fd.get('name')}\nDate: ${fd.get('date')}\nTravellers: ${fd.get('travellers')}\nMessage: ${fd.get('message')}`;
    openWA(msg);
  });
});

window.tours = tours;
