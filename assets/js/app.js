/* ================================================================
   RK Photography & Films v3 — app.js
   Single optimised JS bundle — no frameworks, no dependencies
   ================================================================ */
'use strict';

/* ================================================================
   IMAGE DATA — all Unsplash, works immediately with internet
   Replace src values with local paths for offline/production use
   ================================================================ */
const HERO_IMGS = [
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=82',
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1920&q=82',
  'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1920&q=82',
  'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1920&q=82',
  'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1920&q=82',
  'https://images.unsplash.com/photo-1606216794079-73f4cf14b75f?auto=format&fit=crop&w=1920&q=82',
];

const ALBUMS = {
  wedding: {
    title:'Wedding', sub:'Timeless celebrations, forever captured',
    cover:'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=78',
    hero:'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=82',
    imgs:[
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1529636444691-68e1b2b0abc8?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1519225421980-dd9c03e87b87?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1482235225859-9c416c967a2b?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1606216794079-73f4cf14b75f?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1525073502959-21e55ece50c0?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=78',
    ]
  },
  prewedding: {
    title:'Pre Wedding', sub:'Your love story, beautifully told',
    cover:'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?auto=format&fit=crop&w=700&q=78',
    hero:'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?auto=format&fit=crop&w=1920&q=82',
    imgs:[
      'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1521537634581-0dced2fee2ef?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1529154169649-f65a32eb5d52?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1470116945706-e6bf5d5a53ca?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1484101007-f8a89c86cef3?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1535268244668-91f08c98e699?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1508345228704-935cc84bf5e2?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1544150199-df1c7b9b5e4d?auto=format&fit=crop&w=900&q=78',
    ]
  },
  haldi: {
    title:'Haldi', sub:'Joy, colour and tradition',
    cover:'https://images.unsplash.com/photo-1602702538434-a0cb5b5e1d98?auto=format&fit=crop&w=700&q=78',
    hero:'https://images.unsplash.com/photo-1602702538434-a0cb5b5e1d98?auto=format&fit=crop&w=1920&q=82',
    imgs:[
      'https://images.unsplash.com/photo-1602702538434-a0cb5b5e1d98?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1530099486328-e021101a494a?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1482443430011-75e5ea58c9dc?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?auto=format&fit=crop&w=900&q=78',
    ]
  },
  engagement: {
    title:'Engagement', sub:'The beginning of forever',
    cover:'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=700&q=78',
    hero:'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1920&q=82',
    imgs:[
      'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1519225421980-dd9c03e87b87?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1606216794079-73f4cf14b75f?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1529154169649-f65a32eb5d52?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1470116945706-e6bf5d5a53ca?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=78',
    ]
  },
  birthday: {
    title:'Birthday', sub:'Every milestone, beautifully remembered',
    cover:'https://images.unsplash.com/photo-1530103614579-0a4b7d99eb88?auto=format&fit=crop&w=700&q=78',
    hero:'https://images.unsplash.com/photo-1530103614579-0a4b7d99eb88?auto=format&fit=crop&w=1920&q=82',
    imgs:[
      'https://images.unsplash.com/photo-1530103614579-0a4b7d99eb88?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1527482797697-8795b05a13fe?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1543256892-0f36ef9ee490?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1486342955763-9cc11e834e5b?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=900&q=78',
    ]
  },
  babyshoot: {
    title:'Baby Shoot', sub:'Tiny moments, infinite love',
    cover:'https://images.unsplash.com/photo-1544148103-0173bf80af5e?auto=format&fit=crop&w=700&q=78',
    hero:'https://images.unsplash.com/photo-1544148103-0173bf80af5e?auto=format&fit=crop&w=1920&q=82',
    imgs:[
      'https://images.unsplash.com/photo-1544148103-0173bf80af5e?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1519075571578-f9b70bd2d0d7?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1476703993599-0035a21b17a9?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1456406644174-8ddd4cd52a06?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1587090520714-5afc3bee1e03?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1565703665628-b7cc0ef61420?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1502781252888-9143ba7f074e?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1584839404025-c8cf3ef94e2d?auto=format&fit=crop&w=900&q=78',
    ]
  },
  traditional: {
    title:'Traditional', sub:'Sacred rituals, artfully preserved',
    cover:'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=700&q=78',
    hero:'https://images.unsplash.com/photo-1602702538434-a0cb5b5e1d98?auto=format&fit=crop&w=1920&q=82',
    imgs:[
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1602702538434-a0cb5b5e1d98?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1529636444691-68e1b2b0abc8?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1606216794079-73f4cf14b75f?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1482235225859-9c416c967a2b?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=78',
    ]
  },
  corporate: {
    title:'Corporate', sub:'Professional moments, powerful impressions',
    cover:'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=700&q=78',
    hero:'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1920&q=82',
    imgs:[
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1560472355-536de3962603?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1568992688065-536aad8a12f6?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=78',
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=78',
    ]
  }
};

window.ALBUMS = ALBUMS;

/* ================================================================
   LOADER
   ================================================================ */
(function(){
  const ld = document.getElementById('loader');
  if(!ld) return;
  ld.innerHTML = `
    <div class="ld-ring">
      <svg viewBox="0 0 80 80" fill="none">
        <circle class="ld-circle" cx="40" cy="40" r="36" stroke-dasharray="226" stroke-dashoffset="226"/>
        <text class="ld-text" x="50%" y="54%" dominant-baseline="middle" text-anchor="middle"
          font-family="'Cormorant Garamond',serif" font-size="18" font-weight="600" fill="#C8A96E">RK</text>
      </svg>
    </div>
    <p class="ld-brand">RK Photography</p>
    <p class="ld-sub">&amp; Films · Est. 2016</p>
    <div class="ld-bar"><div class="ld-fill" id="ld-fill"></div></div>`;

  document.body.style.overflow = 'hidden';

  function hide(){
    document.body.style.overflow = '';
    ld.classList.add('out');
    setTimeout(()=>{ ld.remove(); },750);
  }

  if(document.readyState==='complete') setTimeout(hide,1800);
  else { window.addEventListener('load',()=>setTimeout(hide,600)); setTimeout(hide,3800); }
})();

/* ================================================================
   CUSTOM CURSOR
   ================================================================ */
(function(){
  if(!window.matchMedia('(hover:hover)').matches) return;
  const dot = document.createElement('div'); dot.className='c-dot';
  const ring = document.createElement('div'); ring.className='c-ring';
  document.body.append(dot,ring);
  let mx=-200,my=-200,rx=-200,ry=-200;
  window.addEventListener('mousemove',e=>{
    mx=e.clientX; my=e.clientY;
    dot.style.left=mx+'px'; dot.style.top=my+'px';
  },{passive:true});
  (function loop(){ rx+=(mx-rx)*0.13; ry+=(my-ry)*0.13; ring.style.left=rx+'px'; ring.style.top=ry+'px'; requestAnimationFrame(loop); })();
  const sel='a,button,.alb-card,.svc-card,.masonry-item,label,input,textarea,select';
  document.addEventListener('mouseover',e=>{ if(e.target.closest(sel)) document.body.classList.add('c-hover'); });
  document.addEventListener('mouseout', e=>{ if(e.target.closest(sel)) document.body.classList.remove('c-hover'); });
  document.addEventListener('mousedown',()=>document.body.classList.add('c-click'));
  document.addEventListener('mouseup',  ()=>document.body.classList.remove('c-click'));
  document.addEventListener('mouseleave',()=>{dot.style.opacity='0';ring.style.opacity='0';});
  document.addEventListener('mouseenter',()=>{dot.style.opacity='1';ring.style.opacity='1';});
})();

/* ================================================================
   NAVBAR
   ================================================================ */
(function(){
  const nav=document.querySelector('.nav');
  const ham=document.getElementById('ham');
  const links=document.querySelector('.nav-links');
  const overlay=document.querySelector('.nav-overlay');
  if(!nav) return;
  let lastY=0,ticking=false;
  function update(){
    const y=window.scrollY;
    nav.classList.toggle('solid',y>60);
    const topBtn=document.querySelector('.fb-top');
    if(topBtn) topBtn.classList.toggle('show',y>500);
    lastY=y; ticking=false;
  }
  window.addEventListener('scroll',()=>{ if(!ticking){ requestAnimationFrame(update); ticking=true; }},{passive:true});
  function close(){ ham?.classList.remove('open'); links?.classList.remove('open'); overlay?.classList.remove('show'); document.body.style.overflow=''; }
  ham?.addEventListener('click',()=>{
    const o=ham.classList.toggle('open');
    links?.classList.toggle('open',o); overlay?.classList.toggle('show',o);
    document.body.style.overflow=o?'hidden':'';
  });
  overlay?.addEventListener('click',close);
  links?.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
  document.querySelector('.fb-top')?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
})();

/* ================================================================
   HERO SLIDER
   ================================================================ */
(function(){
  const wrap=document.querySelector('.hero-slides');
  const dotsWrap=document.querySelector('.hero-dots');
  const prog=document.querySelector('.hero-prog-fill');
  const numEl=document.querySelector('.hero-slide-num');
  if(!wrap) return;
  const DELAY=5600;
  let cur=0,timer=null,paused=false,progStart=null,progTimer=null;

  HERO_IMGS.forEach((src,i)=>{
    const slide=document.createElement('div'); slide.className='hero-slide';
    const img=document.createElement('img'); img.src=src; img.alt=`Hero ${i+1}`; img.loading=i?'lazy':'eager';
    slide.appendChild(img); wrap.appendChild(slide);
    if(dotsWrap){ const d=document.createElement('button'); d.className='hero-dot'; d.setAttribute('aria-label',`Slide ${i+1}`); d.onclick=()=>{ goTo(i); reset(); }; dotsWrap.appendChild(d); }
  });

  const slides=wrap.querySelectorAll('.hero-slide');
  const dots=dotsWrap?.querySelectorAll('.hero-dot');

  function goTo(n){
    slides[cur].classList.remove('on'); if(dots?.[cur]) dots[cur].classList.remove('on');
    cur=(n+slides.length)%slides.length;
    const img=slides[cur].querySelector('img');
    img.style.animation='none'; void img.offsetHeight; img.style.animation='';
    slides[cur].classList.add('on'); if(dots?.[cur]) dots[cur].classList.add('on');
    if(numEl) numEl.textContent=`0${cur+1} / 0${slides.length}`;
    startProg();
  }
  function startProg(){ clearInterval(progTimer); if(!prog) return; prog.style.transition='none'; prog.style.width='0%'; progStart=Date.now(); progTimer=setInterval(()=>{ if(paused) return; const p=Math.min((Date.now()-progStart)/DELAY*100,100); prog.style.transition='width 0.1s linear'; prog.style.width=p+'%'; },80); }
  function reset(){ clearInterval(timer); timer=setInterval(()=>{ if(!paused) goTo(cur+1); },DELAY); startProg(); }

  document.querySelector('.arr-l')?.addEventListener('click',()=>{ goTo(cur-1); reset(); });
  document.querySelector('.arr-r')?.addEventListener('click',()=>{ goTo(cur+1); reset(); });
  const hero=document.querySelector('.hero');
  hero?.addEventListener('mouseenter',()=>paused=true);
  hero?.addEventListener('mouseleave',()=>paused=false);
  let tx=0;
  hero?.addEventListener('touchstart',e=>tx=e.changedTouches[0].screenX,{passive:true});
  hero?.addEventListener('touchend',e=>{ const dx=e.changedTouches[0].screenX-tx; if(Math.abs(dx)>44){dx<0?goTo(cur+1):goTo(cur-1); reset();} },{passive:true});
  document.addEventListener('keydown',e=>{ if(window.scrollY<window.innerHeight){ if(e.key==='ArrowLeft'){goTo(cur-1);reset();} if(e.key==='ArrowRight'){goTo(cur+1);reset();} }});
  goTo(0); reset();
})();

/* ================================================================
   SCROLL REVEAL
   ================================================================ */
(function(){
  const sel='.sr,.sr-l,.sr-r,.sr-s,.gl';
  function init(){
    const obs=new IntersectionObserver(entries=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); obs.unobserve(e.target); }});
    },{threshold:0.1,rootMargin:'0px 0px -36px 0px'});
    document.querySelectorAll(sel).forEach(el=>obs.observe(el));
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init);
  else init();
  window.addEventListener('rk:content',init);
})();

/* ================================================================
   COUNTER
   ================================================================ */
(function(){
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      const el=e.target, target=parseFloat(el.dataset.count), isF=String(el.dataset.count).includes('.');
      const dur=2200, ease=t=>1-Math.pow(1-t,4), start=performance.now();
      (function step(now){ const p=Math.min((now-start)/dur,1); el.textContent=isF?(target*ease(p)).toFixed(1):Math.floor(target*ease(p)).toLocaleString(); if(p<1) requestAnimationFrame(step); })(start);
      obs.unobserve(el);
    });
  },{threshold:0.6});
  document.addEventListener('DOMContentLoaded',()=>document.querySelectorAll('[data-count]').forEach(el=>obs.observe(el)));
})();

/* ================================================================
   ALBUM GRID BUILDER (homepage + albums.html)
   ================================================================ */
function buildAlbumGrid(gridEl){
  if(!gridEl) return;
  const list=[
    {key:'wedding',    n:'01',count:'120+ Photos'},
    {key:'prewedding', n:'02',count:'80+ Photos'},
    {key:'haldi',      n:'03',count:'65+ Photos'},
    {key:'engagement', n:'04',count:'70+ Photos'},
    {key:'birthday',   n:'05',count:'55+ Photos'},
    {key:'babyshoot',  n:'06',count:'48+ Photos'},
    {key:'traditional',n:'07',count:'65+ Photos'},
    {key:'corporate',  n:'08',count:'40+ Photos'},
  ];
  const prefix=gridEl.dataset.prefix||'';
  list.forEach(({key,n,count})=>{
    const a=ALBUMS[key];
    const card=document.createElement('a');
    card.href=`${prefix}gallery/${key}.html`;
    card.className='alb-card sr-s';
    card.innerHTML=`
      <div class="alb-thumb">
        <img src="${a.cover}" alt="${a.title}" loading="lazy">
        <div class="alb-overlay"></div>
        <span class="alb-pdf-tag">📖 PDF Album</span>
        <div class="alb-meta">
          <span class="alb-seq">${n}</span>
          <h3 class="alb-name">${a.title}</h3>
          <span class="alb-cnt">${count}</span>
          <span class="alb-cta">View Album <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></span>
        </div>
      </div>`;
    gridEl.appendChild(card);
  });
  window.dispatchEvent(new Event('rk:content'));
}

/* ================================================================
   MASONRY BUILDER
   ================================================================ */
function buildMasonry(imgs,grid){
  grid.innerHTML='';
  imgs.forEach((src,i)=>{
    const item=document.createElement('div'); item.className='masonry-item sr'; item.style.transitionDelay=`${(i%5)*0.06}s`; item.dataset.index=i;
    const img=document.createElement('img'); img.dataset.src=src; img.src='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='; img.alt=`Photo ${i+1}`; img.className='lazy';
    img.addEventListener('contextmenu',e=>e.preventDefault());
    item.appendChild(img); grid.appendChild(item);
  });
  const obs=new IntersectionObserver(entries=>{ entries.forEach(e=>{ if(!e.isIntersecting) return; const img=e.target.querySelector('img.lazy'); if(!img) return; img.src=img.dataset.src; img.onload=()=>img.classList.add('loaded'); obs.unobserve(e.target); });},{rootMargin:'250px 0px'});
  grid.querySelectorAll('.masonry-item').forEach(el=>obs.observe(el));
  window.dispatchEvent(new Event('rk:content'));
}

/* ================================================================
   PDF ALBUM VIEWER (gallery pages)
   ================================================================ */
const PDFAlbum = {
  type:null, imgs:[], spreadIdx:0, perSpread:2,
  open(type){
    this.type=type; this.imgs=ALBUMS[type]?.imgs||[]; this.spreadIdx=0;
    const modal=document.getElementById('pdf-modal');
    if(!modal) return;
    modal.style.display='flex'; document.body.style.overflow='hidden';
    this.render();
  },
  close(){
    const modal=document.getElementById('pdf-modal');
    if(modal) modal.style.display='none';
    document.body.style.overflow='';
  },
  nav(dir){
    const max=Math.ceil(this.imgs.length/this.perSpread)-1;
    this.spreadIdx=Math.max(0,Math.min(this.spreadIdx+dir,max));
    this.render();
  },
  render(){
    const spread=document.getElementById('book-spread');
    const thumbs=document.getElementById('album-thumbs');
    const ind=document.getElementById('book-ind');
    if(!spread) return;
    const i=this.spreadIdx*this.perSpread;
    const pages=[this.imgs[i],this.imgs[i+1]].filter(Boolean);
    spread.innerHTML=pages.map((src,pi)=>`
      <div class="book-page">
        <img src="${src}" alt="Album page ${i+pi+1}" loading="lazy">
        <span class="book-page-num">0${i+pi+1}</span>
      </div>`).join('<div class="book-spine"></div>');
    if(ind) ind.textContent=`${this.spreadIdx+1} / ${Math.ceil(this.imgs.length/this.perSpread)}`;
    if(thumbs){
      thumbs.querySelectorAll('.album-thumb-item').forEach((t,ti)=>{
        t.classList.toggle('active',ti===this.spreadIdx);
      });
    }
  },
  buildThumbs(){
    const thumbs=document.getElementById('album-thumbs');
    if(!thumbs) return;
    thumbs.innerHTML='';
    Math.ceil(this.imgs.length/this.perSpread);
    this.imgs.filter((_,i)=>i%2===0).forEach((src,i)=>{
      const item=document.createElement('div'); item.className='album-thumb-item'; if(i===0) item.classList.add('active');
      const img=document.createElement('img'); img.src=src; img.alt=`Spread ${i+1}`; img.loading='lazy';
      item.appendChild(img); item.onclick=()=>{ this.spreadIdx=i; this.render(); }; thumbs.appendChild(item);
    });
  }
};
window.PDFAlbum=PDFAlbum;

/* ================================================================
   LIGHTBOX
   ================================================================ */
(function(){
  let imgs=[],cur=0,lb,lbImg,lbCtr;
  function build(){
    if(document.getElementById('lightbox')) return;
    lb=document.createElement('div'); lb.id='lightbox'; lb.className='lightbox';
    lb.innerHTML=`
      <button class="lb-close" id="lbc" aria-label="Close"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12"/></svg></button>
      <div class="lb-wrap">
        <button class="lb-prev" id="lbp" aria-label="Previous"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg></button>
        <img class="lb-img" id="lb-img" src="" alt="" draggable="false">
        <button class="lb-next" id="lbn" aria-label="Next"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg></button>
        <div class="lb-counter" id="lb-ctr"></div>
      </div>`;
    document.body.appendChild(lb);
    lbImg=document.getElementById('lb-img'); lbCtr=document.getElementById('lb-ctr');
    document.getElementById('lbc')?.addEventListener('click',close);
    document.getElementById('lbp')?.addEventListener('click',()=>nav(-1));
    document.getElementById('lbn')?.addEventListener('click',()=>nav(1));
    lb.addEventListener('click',e=>{ if(e.target===lb) close(); });
    lbImg.addEventListener('contextmenu',e=>e.preventDefault());
    let tx=0;
    lb.addEventListener('touchstart',e=>tx=e.changedTouches[0].screenX,{passive:true});
    lb.addEventListener('touchend',e=>{ const dx=e.changedTouches[0].screenX-tx; if(Math.abs(dx)>44) nav(dx<0?1:-1); },{passive:true});
  }
  function open(idx){ build(); imgs=window._gImgs||[]; if(!imgs.length) return; cur=idx; lb.classList.add('open'); document.body.style.overflow='hidden'; load(); }
  function close(){ lb?.classList.remove('open'); document.body.style.overflow=''; if(lbImg){lbImg.classList.remove('in');lbImg.src='';} }
  function nav(d){ cur=(cur+d+imgs.length)%imgs.length; load(); }
  function load(){ if(!lbImg) return; lbImg.classList.remove('in'); const hd=imgs[cur].replace('w=900','w=1600'); const t=new Image(); t.onload=()=>{lbImg.src=hd;requestAnimationFrame(()=>lbImg.classList.add('in'));}; t.onerror=()=>{lbImg.src=imgs[cur];lbImg.classList.add('in');}; t.src=hd; if(lbCtr) lbCtr.textContent=`${cur+1} / ${imgs.length}`; }
  document.addEventListener('keydown',e=>{ if(!lb?.classList.contains('open')) return; if(e.key==='Escape') close(); if(e.key==='ArrowLeft') nav(-1); if(e.key==='ArrowRight') nav(1); });
  document.addEventListener('click',e=>{ const item=e.target.closest('.masonry-item'); if(item) open(parseInt(item.dataset.index,10)||0); });
  window.LightBox={open,close};
})();

/* ================================================================
   GALLERY PAGE INIT
   ================================================================ */
function initGallery(type){
  const a=ALBUMS[type]; if(!a) return;
  const heroImg=document.getElementById('g-hero-img');
  const title=document.getElementById('g-title');
  const sub=document.getElementById('g-sub');
  const navTitle=document.getElementById('g-nav');
  if(heroImg) heroImg.src=a.hero;
  if(title)   title.innerHTML=`<em>${a.title}</em>`;
  if(sub)     sub.textContent=a.sub;
  if(navTitle) navTitle.textContent=a.title;
  document.querySelectorAll('.gs-tab').forEach(t=>t.classList.toggle('cur',t.dataset.type===type));
  document.title=`${a.title} Gallery — RK Photography & Films`;
  const grid=document.getElementById('masonry-grid');
  if(grid){ window._gImgs=a.imgs; buildMasonry(a.imgs,grid); }
  // PDF Album button
  document.getElementById('open-pdf')?.addEventListener('click',()=>{
    PDFAlbum.open(type); PDFAlbum.buildThumbs();
  });
}
window.initGallery=initGallery;

/* ================================================================
   CONTACT FORM
   ================================================================ */
document.addEventListener('DOMContentLoaded',()=>{
  const form=document.getElementById('cform');
  const ok=document.getElementById('form-ok');
  form?.addEventListener('submit',e=>{
    e.preventDefault();
    const name=form.querySelector('[name=name]')?.value.trim();
    const phone=form.querySelector('[name=phone]')?.value.trim();
    const svc=form.querySelector('[name=service]')?.value;
    if(!name||!phone||!svc){ alert('Please fill your name, phone and service type.'); return; }
    const btn=form.querySelector('[type=submit]');
    if(btn){ btn.querySelector('span').textContent='Sending…'; btn.disabled=true; }
    setTimeout(()=>{
      form.style.display='none';
      if(ok){ ok.style.display='block'; ok.innerHTML=`<svg width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 24 24" style="margin:0 auto 16px;color:var(--gold)"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg><p style="font-size:1.5rem;margin-bottom:8px">Thank you, ${name}!</p><p style="font-size:0.88rem;color:var(--muted);font-family:var(--font-body);font-weight:300;line-height:1.8">We'll be in touch within 24 hours.</p>`; }
    },1400);
  });

  // Build album grids
  buildAlbumGrid(document.getElementById('alb-grid'));
  buildAlbumGrid(document.getElementById('alb-grid-full'));

  // Instagram grid
  const ig=document.getElementById('ig-grid');
  if(ig){
    const igImgs=['1519741497674-611481863552','1511285560929-80b456fea0bc','1583939003579-730e3918a45a','1537633552985-df8429e8048b','1465495976277-4387d4b0b4c6','1606216794079-73f4cf14b75f'];
    igImgs.forEach(id=>{
      const item=document.createElement('a'); item.href='https://instagram.com/rkphotographyandfilms'; item.target='_blank'; item.rel='noopener'; item.className='insta-item';
      item.innerHTML=`<img src="https://images.unsplash.com/photo-${id}?w=400&q=72&auto=format&fit=crop" alt="Instagram" loading="lazy"><div class="insta-item-overlay"><svg class="insta-icon" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/></svg></div>`;
      ig.appendChild(item);
    });
  }
});

/* ================================================================
   Instagram grid styles (inline since gallery.css doesn't have it)
   ================================================================ */
const style=document.createElement('style');
style.textContent=`.insta-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:3px}.insta-item{position:relative;overflow:hidden;aspect-ratio:1;cursor:pointer;background:var(--black-lift)}.insta-item img{width:100%;height:100%;object-fit:cover;transition:transform 0.55s var(--ease-out),filter 0.38s ease;filter:brightness(0.82)}.insta-item:hover img{transform:scale(1.07);filter:brightness(0.55)}.insta-item-overlay{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(8,8,8,0);transition:background 0.35s ease}.insta-item:hover .insta-item-overlay{background:rgba(8,8,8,0.42)}.insta-icon{color:var(--gold);opacity:0;transform:scale(0.65);transition:all 0.35s var(--ease-out)}.insta-item:hover .insta-icon{opacity:1;transform:scale(1)}@media(max-width:768px){.insta-grid{grid-template-columns:repeat(3,1fr)}}@media(max-width:480px){.insta-grid{grid-template-columns:repeat(2,1fr)}}`;
document.head.appendChild(style);
