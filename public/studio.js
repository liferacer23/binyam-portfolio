const tasks = [
  ['I lead engineering work on Tangible’s private markets platform. For a bidding feature, I define which investors can act, what the API must validate and how the interface should respond. I review those decisions with developers and QA before release.', '#ffb880'],
  ['I built the dashboards that help investors follow a position from listing to transaction. My work connected React screens to Node.js APIs and the underlying data models. I also improved how the interface handles missing data and failed requests.', '#58d5ba'],
  ['I developed the shopping experience for a custom sticker store using React and Next.js. I worked on the cart, checkout and customer accounts, and fixed a loading issue that prevented customers from opening their saved designs on the My Stickers page.', '#f3a0c3'],
  ['I built Atlassian Forge integrations for teams that managed issues in Jira and documented projects in Confluence. I designed custom actions around the issue or page a user was viewing, so teams could complete tasks within their existing tools.', '#7eb8ff'],
  ['I built full-stack applications with a distributed team at Grandia Solutions. I connected React interfaces to backend services and adapted the layouts for different devices. I tested the same workflows on mobile and desktop and reviewed changes with teammates.', '#b9a4ff'],
  ['I worked directly with clients to turn business requirements into working web applications. I built React interfaces, designed REST APIs in Node.js and used MongoDB to store records. As requirements changed, I updated the database, API and interface together.', '#a9dd83']
];
const view = document.querySelector('.studio-view');
const caption = document.querySelector('.studio figcaption');
const roles = [...document.querySelectorAll('.roles details')];
const studio = document.querySelector('.studio');
const career = document.querySelector('.career');
const backdrop = document.querySelector('#experience');
const narrow = matchMedia('(max-width:950px)');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

let active = 0;
const scene = view.querySelector('.studio-scene');
const photos = ['team', 'code', 'shop', 'laptop', 'office', 'meeting'];
const scenes = photos.map(name => {
  const slide = document.createElement('img');
  slide.className = 'studio-slide';
  slide.src = '/images/' + name + '.jpg';
  slide.alt = '';
  scene.append(slide);
  return slide;
});
function select(index){
  active=index;
  const [text,color]=tasks[index];
  roles[index].style.setProperty('--role',color);
  roles[index].style.setProperty('--role-tint',color+'16');
  studio.style.borderColor=color+'75';
  studio.style.boxShadow='0 18px 80px '+color+'1a';
  backdrop.style.setProperty('--studio-glow',color+'18');
  caption.textContent=text;
  scenes.forEach((slide,i)=>slide.classList.toggle('active',i===index));
}
view.addEventListener('pointermove',event=>{
  if(motion.matches||event.pointerType!=='mouse')return;
  const rect=view.getBoundingClientRect();
  const x=(event.clientX-rect.left)/rect.width-.5;
  const y=(event.clientY-rect.top)/rect.height-.5;
  view.style.setProperty('--x',x*4+'%');
  view.style.setProperty('--y',y*4+'%');
});
view.addEventListener('pointerleave',()=>{
  view.style.removeProperty('--x');
  view.style.removeProperty('--y');
});
function place(){
  if(narrow.matches)roles[active].insertBefore(studio,roles[active].querySelector('p'));
  else if(studio.parentElement!==career)career.prepend(studio);
}
roles.forEach((role,index)=>role.addEventListener('toggle',()=>{
  if(!role.open)return;
  select(index);
  place();
  if(narrow.matches)requestAnimationFrame(()=>{
    const header=role.querySelector('summary');
    const top=header.getBoundingClientRect().top;
    if(top<80 || top+studio.offsetHeight+header.offsetHeight>innerHeight){
      header.scrollIntoView({block:'start',behavior:motion.matches?'instant':'smooth'});
    }
  });
}));
narrow.addEventListener('change',place);
place();
select(0);
