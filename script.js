// KnotByHer — original SVG crochet bouquet artwork, no external images.
const PALETTES = {
  lavender: ['#b79ced', '#cdb8f5', '#a487e0', '#d9c9f5', '#b79ced'],
  purple:   ['#7c5cbf', '#8f72cc', '#6847ad', '#9a7bd8', '#7c5cbf'],
  pink:     ['#f2a7c3', '#f7c3d8', '#ea8fb4', '#fbd9e6', '#f2a7c3'],
  white:    ['#ffffff', '#f6f1ff', '#efe8fb', '#ffffff', '#f6f1ff'],
  mix:      ['#b79ced', '#f2a7c3', '#ffffff', '#7c5cbf', '#f7c3d8']
};
const CENTRES = ['#f6c453', '#f2a7c3', '#f6c453', '#b79ced', '#f6c453'];

function flower(cx, cy, r, petal, centre, delay) {
  let petals = '';
  for (let i = 0; i < 8; i++) {
    const a = (i * 45) * Math.PI / 180;
    const px = cx + Math.cos(a) * r * 0.62, py = cy + Math.sin(a) * r * 0.62;
    petals += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(r * 0.52).toFixed(1)}" fill="${petal}" stroke="rgba(91,67,150,.18)" stroke-width="1.4" stroke-dasharray="3 2.4"/>`;
  }
  return `<g class="flower" style="animation-delay:${delay}s">${petals}
    <circle cx="${cx}" cy="${cy}" r="${(r * 0.42).toFixed(1)}" fill="${centre}" stroke="rgba(91,67,150,.2)" stroke-width="1.4" stroke-dasharray="3 2.4"/>
    <circle cx="${cx}" cy="${cy}" r="${(r * 0.16).toFixed(1)}" fill="rgba(91,67,150,.35)"/></g>`;
}

function bouquetSVG(theme, mini) {
  const c = PALETTES[theme] || PALETTES.mix;
  const spots = mini
    ? [[100, 62, 30], [58, 86, 24], [142, 86, 24], [78, 40, 20], [124, 42, 20]]
    : [[170, 96, 46], [96, 132, 38], [244, 132, 38], [128, 58, 32], [214, 60, 32], [170, 168, 34]];
  const stems = spots.map(([x, y]) =>
    `<path d="M170 330 Q ${170 + (x - 170) * 0.4} ${230} ${x} ${y + 18}" fill="none" stroke="#6fa287" stroke-width="6" stroke-linecap="round"/>`).join('');
  const leaves = [[112, 238, -32], [228, 238, 32], [138, 282, -18], [204, 282, 18]].map(([x, y, r]) =>
    `<ellipse cx="${x}" cy="${y}" rx="30" ry="13" fill="#8fbf9f" stroke="rgba(63,110,82,.35)" stroke-dasharray="3 2.4" transform="rotate(${r} ${x} ${y})"/>`).join('');
  const flowers = spots.map(([x, y, r], i) => flower(x, y, r, c[i % c.length], CENTRES[i % CENTRES.length], i * 0.45)).join('');
  const vb = mini ? '0 0 200 210' : '0 0 340 360';
  const wrap = mini ? '' : `
    <path d="M118 262 L222 262 L196 352 Q170 364 144 352 Z" fill="#efe4fb" stroke="#cfc0f2" stroke-width="2"/>
    <path d="M118 262 L222 262 L214 292 L126 292 Z" fill="#e2d4f9"/>
    <circle cx="170" cy="306" r="11" fill="#f2a7c3"/><path d="M170 306 L146 292 M170 306 L194 292" stroke="#ea8fb4" stroke-width="7" stroke-linecap="round"/>`;
  const stemLayer = mini
    ? spots.map(([x, y]) => `<path d="M100 204 Q ${100 + (x - 100) * 0.4} 150 ${x} ${y + 14}" fill="none" stroke="#6fa287" stroke-width="5" stroke-linecap="round"/>`).join('')
    : stems + leaves;
  return `<svg viewBox="${vb}" role="img" aria-label="Crochet flower bouquet illustration">${stemLayer}${flowers}${wrap}</svg>`;
}

document.getElementById('bouquet').innerHTML = bouquetSVG('mix');
document.getElementById('galleryBouquet').innerHTML = bouquetSVG('lavender');

// Products — no invented prices; price/availability via DM.
const PRODUCTS = [
  { tag: 'Signature', name: 'Lavender Bouquet', theme: 'lavender', text: 'Soft lavender blooms, hand-crocheted and wrapped — calm, dreamy, gift-ready.' },
  { tag: 'Classic', name: 'Purple Bouquet', theme: 'purple', text: 'Rich purple flowers with depth and colour that stays bright for years.' },
  { tag: 'Sweet', name: 'Pink Bouquet', theme: 'pink', text: 'Blush pink petals for birthdays, thank-yous and just-because days.' },
  { tag: 'Minimal', name: 'White Bouquet', theme: 'white', text: 'Clean white blooms — simple, elegant, goes with every home and every heart.' },
  { tag: 'Mixed', name: 'Mixed Garden Bouquet', theme: 'mix', text: 'Lavender, purple, pink and white together — our little handmade garden.' },
  { tag: 'Custom', name: 'Custom Bouquet', theme: 'pink', text: 'Your colours, your size, your occasion. Tell us on DM and we make it for you.' }
];
document.getElementById('productGrid').innerHTML = PRODUCTS.map(p => `
  <article class="card">
    <div class="art">${bouquetSVG(p.theme, true)}</div>
    <span class="tag">${p.tag}</span>
    <h3>${p.name}</h3><p>${p.text}</p>
    <p class="price">Price on DM · <a href="https://www.instagram.com/knotbyher" target="_blank" rel="noopener">Ask @knotbyher</a></p>
  </article>`).join('');

// Gallery colour preview
const GALLERY = {
  lavender: ['Lavender bouquet', 'Soft lavender tones, calm and dreamy — a gentle gift for someone you think of often.'],
  purple: ['Purple bouquet', 'Deep purple blooms that make a statement and keep their colour forever.'],
  pink: ['Pink bouquet', 'Sweet pink petals — soft, warm and full of love.'],
  white: ['White bouquet', 'Pure white flowers, minimal and elegant for any space.'],
  mix: ['Mixed bouquet', 'Lavender, purple, pink and white in one bunch — a little handmade garden.']
};
document.querySelectorAll('.sw').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.sw').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
  btn.classList.add('active'); btn.setAttribute('aria-selected', 'true');
  const t = btn.dataset.theme;
  document.getElementById('galleryBouquet').innerHTML = bouquetSVG(t);
  document.getElementById('galleryTitle').textContent = GALLERY[t][0];
  document.getElementById('galleryText').textContent = GALLERY[t][1];
}));

// Custom bouquet message builder
const bC = document.getElementById('bColour'), bS = document.getElementById('bSize'), bO = document.getElementById('bOccasion');
function builderMsg() {
  return `Hi KnotByHer! I would like a ${bC.value.toLowerCase()} crochet ${bS.value.toLowerCase()} for a ${bO.value.toLowerCase()}. Please share price and details.`;
}
function renderBuilder() { document.getElementById('builderText').textContent = '“' + builderMsg() + '”'; }
[bC, bS, bO].forEach(el => el.addEventListener('change', renderBuilder));
renderBuilder();
document.getElementById('copyBtn').addEventListener('click', async () => {
  const note = document.getElementById('copyNote');
  try { await navigator.clipboard.writeText(builderMsg()); note.textContent = 'Copied. Paste it in your Instagram DM to @knotbyher.'; }
  catch { note.textContent = 'Copy the message above and paste it in your Instagram DM.'; }
});

// FAQ — answers stay within known facts; specifics confirmed on DM.
const FAQ = [
  ['How do I order?', 'Send a DM to @knotbyher on Instagram with the bouquet or colours you like. Details are confirmed in chat.'],
  ['What colours are available?', 'Lavender, purple, pink and white — and mixed bouquets combining them. Custom colour requests can be discussed on DM.'],
  ['Are the flowers real?', 'No — every flower is handmade crochet. That is the magic: they never wilt and keep their colour.'],
  ['Can I customise my bouquet?', 'Yes. Choose colours, size and occasion, and share any note you want with it. Use the builder above to prepare your DM.'],
  ['What is the price?', 'Prices depend on size and design, so please DM @knotbyher for the current price of the bouquet you like.'],
  ['How long does it take?', 'Each bouquet is made by hand to order. Timelines are confirmed on DM when you place your order.']
];
document.getElementById('faqList').innerHTML = FAQ.map(([q, a]) =>
  `<details><summary>${q}</summary><p>${a}</p></details>`).join('');

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
