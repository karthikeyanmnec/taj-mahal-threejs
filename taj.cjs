// Taj Mahal • Node 18+ • node taj.cjs
// The pinned Three.js browser bundle includes its MIT license notice.
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {spawn}=require('node:child_process');
const dest=path.resolve('TajMahal.html');
const notice=`/**
 * Three.js r160 • Copyright © 2010-2023 three.js authors
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */`;
const engineTag='<script id="three-r160">';
const marker='<!-- Taj Mahal local walkthrough v1 -->';
async function engine(){
  if(fs.existsSync(dest)){
    const old=fs.readFileSync(dest,'utf8');
    if(!old.includes(marker))throw Error('Choose a folder without an unrelated TajMahal.html.');
    const cached=old.split(engineTag)[1]?.split('</script>')[0];
    if(cached?.includes('THREE')&&cached.length>400000)return cached;
  }
  if(typeof fetch!=='function')throw Error('Use Node.js 18 or newer.');
  for(const base of ['https://cdn.jsdelivr.net/npm/three@0.160.0/','https://unpkg.com/three@0.160.0/']){
    try{
      const r=await fetch(base+'build/three.min.js',{signal:AbortSignal.timeout(22000)});
      if(!r.ok)continue;
      const js=await r.text();
      if(js.length>400000 && js.includes('THREE') && !/<\/script/i.test(js))return notice+'\n'+js;
    }catch(e){console.warn(e.message)}
  }
  throw Error('Connect to the internet once so Three.js can be embedded.');
}
async function launch(){
  const library=await engine();
  const page=`<!doctype html>
${marker}
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Taj Mahal · Agra</title>
<style>
*{box-sizing:border-box}
html,body,#taj-tour{margin:0;width:100%;height:100%;overflow:hidden}
body{background:#102021;color:#fffaf0;font:14px system-ui,sans-serif}
#taj-tour{position:relative;isolation:isolate}
canvas{display:block;width:100%;height:100%;touch-action:none;cursor:grab}
canvas:active{cursor:grabbing}
output{position:absolute;top:45%;left:10%;right:10%;text-align:center;background:#172c30;padding:20px}
.brand,.toolbar,.guide,.pad{position:absolute;z-index:2}
.brand{left:clamp(16px,3vw,46px);top:27px;color:#152f40;pointer-events:none;text-shadow:0 1px 14px #fff8}
.brand strong{font:400 clamp(26px,3vw,47px) Georgia,serif;letter-spacing:-.04em;display:block}
.brand small{font:600 10px system-ui;letter-spacing:.23em;text-transform:uppercase}
.brand small:before{content:"";display:inline-block;width:24px;height:1px;vertical-align:middle;margin-right:9px;background:currentColor}
#taj-tour:has([data-sky="2"][aria-pressed=true]) .brand{color:#fff7e7;text-shadow:none}
.toolbar{right:3vw;top:32px;display:flex;gap:10px;align-items:center}
.lights,.pad,select,.guide{background:#10282eeb;border:1px solid #fff4;border-radius:26px;box-shadow:0 4px 24px #17263322;backdrop-filter:blur(12px)}
.lights,.pad{padding:4px;display:flex;align-items:center}
button,select{font:500 13px system-ui;color:inherit;cursor:pointer}
button{border:0;border-radius:22px;background:transparent;padding:10px 15px}
button[aria-pressed=true]{background:#fff5db;color:#213436}
button:hover:not([aria-pressed=true]){background:#ffffff20}
select{padding:13px 16px}
select option{background:#18373d}
.guide{bottom:22px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:18px;white-space:nowrap;padding:12px 21px;font-size:12px}
.guide b{color:#f7dca8;font-weight:600;margin-right:4px}
#taj-tour .pad{display:none;touch-action:none;bottom:18px;left:50%;transform:translateX(-50%)}
.pad button{width:51px;height:48px;font-size:18px;user-select:none}
.bare .toolbar,.bare .guide,.bare .brand,#taj-tour.bare .pad{display:none}
@media(pointer:coarse){.guide{display:none}#taj-tour .pad{display:flex}}
@media(max-width:820px){
.brand{top:14px}.brand small{font-size:9px}.toolbar{top:15px;right:14px}
select{position:fixed;bottom:18px;right:14px;padding:10px}
.guide{left:12px;transform:none;bottom:18px;gap:12px}.guide span:nth-child(n+4){display:none}
button{font-size:12px;padding:9px}
}
@media(max-width:560px){
.brand{top:12px}.toolbar{top:12px}.lights{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);white-space:nowrap}
select{position:static}.guide{display:none}#taj-tour .pad{bottom:72px}
}
@media(pointer:coarse) and (min-width:561px) and (max-width:820px){#taj-tour .pad{left:12px;transform:none}}

@media(min-width:821px) and (max-height:790px){
  .guide{bottom:10px;padding:8px 16px}
}
@media(min-width:821px) and (max-height:560px){
  .guide{display:none}
}

</style>
<body>
<div id="taj-tour">
<header class="brand"><strong>Taj Mahal</strong><small>Agra · India</small></header>
<div class="guide"><span><b>W A S D</b> Walk</span><span><b>Drag</b> Look</span><span><b>Shift</b> Run</span><span><b>L</b> Light</span><span><b>R</b> Reset</span><span><b>H</b> Hide</span></div>
<canvas aria-label="Walk through the Taj Mahal gardens and mausoleum. Drag to look around."></canvas>
<output aria-live="polite">Preparing the gardens…</output>
<div class="viz-controls toolbar">
<select class="form-select" aria-label="Viewpoint"></select>
<div class="viz-row lights">
<button class="btn" type="button" data-sky="0" aria-pressed="true">Daylight</button>
<button class="btn" type="button" data-sky="1">Golden hour</button>
<button class="btn" type="button" data-sky="2">Moonlight</button>
</div>
</div>
<div class="viz-row pad">
<button class="btn" type="button" data-key="KeyA" aria-label="Step left">←</button>
<button class="btn" type="button" data-key="KeyW" aria-label="Walk forward">↑</button>
<button class="btn" type="button" data-key="KeyS" aria-label="Walk backward">↓</button>
<button class="btn" type="button" data-key="KeyD" aria-label="Step right">→</button>
</div>
</div>
${engineTag}${library}</script>
<script>
${walkthrough.toString()}
try {
  walkthrough(window.THREE,document.getElementById('taj-tour'));
} catch(error) {
  const out=document.querySelector('#taj-tour output');
  out.hidden=false;
  out.textContent=window.THREE?'3D view unavailable. Check WebGL support. '+error.message:'Three.js could not load. Open the offline build instead.';
  console.error(error);
}
</script>
</body></html>`;
  fs.writeFileSync(dest,page);
  console.log('Offline walkthrough saved at',dest);
  const url=pathToFileURL(dest).href;
  const [program,...args]=process.platform==='win32'?['rundll32.exe','url.dll,FileProtocolHandler',url]:
     process.platform==='darwin'?['open',url]:['xdg-open',url];
  const child=spawn(program,args,{detached:true,stdio:'ignore',windowsHide:true});
  child.on('error',()=>console.log('Open the saved HTML in your browser.'));
  child.unref();
}
launch().catch(err=>{console.error(err.message);process.exitCode=1});

function walkthrough(T, root){
'use strict';
// Distances in metres. North is -Z. All heights refer to the garden terrace.
const P = {half:48, rise:6.4, run:12, width:16, steps:36, tower:43.4,
           face:28, corner:20, portal:30, recess:23, door:2.85};
const {abs, sin, cos, PI, hypot, min, max} = Math;
const clamp = (x,a,b) => max(a,min(b,x));
const pools = [[68,148],[158,255]];
const trees = [];
for (let side of [-1,1]) {
  for (let i=0;i<19;i++) {
    const z=74+i*9.75;
    if(abs(z-153)>6) trees.push([side*13.6,z,1.15,8.4+1.1*sin(i*4)]);
  }
  for (let i=0;i<12;i++) for(let x of [42,85,113]){
    const z=77+15*i+sin(i+x)*4;
    if(abs(z-153)>7) trees.push([side*(x+4*sin(i*5+x)),z,.65,0]);
  }
}
function level(x,z){
  if(abs(x)<=P.half && abs(z)<=P.half) return P.rise;
  if(abs(x)<=P.width/2 && z>P.half && z<P.half+P.run)
    return P.rise*Math.ceil((P.half+P.run-z)*P.steps/P.run)/P.steps;
  return 0;
}
function clear(x,z){
  const a=abs(x), b=abs(z), u=max(a,b), v=min(a,b), r=.42;
  if(a>122 || z< -57 || z>288) return false;
  if(a<5.8+r && pools.some(([l,h])=>z>l-r && z<h+r)) return false;
  if(a>78 && a<112 && b<32) return false;
  if(z>265 && a>5.5 && a<30 && z<286.7) return false;
  if(z>271 && z<275 && a>=28) return false;
  if(hypot(a-P.tower,b-P.tower)<3.45) return false;
  if(z>47.6 && z<60.4 && abs(a-8.25)<.72) return false;
  // Octagonal perimeter, four vestibules and crossing gallery.
  if(u<P.portal+r && v<11.6+r){
    if(u>P.recess+r && v<7.45) return true;
    if(v<P.door-r && u>8) return true;
    if(u>8 || a+b>11) return false;
  } else if(u<P.face+r && a+b<P.face+P.corner+.6) return false;
  if((u>7.34 || a+b>10.36) && u<=8 && v>P.door-r) return false;
  if(a<2.46 && b<2.48) return false;
  if(z>65 && trees.some(([tx,tz,t])=>abs(z-tz)<2 && hypot(x-tx,z-tz)<t+r+.13)) return false;
  return true;
}
function advance(person,dx,dz){
  const count=max(1,Math.ceil(hypot(dx,dz)/.12));
  for(let i=0;i<count;i++) for(const axis of ['x','z']){
    const x=person.x+(axis==='x'?dx/count:0), z=person.z+(axis==='z'?dz/count:0);
    if(clear(x,z) && abs(level(x,z)-level(person.x,person.z))<.24){
      person.x=x; person.z=z;
    }
  }
}
const views=[
  ['Reflection',0,150.3,0,-.012,59],
  ['Great Gate',0,281,0,.073,48],
  ['Marble steps',0,65,0,.39,75],
  ['Pishtaq',0,39,0,.54,81],
  ['Tomb chamber',0,6.6,0,.14,80],
  ['Mosque',-56,9,1.36,.22,78],
  ['Jawab',56,9,-1.36,.22,78],
  ['Yamuna',0,-53,0,0,71],
  ['Charbagh',-35,46,Math.PI+.28,.02,73]
];
function verifyWalk(){
  const check=(v,msg)=>{if(!v) throw Error(msg)};
  for(let [name,x,z] of views) check(clear(x,z),name);
  for(let s of [-1,1]){
    let test={x:0,z:281};
    for(let [x,z] of [[0,261],[s*8,261],[s*8,65],[0,65],[0,32],[0,25],[0,6]]){
      advance(test,x-test.x,z-test.z);
      check(hypot(test.x-x,test.z-z)<.001,'Walk to '+[x,z]);
    }
    check(level(test.x,test.z)===P.rise,'Stair ascent');
    advance(test,0,60);
    check(level(test.x,test.z)===0,'Stair descent');
    test={x:s*19,z:65}; advance(test,0,-60);
    check(test.z>=48,'Plinth edge');
  }
  for(let [x,z] of [[3,8],[8,3],[5.8,5.8],[3,16],[9,25],[15,28],[25,282],[95,0],[13.6,74]]){
    check(!clear(x,z),'Wall or tree '+[x,z]);
  }
  const start=views[0],pitch=start[4],halfFov=start[5]*PI/360;
  for(const top of [72,-72])check(abs(Math.atan2(top-1.74,start[2])-pitch)<halfFov,'Dome framing');
  check(!clear(0,95)&&!clear(0,-59)&&!clear(0,0)&&!clear(43,43),'Boundary');
}
verifyWalk();

const stage=root.querySelector('canvas'), msg=root.querySelector('output');
const renderer=new T.WebGLRenderer({canvas:stage,antialias:true,alpha:false});
renderer.setPixelRatio(min(1.65,window.devicePixelRatio||1));
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate=false;
const scene=new T.Scene(), camera=new T.PerspectiveCamera(56,1,.065,1350);
scene.name='Taj Mahal | Agra';
const V=T.Vector3, C=T.Color, tau=2*PI;
let seed=72811;
function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
function attach(parent,obj,name,x=0,y=0,z=0){
  obj.name=name; obj.position.set(x,y,z); parent.add(obj);return obj;
}
const group=(p,name,...xyz)=>attach(p,new T.Group(),name,...xyz);
const world=group(scene,'Riverfront ensemble');
const cube=new T.BoxGeometry(1,1,1), ball=new T.SphereGeometry(1,16,12);
const geo=new Map();
function cached(key,create){if(!geo.has(key))geo.set(key,create());return geo.get(key)}
function add(p,g,m,x,y,z,name=m.name){
  const obj=attach(p,new T.Mesh(g,m),name,x,y,z);
  obj.castShadow=true; obj.receiveShadow=true;
  return obj;
}
function box(p,m,x,y,z,w,h,d,name){
  let o=add(p,cube,m,x,y,z,name);o.scale.set(w,h,d);return o;
}
function orb(p,m,x,y,z,a,b=a,c=a){
  let o=add(p,ball,m,x,y,z);o.scale.set(a,b,c);return o;
}
function cyl(p,m,x,y,z,r,h,rt=r,n=32){
  const shape=cached('c'+[rt/r,n],()=>new T.CylinderGeometry(rt/r,1,1,n));
  let o=add(p,shape,m,x,y,z);o.scale.set(r,h,r);return o;
}
function lathe(p,m,r,h,points,name){
  const shape=cached('l'+points,()=>{
    const path=new T.SplineCurve(points.map(a=>new T.Vector2(...a)));
    return new T.LatheGeometry(path.getPoints(42),64);
  });
  const o=add(p,shape,m,0,0,0,name);o.scale.set(r,h,r);return o;
}
// Keep major assemblies independent. Collapse only matching direct siblings.
function batch(parent){
  const bins=new Map();
  for(const obj of parent.children.slice()){
    if(obj.isGroup){batch(obj);continue}
    if(!obj.isMesh || obj.isInstancedMesh)continue;
    const k=[obj.geometry.id,obj.material.id,obj.castShadow,obj.receiveShadow].join('/');
    if(!bins.has(k))bins.set(k,[]);
    bins.get(k).push(obj);
  }
  for(const set of bins.values()){
    if(set.length<3)continue;
    const a=set[0], b=new T.InstancedMesh(a.geometry,a.material,set.length);
    b.name=a.name+' × '+set.length;b.castShadow=a.castShadow;b.receiveShadow=a.receiveShadow;
    set.forEach((o,i)=>{o.updateMatrix();b.setMatrixAt(i,o.matrix);parent.remove(o)});
    parent.add(b);
  }
}
function paint(name,color,extra={}){return new T.MeshLambertMaterial({name,color,...extra})}
function pattern(name,background,draw,repeat=1){
  const c=document.createElement('canvas');c.width=c.height=512;
  let ctx=c.getContext('2d');ctx.fillStyle=background;ctx.fillRect(0,0,512,512);
  draw(ctx);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
  map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(repeat,repeat);
  map.anisotropy=min(8,renderer.capabilities.getMaxAnisotropy());
  return paint(name,0xffffff,{map});
}
function rock(ctx){
  for(let i=0;i<12000;i++){
    ctx.fillStyle=random()<.5?'#5d451309':'#fffaff18';
    ctx.fillRect(random()*512,random()*512,random()*3,random()*2);
  }
  for(let i=0;i<40;i++){
    let y=random()*512;
    ctx.beginPath();ctx.moveTo(0,y);ctx.bezierCurveTo(150,y-80,300,y+65,512,y-30);
    ctx.strokeStyle='#6f695506';ctx.lineWidth=random()*6;ctx.stroke();
  }
}
function tile(name,bg,count){
  return pattern(name,bg,c=>{
    rock(c);c.strokeStyle='#582f242d';c.lineWidth=1.4;
    for(let i=0;i<512;i+=64)for(let j=0;j<512;j+=64){
      c.fillStyle=random()<.5?'#481b0d0c':'#ffffff0e';c.fillRect(i,j,64,64);c.strokeRect(i,j,64,64);
    }
  },count);
}
const marble=pattern('Makrana marble','#fff8e9',rock),
  ivory=paint('Ivory cornice',0xfff8e6),grey=paint('Marble relief',0xc8bda9),
  gold=paint('Gilt brass',0xc69036),bronze=paint('Finial bronze',0x634525),
  ink=paint('Black stone inlay',0x363139),shade=paint('Inner vault',0xb0a390),
  red=pattern('Red sandstone','#bb583b',rock),rose=paint('Ochre relief',0xde8861),
  dark=paint('Deep shadow',0x393236),path=tile('Sandstone paving','#bd6c54',11),
  terrace=tile('Marble flagstones','#ece4d4',9),green=pattern('Charbagh lawns','#729043',rock,13),
  hedge=paint('Box hedges',0x426237),leaf=paint('Cypress',0x204632),
  leafy=[0x487235,0x6f8d43,0x355833,0x617f35].map(c=>paint('Orchard',c)),
  bark=paint('Bark',0x684731);
const jali=pattern('Jali star lattice','#29222b',c=>{
  c.strokeStyle='#d4be9a';c.lineWidth=4;
  for(let x=0;x<=512;x+=64)for(let y=0;y<=512;y+=64)
    for(let i=0;i<2;i++){
      c.save();c.translate(x,y);c.rotate(i*PI/4);c.strokeRect(-23,-23,46,46);c.restore()
    }
},2);
const floral=pattern('Pietra dura garland','#f6ead4',c=>{
  for(let y=0;y<512;y+=64)for(let x=0;x<512;x+=64){
    c.save();c.translate(x+32,y+32);
    for(let i=0;i<8;i++){
      c.rotate(PI/4);c.fillStyle=i%2?'#326b62':'#a0442c';
      c.beginPath();c.ellipse(0,14,5,11,0,0,tau);c.fill();
    }
    c.fillStyle='#b9914c';c.beginPath();c.arc(0,0,6,0,tau);c.fill();c.restore();
  }
});
const rosette=pattern('Stone medallion','#faf1d8',c=>{
  c.translate(256,256);
  for(let i=0;i<24;i++){
    c.rotate(PI/12);
    c.fillStyle=i%2?'#a23728':'#194346';c.beginPath();
    c.ellipse(0,122,22,100,0,0,tau);c.fill();
  }
  c.fillStyle='#b68038';c.beginPath();c.arc(0,0,40,0,tau);c.fill();
});
// Each arch is a cut-out spandrel with real soffits. Local front points +Z.
function arch(p,m,x,y,z,width,height,opening,apex,depth){
  const key='arch'+[width,height,opening,apex,depth];
  const g=cached(key,()=>{
    const w=width/2,r=opening/2,h=apex-.99*r,s=new T.Shape();
    s.moveTo(-w,0);s.lineTo(-r,0);s.lineTo(-r,h);
    s.bezierCurveTo(-r,h+.54*r,-.56*r,apex-.23*r,0,apex);
    s.bezierCurveTo(.56*r,apex-.23*r,r,h+.54*r,r,h);
    s.lineTo(r,0);s.lineTo(w,0);s.lineTo(w,height);s.lineTo(-w,height);s.closePath();
    return new T.ExtrudeGeometry(s,{depth,bevelEnabled:false,curveSegments:20});
  });
  return add(p,g,m,x,y,z-depth,'Vaulted arch');
}
function frame(p,m,x,y,z,w,h,t,d=.06){
  for(let sign of [-1,1])box(p,m,x+sign*(w-t)/2,y+h/2,z,t,h,d);
  box(p,m,x,y+h-t/2,z,w-2*t,t,d);
}
function medals(p,x,y,z,d){
  for(let sign of [-1,1])add(p,cached('medal',()=>new T.CircleGeometry(1,36)),rosette,
    sign*x,y,z,'Pietra dura').scale.setScalar(d);
}
function niche(p,x,y,z,w,h,clad,edge){
  const t=w*.72;
  box(p,jali,x,y+h*.46,z-.96,w*.94,h*.92,.12);
  arch(p,shade,x,y,z-.22,w,h,t*.92,h*.81,.77);
  arch(p,edge,x,y,z-.08,w,h,t*.965,h*.85,.15);
  arch(p,clad,x,y,z,w,h,t,h*.875,.09);
  frame(p,edge,x,y+.08,z+.02,w*.93,h-.35,.105);
  box(p,edge,x,y+.1,z+.06,w,.2,.35);
}
function spike(p,x,y,z,s){
  cyl(p,bronze,x,y+1.33*s,z,.095*s,2.7*s,.035*s,12);
  for(let i=0;i<3;i++)orb(p,i===0?bronze:gold,x,y+(.48+.72*i)*s,z,(.28-.052*i)*s,(.36-.07*i)*s,(.28-.052*i)*s);
}
const onion=[[.82,0],[.92,.1],[1,.28],[.98,.44],[.87,.605],[.68,.735],[.42,.845],[.19,.93],[.055,1]];
function dome(p,x,y,z,r,h,fin){
  const a=group(p,'Onion dome',x,y,z);
  lathe(a,marble,r,h,onion,'Dome shell');
  cyl(a,grey,0,.015*h,0,.87*r,.03*h);
  cyl(a,ivory,0,.039*h,0,.885*r,.02*h);
  const cap=group(a,'Lotus crown',0,.847*h,0);
  lathe(cap,grey,r,h,[[.433,0],[.34,.05],[.18,.104],[.1,.16]],'Lotus');
  for(let i=0;i<24;i++){
    let t=i*tau/24;
    let petal=orb(cap,ivory,sin(t)*r*.285,h*.068,cos(t)*r*.285,.037*r,.182*r,.038*r);
    petal.rotation.order='YXZ';petal.rotation.y=t;petal.rotation.x=-1.02;
  }
  cyl(a,bronze,0,h*1.012,0,.085*r,h*.032,.055*r);
  spike(a,0,h*1.023,0,fin);
  return a;
}
function pavilion(p,name,x,y,z,r,mat=marble){
  const a=group(p,name,x,y,z);
  cyl(a,grey,0,.14*r,0,r,.28*r,r,8);
  cyl(a,mat,0,.34*r,0,1.04*r,.18*r,1.04*r,8);
  for(let i=0;i<8;i++){
    let t=i*PI/4;
    cyl(a,mat,.83*r*sin(t),1.16*r,.83*r*cos(t),.095*r,1.56*r,.083*r,8);
    orb(a,ivory,.83*r*sin(t),1.77*r,.83*r*cos(t),.16*r,.15*r,.16*r);
  }
  cyl(a,grey,0,1.92*r,0,1.15*r,.1*r,1.18*r,8);
  cyl(a,ivory,0,2.045*r,0,1.21*r,.15*r,.98*r,8);
  cyl(a,mat,0,2.21*r,0,.88*r,.21*r,.86*r,16);
  orb(a,marble,0,2.35*r,0,.86*r,.78*r,.86*r);
  spike(a,0,3.05*r,0,.31*r);
  return a;
}

function mausoleum(){
  const main=group(world,'Mausoleum',0,P.rise,0);
  const names=['South','East','North','West'];
  for(let i=0;i<4;i++){
    const side=group(main,names[i]+' facade');side.rotation.y=i*PI/2;
    const gate=group(side,'Pishtaq',0,0,30);
    arch(gate,shade,0,0,-.59,23.2,28.8,15.6,23.7,6.55);
    arch(gate,ivory,0,0,-.35,23.2,28.8,15.95,24.05,.25);
    arch(gate,ink,0,0,-.23,23.2,28.8,16.27,24.31,.13);
    arch(gate,marble,0,0,0,23.2,28.8,16.54,24.53,.24);
    frame(gate,ink,0,0,.045,21.23,27.7,.48,.1);
    frame(gate,floral,0,0,.107,20.94,27.53,.19,.04);
    frame(gate,grey,0,0,.08,22.6,28.43,.14,.17);
    frame(gate,ink,0,0,.04,19.55,26.9,.092,.1);
    medals(gate,6.55,22.48,.14,1.06);
    for(let s of [-1,1]){
      cyl(gate,ivory,s*11.45,14.95,.08,.42,29.9,.4,12);
      for(let h of [1.3,13,27.9,29.6])cyl(gate,grey,s*11.45,h,.08,.54,.3);
      orb(gate,marble,s*11.45,30.32,.08,.67,.89,.67);
      spike(gate,s*11.45,31,.08,.61);
      box(gate,floral,s*9,1.46,.06,1.25,2.7,.13);
      box(gate,grey,s*9.9,3,.09,2.99,.18,.21);
    }
    box(gate,ivory,0,28.84,-3.48,23.62,.36,7.53);
    // Deep entrance, reduced inner portal and a walk-through passage.
    arch(gate,shade,0,0,-7,16.3,24.2,5.7,10,1.05);
    frame(gate,ivory,0,0,-6.89,7.15,11.2,.39,.23);
    frame(gate,ink,0,0,-6.79,6.57,10.8,.085,.09);
    niche(gate,0,12,-6.91,6.35,7.9,grey,ivory);
    for(let s of [-1,1]){
      for(let j=0;j<2;j++)niche(gate,5.69*s,.28+9.22*j,-6.85,3.58,8.8,grey,ivory);
      box(gate,shade,s*3.38,5,-14.9,1.06,10,14.2);
      box(gate,floral,s*2.84,1.48,-14.9,.043,1.35,14.2);
      for(let z of [-9,-13,-17,-21])box(gate,grey,s*2.79,4.1,z,.14,8.2,.22);
    }
    box(gate,shade,0,10.1,-15,5.7,.24,14);
    for(let z of [-10,-15,-20])arch(gate,grey,0,0,z,5.83,10.12,5.44,9.25,.38);
    for(let s of [-1,1]){
      const bay=group(side,'Stacked balconies '+s,s*15.8,0,28);
      box(bay,marble,0,12.5,-3.73,8.4,25,5.32);
      for(let y of [0,12.5])niche(bay,0,y,0,8.4,12.5,marble,grey);
      for(let h of [2.44,12.47,24.77])box(bay,grey,0,h,.09,8.45,.18,.32);
      cyl(bay,ivory,4.12*s,13.16,0,.29,26.32);
      spike(bay,4.12*s,26.2,0,.73);
    }
    const cut=group(side,'Chamfered bay',24,0,24);cut.rotation.y=PI/4;
    box(cut,marble,0,12.5,-3.09,11.31,25,4.1);
    for(let y of [0,12.5])niche(cut,0,y,0,11.31,12.5,marble,grey);
    for(let h of [2.44,12.47,24.77])box(cut,grey,0,h,.1,11.33,.18,.32);
    // The small octagonal gallery surrounds the paired cenotaphs.
    const inner=group(side,'Inner gallery');
    arch(inner,grey,0,0,8.38,6.8,15,5.66,9,.5);
    const diagonal=group(inner,'Screen bay');diagonal.rotation.y=PI/4;
    box(diagonal,shade,0,7.5,8.45,6.96,15,.9);
    box(diagonal,jali,0,5.8,7.97,5.08,9.88,.12);
    frame(diagonal,ivory,0,.5,7.86,5.45,10.51,.22,.19);
    for(let h of [1,11.6,13.1])box(diagonal,floral,0,h,7.84,6.68,.46,.22);
    for(let j=0;j<2;j++){
      const a=group(inner,'Drum screen');a.rotation.y=j*PI/4;
      box(a,grey,0,15,8.2,6.92,1,.59);
      box(a,floral,0,14.4,7.91,6.78,.5,.09);
    }
  }
  const roof=new T.Shape();
  [[20,28],[28,20],[28,-20],[20,-28],[-20,-28],[-28,-20],[-28,20],[-20,28]].forEach(([x,z],i)=>i?roof.lineTo(x,z):roof.moveTo(x,z));
  roof.closePath();
  let slab=add(main,new T.ExtrudeGeometry(roof,{depth:.68,bevelEnabled:false}),marble,0,24.98,0,'Roof terrace');
  slab.rotation.x=-PI/2;
  const hall=group(main,'Tomb chamber');
  const ceiling=paint('Vault interior',0xc3ab87,{side:T.BackSide});
  add(hall,new T.SphereGeometry(8.7,40,20,0,tau,0,PI/2),ceiling,0,15,0,'Inner cupola');
  cyl(hall,ivory,0,.11,0,2.89,.22,2.89,8);
  for(let s of [-1,1]){
    let h=s<0?.95:.76;
    box(hall,grey,s,.35,0,1.34,.34,2.8);
    box(hall,ivory,s,.49+h/2,0,1.05,h,2.44);
    box(hall,floral,s,.56+h,0,1.15,.14,2.52);
    box(hall,marble,s,.73+h,0,.91,.23,2.12);
  }
  const light=attach(hall,new T.PointLight(0xffcd8b,144,26,1.72),'Hanging light',0,6,0);
  cyl(hall,bronze,0,14,0,.04,15);
  orb(hall,new T.MeshBasicMaterial({color:0xffdd87}),0,6.6,0,.38,.64,.38).castShadow=false;
  const drum=group(main,'Central drum',0,25.65,0);
  cyl(drum,marble,0,3.65,0,11.9,7.3);
  for(let h of [.3,.95,6.9])cyl(drum,grey,0,h,0,12.2,.24);
  for(let i=0;i<64;i++){
    let a=tau*i/64;
    orb(drum,ivory,11.88*sin(a),1.99,11.88*cos(a),.47,1.02,.47);
  }
  const bulb=dome(main,0,32.93,0,13.6,25.9,2.13);bulb.name='Great marble dome';
  const crescent=add(bulb,new T.TorusGeometry(.75,.095,10,32,PI*1.25),bronze,0,31.22,0,'Crescent');
  crescent.rotation.z=PI*.875;
  for(let x of [-17.3,17.3])for(let z of [-17.3,17.3])
    pavilion(main,'Corner chhatri '+[x,z],x,25.63,z,4.95);
}
function minaret(x,z){
  const m=group(world,'Minaret '+(z>0?'S':'N')+(x>0?'E':'W'),x,P.rise,z);
  m.rotation.z=-Math.sign(x)*.009;m.rotation.x=Math.sign(z)*.009;
  cyl(m,grey,0,.3,0,3.04,.6,3.04,12);
  cyl(m,marble,0,1.06,0,2.79,1.02,2.59,12);
  for(let i=0;i<3;i++){
    const y=1.52+11.01*i,r=2.46-i*.237;
    cyl(m,marble,0,y+5.5,0,r,11.02,r-.237,40);
    for(let j=0;j<6;j++)cyl(m,grey,0,y+j*1.8+.29,0,r+.014-j*.039,.075);
    cyl(m,grey,0,y+10.04,0,r-.19,.55,r+.46,40);
    cyl(m,ivory,0,y+10.46,0,r+.63,.33);
    for(let j=0;j<32;j++){
      let a=tau*j/32;
      cyl(m,ivory,(r+.46)*sin(a),y+10.99,(r+.46)*cos(a),.075,.84,.075,6);
    }
    add(m,cached('rail'+i,()=>new T.TorusGeometry(r+.46,.13,8,64)),ivory,0,y+11.41,0,'Balcony rail').rotation.x=PI/2;
  }
  pavilion(m,'Lantern chhatri',0,34.58,0,1.97);
}
function redBuilding(s){
  const a=group(world,s<0?'West mosque':'East jawab',s*95,0,0);
  a.rotation.y=-s*PI/2;
  box(a,red,0,.59,0,62,1.2,31);
  box(a,red,0,8,-1.23,54,14,24.5);
  for(let y of [1.2,14.7,15.25])box(a,ivory,0,y,-.68,55,.3,26);
  for(let sign of [-1,1]){
    for(let z of [11.5,-12]){
      cyl(a,red,sign*26.5,8.5,z,2.42,15.5,2.42,8);
      for(let h of [2,8,15])cyl(a,ivory,sign*26.5,h,z,2.5,.28,2.5,8);
      pavilion(a,'Sandstone turret '+[sign,z],sign*26.5,16.22,z,2,red);
    }
    for(let i=0;i<2;i++)niche(a,sign*(12.1+i*8),1.23,11.94,7.92,13.28,red,ivory);
    const wall=group(a,'Side arches',27.3*sign,0,-1);
    wall.rotation.y=sign*PI/2;
    for(let x of [-7,0,7])niche(wall,x,1.2,0,6.9,13.1,red,ivory);
  }
  niche(a,0,1.24,13.26,16.33,18.97,red,ivory);
  box(a,ivory,0,20.29,12.58,16.65,.31,1.74);
  box(a,red,0,17.6,11.38,16.26,5.05,1.54);
  for(let i=-1;i<=1;i++){
    let r=i===0?7.41:5.64;
    cyl(a,rose,i*14,16.93,-1,r*.89,3.6);
    dome(a,i*14,18.69,-1,r,r*1.42,1.12);
  }
}
function greatGate(){
  const a=group(world,'Darwaza | south gate',0,0,275);
  for(let s of [-1,1]){
    box(a,red,16.8*s,9,0,17.6,18,17);
    box(a,ivory,16.8*s,17.96,0,17.7,.41,17.25);
    box(a,red,75*s,3.19,-2,99,6.4,2.4);
    box(a,rose,75*s,6.46,-2,99,.34,2.72);
    for(let j of [-1,1]){
      cyl(a,red,s*25,10,j*8,3.1,20,3.1,8);
      pavilion(a,'Gate tower '+[s,j],s*25,20,j*8,2.7,red);
    }
    const face=group(a,'Great arch '+s);face.rotation.y=s>0?0:PI;
    arch(face,red,0,0,9,18,22.5,11.92,18,9);
    frame(face,ivory,0,0,9.1,16.3,21.8,.59,.26);
    medals(face,5.81,17.89,9.2,.9);
    for(let k of [-1,1])for(let y of [0,8.9])niche(face,16*k,y,8.98,12,8.88,red,ivory);
    for(let j=0;j<11;j++)pavilion(face,'Crowning kiosk '+j,(j-5)*1.64,22.5,7.35,.71);
  }
}

const floor=group(world,'Sandstone terrace and paths');
const garden=group(world,'Charbagh');
const edging=group(world,'Pool coping and fountain bowls');
const plinth=group(world,'Marble plinth');
const steps=group(world,'South staircase');
function grounds(){
  box(floor,path,0,-1.53,117,249,3.02,350);
  box(floor,red,0,-4,-57.95,250,8,.28);
  box(floor,red,0,.37,-57.81,248,.74,.42);
  box(floor,ivory,0,.78,-57.81,248,.12,.49);
  for(let s of [-1,1]){
    box(floor,red,s*123.8,2.15,112,1.7,4.3,341);
    box(floor,rose,s*123.8,4.34,112,1.98,.23,341);
    for(let z of [109,201]) for(let x of [34.6,90.4]){
      const a=group(garden,'Garden quadrant '+[s*x,z]);
      const w=x<40?46:58;
      for(let k of [-1,1])for(let l of [-1,1]){
        const u=s*x+k*w*.25,v=z+l*21.7;
        box(a,green,u,.005,v,w/2-1.55,.055,41.4);
        for(let j of [-1,1]){
          box(a,hedge,u+j*(w/4-1.26),.184,v,.64,.31,40.03);
          box(a,hedge,u,.184,v+j*19.77,w/2-2.82,.31,.62);
        }
      }
    }
    for(let z of [109,206.5]){
      box(floor,ivory,s*10.6,.004,z,.22,.048,z<150?82:97);
      box(floor,ivory,s*6.48,.004,z,.115,.047,z<150?82:97);
    }
  }
  // Stagger the tree crowns while preserving the mirror symmetry of the avenues.
  const grove=group(garden,'Fruit trees'), avenue=group(garden,'Cypress avenues');
  const cypressGeo=cached('tree',()=>{
    const g=new T.SphereGeometry(1,16,24);
    const p=g.attributes.position;
    for(let i=0;i<p.count;i++){
      let y=p.getY(i),k=(.91-.34*y)*(.91+.2*random());
      p.setXYZ(i,p.getX(i)*k,y,p.getZ(i)*k);
    }
    g.computeVertexNormals();return g;
  });
  for(let [x,z,r,h] of trees){
    if(h){
      cyl(avenue,bark,x,.68,z,.21,1.36,.15,8);
      add(avenue,cypressGeo,leaf,x,.66+h/2,z).scale.set(r,h/2,r);
      for(let j=0;j<12;j++){
        let y=random(),u=j*2.4;
        const k=sin(PI*y)*(.89-.36*y);
        orb(avenue,leaf,x+k*cos(u),1+y*(h-1),z+k*sin(u),.37,1.05,.37);
      }
    }else{
      cyl(grove,bark,x,1.6,z,.35,3.2,.23,8);
      const height=4+random()*3;
      for(let j=0;j<8;j++){
        let a=j*2.4;
        orb(grove,leafy[j%4],x+sin(a)*2,height+random()*2,z+cos(a)*2,
            1.9+random(),2+random(),2.2);
      }
    }
  }
  for(let [lo,hi] of pools){
    for(let s of [-1,1]){
      box(edging,ivory,s*5.56,.09,(lo+hi)/2,.52,.24,hi-lo);
      box(edging,grey,s*5.27,.055,(lo+hi)/2,.09,.166,hi-lo);
      box(edging,ivory,0,.09,s===1?hi:lo,11.64,.24,.36);
    }
    for(let z=lo+6;z<hi-5;z+=9){
      cyl(edging,grey,0,.114,z,.35,.21,.46);
      cyl(edging,ivory,0,.237,z,.52,.07);
      cyl(edging,bronze,0,.324,z,.098,.14,.047);
    }
  }
  box(plinth,marble,0,3.1,0,96,6.24,96);
  box(plinth,terrace,0,6.31,0,96,.18,96);
  for(let i=0;i<4;i++){
    let face=group(plinth,'Base moulding '+i);face.rotation.y=i*PI/2;
    for(let h of [.32,.79,5.85])box(face,grey,0,h,48.023,96.12,.135,.095);
    box(face,ivory,0,6.13,48.07,96.2,.28,.24);
    for(let j=-10;j<=10;j++){
      let x=j*4.49;
      if(i===0 && abs(x)<10)continue;
      frame(face,grey,x,1.02,48.021,4.13,4.5,.085);
      box(face,grey,x,1.01,48.021,4.13,.085,.06);
    }
  }
  const run=P.run/P.steps;
  for(let j=0;j<P.steps;j++){
    const y=P.rise*(j+1)/P.steps,z=60-run*(j+.5);
    box(steps,marble,0,y/2,z,16,y,run);
    box(steps,grey,0,y-.048,z+run/2,.999*16,.047,.018);
    for(let s of [-1,1])box(steps,ivory,8.25*s,(y+.52)/2,z,.52,y+.52,run);
  }
  const bank=group(world,'Yamuna riverbank');
  box(bank,green,0,-6.49,-258,1000,3,160);
  for(let i=0;i<135;i++){
    let x=random()*650-325;
    orb(bank,leafy[i%4],x,-2.7,-192-random()*45,5+random()*16,3+random()*8,12);
  }
}
grounds();mausoleum();greatGate();
for(let s of [-1,1]){
  redBuilding(s);
  for(let t of [-1,1])minaret(P.tower*s,P.tower*t);
}
batch(world);
const sun=attach(scene,new T.DirectionalLight(0xfff7dd,2.2),'Sun');
sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-136,right:136,top:133,bottom:-133,near:1,far:580});
sun.shadow.camera.updateProjectionMatrix();
sun.shadow.bias=-.00019;sun.shadow.normalBias=.064;
sun.target.position.set(0,0,56);scene.add(sun.target);
const ambient=attach(scene,new T.HemisphereLight(0xe9f7ff,0xdcc3aa,1.8),'Sky bounce');
const skyParams={
  zenith:{value:new C()},horizon:{value:new C()},disc:{value:new C()},
  direction:{value:new V()},night:{value:0}
};
const noiseGLSL=`
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){
 vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}`;
const sky=new T.Mesh(new T.SphereGeometry(860,56,28),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:skyParams,
  vertexShader:`varying vec3 ray;
  void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:noiseGLSL+`
  varying vec3 ray;
  uniform vec3 zenith,horizon,disc,direction;
  uniform float night;
  void main(){
    vec3 d=normalize(ray);
    float h=max(d.y,0.);
    vec3 color=mix(horizon,zenith,1.-exp(-3.7*h));
    vec2 uv=d.xz/(h+.08)*2.3;
    float cloud=.54*noise(uv)+.25*noise(uv*2.2)+.14*noise(uv*5.)+.07*noise(uv*11.);
    color=mix(color,horizon*1.19,smoothstep(.55,.8,cloud)*.69*smoothstep(.01,.23,h));
    float dotL=max(0.,dot(d,direction));
    color+=disc*(.36*pow(dotL,16.)+.55*pow(dotL,390.)+1.45*smoothstep(.99978,.99986,dotL));
    vec2 cell=vec2(atan(d.z,d.x),asin(clamp(d.y,-1.,1.)))*228.;
    float star=step(.993,hash(floor(cell)))*(1.-smoothstep(.06,.22,length(fract(cell)-.5)));
    color+=vec3(star*night*smoothstep(.02,.33,h));
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
  }`
}));
sky.name='Agra sky';sky.renderOrder=-100;scene.add(sky);
const mirror=new T.PerspectiveCamera(),reflection=new T.WebGLRenderTarget(960,540);
const water=group(scene,'Reflecting pool');
const waterParams={reflected:{value:reflection.texture},clock:{value:0},tint:{value:new C()}};
function surface(river){
  return new T.ShaderMaterial({
    uniforms:waterParams,
    vertexShader:`varying vec4 clipPos; varying vec3 pos;
    void main(){
      pos=(modelMatrix*vec4(position,1.)).xyz;
      clipPos=projectionMatrix*viewMatrix*vec4(pos,1.);
      gl_Position=clipPos;
    }`,
    fragmentShader:noiseGLSL+`
    varying vec4 clipPos;varying vec3 pos;
    uniform sampler2D reflected;uniform float clock;uniform vec3 tint;
    void main(){
      vec2 uv=clipPos.xy/clipPos.w*.5+.5;
      vec2 p=pos.xz*vec2(1.6,5.);
      float waves=noise(p+clock*.42)+.46*noise(p*2.7-clock*.7)-.73;
      vec3 viewDir=normalize(cameraPosition-pos);
      float grazing=pow(1.-abs(viewDir.y),3.);
      vec3 r=texture2D(reflected,vec2(uv.x+.0019*waves,1.-uv.y+.007*waves)).rgb;
      vec3 result=`+(river?'tint*(1.1+waves*.32+grazing*.3)':'mix(tint*(1.+waves*.18),r,.28+.55*grazing)')+`;
      gl_FragColor=vec4(result,1.);
      #include <colorspace_fragment>
    }`
  });
}
const pond=surface(false);
for(let [l,h] of pools){
  const o=attach(water,new T.Mesh(new T.PlaneGeometry(10.62,h-l),pond),'Mirror '+l,0,.075,(l+h)/2);
  o.rotation.x=-PI/2;
}
const river=attach(scene,new T.Mesh(new T.PlaneGeometry(1200,168),surface(true)),'Yamuna River',0,-4.9,-142);
river.rotation.x=-PI/2;
const modes=[
  [0x438dd6,0xfff5dc,0xfff1cf,0xe9f6ff,0xe6c8af,2.28,2.03,[-.58,.86,.54],0x328f99],
  [0x785e94,0xffbd80,0xffb05a,0xffe0bd,0xa86a62,3.1,1.43,[-.92,.28,-.37],0x764f56],
  [0x04091e,0x47527b,0xc3dcff,0x8cafff,0x655887,.98,.68,[.52,.62,-1],0x112643]
];
let mode=0,dirty=true;
function lighting(n){
  mode=n;
  const [top,fog,col,up,down,key,fill,dir,tint]=modes[n];
  skyParams.zenith.value.set(top);skyParams.horizon.value.set(fog);
  skyParams.disc.value.set(col);skyParams.night.value=n===2?1:0;
  const axis=skyParams.direction.value.set(...dir).normalize();
  sun.position.copy(axis).multiplyScalar(256).add(sun.target.position);
  sun.color.set(col);sun.intensity=key;
  ambient.color.set(up);ambient.groundColor.set(down);ambient.intensity=fill;
  scene.fog=new T.FogExp2(fog,n===0?.00162:.0021);
  waterParams.tint.value.set(tint);
  renderer.shadowMap.needsUpdate=true;dirty=true;
  root.querySelectorAll('[data-sky]').forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)));
}

// Input uses mouse drag everywhere, plus optional pointer lock in a full browser.
const select=root.querySelector('select'), keys=new Set(), player={x:0,z:0};
let yaw=0,pitch=0,fov=56,height=1.74,drag=null,previous=0;
const eye=1.74;
function resize(){
  const w=max(1,stage.clientWidth), h=max(1,stage.clientHeight);
  renderer.setSize(w,h,false);
  camera.aspect=w/h;
  camera.fov=max(fov,2*Math.atan(.53/camera.aspect)*180/PI);
  camera.fov=min(103,camera.fov);
  camera.updateProjectionMatrix();
  const factor=min(1,1170/w,920/h);
  reflection.setSize(Math.ceil(w*factor),Math.ceil(h*factor));dirty=true;
}
function visit(i){
  const [label,x,z,heading,tilt,angle]=views[i];
  player.x=x;player.z=z;yaw=heading;pitch=tilt;fov=angle;
  height=level(x,z)+eye;select.value=String(i);keys.clear();resize();
}
function look(dx,dy){
  yaw-=dx*.0033;pitch=clamp(pitch-dy*.0033,-1.47,1.47);
  dirty=true;
}
views.forEach(([label],i)=>select.add(new Option(label,String(i))));
select.onchange=()=>{visit(Number(select.value));select.blur()};
root.querySelectorAll('[data-sky]').forEach((b,i)=>b.onclick=()=>{lighting(i);b.blur()});
root.querySelectorAll('[data-key]').forEach(b=>{
  b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys.add(b.dataset.key)};
  b.onlostpointercapture=()=>keys.delete(b.dataset.key);
});
stage.onpointerdown=e=>{
  e.preventDefault();
  if(document.pointerLockElement===stage)return;
  stage.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY};
};
stage.onlostpointercapture=()=>drag=null;
document.addEventListener('mousemove',e=>{
  if(document.pointerLockElement===stage)look(e.movementX,e.movementY);
});
stage.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId||document.pointerLockElement===stage)return;
  look(e.clientX-drag.x,e.clientY-drag.y);drag.x=e.clientX;drag.y=e.clientY;
};
stage.ondblclick=async()=>{try{await stage.requestPointerLock?.()}catch{ /* Drag remains available */ }};
window.addEventListener('keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey||e.target===select)return;
  if(['KeyW','KeyS','KeyD','KeyA','ShiftLeft','ShiftRight','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code)){
    e.preventDefault();keys.add(e.code);
  }
  if(e.repeat)return;
  if(e.code==='KeyL')lighting((mode+1)%3);
  if(e.code==='KeyR')visit(0);
  if(e.code==='KeyH')root.classList.toggle('bare');
  if(/^Digit[1-9]$/.test(e.code))visit(Number(e.code.slice(-1))-1);
});
window.addEventListener('keyup',e=>keys.delete(e.code));
window.addEventListener('blur',()=>{keys.clear();drag=null});
const down=k=>Number(keys.has(k));
function tick(dt){
  let f=down('KeyW')-down('KeyS'),s=down('KeyD')-down('KeyA');
  const speed=(down('ShiftLeft')||down('ShiftRight')?13:5.6)*dt/max(1,hypot(f,s));
  if(f||s){
    advance(player,(s*cos(yaw)-f*sin(yaw))*speed,(-s*sin(yaw)-f*cos(yaw))*speed);
    fov+=(73-fov)*min(1,dt*2.6);
    camera.fov=max(fov,min(103,2*Math.atan(.53/camera.aspect)*180/PI));
    camera.updateProjectionMatrix();dirty=true;
  }
  if(keys.size)look((down('ArrowRight')-down('ArrowLeft'))*dt*410,(down('ArrowDown')-down('ArrowUp'))*dt*410);
  const target=level(player.x,player.z)+eye;
  if(abs(height-target)>.0001){height+=(target-height)*(1-Math.exp(-dt*20));dirty=true}
  camera.position.set(player.x,height,player.z);camera.rotation.set(pitch,yaw,0,'YXZ');
  sky.position.copy(camera.position);
}
function draw(time){
  const dt=previous?min(.08,(time-previous)/1000):0;
  previous=time;tick(dt);
  waterParams.clock.value=time*.001;
  if(dirty){
    // Render the complete scene first so the static shadow map includes the ground.
    if(renderer.shadowMap.needsUpdate)renderer.render(scene,camera);
    mirror.copy(camera,false);mirror.position.y=.15-height;
    mirror.rotation.set(-pitch,yaw,0,'YXZ');
    water.visible=floor.visible=edging.visible=false;sky.position.copy(mirror.position);
    renderer.setRenderTarget(reflection);renderer.render(scene,mirror);
    renderer.setRenderTarget(null);
    water.visible=floor.visible=edging.visible=true;sky.position.copy(camera.position);
    dirty=false;
  }
  renderer.render(scene,camera);
  requestAnimationFrame(draw);
}
const observer=new ResizeObserver(resize);observer.observe(stage);
lighting(0);visit(0);draw(performance.now());
msg.hidden=true;
// Console access for live inspection and material or transform edits.
window.taj={scene,world,camera,renderer,views,visit,lighting,verifyWalk,clear,level,
  refresh:()=>{renderer.shadowMap.needsUpdate=true;dirty=true}};
}