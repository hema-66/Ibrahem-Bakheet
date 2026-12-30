/* ===== الجزء 1: أول الصفحة (طبقات التصميم) =====
   الشريط الأحمر بيبني التصميم، وكل زرار بيشيل طبقة أو يرجّعها. */
{
const SPEED=5500;   // مدة العرض الأول بالملي ثانية: قلّل الرقم يبقى أسرع
const DEPTH=[5,14,9,12,8]; // حركة كل طبقة مع الماوس بالبكسل: 0 يوقفها

const $=id=>document.getElementById(id),clamp=x=>Math.max(0,Math.min(1,x));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,save=navigator.connection&&navigator.connection.saveData;
const names=['الخلفية','الشخص','الصخرة','السلاسل','الإضاءة والألوان'],files=['k0','h-man','h-rock','h-chain'];
const from=[20,130,260,380,510],len=[70,120,110,120,170];
const stage=$('stage'),bar=$('bar'),last=stage.querySelector('img'),btns=[...$('lyr').children];
let L=[],cur=[1,1,1,1,1],on=[1,1,1,1,1],mx=0,my=0,auto=!calm&&!save,anim=0;

const back=x=>1+2.1*(x-1)**3+1.1*(x-1)**2,out=x=>1-(1-x)**3;
const all4=()=>on[0]&&on[1]&&on[2]&&on[3];

function paint(){
  if(!L.length)return;
  const p=i=>`${(mx*DEPTH[i]).toFixed(2)}px,${(my*DEPTH[i]).toFixed(2)}px`,light=out(Math.min(...cur));
  const m=back(cur[1]),r=back(cur[2]),c=cur[3];
  L[0].style.opacity=cur[0];
  L[0].style.transform=`translate(${p(0)}) scale(${1.03+.12*(1-cur[0])})`;
  L[1].style.opacity=clamp(cur[1]*4);
  L[1].style.transform=`translate(${p(1)}) translate(${(m-1)*30}%,${(m-1)*62}%) rotate(${(1-m)*-16}deg) scale(1.03)`;
  L[2].style.opacity=clamp(cur[2]*4);
  L[2].style.transform=`translate(${p(2)}) translate(${(1-r)*8}%,${(1-r)*52}%) scale(1.03)`;
  L[3].style.opacity=c>0?1:0;
  L[3].style.transform=`translate(${p(3)}) scale(1.03)`;
  L[3].style.clipPath=c<1?`inset(0 0 0 ${100-86*out(c)}%)`:'none';
  last.style.transform=`translate(${p(4)}) scale(1.03)`;
  last.style.visibility=light>0?'visible':'hidden';
  last.style.clipPath=light<1?`circle(${light*120}% at 20% 22%)`:'none';
}
const press=()=>btns.forEach((b,i)=>b.setAttribute('aria-pressed',!!(on[i]&&(i<4||all4()))));

/* الشريط */
function scrub(){
  cancelAnimationFrame(anim);const t=+bar.value;
  bar.style.setProperty('--p',t/6.99+'%');
  cur=from.map((f,i)=>clamp((t-f)/len[i]));on=cur.map(c=>c>0?1:0);
  const k=on.lastIndexOf(1),n=k<0?'مساحة فاضية':cur[4]==1?'النتيجة النهائية':names[k];
  $('name').textContent=n;bar.setAttribute('aria-valuetext',n);press();paint();
}

/* زراير الطبقات */
function tween(){
  cancelAnimationFrame(anim);
  if(calm){cur=on.slice();paint();return}
  let was=performance.now();
  const step=now=>{const d=Math.min(200,now-was)/620;was=now;let busy=false;
    cur=cur.map((c,i)=>{const g=on[i];if(c==g)return c;busy=true;return g>c?Math.min(g,c+d):Math.max(g,c-d*1.5)});
    paint();if(busy)anim=requestAnimationFrame(step)};
  anim=requestAnimationFrame(step);
}
btns.forEach((b,i)=>{b.style.setProperty('--n',i);b.onclick=()=>{
  auto=false;const add=b.getAttribute('aria-pressed')!='true';
  if(i==4&&add)on=[1,1,1,1,1];else on[i]=add?1:0;
  const full=all4()&&on[4];
  if(full){bar.value=699;bar.style.setProperty('--p','100%')}
  $('name').textContent=full?'النتيجة النهائية':(add?'رجّعت ':'شيلت ')+names[i];
  press();ready.then(tween)}});

/* تحميل الطبقات */
const load=()=>Promise.all(files.map(f=>{const im=new Image;im.alt='';im.sizes=last.sizes;
  im.srcset=`img/${f}-900.webp 900w,img/${f}-1600.webp 1600w`;im.src=`img/${f}-1600.webp`;return im.decode().then(()=>im)}))
  .then(a=>{a.forEach(im=>last.before(im));L=a;paint()});
const ready=document.readyState=='complete'?load():new Promise(r=>addEventListener('load',()=>r(load())));
bar.addEventListener('input',()=>{auto=false;scrub()});bar.addEventListener('pointerdown',()=>auto=false);

/* العرض الأول */
const wave=()=>{$('lyr').classList.add('hi');setTimeout(()=>$('lyr').classList.remove('hi'),1300)};
const quiet=()=>new Promise(r=>{let l=0,s=0,ok=0;const f=n=>{s=s||n;ok=l&&n-l<45?ok+1:0;l=n;ok>7||n-s>3000?r():requestAnimationFrame(f)};requestAnimationFrame(f)}); // يستنى الصفحة تهدى بعد التحميل
ready.then(quiet).then(()=>{if(!auto||scrollY>400)return;let t0;
  const run=n=>{if(!auto)return;t0??=n;const e=n-t0;
    if(e<600)bar.value=699*(1-clamp(e/500));else{const k=clamp((e-700)/SPEED);bar.value=699*k;if(k>=1)auto=false}
    scrub();if(auto)requestAnimationFrame(run);else if(e>600)wave()};
  requestAnimationFrame(run)}).catch(()=>{});

/* عمق بسيط مع حركة الماوس */
if(!calm&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  let gx=0,gy=0,run=0;
  const glide=()=>{mx+=(gx-mx)*.09;my+=(gy-my)*.09;const go=Math.abs(gx-mx)+Math.abs(gy-my)>.002;if(!go){mx=gx;my=gy}paint();run=go?requestAnimationFrame(glide):0};
  const aim=(x,y)=>{gx=x;gy=y;if(!run)run=requestAnimationFrame(glide)};
  stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();aim(-((e.clientX-r.left)/r.width*2-1),-((e.clientY-r.top)/r.height*2-1))});
  stage.addEventListener('pointerleave',()=>aim(0,0));
}
}
