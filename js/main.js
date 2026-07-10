// ── NAV SCROLL ──
const navbar=document.getElementById('navbar');
if(navbar){
  window.addEventListener('scroll',()=>{
    navbar.classList.toggle('scrolled',window.scrollY>60);
  });
}

// ── HAMBURGER MENU ──
const navToggle=document.getElementById('navToggle');
const hamburgerOverlay=document.getElementById('hamburgerOverlay');
function closeMenu(){
  if(navToggle){ navToggle.classList.remove('active'); navToggle.setAttribute('aria-expanded','false'); }
  if(hamburgerOverlay) hamburgerOverlay.classList.remove('open');
  document.body.style.overflow='';
}
if(navToggle && hamburgerOverlay){
  navToggle.addEventListener('click',()=>{
    const isOpen=hamburgerOverlay.classList.contains('open');
    if(isOpen){closeMenu();}
    else{
      navToggle.classList.add('active');
      navToggle.setAttribute('aria-expanded','true');
      hamburgerOverlay.classList.add('open');
      document.body.style.overflow='hidden';
    }
  });
  /* Close when tapping the frosted scrim or any empty area outside the menu content */
  hamburgerOverlay.addEventListener('click',e=>{
    if(!e.target.closest('.ham-inner')||e.target.classList.contains('ham-scrim'))closeMenu();
  });
  /* Close on Escape */
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&hamburgerOverlay.classList.contains('open'))closeMenu();
  });
}

// ── DESTINATION ACCORDION ──
function toggleDest(id){
  const item=document.getElementById(id);
  if(!item) return;
  const isOpen=item.classList.contains('open');
  document.querySelectorAll('.dest-item').forEach(el=>el.classList.remove('open'));
  if(!isOpen)item.classList.add('open');
}

// ── HERO VIDEO — now handled by the single fixed ocean loader (see section 17 below) ──


let lang='en';
const langBtn=document.getElementById('langToggle');
function applyLang(){
  document.querySelectorAll('[data-en]').forEach(el=>{
    const txt=el.getAttribute('data-'+lang);
    if(txt)el.textContent=txt;
  });
  document.querySelectorAll('[data-en][placeholder]').forEach(el=>{
    const ph=el.getAttribute('data-'+lang+'-ph');
    if(ph)el.placeholder=ph;
  });
  if(langBtn) langBtn.textContent=lang==='en'?'ES':'EN';
  document.documentElement.lang=lang;
  const wm=document.getElementById('welcomeMsg');
  if(wm)wm.textContent=lang==='en'
    ?'Welcome aboard. I\'m your Manus Dei charter concierge. How can I help you plan your perfect voyage?'
    :'Bienvenido a bordo. Soy su concierge de charters Manus Dei. ¿Cómo puedo ayudarle a planificar su travesía perfecta?';
  const ci=document.getElementById('chat-input');
  if(ci)ci.placeholder=lang==='en'?'Ask anything...':'Haz una pregunta...';
  const ct=document.getElementById('chatTyping');
  if(ct)ct.textContent=lang==='en'?'Concierge is typing...':'Escribiendo...';
}
if(langBtn) langBtn.addEventListener('click',()=>{lang=lang==='en'?'es':'en';applyLang();});

// ── VIDEO MODAL ──
function openVideoModal(url){
  const m=document.getElementById('videoModal');
  const frame=document.getElementById('videoFrame');
  if(frame) frame.src=url;
  if(m) m.style.display='flex';
}
function closeVideoModal(){
  const m=document.getElementById('videoModal');
  const frame=document.getElementById('videoFrame');
  if(m) m.style.display='none';
  if(frame) frame.src='';
}
const _vm=document.getElementById('videoModal');
if(_vm) _vm.addEventListener('click',function(e){if(e.target===this)closeVideoModal();});

// ── PAYMENTS ── intentionally NOT handled on this marketing/booking site.
// All card handling lives on the separate secure portal (manusdei-payment.html),
// reached only after a booking is confirmed. The booking form below never touches Stripe.

// ── FORM SUBMIT — Formspree Ajax ──
window.formspree=window.formspree||function(){(window.formspree.q=window.formspree.q||[]).push(arguments);};
function initPage(){
  applyLang();
  if(typeof window.formspree==='function'){
    window.formspree('initForm',{formElement:'#charterForm',formId:'mzdleyzy'});
  } else {
    console.warn('Formspree SDK not ready');
  }
}
if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',initPage);
} else {
  initPage();
}

// Show #success-banner on form submission
(function(){
  var form=document.getElementById('charterForm');
  var banner=document.getElementById('success-banner');
  if(!form || !banner) return;
  var observer=new MutationObserver(function(){
    if(form.style.display==='none' || form.getAttribute('aria-hidden')==='true'){
      banner.style.display='block';
      observer.disconnect();
    }
  });
  observer.observe(form,{attributes:true,attributeFilter:['style','aria-hidden']});
  form.addEventListener('submit',function(){
    var attempts=0;
    var poll=setInterval(function(){
      attempts++;
      var fsSuccess=document.querySelector('[data-fs-success]');
      if((fsSuccess && getComputedStyle(fsSuccess).display!=='none') || attempts>20){
        if(fsSuccess && getComputedStyle(fsSuccess).display!=='none') banner.style.display='block';
        clearInterval(poll);
      }
    },200);
  });
})();

// ── CHATBOT ──
function toggleChat(){
  const panel=document.getElementById('chat-panel');
  if(!panel) return;
  panel.classList.toggle('open');
}
const chatKB={
  fleet:["We have 4 vessels: Estrella del Mar (52ft motor yacht, 12 guests), Mar de Dios (45ft catamaran, 14 guests), Cielo Azul (38ft sport fishing, 8 guests), and Divina Gracia (68ft expedition yacht, 18 guests).","Tenemos 4 embarcaciones: Estrella del Mar (yate 52ft, 12 invitados), Mar de Dios (catamarán 45ft, 14 invitados), Cielo Azul (pesca deportiva 38ft, 8 invitados) y Divina Gracia (yate expedición 68ft, 18 invitados)."],
  pricing:["Charter pricing varies by vessel and duration. Half-day from $450, full-day from $850. Multi-day expeditions quoted individually. Contact us for a custom quote!","Los precios varían por embarcación y duración. Medio día desde $450, día completo desde $850. Expediciones de varios días se cotizan individualmente. ¡Contáctenos para una cotización!"],
  book:["To book, fill out the Request a Charter form on this page, or email us at manusdeiyachtcharters@gmail.com. We respond within 24 hours.","Para reservar, complete el formulario en esta página o escríbanos a manusdeiyachtcharters@gmail.com. Respondemos en menos de 24 horas."],
  catering:["We offer a premium open bar, fresh ceviche, freshly prepared seafood, gourmet snacks, and private chef options. We accommodate vegetarian, vegan, gluten-free, dairy-free, seafood-free, and allergy-sensitive diets.","Ofrecemos bar abierto premium, ceviche fresco, mariscos preparados, snacks gourmet y opción de chef privado. Adaptamos menús para dietas vegetariana, vegana, sin gluten, sin lácteos y más."],
  contact:["You can reach us at manusdeiyachtcharters@gmail.com, on Facebook, or on TikTok @manus.dei.yachtcharters. Based in Cancún, México.","Puede contactarnos en manusdeiyachtcharters@gmail.com, en Facebook o en TikTok @manus.dei.yachtcharters. Con base en Cancún, México."],
  default:["I'd love to help! Could you tell me more? I can assist with fleet info, pricing, booking, catering, or contact details.","Me encantaría ayudar. ¿Puede decirme más? Puedo asistir con información de la flota, precios, reservas, catering o contacto."]
};
function getBotReply(msg){
  const m=msg.toLowerCase();
  const i=lang==='en'?0:1;
  if(/fleet|vessel|boat|yacht|ship|catamaran|flota|embarcaci|yate/.test(m))return chatKB.fleet[i];
  if(/price|pricing|cost|rate|fee|precio|costo|tarifa/.test(m))return chatKB.pricing[i];
  if(/book|reserv|how to|schedule|cómo|reservar/.test(m))return chatKB.book[i];
  if(/cater|food|bar|drink|menu|chef|eat|comida|beber|menú|comer/.test(m))return chatKB.catering[i];
  if(/contact|email|phone|social|reach|facebook|tiktok|contacto/.test(m))return chatKB.contact[i];
  return chatKB.default[i];
}
function addMsg(txt,who){
  const d=document.getElementById('chatMsgs');
  if(!d) return;
  const m=document.createElement('div');
  m.className='chat-msg '+who;
  m.textContent=txt;
  d.appendChild(m);
  d.scrollTop=d.scrollHeight;
}
function sendSug(btn){
  if(!btn) return;
  const txt=btn.getAttribute('data-'+lang)||btn.textContent;
  addMsg(txt,'user');
  const t=document.getElementById('chatTyping');
  if(t) t.style.display='block';
  setTimeout(()=>{if(t) t.style.display='none';addMsg(getBotReply(txt),'bot');},800);
}
function sendChat(){
  const inp=document.getElementById('chat-input');
  if(!inp) return;
  const txt=inp.value.trim();
  if(!txt)return;
  addMsg(txt,'user');
  inp.value='';
  const t=document.getElementById('chatTyping');
  if(t) t.style.display='block';
  setTimeout(()=>{if(t) t.style.display='none';addMsg(getBotReply(txt),'bot');},900);
}

// ── ANTHROPIC AI CHATBOT INTEGRATION HOOK ──

// Replace getBotReply with an API call for live AI responses:
// async function getAIReply(msg){ 
//   const res=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',
//     headers:{'Content-Type':'application/json','x-api-key':'YOUR_KEY','anthropic-version':'2023-06-01'},
//     body:JSON.stringify({model:'claude-sonnet-4-6',max_tokens:300,
//       system:'You are a helpful concierge for Manus Dei Yacht Charters in Cancún, México. Be brief and elegant.',
//       messages:[{role:'user',content:msg}]})});
//   const d=await res.json(); return d.content[0].text; }
/* ═══════════ LUXURY ENHANCEMENT ENGINE ═══════════ */
(function(){
'use strict';
var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var finePointer  = window.matchMedia('(pointer: fine)').matches;
var isMobile     = window.innerWidth < 768;
function currentLang(){ return (typeof lang !== 'undefined') ? lang : (document.documentElement.lang || 'en'); }
function T(en, es){ return currentLang() === 'es' ? es : en; }

/* ── 1. LENIS SMOOTH SCROLL + GSAP ── */
var lenis = null;
try {
  if (window.Lenis && !reduceMotion) {
    document.documentElement.classList.add('lenis-on');
    lenis = new Lenis({ lerp: 0.5, smoothWheel: true, wheelMultiplier: 1.15, syncTouch: true });
    if (window.gsap) {
      lenis.on('scroll', function(){ if (window.ScrollTrigger) ScrollTrigger.update(); });
      gsap.ticker.add(function(time){ lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      (function raf(t){ lenis.raf(t); requestAnimationFrame(raf); })(0);
    }
  }
} catch(e){ console.warn('Lenis unavailable', e); }
function scrollToTarget(el){
  if (lenis) lenis.scrollTo(el, { offset: -70, duration: 0.9 });
  else el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
}

/* ── 3. PAGE TRANSITIONS: ocean wipe + sailing yacht + blur-to-sharp ── */
var wipeBusy = false;
function oceanTransition(target){
  var wipe = document.getElementById('pageWipe');
  if (!wipe || reduceMotion || !window.gsap) { scrollToTarget(target); target.classList.add('blur-in'); return; }
  if (wipeBusy) return;
  wipeBusy = true;
  wipe.classList.add('run');
  var l1 = wipe.querySelector('.l1'), l2 = wipe.querySelector('.l2'), yacht = wipe.querySelector('.wipe-yacht');
  var tl = gsap.timeline({ onComplete: function(){ wipe.classList.remove('run'); wipeBusy = false; } });
  tl.set([l1,l2], { top: '100%' })
    .set(yacht, { left: -220, opacity: 0 })
    .to(l2, { top: '-12%', duration: .55, ease: 'power3.inOut' }, 0)
    .to(l1, { top: '-12%', duration: .55, ease: 'power3.inOut' }, .08)
    .to(yacht, { opacity: 1, duration: .2 }, .35)
    .to(yacht, { left: '105%', duration: 1.05, ease: 'power1.inOut' }, .35)
    .add(function(){
      if (lenis) lenis.scrollTo(target, { offset: -70, immediate: true });
      else target.scrollIntoView();
      target.classList.remove('blur-in'); void target.offsetWidth; target.classList.add('blur-in');
    }, .62)
    .to([l1,l2], { top: '-120%', duration: .6, ease: 'power3.inOut', stagger: .06 }, 1.15);
}
document.addEventListener('click', function(e){
  var a = e.target.closest('a[href^="#"]');
  if (!a) return;
  var id = a.getAttribute('href');
  if (id.length < 2) return;
  var target = document.querySelector(id);
  if (!target) return;
  e.preventDefault();
  if (typeof closeMenu === 'function') closeMenu();
  oceanTransition(target);
  if (history.replaceState) history.replaceState(null, '', id);
});

/* ── 4. GSAP SCROLL ANIMATIONS + PARALLAX ── */
try {
  if (window.gsap && window.ScrollTrigger && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);
    /* Single elements: fade + rise, once, on entering view */
    document.querySelectorAll('.lux-section .lux-head, .glass, .faq-item, .section-eyebrow, .section-title, .gold-rule, .contact-item, .tour-video').forEach(function(el){
      gsap.fromTo(el, { y: 34, opacity: 0, filter: 'blur(6px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: .7, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
    /* Grouped elements: fade-up with a light stagger so grids feel choreographed, not simultaneous */
    if (ScrollTrigger.batch) {
      ScrollTrigger.batch('.vessel-card, .gal-item, .bento-tile, .rail-card, .vid-card, .gal-featured, .pricing-card, .testi-card, .exp-item, .dest-item', {
        start: 'top 90%', once: true,
        onEnter: function(batch){
          gsap.fromTo(batch, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .65, ease: 'power3.out', stagger: .1 });
        }
      });
    }
    /* Parallax layers */
    var heroContent = document.querySelector('.hero-content');
    if (heroContent) gsap.to(heroContent, { yPercent: 26, opacity: .25, ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
    document.querySelectorAll('.palm-decor').forEach(function(p){
      gsap.to(p, { yPercent: -12, ease: 'none', scrollTrigger: { trigger: p.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    /* Booking timeline: line draws, dots light up */
    var fill = document.getElementById('tlFill');
    if (fill) gsap.to(fill, { scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: '#tlWrap', start: 'top 75%', end: 'bottom 55%', scrub: true } });
    document.querySelectorAll('.tl-step').forEach(function(step){
      ScrollTrigger.create({ trigger: step, start: 'top 70%',
        onEnter: function(){ step.classList.add('lit'); } });
      gsap.fromTo(step, { x: 34, opacity: 0 }, { x: 0, opacity: 1, duration: .65, ease: 'power3.out',
        scrollTrigger: { trigger: step, start: 'top 85%', once: true } });
    });
  } else {
    document.querySelectorAll('.tl-step').forEach(function(s){ s.classList.add('lit'); });
    var f = document.getElementById('tlFill'); if (f) f.style.transform = 'scaleY(1)';
  }
} catch(e){ console.warn('GSAP animations unavailable', e); }


/* ── 7. AMBIENT OCEAN AUDIO (Web Audio, muted by default) ── */
(function(){
  var btn = document.getElementById('audioToggle');
  if (!btn) return;
  var ctx = null, gain = null, playing = false;
  function build(){
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    var len = ctx.sampleRate * 4, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0), last = 0;
    for (var i = 0; i < len; i++) { var w = Math.random() * 2 - 1; last = (last + .02 * w) / 1.02; d[i] = last * 3.5; }
    var src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 480;
    gain = ctx.createGain(); gain.gain.value = 0;
    var lfo = ctx.createOscillator(); lfo.frequency.value = .09;
    var lfoGain = ctx.createGain(); lfoGain.gain.value = .05;
    lfo.connect(lfoGain); lfoGain.connect(gain.gain);
    src.connect(lp); lp.connect(gain); gain.connect(ctx.destination);
    src.start(); lfo.start();
  }
  btn.addEventListener('click', function(){
    try {
      if (!ctx) build();
      if (ctx.state === 'suspended') ctx.resume();
      playing = !playing;
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setTargetAtTime(playing ? .12 : 0, ctx.currentTime, .8);
      btn.classList.toggle('playing', playing);
      btn.setAttribute('aria-pressed', playing);
    } catch(e){ console.warn('Audio unavailable', e); }
  });
})();

/* ── 8. AMBIENT LIFE: clouds, click ripples ── */
(function(){
  if (reduceMotion) return;
  var hero = document.getElementById('hero');
  if (hero) for (var i = 0; i < 3; i++) {
    var c = document.createElement('div'); c.className = 'cloud';
    var w = 220 + Math.random() * 260;
    c.style.cssText = 'width:' + w + 'px;height:' + w * .32 + 'px;top:' + (8 + Math.random() * 28) + '%;left:-30%';
    hero.appendChild(c);
    if (window.gsap) gsap.to(c, { left: '115%', duration: 55 + i * 25, repeat: -1, ease: 'none', delay: i * 14 });
  }
  document.addEventListener('click', function(e){
    if (e.target.closest('button,a,input,select,textarea,#chat-widget')) return;
    var r = document.createElement('span'); r.className = 'ripple';
    r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px';
    document.body.appendChild(r);
    setTimeout(function(){ r.remove(); }, 950);
  });
})();

/* ── 9. LIVE WEATHER (Open-Meteo, graceful fallback) ── */
(function(){
  var el = function(id){ return document.getElementById(id); };
  if (!el('wxWind')) return;
  function fmt(t){ try { return new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); } catch(e){ return '—'; } }
  function fill(wind, wave, water, uv, rise, set, live){
    el('wxWind').textContent = wind; el('wxWave').textContent = wave;
    el('wxWater').textContent = water; el('wxUV').textContent = uv;
    el('wxSun').textContent = rise + ' / ' + set;
    el('wxUpdated').textContent = live ? T('Live · updated now', 'En vivo · actualizado ahora') : T('Typical conditions', 'Condiciones típicas');
    el('wxFlag').textContent = T('Calm seas expected — ideal charter conditions.', 'Mar en calma — condiciones ideales para navegar.');
  }
  var lat = 21.16, lon = -86.85;
  Promise.all([
    fetch('https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon + '&current=wind_speed_10m,uv_index&daily=sunrise,sunset&timezone=auto&forecast_days=1').then(function(r){ return r.json(); }),
    fetch('https://marine-api.open-meteo.com/v1/marine?latitude=' + lat + '&longitude=' + lon + '&current=wave_height,sea_surface_temperature').then(function(r){ return r.json(); })
  ]).then(function(res){
    var fc = res[0], ma = res[1];
    fill(
      Math.round(fc.current.wind_speed_10m * 0.54) + ' kts',
      (ma.current.wave_height != null ? ma.current.wave_height.toFixed(1) : '0.4') + ' m',
      (ma.current.sea_surface_temperature != null ? Math.round(ma.current.sea_surface_temperature) : 28) + '°C',
      fc.current.uv_index != null ? Math.round(fc.current.uv_index) : 9,
      fmt(fc.daily.sunrise[0]), fmt(fc.daily.sunset[0]), true
    );
  }).catch(function(){
    fill('9 kts', '0.4 m', '28°C', '10', '6:14 AM', '7:32 PM', false);
  });
})();

/* ── 10. AVAILABILITY CALENDAR ── */
(function(){
  var grid = document.getElementById('calGrid'), title = document.getElementById('calTitle');
  if (!grid) return;
  var vesselSel = document.getElementById('calVessel');
  var view = new Date(); view.setDate(1);
  var today = new Date(); today.setHours(0,0,0,0);
  function hash(s){ var h = 0; for (var i = 0; i < s.length; i++){ h = (h * 31 + s.charCodeAt(i)) >>> 0; } return h; }
  function isFree(vessel, y, m, d){ return (hash(vessel + '-' + y + '-' + m + '-' + d) % 10) > 2; } /* ~70% open */
  function monthName(m){
    var en = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    var es = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
    return T(en[m], es[m]);
  }
  function render(){
    var y = view.getFullYear(), m = view.getMonth(), vessel = vesselSel.value;
    title.textContent = monthName(m) + ' ' + y;
    grid.innerHTML = '';
    var dows = T('S,M,T,W,T,F,S', 'D,L,M,M,J,V,S').split(',');
    dows.forEach(function(d){ var c = document.createElement('div'); c.className = 'cal-dow'; c.textContent = d; grid.appendChild(c); });
    var first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
    for (var i = 0; i < first; i++){ var e = document.createElement('div'); e.className = 'cal-cell empty'; grid.appendChild(e); }
    for (var d = 1; d <= days; d++){
      var cell = document.createElement('div'); cell.className = 'cal-cell'; cell.textContent = d;
      var dt = new Date(y, m, d);
      if (dt < today) cell.classList.add('past');
      else if (isFree(vessel, y, m, d)) {
        cell.classList.add('free');
        (function(dt){
          cell.addEventListener('click', function(){
            grid.querySelectorAll('.selected').forEach(function(s){ s.classList.remove('selected'); });
            this.classList.add('selected');
            var f = document.getElementById('fdate');
            if (f) f.value = dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
            var fv = document.getElementById('fvessel');
            if (fv) { for (var o = 0; o < fv.options.length; o++) if (fv.options[o].text.indexOf(vessel) !== -1) { fv.selectedIndex = o; break; } }
            window.luxTrip = window.luxTrip || {};
            window.luxTrip.date = f ? f.value : '';
            window.luxTrip.vessel = vessel;
            var p = document.getElementById('planner');
            if (p) setTimeout(function(){ oceanTransition(p); }, 350);
          });
        })(dt);
      } else cell.classList.add('taken');
      grid.appendChild(cell);
    }
  }
  document.getElementById('calPrev').addEventListener('click', function(){ view.setMonth(view.getMonth() - 1); render(); });
  document.getElementById('calNext').addEventListener('click', function(){ view.setMonth(view.getMonth() + 1); render(); });
  vesselSel.addEventListener('change', render);
  var lb = document.getElementById('langToggle');
  if (lb) lb.addEventListener('click', function(){ setTimeout(render, 30); });
  render();
})();

/* ── 11. 360° TOUR: draggable panorama ── */
(function(){
  var viewEl = document.getElementById('tourView');
  if (!viewEl) return;
  var pos = 0, auto = true, dragging = false, sx = 0, start = 0;
  document.querySelectorAll('.tour-tab').forEach(function(tab){
    tab.addEventListener('click', function(){
      document.querySelectorAll('.tour-tab').forEach(function(t){ t.classList.remove('active'); });
      tab.classList.add('active');
      viewEl.style.backgroundImage = "url('" + tab.getAttribute('data-pano') + "')";
      pos = 0; viewEl.style.backgroundPositionX = '0px';
    });
  });
  function onDown(x){ dragging = true; auto = false; sx = x; start = pos; viewEl.classList.add('dragging'); }
  function onMove(x){ if (!dragging) return; pos = start + (x - sx); viewEl.style.backgroundPositionX = pos + 'px'; }
  function onUp(){ dragging = false; viewEl.classList.remove('dragging'); setTimeout(function(){ auto = true; }, 4000); }
  viewEl.addEventListener('mousedown', function(e){ onDown(e.clientX); e.preventDefault(); });
  window.addEventListener('mousemove', function(e){ onMove(e.clientX); }, { passive: true });
  window.addEventListener('mouseup', onUp);
  viewEl.addEventListener('touchstart', function(e){ onDown(e.touches[0].clientX); }, { passive: true });
  viewEl.addEventListener('touchmove', function(e){ onMove(e.touches[0].clientX); }, { passive: true });
  viewEl.addEventListener('touchend', onUp);
  /* Perf fix: only run the pan loop while the tour is actually on screen.
     Previously this requestAnimationFrame loop ran forever, even when the
     section was scrolled far away or never viewed — constant CPU/battery drain. */
  var tourVisible = false;
  var panRunning = false;
  function pan(){
    if (!tourVisible) { panRunning = false; return; }
    if (auto && !dragging) { pos -= .35; viewEl.style.backgroundPositionX = pos + 'px'; }
    requestAnimationFrame(pan);
  }
  function startPan(){
    if (panRunning || reduceMotion) return;
    panRunning = true;
    requestAnimationFrame(pan);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function(entries){
      tourVisible = entries[0].isIntersecting;
      if (tourVisible) startPan();
    }, { threshold: 0.05 }).observe(viewEl);
  } else if (!reduceMotion) {
    tourVisible = true;
    startPan();
  }
})();

/* ── 12. LUXURY GALLERY ENGINE ── */
(function(){
  /* -- Unified lightbox across featured, bento, rail & masonry -- */
  var lb = document.getElementById('lightbox');
  if (lb) {
    var img = document.getElementById('lbImg'),
        cap = document.getElementById('lbCap'),
        count = document.getElementById('lbCount'),
        figure = lb.querySelector('.lb-figure');
    var items = Array.prototype.slice.call(document.querySelectorAll('#gallery .lb-item'));
    var idx = 0;
    function capFor(el){ return el.getAttribute('data-cap-' + currentLang()) || el.getAttribute('data-cap-en') || ''; }
    function preload(i){ if (items[i]) { var p = new Image(); p.src = items[i].getAttribute('data-full'); } }
    function show(i, instant){
      idx = (i + items.length) % items.length;
      var el = items[idx];
      var src = el.getAttribute('data-full');
      var render = function(){
        img.src = src;
        cap.textContent = capFor(el);
        count.textContent = (idx + 1) + ' / ' + items.length;
        lb.classList.remove('switching');
      };
      if (instant) { render(); }
      else { lb.classList.add('switching'); setTimeout(render, 220); }
      preload(idx + 1); preload(idx - 1);
    }
    function open(i){ show(i, true); lb.classList.add('open'); document.body.style.overflow = 'hidden'; }
    function close(){ lb.classList.remove('open'); document.body.style.overflow = ''; setTimeout(function(){ img.src = ''; }, 500); }
    items.forEach(function(el, i){ el.addEventListener('click', function(){ open(i); }); });
    lb.querySelector('.lb-prev').addEventListener('click', function(e){ e.stopPropagation(); show(idx - 1); });
    lb.querySelector('.lb-next').addEventListener('click', function(e){ e.stopPropagation(); show(idx + 1); });
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.addEventListener('click', function(e){ if (e.target === lb || e.target === figure) close(); });
    document.addEventListener('keydown', function(e){
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(idx - 1);
      else if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  /* -- Destination rail: drag-to-scroll on pointer devices -- */
  var rail = document.getElementById('galRail');
  if (rail) {
    var down = false, startX = 0, startScroll = 0, moved = 0;
    rail.addEventListener('mousedown', function(e){ down = true; moved = 0; startX = e.pageX; startScroll = rail.scrollLeft; rail.classList.add('dragging'); });
    window.addEventListener('mousemove', function(e){ if (!down) return; var dx = e.pageX - startX; moved = Math.abs(dx); rail.scrollLeft = startScroll - dx; });
    window.addEventListener('mouseup', function(){ down = false; rail.classList.remove('dragging'); });
    /* Prevent a drag from also firing a lightbox click */
    rail.querySelectorAll('.rail-card').forEach(function(c){
      c.addEventListener('click', function(e){ if (moved > 6) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
    });
  }

  /* -- Cinematic video gallery: hover preview + click to play fullscreen -- */
  var player = document.getElementById('vidPlayer');
  var vpVideo = document.getElementById('vpVideo');
  document.querySelectorAll('.vid-card').forEach(function(card){
    var src = card.getAttribute('data-src');
    var vid = null;
    if (finePointer && !reduceMotion) {
      card.addEventListener('mouseenter', function(){
        if (!vid) {
          vid = document.createElement('video');
          vid.muted = true; vid.loop = true; vid.playsInline = true; vid.preload = 'auto';
          vid.src = src;
          card.insertBefore(vid, card.querySelector('.vid-play'));
        }
        card.classList.add('playing');
        vid.play().catch(function(){});
      });
      card.addEventListener('mouseleave', function(){
        card.classList.remove('playing');
        if (vid) { vid.pause(); }
      });
    }
    card.addEventListener('click', function(){
      if (!player || !vpVideo) return;
      vpVideo.src = src;
      player.classList.add('open');
      document.body.style.overflow = 'hidden';
      vpVideo.play().catch(function(){});
    });
  });
  if (player && vpVideo) {
    function closePlayer(){ player.classList.remove('open'); document.body.style.overflow = ''; vpVideo.pause(); setTimeout(function(){ vpVideo.removeAttribute('src'); vpVideo.load(); }, 400); }
    player.querySelector('.vp-close').addEventListener('click', closePlayer);
    player.addEventListener('click', function(e){ if (e.target === player) closePlayer(); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && player.classList.contains('open')) closePlayer(); });
  }
})();

/* ── 13. FAQ ACCORDION ── */
document.querySelectorAll('.faq-q').forEach(function(q){
  q.addEventListener('click', function(){
    var item = q.parentElement, a = item.querySelector('.faq-a'), open = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(function(o){
      o.classList.remove('open'); o.querySelector('.faq-a').style.maxHeight = '0';
    });
    if (!open) { item.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; }
  });
});

/* ── 14. AI TRIP PLANNER ── */
(function(){
  var qEl = document.getElementById('tpQ'), optsEl = document.getElementById('tpOpts');
  if (!qEl) return;
  var flow = document.getElementById('tpFlow'), result = document.getElementById('tpResult');
  var bars = document.querySelectorAll('#tpProgress i');
  var answers = {}, step = 0;
  var QUESTIONS = [
    { key: 'guests',   q: ['How many guests are sailing?', '¿Cuántos invitados navegarán?'],
      opts: [['1–6','1–6'],['7–10','7–10'],['11–14','11–14'],['15–18','15–18']] },
    { key: 'budget',   q: ['What is your budget range (USD)?', '¿Cuál es su rango de presupuesto (USD)?'],
      opts: [['Under $2,500','Menos de $2,500'],['$2,500–$5,000','$2,500–$5,000'],['$5,000–$8,000','$5,000–$8,000'],['$8,000+','$8,000+']] },
    { key: 'occasion', q: ['What is the occasion?', '¿Cuál es la ocasión?'],
      opts: [['Celebration','Celebración'],['Romance','Romance'],['Family Day','Día Familiar'],['Fishing / Adventure','Pesca / Aventura']] },
    { key: 'duration', q: ['How long would you like to sail?', '¿Cuánto tiempo desea navegar?'],
      opts: [['Half Day (4h)','Medio Día (4h)'],['Full Day (8h)','Día Completo (8h)'],['Sunset (3h)','Atardecer (3h)'],['Overnight','Nocturno']] }
  ];
  function renderStep(){
    var s = QUESTIONS[step];
    qEl.textContent = T(s.q[0], s.q[1]);
    optsEl.innerHTML = '';
    s.opts.forEach(function(o, i){
      var b = document.createElement('button');
      b.className = 'tp-opt'; b.textContent = T(o[0], o[1]);
      b.addEventListener('click', function(){
        answers[s.key] = i;
        bars[step].classList.add('done');
        step++;
        if (step < QUESTIONS.length) renderStep(); else showResult();
      });
      optsEl.appendChild(b);
    });
  }
  function showResult(){
    var g = answers.guests, b = answers.budget, o = answers.occasion, d = answers.duration;
    var yacht, base;
    if (o === 3)      { yacht = 'Cielo Azul — Sport Fishing 38 ft';        base = 1400; }
    else if (g >= 3 || b >= 3 || d === 3) { yacht = 'Divina Gracia — Expedition Yacht 68 ft'; base = 4800; }
    else if (g === 2 || (o === 2 && b <= 1)) { yacht = 'Mar de Dios — Sailing Catamaran 45 ft'; base = 1900; }
    else              { yacht = 'Estrella del Mar — Motor Yacht 52 ft';    base = 2400; }
    var durMult = [1, 1.6, 0.85, 2.6][d];
    var est = Math.round(base * durMult / 100) * 100;
    var routes = {
      en: ['Isla Mujeres north shore & Playa Norte', 'Punta Nizuc reef & hidden sandbar', 'Isla Mujeres full circumnavigation', 'Deep-sea grounds off Isla Contoy'],
      es: ['Costa norte de Isla Mujeres y Playa Norte', 'Arrecife Punta Nizuc y banco de arena escondido', 'Circunnavegación completa de Isla Mujeres', 'Aguas profundas frente a Isla Contoy']
    };
    var routeIdx = o === 3 ? 3 : (d === 1 || d === 3 ? 2 : (o === 2 ? 1 : 0));
    var acts = {
      en: ['Snorkeling, paddleboards & open bar', 'Champagne sunset, private chef canapés', 'Snorkeling, beach stop & family water toys', 'Trolling & bottom fishing with pro crew'],
      es: ['Snorkel, paddleboards y barra libre', 'Atardecer con champaña y canapés de chef privado', 'Snorkel, parada en playa y juguetes acuáticos', 'Pesca al curricán y de fondo con tripulación experta']
    };
    var actIdx = o === 3 ? 3 : (o === 2 ? 1 : (o === 1 ? 0 : 2));
    document.getElementById('tpYacht').textContent = yacht;
    document.getElementById('tpRoute').textContent = T(routes.en[routeIdx], routes.es[routeIdx]);
    document.getElementById('tpActs').textContent = T(acts.en[actIdx], acts.es[actIdx]);
    document.getElementById('tpCost').textContent = '≈ $' + est.toLocaleString() + ' USD';
    flow.style.display = 'none';
    result.classList.add('show');
    feedQuote(yacht, T(routes.en[routeIdx], routes.es[routeIdx]), T(acts.en[actIdx], acts.es[actIdx]), est);
  }
  function feedQuote(yacht, route, acts, est){
    var g = answers.guests, b = answers.budget, o = answers.occasion, d = answers.duration;
    /* vessel — the planner's recommendation */
    var yachtName = yacht.split('\u2014')[0].trim();
    var fv = document.getElementById('fvessel');
    if (fv) for (var i = 0; i < fv.options.length; i++) if (fv.options[i].text.indexOf(yachtName) !== -1) { fv.selectedIndex = i; break; }
    /* charter type from duration answer */
    var ft = document.getElementById('ftype');
    if (ft && ft.options.length > 4) ft.selectedIndex = [1, 2, 3, 4][d];
    /* guest count */
    var fg = document.getElementById('fguests');
    if (fg) fg.value = [6, 10, 14, 18][g];
    /* date from the availability calendar, if one was chosen */
    var fd = document.getElementById('fdate');
    if (fd && !fd.value && window.luxTrip && window.luxTrip.date) fd.value = window.luxTrip.date;
    /* full summary into special requests */
    var occ = T(QUESTIONS[2].opts[o][0], QUESTIONS[2].opts[o][1]);
    var bud = T(QUESTIONS[1].opts[b][0], QUESTIONS[1].opts[b][1]);
    var dur = T(QUESTIONS[3].opts[d][0], QUESTIONS[3].opts[d][1]);
    var fn = document.getElementById('fnotes');
    if (fn) fn.value = T('AI Trip Planner summary', 'Resumen del Planificador IA') + ':\n' +
      T('Occasion', 'Ocasi\u00f3n') + ': ' + occ + '\n' +
      T('Budget', 'Presupuesto') + ': ' + bud + '\n' +
      T('Duration', 'Duraci\u00f3n') + ': ' + dur + '\n' +
      T('Recommended yacht', 'Yate recomendado') + ': ' + yacht + '\n' +
      T('Route', 'Ruta') + ': ' + route + '\n' +
      T('Activities', 'Actividades') + ': ' + acts + '\n' +
      T('Estimated cost', 'Costo estimado') + ': \u2248 $' + est.toLocaleString() + ' USD' +
      (window.luxTrip && window.luxTrip.vessel && window.luxTrip.vessel.indexOf(yachtName) === -1
        ? '\n' + T('Originally browsed availability for', 'Disponibilidad consultada originalmente para') + ': ' + window.luxTrip.vessel : '');
  }
  document.getElementById('tpRestart').addEventListener('click', function(){
    answers = {}; step = 0;
    bars.forEach(function(bar){ bar.classList.remove('done'); });
    result.classList.remove('show');
    flow.style.display = '';
    renderStep();
  });
  document.getElementById('tpBook').addEventListener('click', function(){
    var q = document.getElementById('quote');
    if (q) oceanTransition(q);
  });
  var lb2 = document.getElementById('langToggle');
  if (lb2) lb2.addEventListener('click', function(){ setTimeout(function(){ if (!result.classList.contains('show')) renderStep(); }, 30); });
  renderStep();
})();

/* ── 15. DIGITAL CONCIERGE AFTER BOOKING ── */
(function(){
  var banner = document.getElementById('success-banner'), card = document.getElementById('conciergeCard');
  if (!banner || !card) return;
  new MutationObserver(function(){
    if (banner.style.display !== 'none') {
      card.classList.add('show');
      setTimeout(function(){
        var msgs = document.getElementById('chatMsgs'), panel = document.getElementById('chat-panel');
        if (msgs) {
          var m = document.createElement('div'); m.className = 'chat-msg bot';
          m.textContent = T(
            'Your charter request is in. I am now your dedicated digital concierge — ask me anything about your upcoming voyage, catering, or meeting point.',
            'Su solicitud de charter fue recibida. Ahora soy su concierge digital dedicado — pregúnteme lo que desee sobre su travesía, el catering o el punto de encuentro.');
          msgs.appendChild(m);
        }
        if (panel && !panel.classList.contains('open') && typeof toggleChat === 'function') toggleChat();
      }, 1600);
    }
  }).observe(banner, { attributes: true, attributeFilter: ['style'] });
})();

/* ── 16. PROFESSIONAL THANK-YOU (takes over submission from the Formspree SDK) ── */
(function(){
  var form = document.getElementById('charterForm');
  if (!form) return;
  function showThanks(){
    if (document.getElementById('luxThanks')) return;
    var d = document.createElement('div');
    d.id = 'luxThanks';
    d.className = 'glass';
    d.setAttribute('role', 'status');
    d.innerHTML =
      '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
        '<circle cx="32" cy="32" r="30" stroke="#C9A96E" stroke-width="1.4"/>' +
        '<path d="M20 33.5 28.5 42 45 24" stroke="#E8D4A8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>' +
      '<h3>' + T('Thank You — Your Request Has Been Received',
                 'Gracias — Hemos Recibido su Solicitud') + '</h3>' +
      '<p>' + T('We are sincerely grateful for the trust you have placed in Manus Dei. A member of our charter team is already reviewing your request and will contact you personally within 24 hours to begin designing your perfect voyage.',
                'Agradecemos sinceramente la confianza que ha depositado en Manus Dei. Un miembro de nuestro equipo ya está revisando su solicitud y le contactará personalmente dentro de las próximas 24 horas para comenzar a diseñar su travesía perfecta.') + '</p>' +
      '<p class="lt-sign">' + T('Until then, the sea awaits.', 'Hasta entonces, el mar le espera.') + '</p>';
    form.style.display = 'none';
    form.parentNode.insertBefore(d, form);
    var card = document.getElementById('conciergeCard');
    if (card) card.classList.add('show');
    /* trigger the digital-concierge chat follow-up (section 15 observes this) */
    var b = document.getElementById('success-banner');
    if (b) b.style.display = 'block';
    d.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  /* Capture-phase listener runs BEFORE the Formspree SDK's own handler */
  form.addEventListener('submit', function(e){
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!form.reportValidity()) return;
    var btn = document.getElementById('submitQuote') || form.querySelector('[type="submit"]');
    var prevTxt = btn ? btn.textContent : '';
    function busy(on){ if (btn) { btn.disabled = on; btn.style.opacity = on ? '.6' : ''; btn.textContent = on ? T('Sending…', 'Enviando…') : prevTxt; } }
    busy(true);
    var errEl = document.getElementById('luxFormErr');
    if (errEl) errEl.remove();
    function fail(msgTxt){
      busy(false);
      var msg = document.createElement('div');
      msg.id = 'luxFormErr';
      msg.style.cssText = 'margin-top:16px;padding:14px 18px;border:1px solid rgba(240,149,149,.4);color:#F09595;font-size:.82rem;letter-spacing:.03em;border-radius:8px';
      msg.textContent = msgTxt;
      form.appendChild(msg);
    }
    function send(payload){
      fetch('https://formspree.io/f/mzdleyzy', {
        method: 'POST',
        body: payload,
        headers: { 'Accept': 'application/json' }
      }).then(function(r){
        if (r.ok) { showThanks(); }
        else { throw new Error('HTTP ' + r.status); }
      }).catch(function(){
        fail(T('We could not send your request just now. Please try again, or reach us directly via WhatsApp or email below.',
               'No pudimos enviar su solicitud en este momento. Inténtelo de nuevo o contáctenos directamente por WhatsApp o correo.'));
      });
    }
    var payload = new FormData(form);
    /* Booking Request System: no payment is ever processed here. Send the request straight through. */
    send(payload);
  }, true);
  /* Fallback: if the SDK still manages to swap the form, replace its bare message with ours */
  new MutationObserver(function(){
    var submitted = !form.querySelector('input,select,textarea')
      || form.style.display === 'none'
      || form.getAttribute('aria-hidden') === 'true';
    if (submitted) showThanks();
  }).observe(form, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['style', 'aria-hidden'] });
})();

/* ── 17. CONTINUOUS OCEAN — ONE fixed video, ONE source, for the whole voyage ── */
(function(){
  var v = document.getElementById('ocean-vid');
  var loader = document.getElementById('heroLoader');
  /* Retire the branded loader cleanly whether or not the video ever plays */
  var dismissed = false;
  function dismissLoader(){
    if (dismissed || !loader) return;
    dismissed = true;
    loader.classList.add('done');
    setTimeout(function(){ if (loader && loader.parentNode) loader.parentNode.removeChild(loader); }, 1000);
  }

  /* Reduced-motion (or no video element): keep the calm branded navy, no moving water, no loader lingering */
  if (!v || reduceMotion) { dismissLoader(); return; }

  /* THE single Caribbean aerial clip. One source only — nothing else is ever attached,
     so the browser has exactly one thing to load and can never flash a previous clip. */
  var SOURCE = 'https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4';

  var loaded = false;
  function load(){
    if (loaded) return; loaded = true;
    var s = document.createElement('source');
    s.src = SOURCE; s.type = 'video/mp4';
    v.appendChild(s);
    /* Fade the video in and dismiss the loader only once real frames are playing */
    v.addEventListener('playing', function(){ v.classList.add('on'); dismissLoader(); }, { once:true });
    /* Safety net: if it can play through but the event is missed, still reveal it */
    v.addEventListener('canplay', function(){ v.play().catch(function(){}); }, { once:true });
    v.load();
    v.play().catch(function(){});
  }
  /* Bring the one ocean in right after first paint — behind the hero and every section alike */
  requestAnimationFrame(load);

  /* Never let the branded loader outstay its welcome: reveal whatever we have after 3.5s max */
  setTimeout(function(){ v.classList.add('on'); dismissLoader(); }, 3500);

  /* Pause the ocean while the tab is hidden — saves battery/CPU, resumes seamlessly */
  document.addEventListener('visibilitychange', function(){
    if (!loaded) return;
    if (document.hidden) v.pause(); else v.play().catch(function(){});
  });
  /* Warm the water into sunset for the final stretch of the page */
  var contact = document.getElementById('contact');
  if (contact && 'IntersectionObserver' in window) {
    new IntersectionObserver(function(en){
      document.body.classList.toggle('sunset', en[0].isIntersecting);
    }, { threshold: 0, rootMargin: '0px 0px -30% 0px' }).observe(contact);
  }
})();

})();

