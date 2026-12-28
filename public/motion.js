const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const hero = document.querySelector('.intro');
const controls = document.querySelector('.controls');

const titles = [...document.querySelectorAll('.section-title h2')];
const progress = document.querySelector('.progress');
const header = document.querySelector('header');
const about = document.querySelector('#about');
const scenery = document.querySelector('.scenery');
const sections = [...document.querySelectorAll('main section')];
const nav = [...document.querySelectorAll('nav a')];
const menu = document.querySelector('.menu-toggle');
const closeMenu = () => menu.setAttribute('aria-expanded','false');
menu.addEventListener('click',()=>{
  menu.setAttribute('aria-expanded',String(menu.getAttribute('aria-expanded') !== 'true'));
});
document.addEventListener('click',event=>{
  if(!menu.contains(event.target)) closeMenu();
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){
    closeMenu();
    menu.focus();
  }
});
const brief = document.querySelector('#brief');
const service = document.querySelector('#service');
const message = document.querySelector('#message');
const status = document.querySelector('#brief-status');
document.querySelectorAll('.service-body a[href="#contact"]').forEach(link=>{
  link.addEventListener('click',()=>{
    service.value=link.closest('details').querySelector('strong').textContent;
    status.textContent='Copy your brief, then paste it into a LinkedIn message.';
  });
});
brief.addEventListener('input',()=>{
  status.textContent='Copy your brief, then paste it into a LinkedIn message.';
});
brief.addEventListener('submit',async event=>{
  event.preventDefault();
  if(!message.value.trim()){
    message.focus();
    status.textContent='Add a short description of your project.';
    return;
  }
  try{
    await navigator.clipboard.writeText(service.value+'\n\n'+message.value.trim());
    status.textContent='Brief copied. Open LinkedIn and paste it into a message.';
  }catch{
    message.select();
    status.textContent='Copy the selected text and paste it into a LinkedIn message.';
  }
});
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }
}, {rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
function update() {
  const distance = scrollY / innerHeight;
  const ratio = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
  progress.style.transform = 'scaleX(' + ratio + ')';
  header.classList.toggle('scrolled',scrollY > 60);
  const active = sections.filter(section => section.getBoundingClientRect().top < innerHeight * .42).pop();
  nav.forEach(link => link.classList.toggle('active',link.hash === '#' + active?.id));
  const sectionStart = about.getBoundingClientRect().top;
  const transition = Math.min(1, Math.max(0, 1 - sectionStart / innerHeight));
  scenery.style.setProperty('--fade',transition);
  if(reducedMotion.matches) return;
  hero.style.transform = 'translateY(' + distance * 110 + 'px)';
  hero.style.opacity = Math.max(0,1 - distance * 1.7);
  controls.style.opacity=Math.max(0,1-distance*3);
  controls.style.visibility=distance>.35?'hidden':'visible';
  for (const title of titles) {
    const offset = Math.max(0, Math.min(1, title.getBoundingClientRect().top / innerHeight));
    title.style.transform = 'translateX(' + offset * 6 + 'vw)';
  }
}
addEventListener('scroll', update, {passive:true});
addEventListener('resize',update);
update();
const portrait = document.querySelector('.portrait');
const cards = [...document.querySelectorAll('.project')];
function depth(){
  if(reducedMotion.matches)return;
  const box=portrait.getBoundingClientRect();
  const shift=Math.max(-1,Math.min(1,(box.top+box.height/2)/innerHeight-.5));
  portrait.style.setProperty('--turn',shift*-26+'deg');
  portrait.style.setProperty('--pitch',shift*12+'deg');
  portrait.style.setProperty('--rise',shift*35+'px');
  for(const [index,card] of cards.entries()){
    const rect=card.getBoundingClientRect();
    const delta=Math.max(-1,Math.min(1,(rect.top+rect.height/2)/innerHeight-.5));
    const preview=card.querySelector('.preview');
    const side=index%2 ? -1 : 1;
    card.style.setProperty('--text-lift',delta*46+'px');
    preview.style.setProperty('--lift',delta*(innerWidth<=950?-24:-90)+'px');
    preview.style.setProperty('--offset',delta*5+'%');
    preview.style.setProperty('--shine',50+delta*55+'%');
    if(!preview.matches(':hover')){
      preview.style.setProperty('--pitch',delta*13+'deg');
      preview.style.setProperty('--turn',delta*side*17+'deg');
    }
  }
}
for(const card of cards){
  const preview=card.querySelector('.preview');
  preview.addEventListener('pointermove',event=>{
    if(reducedMotion.matches||event.pointerType!=='mouse')return;
    const rect=preview.getBoundingClientRect();
    preview.style.setProperty('--pitch',((.5-(event.clientY-rect.top)/rect.height)*8)+'deg');
    preview.style.setProperty('--turn',(((event.clientX-rect.left)/rect.width-.5)*10)+'deg');
  });
  preview.addEventListener('pointerleave',depth);
}
addEventListener('scroll',depth,{passive:true});
addEventListener('resize',depth);
depth();
