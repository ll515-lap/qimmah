// الجبال المتحركة والوضع الليلي
const scene=document.createElement('div');
scene.className='scene';scene.setAttribute('aria-hidden','true');
scene.innerHTML="<svg class=\"layer sky\" viewBox=\"0 0 1440 600\" preserveAspectRatio=\"xMidYMax slice\"><g class=\"sun\"><circle cx=\"1080\" cy=\"250\" r=\"130\" fill=\"#f6e3d3\" opacity=\".35\"/><circle cx=\"1080\" cy=\"250\" r=\"80\" fill=\"#f8e8d8\" opacity=\".9\"/></g><g class=\"moon\"><mask id=\"crescent\" maskUnits=\"userSpaceOnUse\" x=\"990\" y=\"160\" width=\"180\" height=\"180\"><circle cx=\"1080\" cy=\"250\" r=\"80\" fill=\"#fff\"/><circle cx=\"1045\" cy=\"228\" r=\"68\" fill=\"#000\"/></mask><circle cx=\"1080\" cy=\"250\" r=\"80\" fill=\"#f4f1e4\" mask=\"url(#crescent)\"/></g><g fill=\"#fff\" opacity=\".8\"><path transform=\"translate(1137 186) scale(0.54)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(1108 169) scale(0.55)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(279 42) scale(0.85)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(55 161) scale(0.84)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(309 181) scale(1.00)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(1355 32) scale(1.28)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(43 94) scale(0.84)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(1120 163) scale(1.15)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(112 115) scale(0.58)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(52 178) scale(0.66)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(1332 218) scale(0.75)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(1292 96) scale(0.70)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(112 40) scale(0.96)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(1313 206) scale(0.86)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(331 151) scale(0.83)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(1137 127) scale(0.53)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(1099 107) scale(1.06)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(1314 37) scale(1.17)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(158 35) scale(1.08)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(1391 92) scale(1.07)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(362 138) scale(0.78)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/><path transform=\"translate(1119 35) scale(0.67)\" d=\"M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z\"/></g></svg><svg class=\"layer far\" viewBox=\"0 0 1440 600\" preserveAspectRatio=\"xMidYMax slice\"><path fill=\"#bfa79f\" d=\"M0 600 L0 420 L136 309 L330 405 L480 275 L643 415 L764 268 L915 385 L1050 308 L1205 385 L1340 235 L1440 398 L1440 600Z\"/><path fill=\"#9b8079\" d=\"M60 600L330 260L600 600Z\"/><path fill=\"#fbf6f2\" d=\"M330 260L278 326L305 314L327 338L350 312L384 328Z\"/>\n<path stroke=\"#3b2e2b\" stroke-width=\"4\" d=\"M330 262V205\"/><path fill=\"#3b2e2b\" d=\"M332 205L375 218L332 232Z\"/>\n</svg><svg class=\"layer mid\" viewBox=\"0 0 1440 600\" preserveAspectRatio=\"xMidYMax slice\"><path fill=\"#a88d85\" d=\"M0 600 L0 490 L133 386 L237 485 L344 396 L458 476 L544 353 L704 479 L822 379 L907 481 L1045 347 L1177 454 L1302 399 L1440 487 L1440 600Z\"/></svg><svg class=\"layer near\" viewBox=\"0 0 1440 600\" preserveAspectRatio=\"xMidYMax slice\"><path fill=\"#8a6f68\" d=\"M0 600 L0 560 L133 450 L279 548 L404 480 L529 557 L665 465 L791 559 L890 501 L991 546 L1086 498 L1204 541 L1285 499 L1360 542 L1440 471 L1440 600Z\"/></svg>";
document.body.prepend(scene);

const calm=matchMedia('(prefers-reduced-motion: reduce)');
const layers=[['.sky',.02],['.far',.05],['.mid',.09],['.near',.14]].map(([s,k])=>[scene.querySelector(s),k]);
function move(){
  if(calm.matches)return;
  const max=document.documentElement.scrollHeight-innerHeight;
  const y=max>0?scrollY/max*600:0;
  layers.forEach(([el,k])=>el.style.transform=`translateY(${y*k}px)`);
}
addEventListener('scroll',move,{passive:true});move();

const toggle=document.createElement('button');
toggle.type='button';toggle.className='mode';
function setNight(on){
  document.body.classList.toggle('night',on);
  toggle.textContent=on?'☀️':'🌙';
  toggle.setAttribute('aria-label',on?'الوضع النهاري':'الوضع الليلي');
}
let saved=false;try{saved=localStorage.getItem('night')==='1'}catch(e){}
setNight(saved);
toggle.onclick=()=>{const on=!document.body.classList.contains('night');setNight(on);try{localStorage.setItem('night',on?'1':'0')}catch(e){}};
document.querySelector('.nav').append(toggle);

// حاسبة السعر وسلة الطلب
const calc=document.getElementById('calc');
if(calc){
  const service=calc.querySelector('select'),qty=calc.querySelector('input'),row=calc.querySelector('.qty');
  const total=calc.querySelector('output'),send=calc.querySelector('a');
  const list={logo:{name:'تصميم لوقو + هوية بصرية',price:350},
    ppt:{name:'عرض تقديمي',price:4,unit:'عدد الشرائح'},
    video:{name:'مونتاج فيديو قصير',price:30,unit:'عدد مقاطع الـ30 ثانية'},
    research:{name:'تنسيق بحث',price:2,unit:'عدد الصفحات'},
    project:{name:'تنسيق مشروع',price:10,unit:'عدد المشاريع'}};
  const cart=[];
  total.previousElementSibling.textContent='المجموع التقريبي';
  total.previousElementSibling.insertAdjacentHTML('beforebegin',
    '<button type="button" class="add">+ أضف للطلب واختر خدمة ثانية</button><ul class="cart"></ul>');
  send.insertAdjacentHTML('beforebegin',
    '<label>متى تحتاجه؟ (اختياري)<input type="date" class="due"></label><label>تفاصيل الطلب (اختياري)<textarea rows="3" maxlength="500" placeholder="مثال: الألوان المفضلة، اسم المشروع"></textarea></label>');
  const items=calc.querySelector('.cart'),due=calc.querySelector('.due'),notes=calc.querySelector('textarea');
  const now=new Date();due.min=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
  function current(){
    const s=list[service.value];
    const n=s.unit?Math.min(1000,Math.max(1,Math.floor(Number(qty.value))||1)):1;
    return {text:s.name+(s.unit?` (${s.unit}: ${n})`:''),price:s.price*n};
  }
  function update(){
    const s=list[service.value];
    row.hidden=!s.unit;
    if(s.unit)row.querySelector('span').textContent=s.unit;
    // الخدمة المختارة تنحسب مع اللي في السلة إلى أن تنضاف
    const all=pending?[...cart,current()]:cart;
    const sum=all.reduce((a,x)=>a+x.price,0);
    total.textContent=sum+' ريال';
    let msg='السلام عليكم، أبغى أطلب:\n'+all.map(x=>`• ${x.text}: ${x.price} ريال`).join('\n')+`\nالمجموع التقريبي: ${sum} ريال`;
    if(due.value)msg+=`\nأحتاجه بتاريخ: ${due.value}`;
    if(notes.value.trim())msg+=`\nالتفاصيل: ${notes.value.trim()}`;
    send.href='https://wa.me/966537439959?text='+encodeURIComponent(msg);
    items.replaceChildren(...cart.map((x,i)=>{
      const li=document.createElement('li'),span=document.createElement('span'),del=document.createElement('button');
      span.textContent=`${x.text}: ${x.price} ريال`;
      del.type='button';del.textContent='×';del.setAttribute('aria-label','حذف');
      del.onclick=()=>{cart.splice(i,1);if(!cart.length)pending=true;update()};
      li.append(span,del);return li;
    }));
  }
  let pending=true; // هل الاختيار الحالي ما انضاف للسلة؟
  calc.querySelector('.add').onclick=()=>{
    if(pending)cart.push(current());
    pending=false;update();service.focus();
  };
  service.onchange=()=>{qty.value=1;pending=true;update()};
  qty.oninput=()=>{pending=true;update()};
  due.onchange=update;notes.oninput=update;update();
}

// شريط الصعود وزر العودة للقمة
const bar=document.createElement('div');bar.className='progress';bar.setAttribute('aria-hidden','true');
const up=document.createElement('button');up.type='button';up.className='to-top';up.textContent='⛰️';up.setAttribute('aria-label','ارجع للأعلى');
up.onclick=()=>scrollTo({top:0,behavior:calm.matches?'auto':'smooth'});
document.body.append(bar,up);
function climb(){
  const max=document.documentElement.scrollHeight-innerHeight;
  bar.style.transform=`scaleX(${max>0?Math.min(1,scrollY/max):0})`;
  up.classList.toggle('show',scrollY>500);
}
addEventListener('scroll',climb,{passive:true});climb();

// ظهور تدريجي للأقسام
if(!calm.matches&&'IntersectionObserver' in window){
  const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');seen.unobserve(e.target)}}),{rootMargin:'0px 0px -40px'});
  document.querySelectorAll('main section').forEach(el=>{el.classList.add('reveal');seen.observe(el)});
}

// شهب في الليل
for(let i=0;i<3;i++){
  const star=document.createElement('i');star.className='shooting';
  star.style.cssText=`top:${8+i*11}%;left:${55+i*14}%;animation-delay:${i*3.5}s`;
  scene.append(star);
}

// الجوال: نعرض سلسلة الجبال كاملة
const narrow=matchMedia('(max-width: 700px)');
function fit(){
  const n=narrow.matches;
  scene.querySelectorAll('.far,.mid,.near').forEach(s=>s.setAttribute('preserveAspectRatio',n?'none':'xMidYMax slice'));
  const sky=scene.querySelector('.sky');
  sky.setAttribute('viewBox',n?'600 0 600 1300':'0 0 1440 600');
  sky.setAttribute('preserveAspectRatio',n?'xMaxYMin meet':'xMidYMax slice');
}
narrow.addEventListener('change',fit);fit();
