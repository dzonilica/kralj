// LOADER
const loader = document.getElementById('loader');
const dismiss = () => loader && loader.classList.add('gone');
window.addEventListener('load', () => setTimeout(dismiss, 5300));
setTimeout(dismiss, 6800);

// NAV scroll state
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
}, {passive:true});

// REVEAL on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, {threshold:0.12});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// WEEK toggle (program nedelje)
const weeks = {
  ova: {
    feature: {day:'SUB', num:'23', mon:'Maj', title:'Night of <em>Kings</em>', sub:'Glavni klupski event nedelje. Dvojni DJ set, kompletna bina, baršun stolovi sa pogledom na podijum.', lineup:'DJ MARKO · GUEST: ANJA Đ.', meta:'Subota · 23:00'},
    list: [
      {d:'Sre',n:'20',m:'Maj',name:'Industry <em>Night</em>',tags:['Open Bar 22h','Hospitality']},
      {d:'Čet',n:'21',m:'Maj',name:'Trap &amp; <em>Soul</em>',tags:['DJ Vuk Stojanović','23:00']},
      {d:'Pet',n:'22',m:'Maj',name:'Latino <em>Royale</em>',tags:['Live perkusije','Reggaeton · Salsa']},
      {d:'Ned',n:'24',m:'Maj',name:'Acoustic <em>Throne</em>',tags:['Live bend','21:00 — 01:00']},
    ]
  },
  sledeca: {
    feature: {day:'SUB', num:'30', mon:'Maj', title:'Crown <em>Anniversary</em>', sub:'Specijalna noć — gostujući DJ iz Beograda, kompletan B2B set, posebna karta koktela.', lineup:'DJ FILIP M. B2B DAREKS', meta:'Subota · 23:30'},
    list: [
      {d:'Sre',n:'27',m:'Maj',name:"Lady's <em>Crown</em>",tags:['Welcome drink','DJ Set']},
      {d:'Čet',n:'28',m:'Maj',name:'Deep <em>House</em>',tags:['DJ Aleksa','22:30']},
      {d:'Pet',n:'29',m:'Maj',name:'90s <em>Royale</em>',tags:['Throwback Night','Disco']},
      {d:'Ned',n:'31',m:'Maj',name:'Lounge <em>Sundays</em>',tags:['Bossa & Soul','20:00 — 00:00']},
    ]
  }
};
document.querySelectorAll('.week-toggle button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.week-toggle button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const wk = weeks[btn.dataset.week];
    const f = wk.feature;
    document.querySelector('.feat-badge .day').textContent = f.day;
    document.querySelector('.feat-badge .num').textContent = f.num;
    document.querySelector('.feat-badge .mon').textContent = f.mon;
    document.querySelector('.feat-title').innerHTML = f.title;
    document.querySelector('.feat-sub').textContent = f.sub;
    document.querySelector('.feat-lineup .names').textContent = f.lineup;
    document.querySelectorAll('.feat-meta span')[0].textContent = f.meta;
    const list = document.getElementById('party-list');
    list.innerHTML = wk.list.map(e => `
      <a href="#rezervacije" class="party-card reveal in">
        <div class="pc-date"><div class="d">${e.d}</div><div class="n">${e.n}</div><div class="m">${e.m}</div></div>
        <div class="pc-body"><div class="name">${e.name}</div>
          <div class="tags">${e.tags.map(t=>`<span><span class="dt"></span>${t}</span>`).join('')}</div></div>
        <div class="pc-arrow">→</div>
      </a>
    `).join('');
  });
});

// REEL mute toggle — only one plays sound at a time
const mutedIcon = `<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M16 9l4 6M20 9l-4 6"/>`;
const soundIcon = `<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M16 8a5 5 0 0 1 0 8"/><path d="M19 5a9 9 0 0 1 0 14"/>`;
document.querySelectorAll('.reel').forEach(reel => {
  const video = reel.querySelector('video');
  const btn = reel.querySelector('.reel-mute');
  if (!btn) return;
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    document.querySelectorAll('.reel video').forEach(v => { if (v !== video) v.muted = true; });
    document.querySelectorAll('.reel-mute svg').forEach(s => s.innerHTML = mutedIcon);
    video.muted = !video.muted;
    btn.querySelector('svg').innerHTML = video.muted ? mutedIcon : soundIcon;
  });
});

// Smooth anchor scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length > 1) {
      const t = document.querySelector(id);
      if (t) {
        e.preventDefault();
        const y = t.getBoundingClientRect().top + window.scrollY - 16;
        window.scrollTo({top:y, behavior:'smooth'});
      }
    }
  });
});
