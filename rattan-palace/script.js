const $=(s,r=document)=>[...r.querySelectorAll(s)];
/* apparition au défilement */
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  $('.reveal').forEach(e=>io.observe(e));
}else $('.reveal').forEach(e=>e.classList.add('visible'));
/* curseur du portfolio */
const cur=document.getElementById('cursor');
addEventListener('mousemove',e=>{cur.style.left=e.clientX-10+'px';cur.style.top=e.clientY-10+'px'});
$('a,button').forEach(el=>{el.addEventListener('mouseenter',()=>cur.classList.add('expanded'));el.addEventListener('mouseleave',()=>cur.classList.remove('expanded'))});
/* anatomie du logo */
const ana=document.getElementById('anatomie'),parts=$('.part');
const montre=p=>{if(p)ana.dataset.on=p;else delete ana.dataset.on;parts.forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===p))};
let fixe=null;
parts.forEach(b=>{b.addEventListener('click',()=>{fixe=fixe===b.dataset.p?null:b.dataset.p;montre(fixe)});
  b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')montre(b.dataset.p)});
  b.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')montre(fixe)})});
/* copie des couleurs */
const aide=document.getElementById('aide');
$('[data-hex]').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.hex);aide.textContent=b.dataset.hex+' copié.'}catch{aide.textContent='Code couleur : '+b.dataset.hex}}));
/* lumière sur le motif */
const mo=document.getElementById('motif');
mo.addEventListener('pointermove',e=>{const r=mo.getBoundingClientRect();mo.style.setProperty('--x',e.clientX-r.left+'px');mo.style.setProperty('--y',e.clientY-r.top+'px')});
/* les cartes suivent la souris */
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches)$('.cartes img').forEach(c=>{
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.transitionDuration='.12s';c.style.transform=`perspective(900px) rotateX(${(.5-(e.clientY-r.top)/r.height)*16}deg) rotateY(${((e.clientX-r.left)/r.width-.5)*20}deg) scale(1.03)`});
  c.addEventListener('pointerleave',()=>{c.style.transitionDuration='';c.style.transform=''})});
