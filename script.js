// KnotByHer — photorealistic crochet bouquet pictures, gentle animation.
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

const PRODUCTS = [
  { tag:'Signature', name:'Lavender Bouquet', img:'lavender', text:'Soft lavender blooms, hand-crocheted and wrapped — calm, dreamy, gift-ready.' },
  { tag:'Classic', name:'Purple Bouquet', img:'purple', text:'Rich purple flowers with depth and colour that stays bright for years.' },
  { tag:'Sweet', name:'Pink Bouquet', img:'pink', text:'Blush pink petals for birthdays, thank-yous and just-because days.' },
  { tag:'Minimal', name:'White Bouquet', img:'white', text:'Clean white blooms — simple, elegant, goes with every home and every heart.' },
  { tag:'Mixed', name:'Mixed Garden Bouquet', img:'mixed', text:'Lavender, purple, pink and white together — our little handmade garden.' },
  { tag:'Custom', name:'Custom Bouquet', img:'custom', text:'Your colours, your size, your occasion. Tell us on DM and we make it for you.' }
];
document.getElementById('productGrid').innerHTML = PRODUCTS.map((p,i)=>`
  <article class="card product reveal" style="--d:${i*70}ms">
    <div class="art"><img src="images/${p.img}-sm.webp" srcset="images/${p.img}-sm.webp 560w, images/${p.img}.webp 900w" sizes="(max-width:820px) 88vw, 360px" width="560" height="700" alt="${p.name} — handmade crochet flower bouquet" loading="lazy"></div>
    <span class="tag">${p.tag}</span><h3>${p.name}</h3><p>${p.text}</p>
    <p class="price">Price on DM · <a href="https://www.instagram.com/knotbyher" target="_blank" rel="noopener">Ask @knotbyher</a></p>
  </article>`).join('');

const GALLERY = {
  lavender:['Lavender bouquet','Soft lavender tones, calm and dreamy — a gentle gift for someone you think of often.'],
  purple:['Purple bouquet','Deep purple blooms that make a statement and keep their colour forever.'],
  pink:['Pink bouquet','Sweet pink petals — soft, warm and full of love.'],
  white:['White bouquet','Pure white flowers, minimal and elegant for any space.'],
  mix:['Mixed bouquet','Lavender, purple, pink and white in one bunch — a little handmade garden.']
};
const gImg=document.getElementById('galleryImg');
document.querySelectorAll('.sw').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.sw').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-selected','false')});
  btn.classList.add('active');btn.setAttribute('aria-selected','true');
  const t=btn.dataset.theme, img=t==='mix'?'mixed':t;
  gImg.classList.add('swap');
  setTimeout(()=>{ gImg.src=`images/${img}.webp`; gImg.srcset=`images/${img}-sm.webp 560w, images/${img}.webp 900w`;
    gImg.alt=GALLERY[t][0]+' — handmade crochet flower bouquet'; gImg.classList.remove('swap'); }, reduced?0:180);
  document.getElementById('galleryTitle').textContent=GALLERY[t][0];
  document.getElementById('galleryText').textContent=GALLERY[t][1];
}));

const bC=document.getElementById('bColour'),bS=document.getElementById('bSize'),bO=document.getElementById('bOccasion');
const builderMsg=()=>`Hi KnotByHer! I would like a ${bC.value.toLowerCase()} crochet ${bS.value.toLowerCase()} for a ${bO.value.toLowerCase()}. Please share price and details.`;
const renderBuilder=()=>document.getElementById('builderText').textContent='“'+builderMsg()+'”';
[bC,bS,bO].forEach(el=>el.addEventListener('change',renderBuilder)); renderBuilder();
document.getElementById('copyBtn').addEventListener('click',async()=>{
  const note=document.getElementById('copyNote');
  try{await navigator.clipboard.writeText(builderMsg());note.textContent='Copied. Paste it in your Instagram DM to @knotbyher.'}
  catch{note.textContent='Copy the message above and paste it in your Instagram DM.'}
});

const FAQ=[
 ['How do I order?','Send a DM to @knotbyher on Instagram with the bouquet or colours you like. Details are confirmed in chat.'],
 ['What colours are available?','Lavender, purple, pink and white — and mixed bouquets combining them. Custom colour requests can be discussed on DM.'],
 ['Are the flowers real?','No — every flower is handmade crochet. That is the magic: they never wilt and keep their colour.'],
 ['Can I customise my bouquet?','Yes. Choose colours, size and occasion, and share any note you want with it. Use the builder above to prepare your DM.'],
 ['What is the price?','Prices depend on size and design, so please DM @knotbyher for the current price of the bouquet you like.'],
 ['How long does it take?','Each bouquet is made by hand to order. Timelines are confirmed on DM when you place your order.']];
document.getElementById('faqList').innerHTML=FAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');

// Floating petals / yarn dots (light, CSS animated)
if(!reduced){
  const box=document.getElementById('petals'), glyphs=['✿','❀','·','✿','❀'];
  for(let i=0;i<14;i++){const s=document.createElement('span');s.textContent=glyphs[i%glyphs.length];
    s.style.left=(Math.random()*100)+'vw';s.style.fontSize=(12+Math.random()*16)+'px';
    s.style.animationDuration=(11+Math.random()*10)+'s';s.style.animationDelay=(-Math.random()*14)+'s';
    s.style.opacity=(.25+Math.random()*.4);box.appendChild(s);}
}

// Scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px'});
document.querySelectorAll('.reveal').forEach(el=>reduced?el.classList.add('in'):io.observe(el));

// Scroll progress + gentle hero parallax
const bar=document.getElementById('progressBar'), heroImg=document.querySelector('.hero-img');
let ticking=false;
addEventListener('scroll',()=>{ if(ticking) return; ticking=true; requestAnimationFrame(()=>{
  const max=document.documentElement.scrollHeight-innerHeight;
  bar.style.transform=`scaleX(${max>0?scrollY/max:0})`;
  if(!reduced && heroImg && scrollY<900) heroImg.style.transform=`translateY(${scrollY*0.045}px) scale(1.06)`;
  ticking=false; }); },{passive:true});

if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
