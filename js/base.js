/* الأساس: الخطوات والحلقات والدفع والعرض وتكبير الصور */
{
const $=id=>document.getElementById(id),all=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,save=navigator.connection&&navigator.connection.saveData;
const press=(l,on)=>l.forEach(b=>b.setAttribute('aria-pressed',b===on));

/* الحلقات المجانية */
const eps=all('#eps button');
const play=b=>{const v=b.dataset.v;if(location.protocol=='file:'){window.open('https://www.youtube.com/watch?v='+v,'_blank','noopener');return}
  press(eps,b);const f=document.createElement('iframe');f.src=`https://www.youtube-nocookie.com/embed/${v}?autoplay=1&rel=0`;f.title=b.firstChild.textContent;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.referrerPolicy='strict-origin-when-cross-origin';$('screen').replaceChildren(f);$('screen').scrollIntoView({block:'nearest'})};
eps.forEach(b=>b.onclick=()=>play(b));$('screen').firstElementChild.onclick=()=>play(eps[0]);

/* الخطوات */
const sp=all('.stp'),wide=matchMedia('(min-width:861px)');wide.addEventListener('change',()=>{if(wide.matches&&!document.querySelector('.stp.on'))sp[0].firstElementChild.click()});let stopped=calm||!!save;
const sync=()=>sp.forEach(s=>{const v=s.querySelector('video');if(!v)return;const on=s.classList.contains('on')&&v.dataset.see=='1'&&!stopped;
  if(on){if(!v.src)v.src=v.dataset.src;v.play().catch(()=>{})}else v.pause()});
const io=new IntersectionObserver(es=>{es.forEach(e=>e.target.dataset.see=e.isIntersecting?1:0);sync()},{threshold:.4});
sp.forEach(s=>{const b=s.firstElementChild,v=s.querySelector('video');
  b.onclick=()=>{const o=wide.matches||!s.classList.contains('on');sp.forEach(x=>{const y=x==s&&o;x.classList.toggle('on',y);x.firstElementChild.setAttribute('aria-expanded',y)});sync()};
  const n=s.querySelector('button.nxt');if(n)n.onclick=()=>{const t=s.nextElementSibling.firstElementChild;t.click();t.focus({preventScroll:true});if(!wide.matches)setTimeout(()=>s.nextElementSibling.scrollIntoView({block:'start'}),calm?0:520)};
  if(v){io.observe(v);const t=v.nextElementSibling;v.onplay=v.onpause=()=>t.textContent=v.paused?'شغّل':'وقّف';t.onclick=()=>{stopped=!v.paused;sync()}}});

/* تكبير التصميمات */
const dl=$('dlg');let set=[],at=0;
const show=i=>{at=(i+set.length)%set.length;const m=set[at];$('di').src=m.dataset.big;$('di').alt=m.alt};
all('.feed,.wall').forEach(g=>{const im=all('.zoom img',g);all('.zoom',g).forEach((b,i)=>b.onclick=()=>{set=im;show(i);dl.showModal()})});
$('dx').onclick=()=>dl.close();$('dprev').onclick=()=>show(at-1);$('dnext').onclick=()=>show(at+1);
dl.addEventListener('keydown',e=>{if(e.key=='ArrowLeft')show(at+1);if(e.key=='ArrowRight')show(at-1)});
dl.addEventListener('click',e=>{if(e.target.className=='dp')dl.close()});

/* عين المجسم */
if(!calm)addEventListener('pointermove',e=>all('.hd').forEach(q=>{const r=q.getBoundingClientRect();if(r.bottom<-200||r.top>innerHeight+200)return;const dx=e.clientX-r.left-r.width*.42,dy=e.clientY-r.top-r.height*.3,d=Math.hypot(dx,dy)||1,s=r.width/900;
  all('.ey img',q).forEach(p=>p.style.transform=`translate(${dx/d*17*s}px,${Math.max(-.3,dy/d)*14*s}px)`)}),{passive:true});

/* العرض */
const left=CFG.seats,price=left>0?CFG.offer:CFG.full,fill=s=>s.replace('{egp}',price.egp).replace('{usd}',price.usd);
all('[data-egp]').forEach(e=>e.textContent=price.egp);
all('[data-offer]').forEach(e=>e.hidden=left<1);
if(left>0&&left<10){const t=left==1?'فاضل مكان واحد بسعر العرض':left==2?'فاضل مكانين بسعر العرض':`فاضل ${left} أماكن بسعر العرض`;all('[data-seats]').forEach(e=>e.textContent=t)}

/* الدفع */
const mb=[...$('meth').children];
const method=k=>{const m=CFG[k];$('how').innerHTML=fill(m.how);$('acc').textContent=m.acc;$('fee').textContent=m.fee;$('send').href=`https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(fill(m.msg))}`};
mb.forEach(b=>b.onclick=()=>{press(mb,b);method(b.dataset.m)});method('vf');
$('copy').onclick=async()=>{const b=$('copy'),t=$('acc').textContent;let ok=true;
  try{await navigator.clipboard.writeText(t)}catch{const x=document.createElement('textarea');x.value=t;x.style.cssText='position:fixed;opacity:0';document.body.append(x);x.select();ok=document.execCommand('copy');x.remove()}
  b.textContent=ok?'اتنسخ':'انسخه بإيدك';setTimeout(()=>b.textContent='انسخ',1800)};

/* شريط الاشتراك على الموبايل */
const vis=new Set,so=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target));$('stick').classList.toggle('on',!vis.size)});
[document.querySelector('.hero'),$('pay')].forEach(e=>so.observe(e));
}
