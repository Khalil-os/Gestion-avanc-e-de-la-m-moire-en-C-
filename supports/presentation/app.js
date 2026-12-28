'use strict';
const $ = selector => document.querySelector(selector);
const slides = [...document.querySelectorAll('section')];
const pad = number => String(number).padStart(2, '0');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const titles = slides.map(s => s.dataset.title || [...s.querySelector('h2').childNodes]
  .map(n=>n.nodeName==='BR'?' ':n.textContent).join(''));
let current = -1, timer, navTimer, stepIndex = 3;
const stageData = [
  ['Avant l’allocation','Le test crée deux compteurs indépendants. Aucune trame ne vit encore.',0,0],
  ['Construction de la trame','Chaque version réserve la mémoire et appelle le constructeur de Trame.',1,1],
  ['Annulation demandée','La condition est vraie. Les deux versions vont quitter la fonction avant de dessiner.',1,1],
  ['Retour à l’appelant','Le test observe une trame en gestion manuelle et aucune avec RAII. Il peut maintenant libérer la trame de secours.',1,0]
];
function stage(index,animate=true) {
  stepIndex = index;
  const [title, detail, a, b] = stageData[index];
  $('#stage').textContent = 'Étape '+(index+1)+' / 4';
  $('#event').textContent = title;
  $('#detail').textContent = detail;
  $('#raw').textContent = a;
  $('#safe').textContent = b;
  $('#step').textContent = index === 3 ? 'Revenir au début' : 'Étape suivante';
  $('#run').textContent = timer ? 'Pause' : index === 3 ? 'Rejouer' : 'Lecture';
  if (animate && !reduced.matches) {
    for (const id of ['#event','#detail','#raw','#safe']) {
      $(id).animate([{opacity:.1,transform:'translateY(15px)'},{opacity:1,transform:'none'}],{duration:350});
    }
  }
}
function stop() { clearInterval(timer); timer=null; }
function play() {
  stop();
  timer = setInterval(() => {
    if (stepIndex >= 2) stop();
    stage((stepIndex+1)%4);
  },2600);
  stage(stepIndex === 3 ? 0 : stepIndex);
}
$('#run').onclick=()=>{ if (timer){stop();stage(stepIndex,false);}else play(); };
$('#step').onclick=()=>{stop();stage((stepIndex+1)%4);};
function size(){
  const reserve=innerHeight<675 ? 52 : 0;
  $('#deck').style.setProperty('--scale', Math.min(innerWidth/1600,(innerHeight-reserve)/900));
}
size();
addEventListener('resize',size);
slides.forEach((slide,i)=>{
  slide.setAttribute('aria-label', (i+1)+' sur '+slides.length);
  slide.setAttribute('aria-roledescription','diapositive');
  if (i>0) slide.insertAdjacentHTML('afterbegin','<header><span class="brand">trame<i>.</i></span><span class="label">'+slide.dataset.part+'</span><span class="page">'+pad(i+1)+' / '+slides.length+'</span></header>');
  slide.querySelectorAll('.flow .line').forEach((line,j)=>line.style.setProperty('--i',j));
});
function counter(element) {
  const target = Number(element.dataset.count), start = performance.now();
  function tick(time) {
    const t = Math.min(1,Math.max(0,(time-start-240)/900));
    element.textContent = Math.round(target*(1-(1-t)**4)).toLocaleString('fr-FR');
    if(t<1 && element.closest('.active') && !matchMedia('print').matches)
      requestAnimationFrame(tick);
    else element.textContent=target.toLocaleString('fr-FR');
  }
  requestAnimationFrame(tick);
}
function enter(slide,dir) {
  const ease='cubic-bezier(.19,.86,.28,1)';
  // Le bord en escalier rappelle les pixels du paysage.
  const anchor=dir>0?'-5%':'105%';
  const edge = x => 'polygon('+anchor+' 0,'+Array.from({length:12},(_,i)=>{
    const at=(x + [8,2,6,0,5,2,9,4,7,1,5,0][i])*dir+(dir<0?100:0);
    return at+'% '+i*100/12+'%,'+at+'% '+(i+1)*100/12+'%';
  }).join(',')+','+anchor+' 100%)';
  const frames=[edge(-12),edge(101)];
  slide.animate(frames.map(clipPath=>({clipPath})),{duration:610,easing:ease});
  const items=slide.querySelectorAll('h1,h2,.authors,.art,.centered p,.metric,.duo>*,.files>div,.compare>div,table tbody tr,.normal>*,.wide,.twocol>p,.bottomline,[data-sources]>div');
  items.forEach((el,i)=>{
    const photo=el.classList.contains('art');
    el.animate([{opacity:0,transform:photo?'translateY(70px) scale(.83)':'translateY(38px)'},{opacity:1,transform:'none'}],
      {delay:170+Math.min(i,7)*65,duration:photo?1050:625,easing:ease,fill:'backwards'});
  });
  slide.querySelectorAll('[data-count]').forEach(counter);
}
function show(index) {
  index = Math.min(slides.length-1,Math.max(0,index));
  if (index===current) return;
  stop();
  const prev=current, slide=slides[index];
  current=index;
  for(const s of slides) {
    s.getAnimations({subtree:true}).filter(a=>!(a instanceof CSSAnimation)).forEach(a=>a.cancel());
    s.classList.remove('active','exiting');
    s.setAttribute('aria-hidden', String(s!==slide));
  }
  slide.classList.add('active');
  if(!reduced.matches){
    if(prev>=0){
      const last=slides[prev];
      last.classList.add('exiting');
      const exit=last.animate([{opacity:1},{opacity:.25,transform:'scale(.95)'}],{duration:620});
      exit.onfinish=()=>last.classList.remove('exiting');
    }
    enter(slide,index>prev?1:-1);
  }
  if(slide.classList.contains('simulation')){
    if (reduced.matches) stage(3,false);
    else {stepIndex=3;play();}
  }
  $('#prev').disabled=!index;
  $('#next').disabled=index===slides.length-1;
  $('#menu').textContent=pad(index+1)+' / '+slides.length;
  $('#progress').style.width=(index+1)*100/slides.length+'%';
  history.replaceState(null,'','#'+(index+1));
}
const fromHash=()=>show((parseInt(location.hash.slice(1),10)||1)-1);
addEventListener('hashchange',fromHash);
const panel=$('#panel');
function openPanel(notes) {
  if(timer){stop();stage(stepIndex,false);}
  $('#panelTitle').textContent = notes ? equipe.membres[Math.floor(current/6)]+' / '+pad(current+1) : 'Sommaire';
  const content=$('#content');
  if(notes){
    content.innerHTML='<p>'+slides[current].querySelector('aside').textContent+'</p><small>Ces notes sont visibles à l’écran. Échap pour fermer.</small>';
  } else {
    content.innerHTML=titles.map((t,i)=>'<button aria-current="'+(current===i)+'"><span>'+pad(i+1)+'</span>'+echapper(t)+'</button>').join('')+'<small>Flèches pour naviguer, N pour les notes, F pour le plein écran.</small>';
    content.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{panel.close();show(i);});
  }
  panel.showModal();
}
panel.querySelector('.close').onclick=()=>panel.close();
panel.onclick=e=>{if(e.target===panel)panel.close();};
$('#menu').onclick=()=>openPanel(false);
$('#notes').onclick=()=>openPanel(true);
$('#prev').onclick=()=>show(current-1);
$('#next').onclick=()=>show(current+1);
$('#full').onclick=async()=>{
  try { if(document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen(); }
  catch { $('#full').title='Utiliser F11 pour le plein écran'; }
};
function wake(){
  $('nav').classList.remove('dim');
  clearTimeout(navTimer);
  navTimer=setTimeout(()=>$('nav').classList.add('dim'),2900);
}
addEventListener('pointermove',wake);
addEventListener('pointerup',wake);
addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey) return;
  const k=e.key.toLowerCase();
  if(panel.open){ if(k==='n'||k==='s')panel.close(); return; }
  if(k===' '&&e.target.closest('button'))return;
  if(['arrowright','arrowdown',' ','pagedown'].includes(k))show(current+1);
  else if(['arrowleft','arrowup','pageup'].includes(k))show(current-1);
  else if(k==='home')show(0);
  else if(k==='end')show(slides.length-1);
  else if(k==='n')openPanel(true);
  else if(k==='s')openPanel(false);
  else if(k==='f')$('#full').click();
  else if(k==='r'&&$('.simulation.active')){stepIndex=3;play();}
  else return;
  e.preventDefault();
});
let x0=null;
$('#deck').addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
$('#deck').addEventListener('touchend',e=>{
  const dx=e.changedTouches[0].clientX-x0;
  if(x0!==null&&Math.abs(dx)>65)show(current+(dx<0?1:-1));
  x0=null;
},{passive:true});
// Lecture des octets du BMP 24 bits embarqué (ordre bleu, vert, rouge).
const sample=$('.sample');
const original=$('#pixel').textContent;
const bytes=atob(bmp64);
sample.addEventListener('pointermove',e=>{
  const r=sample.getBoundingClientRect();
  const coord=(p,size)=>Math.max(0,Math.min(127,Math.floor(p*128/size)));
  const x=coord(e.clientX-r.left,r.width), y=coord(e.clientY-r.top,r.height);
  const offset=54+3*((127-y)*128+x);
  const rgb=[2,1,0].map(i=>bytes.charCodeAt(offset+i));
  const marker=sample.querySelector('span');
  marker.style.left=(x+.5)*100/128+'%';
  marker.style.top=(y+.5)*100/128+'%';
  $('#pixel').textContent='('+x+', '+y+')   RVB ('+rgb.join(', ')+')';
});
sample.onpointerleave=()=>$('#pixel').textContent=original;
addEventListener('beforeprint',()=>{
  stop();stage(3,false);
  document.getAnimations().forEach(a=>a.cancel());
  $('#pixel').textContent=original;
  document.querySelectorAll('[data-count]').forEach(e=>e.textContent=Number(e.dataset.count).toLocaleString('fr-FR'));
  slides.forEach(s=>s.removeAttribute('aria-hidden'));
});
addEventListener('afterprint',()=>slides.forEach((s,i)=>s.setAttribute('aria-hidden',String(current!==i))));
fromHash();
wake();
