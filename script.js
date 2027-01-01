/* ─── IMAGES ABSENTES, SURVOL ─── (remplace les anciens attributs on… de la page) */
document.querySelectorAll('[data-secours]').forEach(i => {
  const agir = () => {
    const v = i.dataset.secours; i.removeAttribute('data-secours');
    if (v === 'cacher') i.style.display = 'none';
    else if (v.endsWith('.jpg')) i.src = v;
    else i.style.background = `linear-gradient(135deg,${v})`;
  };
  i.addEventListener('error', agir, { once: true });
  if (i.complete && !i.naturalWidth && i.getAttribute('loading') !== 'lazy') agir();
});
document.querySelectorAll('[data-survol]').forEach(b => {
  const avant = b.style.background;
  b.addEventListener('mouseenter', () => { b.style.background = b.dataset.survol; });
  b.addEventListener('mouseleave', () => { b.style.background = avant; });
});

/* ─── LOADER ─── */
window.addEventListener('load', () => {
  const bar = document.getElementById('loader-bar');
  const loader = document.getElementById('loader');
  bar.style.width = '100%';
  setTimeout(() => {
    loader.classList.add('hidden');
    // Trigger initial reveals after load
    document.querySelectorAll('.reveal').forEach(el => {
      if (isInViewport(el)) el.classList.add('visible');
    });
  }, 1400);
});

/* ─── CUSTOM CURSOR ─── */
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX - 10 + 'px';
  cursor.style.top = e.clientY - 10 + 'px';
});
document.querySelectorAll('a, button, .project-card, .step-item, .tool-item').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('expanded'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('expanded'));
});

/* ─── CARTES QUI RÉAGISSENT À LA SOURIS ─── */
if (matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.project-card').forEach(c => {
    const img = c.querySelector('img');
    c.classList.add('bouge');
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--lx', x * 100 + '%'); c.style.setProperty('--ly', y * 100 + '%');
      if (img) img.style.translate = `${(0.5 - x) * 5}% ${(0.5 - y) * 5}%`;
    });
    c.addEventListener('pointerleave', () => { if (img) img.style.translate = ''; });
  });
}

/* ─── SCROLL REVEAL ─── */
function isInViewport(el) {
  const rect = el.getBoundingClientRect();
  return rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
}
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ─── NAVBAR ─── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* ─── ACTIVE NAV LINK + MOBILE MENU ACTIVE ─── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const mobileItems = document.querySelectorAll('.mobile-menu-item');

function updateActiveNav() {
  let current = 'hero';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 140) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--gold)' : '';
  });
  mobileItems.forEach(item => {
    item.classList.toggle('active-section', item.getAttribute('data-section') === current);
  });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

/* ─── HAMBURGER / FULLSCREEN MENU ─── */
const hamburger   = document.getElementById('hamburger');
const mobileMenu  = document.getElementById('mobileMenu');

function openMenu() {
  hamburger.classList.add('open');
  mobileMenu.classList.add('open');
  mobileMenu.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  mobileMenu.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
});

// Close on link click
mobileItems.forEach(item => {
  item.addEventListener('click', () => {
    closeMenu();
  });
});

// Close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMenu();
});

/* ─── FIGMA MODAL ─── */
(function(){
  const modal  = document.getElementById('figmaModal');
  const frame  = document.getElementById('figmaFrame');
  const close  = document.getElementById('figmaClose');
  if(!modal) return;

  function openModal() {
    // Lazy-load the iframe only when opened
    if (!frame.src || frame.src === window.location.href) {
      frame.src = frame.getAttribute('data-src');
    }
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  close.addEventListener('click', closeModal);
  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  // Bouton de la carte
  document.querySelectorAll('[data-ouvre="figmaModal"]').forEach(btn => {
    btn.addEventListener('click', e => { e.stopPropagation(); openModal(); });
  });
})();

/* ─── TESTIMONIALS CAROUSEL ─── */
(function(){
  const track   = document.getElementById('testiTrack');
  const prev    = document.getElementById('testiPrev');
  const next    = document.getElementById('testiNext');
  const dotsWrap= document.getElementById('testiDots');
  if(!track) return;

  const cards   = Array.from(track.children);
  const visible = () => window.innerWidth <= 900 ? 1 : 2;
  let current   = 0;

  function totalPages(){ return Math.ceil(cards.length / visible()); }

  function buildDots(){
    dotsWrap.innerHTML = '';
    for(let i=0;i<totalPages();i++){
      const d = document.createElement('button');
      d.className = 'testi-dot' + (i===current?' active':'');
      d.addEventListener('click', ()=>{ current=i; render(); });
      dotsWrap.appendChild(d);
    }
  }

  function render(){
    const v = visible();
    const cardWidth = track.parentElement.offsetWidth;
    const gap = 24;
    const step = (cardWidth / v) + (v===1?0:gap/2);
    track.style.transform = `translateX(-${current * (cardWidth + gap)}px)`;
    dotsWrap.querySelectorAll('.testi-dot').forEach((d,i)=>{
      d.classList.toggle('active', i===current);
    });
  }

  prev.addEventListener('click', ()=>{ current = Math.max(0, current-1); render(); });
  next.addEventListener('click', ()=>{ current = Math.min(totalPages()-1, current+1); render(); });
  window.addEventListener('resize', ()=>{ current=0; buildDots(); render(); });

  buildDots();
  render();

  // Touch/swipe support
  let startX = 0;
  track.addEventListener('touchstart', e=>{ startX = e.touches[0].clientX; }, {passive:true});
  track.addEventListener('touchend', e=>{
    const diff = startX - e.changedTouches[0].clientX;
    if(Math.abs(diff)>50){
      if(diff>0) next.click(); else prev.click();
    }
  });
})();

/* ─── CONTACT FORM SUBMIT SIMULATION ─── */
document.querySelector('.btn-submit').addEventListener('click', function() {
  // Ouvre un e-mail prêt à envoyer : le message part vraiment, sans passer par un service tiers.
  const f = this.closest('.contact-form');
  const [nom, email, sujet] = [...f.querySelectorAll('input')].map(i => i.value.trim());
  const message = f.querySelector('textarea').value.trim();
  if (!message) { f.querySelector('textarea').focus(); return; }
  const corps = message + '\n\n' + [nom, email].filter(Boolean).join('\n');
  window.location.href = 'mailto:eng.joseph.h.kamal@gmail.com?subject=' + encodeURIComponent(sujet || 'Contact depuis le portfolio') + '&body=' + encodeURIComponent(corps);
  this.textContent = 'Votre messagerie s\'ouvre…';
  setTimeout(() => { this.textContent = 'Envoyer le message →'; }, 4000);
});
