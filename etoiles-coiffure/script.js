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

/* les étoiles bougent quand on passe dessus */
{const p=document.getElementById('vent'),f=$('.fil',p);const souffle=()=>f.forEach((e,i)=>{if(e.classList.contains('vent'))return;setTimeout(()=>e.classList.add('vent'),i*110)});
f.forEach(e=>e.addEventListener('animationend',()=>e.classList.remove('vent')));p.addEventListener('pointerenter',souffle);p.addEventListener('click',souffle)}
/* éléments du logo */
{const a=document.getElementById('ana'),b=$('.part',a);const on=k=>{k?a.dataset.on=k:delete a.dataset.on;b.forEach(x=>x.setAttribute('aria-pressed',x.dataset.p===k))};
b.forEach(x=>{x.addEventListener('click',()=>on(a.dataset.on===x.dataset.p&&!x.matches(':hover')?'':x.dataset.p));x.addEventListener('mouseenter',()=>on(x.dataset.p));x.addEventListener('mouseleave',()=>on(''))})}
/* jour et nuit */
{const s=document.getElementById('scene'),b=$('.bascule button');const mets=n=>{s.classList.toggle('nuit',!!n);b.forEach(x=>x.setAttribute('aria-pressed',x.dataset.n===n))};b.forEach(x=>x.addEventListener('click',()=>mets(x.dataset.n)))}
/* carte de fidélité */
{const b=$('.dix button'),c=document.getElementById('cpt');b.forEach((x,i)=>x.addEventListener('click',()=>{const n=x.getAttribute('aria-pressed')==='true'&&(i===9||b[i+1].getAttribute('aria-pressed')==='false')?i:i+1;b.forEach((y,j)=>y.setAttribute('aria-pressed',j<n));c.textContent=n===0?'Votre première étoile vous attend':n===10?'Dix étoiles, bravo !':n+(n>1?' étoiles sur 10':' étoile sur 10')}))}
