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
/* copie des couleurs */
const aide=document.getElementById('aide');
$('[data-hex]').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.hex);aide.textContent=b.dataset.hex+' copié.'}catch{aide.textContent='Code couleur : '+b.dataset.hex}}));
/* carte de visite : suit la souris, se retourne au clic, fait un tour en arrivant */
{const c=document.getElementById('c3d'),v=document.getElementById('pivot'),calme=matchMedia('(prefers-reduced-motion:reduce)').matches;let dos=0,t;
const tourne=(x,y)=>v.style.transform=`rotateX(${x}deg) rotateY(${dos*180+y}deg)`;
c.addEventListener('click',()=>{dos=1-dos;v.classList.remove('suit');tourne(0,0)});
if(!calme){c.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=c.getBoundingClientRect();clearTimeout(t);t=setTimeout(()=>v.classList.add('suit'),250);tourne((.5-(e.clientY-r.top)/r.height)*18,((e.clientX-r.left)/r.width-.5)*24)});
c.addEventListener('pointerleave',()=>{clearTimeout(t);v.classList.remove('suit');tourne(0,0)});
const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();v.animate([{transform:'translateY(70px) rotateX(24deg) rotateY(-360deg)'},{transform:'none'}],{duration:1800,easing:'cubic-bezier(.2,1,.3,1)'})},{threshold:.3});o.observe(c)}}
