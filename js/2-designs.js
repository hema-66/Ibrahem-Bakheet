/* ===== الجزء 2: التصميمات، وقبل وبعد ===== */
{
const TILT=5; // درجة الميلان مع الماوس: 0 يوقفه

const $=id=>document.getElementById(id),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cards=[...document.querySelectorAll('.feed li')];

/* دخول التصميمات */
if(!calm){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
    e.target.classList.add('show');e.target.classList.remove('wait');setTimeout(()=>e.target.classList.remove('show'),900)}),{rootMargin:'0px 0px -8% 0px'});
  cards.forEach((c,i)=>{if(c.getBoundingClientRect().top<innerHeight)return;c.style.setProperty('--r',i%2?'-2deg':'2deg');c.classList.add('wait');io.observe(c)});
}

/* الميلان مع الماوس */
if(!calm&&TILT&&matchMedia('(hover:hover) and (pointer:fine)').matches)cards.forEach(c=>{const z=c.firstElementChild;
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();
    z.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*2*TILT+'deg');z.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*2*TILT+'deg')});
  c.addEventListener('pointerleave',()=>{z.style.removeProperty('--rx');z.style.removeProperty('--ry')})});

/* قبل وبعد. عايز تزوّد تصميم؟ حط صورتين في img وزوّد زرار في index.html بنفس الشكل */
const box=$('cmp'),rng=$('cr'),pick=[...$('pick').children];let touched=calm;
const put=v=>{box.style.setProperty('--x',v+'%');rng.setAttribute('aria-valuetext',`ظاهر ${Math.round(100-v)}% من التصميم النهائي`);
  box.querySelector('.l').style.opacity=v<16?0:1;box.querySelector('.r').style.opacity=v>84?0:1};
const sweep=()=>{let t0;const run=n=>{if(touched)return;t0??=n;const k=Math.min(1,(n-t0)/2600);
  rng.value=50+36*Math.sin(k*Math.PI*2)*(1-k*.35);put(+rng.value);if(k<1)requestAnimationFrame(run)};requestAnimationFrame(run)};
rng.addEventListener('input',()=>{touched=true;put(+rng.value)});rng.addEventListener('pointerdown',()=>touched=true);
const see=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){see.disconnect();sweep()}},{threshold:.6});see.observe(box);
pick.forEach(b=>b.onclick=()=>{const n=b.dataset.n,[fin,raw]=box.querySelectorAll('img');
  pick.forEach(x=>x.setAttribute('aria-pressed',x==b));
  for(const [im,k] of [[raw,'raw'],[fin,'w']]){im.srcset=`img/${k}-${n}-800.webp 800w,img/${k}-${n}-1600.webp 1600w`;im.src=`img/${k}-${n}-1600.webp`}
  fin.alt=b.dataset.alt;touched=true;rng.value=50;put(50)});
put(50);
}
