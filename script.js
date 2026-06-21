/* CURSOR */
const cursor=document.getElementById('cursor'),ring=document.getElementById('cursorRing');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cursor.style.left=mx+'px';cursor.style.top=my+'px';});
(function animRing(){rx+=(mx-rx)*.12;ry+=(my-ry)*.12;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(animRing);})();
document.querySelectorAll('a,button,.project-card,.carr,.cdot').forEach(el=>{
  el.addEventListener('mouseenter',()=>ring.classList.add('hover'));
  el.addEventListener('mouseleave',()=>ring.classList.remove('hover'));
});

/* LOADER */
const loaderEl=document.getElementById('loader'),loaderNum=document.getElementById('loaderNum'),loaderBar=document.getElementById('loaderBar');
let count=0;
const loaderInt=setInterval(()=>{
  count+=Math.floor(Math.random()*12)+4;
  if(count>=100){count=100;clearInterval(loaderInt);}
  loaderNum.textContent=count;
  loaderBar.style.width=count+'%';
  if(count>=100){
    setTimeout(()=>{
      loaderEl.classList.add('split');
      bootHero();
      setTimeout(()=>{loaderEl.style.display='none';},1100);
    },400);
  }
},90);

/* HERO */
function bootHero(){
  document.getElementById('heroEyebrow') && setTimeout(()=>document.getElementById('heroEyebrow').classList.add('visible'),150);
  setTimeout(()=>document.getElementById('hl1').classList.add('visible'),300);
  setTimeout(()=>document.getElementById('hl2').classList.add('visible'),420);
  setTimeout(()=>document.getElementById('heroBottom').classList.add('visible'),850);
  setTimeout(()=>{
    const wrap=document.getElementById('heroSearchWrap');
    if(wrap){wrap.classList.add('visible');typeHeroRole();}
  },1100);
}

/* HERO SEARCH ANIMATION — types a role into the search bar, then pops the result card */
const heroRoles=[
  {title:'Graphic Designer',sub:'Visual Identity · Branding · Print'},
  {title:'Motion Designer',sub:'Animation · Reels · Transitions'},
  {title:'Video Editor',sub:'Storytelling · Color · Pacing'}
];
let heroRoleIdx=0;
function typeHeroRole(){
  const textEl=document.getElementById('heroSearchText');
  const popup=document.getElementById('heroSearchPopup');
  const popupTitle=document.getElementById('heroPopupTitle');
  const popupSub=document.getElementById('heroPopupSub');
  if(!textEl||!popup) return;
  const role=heroRoles[heroRoleIdx % heroRoles.length];
  popup.classList.remove('show');
  let i=0;
  (function type(){
    textEl.textContent=role.title.slice(0,i);
    if(i<=role.title.length){
      i++;
      setTimeout(type,75);
    }else{
      popupTitle.textContent=role.title;
      popupSub.textContent=role.sub;
      setTimeout(()=>popup.classList.add('show'),250);
      setTimeout(eraseHeroRole,2800);
    }
  })();
}
function eraseHeroRole(){
  const textEl=document.getElementById('heroSearchText');
  const popup=document.getElementById('heroSearchPopup');
  if(!textEl||!popup) return;
  popup.classList.remove('show');
  const role=heroRoles[heroRoleIdx % heroRoles.length];
  let i=role.title.length;
  (function erase(){
    textEl.textContent=role.title.slice(0,i);
    if(i>=0){
      i--;
      setTimeout(erase,35);
    }else{
      heroRoleIdx++;
      setTimeout(typeHeroRole,350);
    }
  })();
}


/* NAV */
const navbar=document.getElementById('navbar');
window.addEventListener('scroll',()=>{navbar.classList.toggle('scrolled',window.scrollY>80);},{passive:true});

/* MOBILE MENU */
const burger=document.getElementById('navBurger'),mobileMenu=document.getElementById('mobileMenu');
burger.addEventListener('click',()=>{burger.classList.toggle('open');mobileMenu.classList.toggle('open');});
function closeMobileMenu(){burger.classList.remove('open');mobileMenu.classList.remove('open');}

/* SCROLL REVEAL */
const revealEls=document.querySelectorAll('.reveal');
const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}});
},{threshold:.1,rootMargin:'0px 0px -40px 0px'});
revealEls.forEach(el=>observer.observe(el));
document.querySelectorAll('.projects-grid .reveal').forEach((el,i)=>{el.style.transitionDelay=(i*0.07)+'s';});
document.querySelectorAll('.testimonials-grid .reveal').forEach((el,i)=>{el.style.transitionDelay=(i*0.12)+'s';});

/* PARALLAX REEL */
window.addEventListener('scroll',()=>{
  const sy=window.scrollY;
  const r1=document.getElementById('reel1'),r2=document.getElementById('reel2');
  if(r1)r1.style.transform=`translateY(calc(-50% + ${sy*.2}px))`;
  if(r2)r2.style.transform=`translateY(calc(-50% + ${sy*.15}px))`;
},{passive:true});

/* ── DPMM CAROUSEL ── */
const TOTAL=6;
let cur=0,autoTimer=null,progTimer=null;
const track=document.getElementById('ctrack');
const dots=document.querySelectorAll('.cdot');
const curEl=document.getElementById('dpmmCur');
const cpbar=document.getElementById('cpbar');
const AUTO_MS=4000;

function goTo(n,dir='next'){
  const slides=document.querySelectorAll('.carousel-slide');
  slides[cur].classList.remove('active');
  dots[cur].classList.remove('active');
  cur=(n+TOTAL)%TOTAL;
  slides[cur].classList.add('active');
  dots[cur].classList.add('active');
  track.style.transform=`translateX(-${cur*100}%)`;
  curEl.textContent=String(cur+1).padStart(2,'0');
  resetProgress();
}

function resetProgress(){
  cpbar.style.transition='none';
  cpbar.style.width='0%';
  requestAnimationFrame(()=>{
    requestAnimationFrame(()=>{
      cpbar.style.transition=`width ${AUTO_MS}ms linear`;
      cpbar.style.width='100%';
    });
  });
}

function startAuto(){
  clearInterval(autoTimer);
  autoTimer=setInterval(()=>goTo(cur+1,'next'),AUTO_MS);
}

document.getElementById('cnext').addEventListener('click',()=>{startAuto();goTo(cur+1,'next');});
document.getElementById('cprev').addEventListener('click',()=>{startAuto();goTo(cur-1,'prev');});
dots.forEach(d=>d.addEventListener('click',()=>{startAuto();goTo(parseInt(d.dataset.slide));}));

// touch swipe
let tx=0;
track.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;},{passive:true});
track.addEventListener('touchend',e=>{
  const dx=tx-e.changedTouches[0].clientX;
  if(Math.abs(dx)>40){startAuto();goTo(dx>0?cur+1:cur-1);}
},{passive:true});

// pause on hover
document.getElementById('dpmmSection').addEventListener('mouseenter',()=>{clearInterval(autoTimer);cpbar.style.animationPlayState='paused';});
document.getElementById('dpmmSection').addEventListener('mouseleave',()=>{startAuto();resetProgress();});

startAuto();
resetProgress();
/* ── MIDNIGHT HORROR STORIES SLIDESHOW ── */
(function(){
  const MHS_TOTAL=6, MHS_AUTO=4500;
  let mhsCur=0, mhsTimer=null;
  const mhsTrack=document.getElementById('mhsTrack');
  if(!mhsTrack)return;
  const mhsSlides=mhsTrack.querySelectorAll('.mhs-slide');
  const mhsThumbs=document.querySelectorAll('.mhs-thumb');
  const mhsCurEl=document.getElementById('mhsCur');
  const mhsTotalEl=document.getElementById('mhsTotal');
  const mhsBar=document.getElementById('mhsBar');

  if(mhsTotalEl)mhsTotalEl.textContent=String(MHS_TOTAL).padStart(2,'0');

  function mhsGoTo(n){
    mhsSlides[mhsCur].classList.remove('active');
    mhsThumbs[mhsCur].classList.remove('active');
    mhsCur=(n+MHS_TOTAL)%MHS_TOTAL;
    mhsSlides[mhsCur].classList.add('active');
    mhsThumbs[mhsCur].classList.add('active');
    mhsTrack.style.transform=`translateX(-${mhsCur*100}%)`;
    if(mhsCurEl)mhsCurEl.textContent=String(mhsCur+1).padStart(2,'0');
    mhsResetBar();
  }

  function mhsResetBar(){
    if(!mhsBar)return;
    mhsBar.style.transition='none';mhsBar.style.width='0%';
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      mhsBar.style.transition=`width ${MHS_AUTO}ms linear`;
      mhsBar.style.width='100%';
    }));
  }

  function mhsStartAuto(){
    clearInterval(mhsTimer);
    mhsTimer=setInterval(()=>mhsGoTo(mhsCur+1),MHS_AUTO);
  }

  document.getElementById('mhsNext').addEventListener('click',()=>{mhsStartAuto();mhsGoTo(mhsCur+1);});
  document.getElementById('mhsPrev').addEventListener('click',()=>{mhsStartAuto();mhsGoTo(mhsCur-1);});
  mhsThumbs.forEach(th=>th.addEventListener('click',()=>{mhsStartAuto();mhsGoTo(parseInt(th.dataset.slide));}));

  // touch swipe
  let mhsTX=0;
  mhsTrack.addEventListener('touchstart',e=>{mhsTX=e.touches[0].clientX;},{passive:true});
  mhsTrack.addEventListener('touchend',e=>{
    const dx=mhsTX-e.changedTouches[0].clientX;
    if(Math.abs(dx)>40){mhsStartAuto();mhsGoTo(dx>0?mhsCur+1:mhsCur-1);}
  },{passive:true});

  // pause on hover
  const mhsSection=document.getElementById('midnightSection');
  if(mhsSection){
    mhsSection.addEventListener('mouseenter',()=>{clearInterval(mhsTimer);if(mhsBar){mhsBar.style.transition='none';}});
    mhsSection.addEventListener('mouseleave',()=>{mhsStartAuto();mhsResetBar();});
  }

  // scroll to MHS section from card
  const mhsCardTrigger=document.querySelector('.mhs-card-trigger');
  if(mhsCardTrigger){
    mhsCardTrigger.addEventListener('click',()=>{
      mhsSection.scrollIntoView({behavior:'smooth',block:'start'});
    });
  }

  mhsStartAuto();
  mhsResetBar();
})();

/* cursor MHS elements */
document.querySelectorAll('.mhs-arr,.mhs-thumb').forEach(el=>{
  el.addEventListener('mouseenter',()=>ring.classList.add('hover'));
  el.addEventListener('mouseleave',()=>ring.classList.remove('hover'));
});
document.querySelectorAll('.cta-btn,.cta-email-link').forEach(el=>{
  el.addEventListener('mouseenter',()=>ring.classList.add('hover'));
  el.addEventListener('mouseleave',()=>ring.classList.remove('hover'));
});

/* ── LION BRAND COVERFLOW ── */
(function(){
  const LBC_TOTAL = 10, LBC_AUTO = 4000;
  const META = [{"title": "PAO Win Wash", "sub": "Sensual Violet"}, {"title": "PAO Win Wash", "sub": "Halloween Edition"}, {"title": "Kodomo", "sub": "Baby Cream"}, {"title": "PAO Super", "sub": "Bright White"}, {"title": "PAO Win Wash", "sub": "White Floral"}, {"title": "Shokubutsu", "sub": "Radiance Facial Foam"}, {"title": "Shokubutsu", "sub": "Valentine's Day"}, {"title": "PAO Super", "sub": "Super Soft"}, {"title": "Shokubutsu", "sub": "Radiance Series"}, {"title": "PAO Win Wash", "sub": "Family Love"}];
  let lbcCur = 0, lbcTimer = null, lbcRaf = null;

  const stage    = document.getElementById('lbcStage');
  if(!stage) return;
  const items    = Array.from(stage.querySelectorAll('.lbc-item'));
  const dots     = Array.from(document.querySelectorAll('#lbcDots .lbc-dot'));
  const curEl    = document.getElementById('lbcCur');
  const capEl    = document.getElementById('lbcCaption');
  const capTitle = document.getElementById('lbcCapTitle');
  const capSub   = document.getElementById('lbcCapSub');
  const pbar     = document.getElementById('lbcPbar');
  const glow     = document.getElementById('lbcGlow');

  // Store bg images for glow
  const bgImgs = items.map(el => el.querySelector('img').src);

  function lbcGetPos(itemIndex, cur){
    const diff = itemIndex - cur;
    // wrap
    let d = diff;
    if(d > LBC_TOTAL/2)  d -= LBC_TOTAL;
    if(d < -LBC_TOTAL/2) d += LBC_TOTAL;
    if(d === 0)  return 'pos-0';
    if(d === -1) return 'pos-m1';
    if(d === -2) return 'pos-m2';
    if(d === 1)  return 'pos-1';
    if(d === 2)  return 'pos-2';
    if(d < 0)   return 'pos-hidden-left';
    return 'pos-hidden-right';
  }

  function lbcRender(newCur){
    lbcCur = (newCur + LBC_TOTAL) % LBC_TOTAL;
    items.forEach((el, i) => {
      el.className = 'lbc-item ' + lbcGetPos(i, lbcCur);
    });
    dots.forEach((d,i)=>d.classList.toggle('active', i===lbcCur));
    if(curEl) curEl.textContent = String(lbcCur+1).padStart(2,'0');

    // caption animation
    if(capEl){
      capEl.classList.remove('cap-ready');
      capTitle.textContent = META[lbcCur].title;
      capSub.textContent   = META[lbcCur].sub;
      void capEl.offsetWidth;
      setTimeout(()=>capEl.classList.add('cap-ready'), 60);
    }

    // glow bg
    if(glow){
      glow.style.backgroundImage = `url(${bgImgs[lbcCur]})`;
      glow.classList.remove('visible');
      requestAnimationFrame(()=>requestAnimationFrame(()=>glow.classList.add('visible')));
    }

    lbcResetBar();
  }

  function lbcResetBar(){
    if(!pbar) return;
    pbar.style.transition = 'none'; pbar.style.width = '0%';
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      pbar.style.transition = `width ${LBC_AUTO}ms linear`;
      pbar.style.width = '100%';
    }));
  }

  function lbcStartAuto(){
    clearInterval(lbcTimer);
    lbcTimer = setInterval(()=>lbcRender(lbcCur+1), LBC_AUTO);
  }

  // click side cards to navigate
  items.forEach((el, i) => {
    el.addEventListener('click', ()=>{
      const pos = lbcGetPos(i, lbcCur);
      if(pos === 'pos-m1' || pos === 'pos-m2'){ lbcStartAuto(); lbcRender(lbcCur-1); }
      else if(pos === 'pos-1' || pos === 'pos-2'){ lbcStartAuto(); lbcRender(lbcCur+1); }
    });
  });

  document.getElementById('lbcNext').addEventListener('click',()=>{lbcStartAuto();lbcRender(lbcCur+1);});
  document.getElementById('lbcPrev').addEventListener('click',()=>{lbcStartAuto();lbcRender(lbcCur-1);});
  dots.forEach(d=>d.addEventListener('click',()=>{lbcStartAuto();lbcRender(parseInt(d.dataset.slide));}));

  // touch
  let lbcTX = 0;
  stage.addEventListener('touchstart',e=>{lbcTX=e.touches[0].clientX;},{passive:true});
  stage.addEventListener('touchend',e=>{
    const dx = lbcTX - e.changedTouches[0].clientX;
    if(Math.abs(dx)>40){lbcStartAuto();lbcRender(dx>0?lbcCur+1:lbcCur-1);}
  },{passive:true});

  // pause on hover
  const sec = document.getElementById('lionSection');
  if(sec){
    sec.addEventListener('mouseenter',()=>{clearInterval(lbcTimer);if(pbar)pbar.style.transition='none';});
    sec.addEventListener('mouseleave',()=>{lbcStartAuto();lbcResetBar();});
  }

  // cursor hover rings
  document.querySelectorAll('#lionSection .lbc-arrow, #lionSection .lbc-dot').forEach(el=>{
    el.addEventListener('mouseenter',()=>ring.classList.add('hover'));
    el.addEventListener('mouseleave',()=>ring.classList.remove('hover'));
  });

  lbcRender(0);
  lbcStartAuto();
})();


/* ── GOOD MORNING COVERFLOW ── */
(function(){
  const GM_TOTAL = 5, GM_AUTO = 4000;
  const META = [{"title": "Good Morning", "sub": "Amico Layer & Swiss Roll"}, {"title": "Good Morning", "sub": "Donut \u00b7 Valentine's Edition"}, {"title": "Good Morning", "sub": "Gift Box \u00b7 Seasonal"}, {"title": "Good Morning", "sub": "Whole Meal Bread"}, {"title": "Good Morning", "sub": "Star Butter Cookies"}];
  let gmCur = 0, gmTimer = null;

  const stage = document.getElementById('gmcStage');
  if(!stage) return;
  const items    = Array.from(stage.querySelectorAll('.gmc-item'));
  const dots     = Array.from(document.querySelectorAll('#gmcDots .gmc-dot'));
  const curEl    = document.getElementById('gmcCur');
  const capEl    = document.getElementById('gmcCaption');
  const capTitle = document.getElementById('gmcCapTitle');
  const capSub   = document.getElementById('gmcCapSub');
  const pbar     = document.getElementById('gmcPbar');
  const glow     = document.getElementById('gmcGlow');
  const bgImgs   = items.map(el => el.querySelector('img').src);

  function gmGetPos(idx, cur){
    let d = idx - cur;
    if(d >  GM_TOTAL/2) d -= GM_TOTAL;
    if(d < -GM_TOTAL/2) d += GM_TOTAL;
    if(d === 0)  return 'pos-0';
    if(d === -1) return 'pos-m1';
    if(d === -2) return 'pos-m2';
    if(d === 1)  return 'pos-1';
    if(d === 2)  return 'pos-2';
    return d < 0 ? 'pos-hidden-left' : 'pos-hidden-right';
  }

  function gmRender(n){
    gmCur = (n + GM_TOTAL) % GM_TOTAL;
    items.forEach((el, i) => { el.className = 'gmc-item ' + gmGetPos(i, gmCur); });
    dots.forEach((d, i) => d.classList.toggle('active', i === gmCur));
    if(curEl) curEl.textContent = String(gmCur+1).padStart(2,'0');
    if(capEl){
      capEl.classList.remove('cap-ready');
      capTitle.textContent = META[gmCur].title;
      capSub.textContent   = META[gmCur].sub;
      void capEl.offsetWidth;
      setTimeout(()=>capEl.classList.add('cap-ready'), 60);
    }
    if(glow){
      glow.style.backgroundImage = `url(${bgImgs[gmCur]})`;
      glow.classList.remove('visible');
      requestAnimationFrame(()=>requestAnimationFrame(()=>glow.classList.add('visible')));
    }
    gmResetBar();
  }

  function gmResetBar(){
    if(!pbar) return;
    pbar.style.transition = 'none'; pbar.style.width = '0%';
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      pbar.style.transition = `width ${GM_AUTO}ms linear`;
      pbar.style.width = '100%';
    }));
  }

  function gmStartAuto(){
    clearInterval(gmTimer);
    gmTimer = setInterval(()=>gmRender(gmCur+1), GM_AUTO);
  }

  // click side cards
  items.forEach((el, i) => {
    el.addEventListener('click', ()=>{
      const p = gmGetPos(i, gmCur);
      if(p==='pos-m1'||p==='pos-m2'){ gmStartAuto(); gmRender(gmCur-1); }
      else if(p==='pos-1'||p==='pos-2'){ gmStartAuto(); gmRender(gmCur+1); }
    });
  });

  document.getElementById('gmcNext').addEventListener('click',()=>{gmStartAuto();gmRender(gmCur+1);});
  document.getElementById('gmcPrev').addEventListener('click',()=>{gmStartAuto();gmRender(gmCur-1);});
  dots.forEach(d=>d.addEventListener('click',()=>{gmStartAuto();gmRender(parseInt(d.dataset.slide));}));

  let gmTX = 0;
  stage.addEventListener('touchstart',e=>{gmTX=e.touches[0].clientX;},{passive:true});
  stage.addEventListener('touchend',e=>{
    const dx = gmTX - e.changedTouches[0].clientX;
    if(Math.abs(dx)>40){gmStartAuto();gmRender(dx>0?gmCur+1:gmCur-1);}
  },{passive:true});

  const sec = document.getElementById('gmSection');
  if(sec){
    sec.addEventListener('mouseenter',()=>{clearInterval(gmTimer);if(pbar)pbar.style.transition='none';});
    sec.addEventListener('mouseleave',()=>{gmStartAuto();gmResetBar();});
  }
  document.querySelectorAll('#gmSection .gmc-arrow, #gmSection .gmc-dot').forEach(el=>{
    el.addEventListener('mouseenter',()=>ring.classList.add('hover'));
    el.addEventListener('mouseleave',()=>ring.classList.remove('hover'));
  });

  gmRender(0);
  gmStartAuto();
})();


/* ── ILLUSTRATION MARQUEE ── */
(function(){
  const wrap  = document.getElementById('illuWrap');
  const track = document.getElementById('illuTrack');
  if(!wrap || !track) return;

  // How wide is ONE set of cards (half of track since duplicated)
  function halfWidth(){ return track.scrollWidth / 2; }

  let pos     = 0;       // current translateX (negative = moved left)
  let speed   = 0.55;    // px per frame auto-scroll
  let paused  = false;
  let raf     = null;
  let dragging= false;
  let dragStartX = 0;
  let dragStartPos = 0;

  function tick(){
    if(!paused && !dragging){
      pos -= speed;
      const half = halfWidth();
      // seamless loop: when we've scrolled one full set, jump back
      if(Math.abs(pos) >= half) pos += half;
    }
    track.style.transform = `translateX(${pos}px)`;
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);

  // Pause on hover
  wrap.addEventListener('mouseenter', ()=>{ paused = true; });
  wrap.addEventListener('mouseleave', ()=>{ paused = false; });

  // Drag to scroll
  wrap.addEventListener('mousedown', e=>{
    dragging = true; dragStartX = e.clientX; dragStartPos = pos;
    wrap.style.cursor='grabbing';
  });
  window.addEventListener('mousemove', e=>{
    if(!dragging) return;
    const dx = e.clientX - dragStartX;
    pos = dragStartPos + dx;
    // clamp loop
    const half = halfWidth();
    if(pos > 0) pos -= half;
    if(Math.abs(pos) >= half) pos += half;
  });
  window.addEventListener('mouseup', ()=>{
    if(dragging){ dragging=false; wrap.style.cursor='grab'; }
  });

  // Touch
  let tStartX=0, tStartPos=0;
  wrap.addEventListener('touchstart',e=>{ tStartX=e.touches[0].clientX; tStartPos=pos; paused=true; },{passive:true});
  wrap.addEventListener('touchmove',e=>{
    const dx = e.touches[0].clientX - tStartX;
    pos = tStartPos + dx;
    const half = halfWidth();
    if(pos > 0) pos -= half;
    if(Math.abs(pos) >= half) pos += half;
  },{passive:true});
  wrap.addEventListener('touchend',()=>{ paused=false; });

  // Arrow buttons — nudge by one card-width (~300px)
  const NUDGE = 340;
  document.getElementById('illuNext').addEventListener('click',()=>{
    pos -= NUDGE;
    const half = halfWidth();
    if(Math.abs(pos) >= half) pos += half;
  });
  document.getElementById('illuPrev').addEventListener('click',()=>{
    pos += NUDGE;
    if(pos > 0) pos -= halfWidth();
  });

  // cursor hover
  document.querySelectorAll('#illuSection .illu-arr').forEach(el=>{
    el.addEventListener('mouseenter',()=>ring.classList.add('hover'));
    el.addEventListener('mouseleave',()=>ring.classList.remove('hover'));
  });
})();

/* ── MOTION VIDEO COVERFLOW ── */
(function(){
  const MVC_TOTAL = 5;
  const MVC_AUTO  = 5000;
  const META = [
  {title:"PY Brand",sub:"Motion Graphics"},
  {title:"ZA Motion",sub:"Video Editing"},
  {title:"Comp 1",sub:"Motion Graphics"},
  {title:"Dreamino",sub:"Brand Motion"},
  {title:"Nyi Sae Min",sub:"Motion Reel"}
  ];

  const items   = Array.from(document.querySelectorAll('.mvc-item'));
  const dots    = Array.from(document.querySelectorAll('.mvc-dot'));
  const curEl   = document.getElementById('mvcCur');
  const capEl   = document.getElementById('mvcCaption');
  const capTitle= document.getElementById('mvcCapTitle');
  const capSub  = document.getElementById('mvcCapSub');
  const pbar    = document.getElementById('mvcPbar');
  const stage   = document.getElementById('mvcStage');
  let mvcCur = 0, mvcTimer;

  function mvcGetPos(idx, cur){
    let d = idx - cur;
    if(d >  MVC_TOTAL/2) d -= MVC_TOTAL;
    if(d < -MVC_TOTAL/2) d += MVC_TOTAL;
    if(d === 0)  return 'pos-0';
    if(d === -1) return 'pos-m1';
    if(d === -2) return 'pos-m2';
    if(d === 1)  return 'pos-1';
    if(d === 2)  return 'pos-2';
    return d < 0 ? 'pos-hidden-left' : 'pos-hidden-right';
  }

  function mvcRender(n){
    mvcCur = (n + MVC_TOTAL) % MVC_TOTAL;
    items.forEach((el, i) => {
      const pos = mvcGetPos(i, mvcCur);
      el.className = 'mvc-item ' + pos;
      const vid = el.querySelector('video');
      if(pos === 'pos-0'){
        vid.play().catch(()=>{});
      } else {
        vid.pause();
        vid.currentTime = 0;
      }
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === mvcCur));
    if(curEl) curEl.textContent = String(mvcCur+1).padStart(2,'0');
    if(capEl){
      capEl.classList.remove('cap-ready');
      capTitle.textContent = META[mvcCur].title;
      capSub.textContent   = META[mvcCur].sub;
      void capEl.offsetWidth;
      setTimeout(()=>capEl.classList.add('cap-ready'), 60);
    }
    mvcResetBar();
  }

  function mvcResetBar(){
    if(!pbar) return;
    pbar.style.transition = 'none'; pbar.style.width = '0%';
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      pbar.style.transition = `width ${MVC_AUTO}ms linear`;
      pbar.style.width = '100%';
    }));
  }

  function mvcStartAuto(){
    clearInterval(mvcTimer);
    mvcTimer = setInterval(()=>mvcRender(mvcCur+1), MVC_AUTO);
  }

  items.forEach((el, i) => {
    el.addEventListener('click', ()=>{
      const p = mvcGetPos(i, mvcCur);
      if(p==='pos-m1'||p==='pos-m2'){ mvcStartAuto(); mvcRender(mvcCur-1); }
      else if(p==='pos-1'||p==='pos-2'){ mvcStartAuto(); mvcRender(mvcCur+1); }
    });
  });

  document.getElementById('mvcNext').addEventListener('click',()=>{mvcStartAuto();mvcRender(mvcCur+1);});
  document.getElementById('mvcPrev').addEventListener('click',()=>{mvcStartAuto();mvcRender(mvcCur-1);});
  dots.forEach(d=>d.addEventListener('click',()=>{mvcStartAuto();mvcRender(parseInt(d.dataset.slide));}));

  let mvcTX = 0;
  stage.addEventListener('touchstart',e=>{mvcTX=e.touches[0].clientX;},{passive:true});
  stage.addEventListener('touchend',e=>{
    const dx = mvcTX - e.changedTouches[0].clientX;
    if(Math.abs(dx)>40){mvcStartAuto();mvcRender(dx>0?mvcCur+1:mvcCur-1);}
  },{passive:true});

  const sec = document.getElementById('motionVideoSection');
  if(sec){
    sec.addEventListener('mouseenter',()=>{clearInterval(mvcTimer);if(pbar)pbar.style.transition='none';});
    sec.addEventListener('mouseleave',()=>{mvcStartAuto();mvcResetBar();});
  }
  document.querySelectorAll('#motionVideoSection .mvc-arrow, #motionVideoSection .mvc-dot').forEach(el=>{
    el.addEventListener('mouseenter',()=>ring.classList.add('hover'));
    el.addEventListener('mouseleave',()=>ring.classList.remove('hover'));
  });

  mvcRender(0);
  mvcStartAuto();
})();

