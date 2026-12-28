import * as THREE from './three.module.min.js';

const canvas = document.querySelector('canvas');
const toggle = document.querySelector('#motion');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let playing = !reduced.matches;
let visible = true;
let scroll = 0;
let target = 0;
let time = 0;
let pointer = 0;
let tilt = 0;
const uniforms = {
  size: {value: new THREE.Vector2()},
  sun: {value: new THREE.Vector2()},
  phase: {value: 0},
  clock: {value: 0}
};
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(48, 1, .1, 260);
const sky = new THREE.Mesh(new THREE.PlaneGeometry(2,2), new THREE.ShaderMaterial({
  uniforms, depthWrite:false, depthTest:false,
  vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `
    uniform vec2 size,sun;
    uniform float phase,clock;
    float hash(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}
    float noise(vec2 p){
      vec2 i=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
    void main(){
      vec2 uv=gl_FragCoord.xy/size;
      vec2 p=(uv-sun)*vec2(size.x/size.y,1.);
      float d=length(p);
      vec3 glow=mix(vec3(1.,.43,.15),vec3(.24,.63,1.),phase);
      vec3 col=mix(vec3(.035,.045,.065),vec3(.07,.085,.12),uv.y);
      col+=glow*(.43*exp(-d*4.)+.28*exp(-abs(p.y)*6.-abs(p.x)*1.5));
      vec2 grid=uv*size/12.;
      float star=hash(floor(grid));
      float dotSize=length(fract(grid)-vec2(.5));
      col+=smoothstep(.975,1.,star)*exp(-dotSize*dotSize*80.)*(.45+.3*sin(clock+star*200.))*smoothstep(.45,.75,uv.y);
      float r=.106;
      col+=glow*.48*exp(-abs(d-r)*21.);
      vec3 disk=mix(vec3(1.,.68,.31),vec3(1.,.96,.78),smoothstep(-r,r,p.y));
      float craters=noise(p*65.)*.45+noise(p*110.)*.25+noise(p*24.)*.3;
      disk=mix(disk,vec3(.76,.87,1.)*(.7+.34*craters),phase);
      col=mix(col,disk,1.-smoothstep(r-.001,r+.001,d));
      vec2 wind=vec2(uv.x*5.-clock*.12,uv.y*28.+sin(uv.x*5.+clock*.18)*1.2);
      float vapor=noise(wind)*.55+noise(wind*2.6)*.3+noise(wind*6.)*.15;
      float clouds=smoothstep(.49,.78,vapor)*smoothstep(.24,.58,uv.y)*(1.-smoothstep(.65,.98,uv.y));
      col=mix(col,vec3(.13,.16,.2)+glow*(.13+.6*exp(-d*4.)),clouds*.63);
      // Distant silhouettes pass in front of the light.
      for(int i=0;i<7;i++){
        float f=float(i);
        float speed=.027+.003*sin(f*9.);
        float x=mod(clock*speed+f*.031+.52,1.35)-.15;
        float y=.58+.09*sin(x*5.+f*.25)+.024*cos(f*3.)+phase*.12;
        vec2 wing=(uv-vec2(x,y))*vec2(size.x/size.y,1.);
        float span=.008+.003*cos(f*7.);
        float flap=.22+.35*sin(clock*5.+f*3.);
        float shape=abs(wing.y-abs(wing.x)*flap-sin(abs(wing.x)*3.14/span)*.002);
        float bird=(1.-smoothstep(.0005,.0017,shape))*(1.-smoothstep(span*.8,span,abs(wing.x)));
        col=mix(col,vec3(.025,.018,.02),bird*(1.-phase));
      }
      vec2 trail=uv-vec2(.92-mod(clock*.19,1.5),.83-mod(clock*.19,1.5)*.34);
      float streak=exp(-abs(trail.y-trail.x*.34)*900.)*exp(-abs(trail.x)*16.);
      col+=vec3(.7,.81,1.)*streak*step(0.,trail.x)*(.35+.65*phase);
      col*=1.-.68*smoothstep(.35,.98,1.-uv.x);
      col+=.025*(hash(gl_FragCoord.xy)-.5);
      gl_FragColor=vec4(col,1.);
    }`
}));
sky.frustumCulled=false;
sky.renderOrder=-1;
scene.add(sky);

function noise(x,z) {
  const ix=Math.floor(x), iz=Math.floor(z);
  const hash=(a,b)=>{const t=Math.sin(a*127.1+b*311.7)*43758.545;return t-Math.floor(t);};
  const u=x-ix,v=z-iz;
  const a=u*u*(3-2*u), b=v*v*(3-2*v);
  return THREE.MathUtils.lerp(THREE.MathUtils.lerp(hash(ix,iz),hash(ix+1,iz),a),
    THREE.MathUtils.lerp(hash(ix,iz+1),hash(ix+1,iz+1),a),b);
}
const terrain=new THREE.PlaneGeometry(260,190,560,410);
terrain.rotateX(-Math.PI/2);
const vertices=terrain.attributes.position;
for(let i=0;i<vertices.count;i++){
  const x=vertices.getX(i),z=vertices.getZ(i)-78;
  const ridge=1-Math.abs(noise(x*.055,z*.065)*2-1);
  const rough=noise(x*.16,z*.16)*.48+noise(x*.38,z*.38)*.22+noise(x*.9,z*.9)*.09;
  const height=(ridge*.8+rough)*Math.min(1,Math.abs(z)*.035);
  const valley=Math.exp(-Math.pow((x+z*.25)/14,2));
  const hills=height*(3+10*(1-valley))*(.55+.45*Math.sin(z*.17+x*.09));
  vertices.setXYZ(i,x,hills-4,z);
}
terrain.computeVertexNormals();
const ground=new THREE.Mesh(terrain,new THREE.ShaderMaterial({
  uniforms,
  vertexShader:`
    varying vec3 world,n;
    varying vec2 coord;
    void main(){
      world=position;n=normal;coord=uv;
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }`,
  fragmentShader:`
    uniform vec2 size,sun;
    uniform float phase,clock;
    varying vec3 world,n;
    varying vec2 coord;
    void main(){
      vec2 uv=gl_FragCoord.xy/size;
      vec3 light=mix(vec3(1.,.48,.19),vec3(.28,.65,1.),phase);
      float distanceToEye=length(world-cameraPosition);
      float facing=max(0.,dot(normalize(n),normalize(vec3(.65,.35,-.7))));
      float rim=pow(1.-max(0.,dot(normalize(n),normalize(cameraPosition-world))),3.);
      float fog=1.-exp(-distanceToEye*.013);
      float glow=exp(-length((uv-sun)*vec2(size.x/size.y,1.))*3.4);
      vec3 color=vec3(.018,.025,.036)+light*(facing*facing*.43+rim*.24);
      vec2 grid=coord*vec2(560.,410.);
      vec2 lines=abs(fract(grid-.5)-.5)/max(fwidth(grid),vec2(.001));
      float wire=1.-min(min(lines.x,lines.y),1.);
      float ripple=pow(.5+.5*sin(world.z*.34+world.x*.12+clock*.6),12.);
      float gust=pow(.5+.5*sin(world.x*.32+world.z*.24-clock*1.8),10.);
      color+=light*gust*.065*exp(-distanceToEye*.02);
      color+=light*wire*(.13+.23*ripple)*exp(-distanceToEye*.025);
      color=mix(color,vec3(.075,.08,.1)+light*(.12+.66*glow),fog);
      color*=1.-.85*smoothstep(.32,1.,1.-uv.x);
      gl_FragColor=vec4(color,1.);
    }`
}));
scene.add(ground);
const dust = new THREE.BufferGeometry();
const particles = new Float32Array(480*3);
for(let i=0;i<particles.length;i+=3){
  particles[i]=Math.random()*2-1;
  particles[i+1]=Math.random()*2-1;
  particles[i+2]=Math.random();
}
dust.setAttribute('position',new THREE.BufferAttribute(particles,3));
const wind = new THREE.Points(dust,new THREE.ShaderMaterial({
  uniforms,transparent:true,depthTest:false,depthWrite:false,
  vertexShader:`
    uniform float clock;
    varying float intensity;
    void main(){
      float speed=.04+position.z*.15;
      float x=mod(position.x+clock*speed+1.,2.)-1.;
      float y=position.y+.055*sin(x*6.+clock*.7+position.z*15.);
      intensity=smoothstep(-.4,.1,x)*(.35+.65*sin(position.z*75.+clock*1.4));
      gl_Position=vec4(x,y,0.,1.);
      gl_PointSize=1.+position.z*3.;
    }`,
  fragmentShader:`
    uniform float phase;
    varying float intensity;
    void main(){
      vec3 tint=mix(vec3(1.,.76,.47),vec3(.7,.88,1.),phase);
      gl_FragColor=vec4(tint,intensity*.65*(1.-smoothstep(.04,.5,length(gl_PointCoord-.5))));
    }`
}));
wind.frustumCulled=false;
wind.renderOrder=2;
scene.add(wind);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
function resize(){
  camera.aspect=innerWidth/innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth,innerHeight,false);
  renderer.getDrawingBufferSize(uniforms.size.value);
  draw();
}
function draw(){
  const mobile=innerWidth<740;
  const travel=Math.min(scroll,1);
  const orbit=Math.sin(travel*4.8);
  camera.position.set(4*orbit+tilt+Math.sin(time*.25)*.3,7+travel*6+Math.sin(time*.38)*.12,-travel*88+11);
  camera.rotation.set(-.07+travel*.12,-.045+orbit*.12+tilt*.012,.025*orbit);
  uniforms.sun.value.set((mobile?.72:.76)-travel*.32+tilt*.012,(mobile?.72:.57)+travel*.17);
  uniforms.phase.value=THREE.MathUtils.smoothstep(travel,0,.58);
  uniforms.clock.value=time;
  renderer.render(scene,camera);
}
let previousFrame;
function frame(now){
  const delta = previousFrame === undefined ? 0 : Math.min(.08,(now-previousFrame)/1000);
  previousFrame = now;
  time+=delta;
  scroll+=(target-scroll)*(1-Math.exp(-delta*5));
  tilt+=(pointer-tilt)*(1-Math.exp(-delta*3));
  draw();
}
function setMotion(){
  toggle.textContent=playing?'Ⅱ':'▶';
  toggle.title=playing?'Pause animation':'Play animation';
  toggle.setAttribute('aria-label',toggle.title);
  renderer.setAnimationLoop(playing && visible ? frame : null);
  if(!playing)draw();
}
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  renderer.setAnimationLoop(playing && visible ? frame : null);
}).observe(canvas);
window.addEventListener('resize',resize);
window.addEventListener('pointermove',e=>{pointer=e.clientX/innerWidth-.5;});
window.addEventListener('scroll',()=>{
  target=scrollY/(innerHeight*2.3);
  if(!playing && visible){scroll=target;draw();}
},{passive:true});
toggle.onclick=()=>{playing=!playing;setMotion();};
reduced.onchange=()=>{playing=!reduced.matches;setMotion();};
resize();
setMotion();
