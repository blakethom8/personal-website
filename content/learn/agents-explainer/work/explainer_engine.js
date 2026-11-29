(async()=>{
const $=s=>document.querySelector(s);
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x, lerp=(a,b,t)=>a+(b-a)*t, E=x=>{x=clamp(x);return x*x*(3-2*x)};
const back=x=>{x=clamp(x);const c=1.5;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fail=t=>{const d=document.createElement('div');d.className='fail';d.textContent=t;document.body.append(d)};
if(!window.THREE){fail('The 3D library did not load. Reload the page to try again.');return}
try{await Promise.race([Promise.all([document.fonts.load('600 30px "Bricolage Grotesque"'),document.fonts.load('500 30px "JetBrains Mono"')]),new Promise(r=>setTimeout(r,2500))])}catch(e){}

/* ---------- environments: one per section ---------- */
const ENV={
 'Opening: one call':{bg:'#060913',grid:'#4a63c8',glow:'#2a3fa8',wipe:0},
 'The second message':{bg:'#03141a',grid:'#2f9f93',glow:'#14605a',wipe:1},
 'A chat is a messaging pipeline':{bg:'#0d0820',grid:'#8a6cff',glow:'#4a2fa8',wipe:2},
 'Where is the history kept?':{bg:'#0b1220',grid:'#5b78b8',glow:'#26406e',wipe:3},
 'What goes on top?':{bg:'#150e06',grid:'#c08a34',glow:'#6e4a14',wipe:4},
 'What if it gets too long?':{bg:'#180909',grid:'#c8524a',glow:'#702420',wipe:1},
 'Who runs it?':{bg:'#06140b',grid:'#4fae6a',glow:'#1e5a30',wipe:2}};
const SECS=[...new Set(DATA.map(d=>d.sec))];
const N=DATA.length;

/* ---------- renderer ---------- */
const canvas=$('#stage');let R;
try{R=new THREE.WebGLRenderer({canvas,antialias:true})}catch(e){fail('This page needs WebGL. Open it in a current browser.');return}
R.outputEncoding=THREE.sRGBEncoding;R.setPixelRatio(Math.min(2,devicePixelRatio||1));
const ANISO=Math.min(8,R.capabilities.getMaxAnisotropy());
const S=new THREE.Scene();S.fog=new THREE.Fog(0,24,72);
const cam=new THREE.PerspectiveCamera(36,1,.1,200);
S.add(new THREE.HemisphereLight(0xcfd8ff,0x0a0a14,.9));const sun=new THREE.DirectionalLight(0xffffff,.9);sun.position.set(-6,10,12);S.add(sun);const rim=new THREE.DirectionalLight(0x6f80ff,.5);rim.position.set(8,3,-6);S.add(rim);
const C=h=>new THREE.Color(h).convertSRGBToLinear();
const K={io:'#ff7a63',llm:'#7fe05a',code:'#9c8bff',plain:'#9fb0d6'},DARK={io:'#3a1611',llm:'#12300c',code:'#1d1844',plain:'#1a2238'};
const X=x=>(x-160)/20,Y=y=>(90-y)/20;
const gt=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
const glow=(g,x,y,z,sx,sy,col,op,floor)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:gt,color:col,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));m.position.set(x,y,z);m.scale.set(sx,sy,1);if(floor){m.rotation.x=-Math.PI/2;m.userData.floor=1}g.add(m);return m};
function text(g,str,x,y,z,h,col,o){o=o||{};const px=64,font=`${o.w||500} ${px}px ${o.mono===false?'"Bricolage Grotesque",sans-serif':'"JetBrains Mono",monospace'}`,c=document.createElement('canvas'),q=c.getContext('2d');q.font=font;const w=Math.ceil(q.measureText(str).width)+16;c.width=w;c.height=px*1.4;q.font=font;q.fillStyle=col;q.textBaseline='middle';q.fillText(str,8,px*.72);
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=ANISO;const W=h*1.4*w/(px*1.4),m=new THREE.Mesh(new THREE.PlaneGeometry(W,h*1.4),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,fog:false}));
  m.position.set(x+(o.a==='middle'?0:o.a==='end'?-W/2:W/2),y,z);g.add(m);return m}
function rrect(w,h,r){const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
function slab(g,x,y,w,h,k,label,dim){const sh=rrect(w,h,k==='io'?h/2:.12),geo=new THREE.ExtrudeGeometry(sh,{depth:.34,bevelEnabled:true,bevelSize:.035,bevelThickness:.035,bevelSegments:2,curveSegments:10});
  const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:C(DARK[k]),emissive:C(K[k]),emissiveIntensity:dim?.02:.13,roughness:.35,metalness:.25}));m.position.set(x,y,-.17);g.add(m);
  const ol=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(sh.getPoints(40)),new THREE.LineBasicMaterial({color:K[k],transparent:true,opacity:dim?.3:1}));ol.position.set(x,y,.215);g.add(ol);
  if(!dim){glow(g,x,y,-.5,w*1.9,h*3.4,K[k],.3);glow(g,x,-5.35,0,w*1.6,1.6,K[k],.16,1)}
  if(label)text(g,label,x,y,.23,.36,dim?'#6a7392':'#ffffff',{a:'middle',mono:false,w:600});return m}
function tube(g,pts,col,r){const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),Math.max(2,pts.length*2),r||.03,6),new THREE.MeshBasicMaterial({color:col,fog:false}));g.add(m);return m}

/* ---------- frames: each element is an item that pops in on its own beat ---------- */
const spinners=[];
function buildFrame(i){
  const f=DATA[i],d=f.d,G=new THREE.Group();G.visible=false;S.add(G);const items=[],packets=[],cards=[];const Nm={};
  const item=(kind)=>{const g=new THREE.Group();G.add(g);const it={g,kind};items.push(it);return it};
  (d.z||[]).forEach(([x,y,w,h,l])=>{const it=item('zone'),g=it.g,W=w/20,Hh=h/20,cx=X(x)+W/2,cy=Y(y)-Hh/2,sh=rrect(W,Hh,.2);
    const o=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(sh.getPoints(30)),new THREE.LineBasicMaterial({color:'#6a7ab8',transparent:true,opacity:.9}));o.position.set(cx,cy,-.7);g.add(o);
    const fm=new THREE.Mesh(new THREE.ShapeGeometry(sh),new THREE.MeshBasicMaterial({color:'#6f80ff',transparent:true,opacity:.07,depthWrite:false,fog:false}));fm.position.set(cx,cy,-.72);g.add(fm);text(g,l,X(x)+.2,Y(y)-.28,-.68,.24,'#9aa6cc')});
  (d.c||[]).forEach(([x,y,w,L,hl])=>{const it=item('code'),g=it.g,cw=1024,fs=cw/w*7.2,lh=cw/w*10,pad=lh*.4,ch=Math.ceil(L.length*lh+pad*2),cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const q=cv.getContext('2d');
    const tex=new THREE.CanvasTexture(cv);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=ANISO;let key='';const total=L.reduce((a,s)=>a+s.length,0);
    const draw=(chars,showHl)=>{const k=chars+'|'+showHl;if(k===key)return;key=k;q.fillStyle='#0a1024';q.fillRect(0,0,cw,ch);if(showHl)(hl||[]).forEach(r=>{q.fillStyle='rgba(124,110,255,.42)';q.fillRect(4,pad+r*lh,cw-8,lh)});q.textBaseline='middle';q.font=`500 ${fs}px "JetBrains Mono",monospace`;let n=0;
      L.forEach((t,r)=>{const s=t.slice(0,Math.max(0,chars-n));n+=t.length;q.fillStyle=showHl&&(hl||[]).includes(r)?'#ffffff':'#8f9bc4';q.fillText(s,pad*1.6,pad+r*lh+lh*.52)});tex.needsUpdate=true};
    draw(0,false);const W=w/20,H=W*ch/cw,cx=X(x)+W/2,cy=Y(y)-H/2;
    const m=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshBasicMaterial({map:tex,fog:false}));m.position.set(cx,cy,.55);g.add(m);
    const b=new THREE.Mesh(new THREE.BoxGeometry(W+.12,H+.12,.16),new THREE.MeshStandardMaterial({color:C('#141c3c'),emissive:C('#6f80ff'),emissiveIntensity:.25,roughness:.3,metalness:.4}));b.position.set(cx,cy,.46);g.add(b);
    glow(g,cx,cy,.1,W*1.7,H*2.2,'#6f80ff',.32);glow(g,cx,-5.35,.5,W*1.3,1.6,'#6f80ff',.14,1);
    it.draw=draw;it.total=total;it.hasHl=!!(hl&&hl.length);it.typeDur=reduce?.2:Math.min(2.2,.5+total/90);cards.push(it)});
  (d.lap||[]).forEach(([id,x,y,w,ui,rings])=>{Nm[id]={x,y,w:w+4};const it=item('lap');laptop(it.g,x,y,w,ui,rings)});
  (d.n||[]).forEach(v=>{Nm[v[0]]={x:v[1],y:v[2],w:v[3]}});
  (d.n||[]).forEach(([id,x,y,w,l,k,dim])=>{k=k||'plain';const it=item('node');slab(it.g,X(x),Y(y),w/20,1.2,k,l,dim);if(/model/i.test(l)&&k==='llm'&&y>40)engine(it.g,X(x),Y(y));if(l==='Harness'&&y>40)ring(it.g,X(x),Y(y))});
  (d.b||[]).forEach(([y,segs,lim])=>{let x=20;segs.forEach(([w,k,l])=>{const it=item('seg');slab(it.g,X(x+w/2),Y(y+10),w/20-.06,1,k,l&&w>=36?l:'');x+=w});
    if(lim){const it=item('limit'),g=it.g;const m=new THREE.Mesh(new THREE.BoxGeometry(.06,2,.9),new THREE.MeshBasicMaterial({color:'#ff5a4d',fog:false}));m.position.set(X(300),Y(y+10),0);g.add(m);glow(g,X(300),Y(y+10),.2,1.6,3.6,'#ff5a4d',.55);text(g,'limit',X(298),Y(y-12),.3,.24,'#ff9a90',{a:'end'})}});
  const arrow=(a,b,c,label,dash,hz)=>{const it=item('edge'),g=it.g,mid=new THREE.Vector3((a.x+b.x)/2,(a.y+b.y)/2,0),dv=new THREE.Vector3().subVectors(b,a),len=dv.length()||1,nrm=new THREE.Vector3(-dv.y/len,dv.x/len,0);mid.addScaledVector(nrm,-(c||0)/20);mid.z=.25;
    const cv=new THREE.QuadraticBezierCurve3(a,mid,b),col=dash?'#8f9bc0':'#dfe6ff',P=cv.getPoints(28);
    if(dash){for(let j=0;j<27;j+=3)tube(g,[P[j],P[j+1],P[Math.min(28,j+2)]],col,.022)}else{tube(g,P,col,.03);it.pk=[];for(let j=0;j<3;j++){const s=new THREE.Mesh(new THREE.SphereGeometry(.075,12,8),new THREE.MeshBasicMaterial({color:'#ffffff',fog:false}));g.add(s);const gl=glow(g,0,0,0,.7,.7,'#9fb4ff',.55);it.pk.push([s,gl])}it.cv=cv;it.len=len}
    const tan=cv.getTangent(1),cone=new THREE.Mesh(new THREE.ConeGeometry(.11,.3,10),new THREE.MeshBasicMaterial({color:col,fog:false}));cone.position.copy(b).addScaledVector(tan,-.12);cone.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),tan);g.add(cone);
    if(label){const p=cv.getPoint(.5);if(hz)text(g,label,p.x,p.y+.3,.3,.24,'#c4cdea',{a:'middle'});else text(g,label,p.x+.2,p.y,.3,.24,'#c4cdea')}};
  (d.e||[]).forEach(([a,b,l,dash,c])=>{const A=Nm[a],Bn=Nm[b],dx=Bn.x-A.x,dy=Bn.y-A.y,hz=Math.abs(dx)>Math.abs(dy)*1.3,x1=hz?A.x+Math.sign(dx)*(A.w/2+1):A.x,y1=hz?A.y:A.y+Math.sign(dy)*13,x2=hz?Bn.x-Math.sign(dx)*(Bn.w/2+3):Bn.x,y2=hz?Bn.y:Bn.y-Math.sign(dy)*15;
    arrow(new THREE.Vector3(X(x1),Y(y1),.1),new THREE.Vector3(X(x2),Y(y2),.1),c,l,dash,hz)});
  (d.a||[]).forEach(([x1,y1,x2,y2,l,dash])=>arrow(new THREE.Vector3(X(x1),Y(y1),.1),new THREE.Vector3(X(x2),Y(y2),.1),0,l,dash,true));
  (d.t||[]).forEach(([x,y,t,a])=>{const it=item('text');text(it.g,t,X(x),Y(y)+.08,.3,.25,'#c4cdea',{a})});
  // recentre each item on its own middle so it pops in place
  const box=new THREE.Box3(),ctr=new THREE.Vector3();
  items.forEach(it=>{box.makeEmpty();it.g.children.forEach(c=>{if(!c.userData.floor)box.expandByObject(c)});if(box.isEmpty())return;box.getCenter(ctr);it.g.children.forEach(c=>c.position.sub(ctr));it.g.position.copy(ctr);it.off=ctr.clone();it.g.scale.setScalar(.0001);it.g.visible=false});
  // reveal schedule: zones, cards, screens, boxes, bars, arrows, labels
  const ORD={zone:0,code:1,lap:1,node:2,seg:2,limit:3,edge:4,text:5};const sorted=items.slice().sort((a,b)=>ORD[a.kind]-ORD[b.kind]);
  const step=Math.min(.32,2.4/Math.max(1,sorted.length));let tt=.15;sorted.forEach(it=>{it.t0=tt;tt+=it.kind==='code'?Math.max(step,it.typeDur*.6):step});
  const done=tt+.6+Math.max(0,...cards.map(c=>c.t0+.2+c.typeDur+.4-tt));
  return {G,items,cards,t:0,state:'hidden',done,i};
}
function engine(g,x,y){const ic=new THREE.Mesh(new THREE.IcosahedronGeometry(.42,0),new THREE.MeshStandardMaterial({color:C('#eaffdf'),emissive:C(K.llm),emissiveIntensity:.9,flatShading:true,roughness:.2}));ic.position.set(x,y+1.25,.1);ic.rotation.set(.5,.6,.2);g.add(ic);
  const wf=new THREE.Mesh(new THREE.IcosahedronGeometry(.62,1),new THREE.MeshBasicMaterial({color:K.llm,wireframe:true,transparent:true,opacity:.35,fog:false}));wf.position.copy(ic.position);g.add(wf);glow(g,x,y+1.25,-.2,3,3,K.llm,.5);tube(g,[new THREE.Vector3(x,y+.62,.1),new THREE.Vector3(x,y+.85,.1)],K.llm,.02);spinners.push([ic,.5],[wf,-.3])}
function ring(g,x,y){const t=new THREE.Mesh(new THREE.TorusGeometry(.4,.045,8,40),new THREE.MeshBasicMaterial({color:K.code,fog:false}));t.position.set(x,y+1.15,.1);t.rotation.set(1.1,.3,0);g.add(t);const t2=t.clone();t2.rotation.set(.3,1.2,0);t2.scale.setScalar(.7);g.add(t2);glow(g,x,y+1.15,-.2,2.4,2.4,K.code,.4);spinners.push([t,.6],[t2,-.8])}
function laptop(g,x,y,w,ui,rings){const W=w/20,H=W*.64,cx=X(x),cy=Y(y),cw=1280,ch=820,c=document.createElement('canvas');c.width=cw;c.height=ch;const q=c.getContext('2d');
  const rr=(x,y,w,h,r)=>{q.beginPath();q.moveTo(x+r,y);q.arcTo(x+w,y,x+w,y+h,r);q.arcTo(x+w,y+h,x,y+h,r);q.arcTo(x,y+h,x,y,r);q.arcTo(x,y,x+w,y,r);q.closePath()};
  q.fillStyle='#ffffff';q.fillRect(0,0,cw,ch);q.fillStyle='#eef0f4';q.fillRect(0,0,cw,64);q.fillStyle='#f4f5f8';q.fillRect(0,64,250,ch);
  ['#ff5f57','#febc2e','#28c840'].forEach((k,i)=>{q.fillStyle=k;q.beginPath();q.arc(34+i*30,32,9,0,7);q.fill()});
  q.fillStyle='#3a3f4b';q.font='600 28px "Bricolage Grotesque",sans-serif';q.textBaseline='middle';q.textAlign='center';q.fillText(ui.title||'Claude',cw/2,33);q.textAlign='left';
  [0,1,2,3,4].forEach(i=>{q.fillStyle=i?'#e2e5ec':'#d3d8e4';rr(26,96+i*54,198-(i%3)*30,30,8);q.fill()});
  let yy=130;(ui.msgs||[]).forEach(([k,t])=>{q.font='500 34px "Bricolage Grotesque",sans-serif';const tw=q.measureText(t).width;
    if(k==='u'){q.fillStyle='#e9ebf2';rr(cw-70-tw-56,yy,tw+56,76,26);q.fill();q.fillStyle='#1c1f28';q.fillText(t,cw-70-tw-28,yy+40);yy+=112}
    else if(k==='tool'){q.strokeStyle='#8a7fd6';q.lineWidth=3;rr(300,yy,tw+110,66,33);q.stroke();q.fillStyle='#8a7fd6';q.beginPath();q.arc(336,yy+33,11,0,7);q.fill();q.fillStyle='#4336a0';q.fillText(t,366,yy+35);yy+=104}
    else{q.fillStyle='#6f80ff';q.beginPath();q.arc(318,yy+34,16,0,7);q.fill();q.fillStyle='#1c1f28';q.fillText(t,352,yy+36);yy+=100}});
  q.strokeStyle='#c9ceda';q.lineWidth=3;rr(300,ch-126,cw-370,84,24);q.stroke();q.fillStyle='#9aa1b0';q.font='500 30px "Bricolage Grotesque",sans-serif';q.fillText('Reply…',330,ch-83);
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=ANISO;const G2=new THREE.Group();G2.position.set(cx,cy,.2);G2.rotation.x=-.07;g.add(G2);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshBasicMaterial({map:t,fog:false}));scr.position.z=.09;G2.add(scr);
  const met=new THREE.MeshStandardMaterial({color:C('#3a4258'),roughness:.35,metalness:.7});G2.add(new THREE.Mesh(new THREE.BoxGeometry(W+.22,H+.22,.14),met));
  const base=new THREE.Mesh(new THREE.BoxGeometry(W+.22,.16,H*.72),met);base.position.set(0,-H/2-.16,H*.36);base.rotation.x=.1;G2.add(base);
  glow(g,cx,cy,-.6,W*1.7,H*1.9,'#9fb4ff',.38);glow(g,cx,-5.35,1,W*1.5,2.4,'#9fb4ff',.2,1);if(rings)ring(g,cx,cy+H/2-.35)}

/* ---------- world: floor, backdrop, wipe ---------- */
const floorMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:new THREE.Color('#4a63c8')},t:{value:0}},vertexShader:'varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
 fragmentShader:'varying vec3 w;uniform vec3 c;uniform float t;float g(vec2 q,float s){vec2 r=abs(fract(q/s-.5)-.5)/fwidth(q/s);return 1.-min(min(r.x,r.y),1.);}void main(){float d=length(w.xz);float ring=smoothstep(.6,0.,abs(d-mod(t*4.,60.)))*.25;float a=(g(w.xz,1.)*.22+g(w.xz,5.)*.4+ring)*smoothstep(46.,4.,d);gl_FragColor=vec4(c,a);}',extensions:{derivatives:true}});
const floor=new THREE.Mesh(new THREE.PlaneGeometry(300,300),floorMat);floor.rotation.x=-Math.PI/2;floor.position.y=-5.4;S.add(floor);
const backdrop=glow(S,0,2,-14,60,34,'#2a3fa8',.5);
const ovS=new THREE.Scene(),ovC=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
const ovM=new THREE.ShaderMaterial({transparent:true,depthTest:false,uniforms:{ph:{value:0},mode:{value:0},asp:{value:1},col:{value:new THREE.Color()}},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 v;uniform float ph,asp;uniform int mode;uniform vec3 col;
  float pat(vec2 u){ if(mode==0) return length((u-.5)*vec2(asp,1.))/length(vec2(asp,1.)*.5);
   if(mode==1) return (u.x+u.y*.35)/1.35;
   if(mode==2) return fract(u.y*7.)*.55+u.x*.45;
   if(mode==3){vec2 c=floor(u*vec2(16.,9.));return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453)*.6+(1.-u.y)*.4;}
   return (floor(u.x*9.)/9.)*.6+(mod(floor(u.x*9.),2.)<.5?u.y:1.-u.y)*.4; }
  void main(){float q=pat(v);float a=ph<.5?step(q,ph*2.04):step(ph*2.04-1.04,q);gl_FragColor=vec4(col,a);}`});
ovS.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),ovM));
let envNow=null;function applyEnv(sec){const e=ENV[sec]||ENV[SECS[0]];if(envNow===e)return;envNow=e;R.setClearColor(e.bg,1);S.fog.color.copy(C(e.bg));floorMat.uniforms.c.value.set(e.grid);backdrop.material.color.set(e.glow);document.body.style.background=e.bg}

/* ---------- sound, synthesised ---------- */
let ac=null,muted=false,lastTick=0;
const wake=()=>{if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(ac&&ac.state==='suspended')ac.resume()};
function tone(f,d,type,g,f2){if(!ac||muted||ac.state!=='running')return;const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime;o.type=type||'triangle';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);v.gain.setValueAtTime(g||.04,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v);v.connect(ac.destination);o.start(t);o.stop(t+d+.03)}
function whoosh(g,hi){if(!ac||muted||ac.state!=='running')return;const n=ac.sampleRate*.6|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain(),t=ac.currentTime;s.buffer=b;f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(260,t);f.frequency.exponentialRampToValueAtTime(hi||1800,t+.5);v.gain.value=g||.05;s.connect(f);f.connect(v);v.connect(ac.destination);s.start()}
const PITCH={zone:196,code:262,lap:262,node:392,seg:330,limit:110,edge:523,text:659};
const tick=k=>{const now=performance.now();if(now-lastTick<60)return;lastTick=now;tone(PITCH[k]||330,.08,'triangle',.035)};

/* ---------- state ---------- */
const frames=new Array(N).fill(null);const get=i=>frames[i]||(frames[i]=buildFrame(i));
let cur=0,auto=false,hold=0,time=0,wipe=null,silent=true;
function enter(i,delay,fast){const f=get(i);f.state='in';f.t=-(delay||0);f.speed=fast?3:1;f.G.visible=true;f.items.forEach(it=>{it.g.visible=false;it.g.scale.setScalar(.0001);it.shown=false});f.cards.forEach(c=>c.draw(0,false))}
function leave(i){const f=frames[i];if(!f||f.state==='hidden')return;f.state='out';f.to=0}
function go(b,fast){b=clamp(b,0,N-1);if(b===cur&&!wipe&&frames[b]&&frames[b].state==='in')return;
  // the frame on screen right now: during the first half of a wipe it is still the old one
  const a=(wipe&&!wipe.swapped)?wipe.a:cur;cur=b;hold=0;wipe=null;
  frames.forEach(f=>{if(f&&f.i!==a&&f.state!=='hidden'){f.state='hidden';f.G.visible=false}});
  if(a===b){applyEnv(DATA[b].sec);const f=get(b);if(f.state!=='in')enter(b,0,fast)}
  else if(DATA[a].sec!==DATA[b].sec&&!reduce&&frames[a]&&frames[a].state!=='hidden'){wipe={t:0,a,b,fast,mode:(ENV[DATA[b].sec]||{}).wipe||0,col:(ENV[DATA[b].sec]||ENV[SECS[0]]).bg,swapped:false};whoosh(.09,2600)}
  else{leave(a);applyEnv(DATA[b].sec);enter(b,.3,fast);whoosh(.04,1800)}
  caption();setTimeout(()=>{const n=b+1;if(n<N)get(n)},400)}
const advance=()=>{wake();if(cur>=N-1){toast('That is frame '+N+', the end of this build. Press ← to go back.');return}silent=false;go(cur+1)};
const backF=()=>{wake();if(cur>0){silent=true;go(cur-1,true)}};

/* ---------- interface ---------- */
const cap=$('#cap'),capT=$('#capT'),capS=$('#capS');let capShown=-1,capTimer=0,listEl=null,helpEl=null,toastEl=null;
$('#ft').textContent=String(N).padStart(2,'0');
function paint(){const f=DATA[cur];capT.textContent=f.t;capS.textContent=f.say;requestAnimationFrame(measure);
  $('#where').innerHTML='';const w=document.createElement('span');w.innerHTML=`<b>${String(SECS.indexOf(f.sec)+1).padStart(2,'0')}</b> / ${String(SECS.length).padStart(2,'0')} &nbsp;`;$('#where').append(w,document.createTextNode(f.sec));
  $('#fn').textContent=String(cur+1).padStart(2,'0');$('#fill').style.width=((cur+1)/N*100)+'%';try{history.replaceState(null,'','#frame-'+(cur+1))}catch(e){}}
function caption(){if(capShown===cur)return;capShown=cur;clearTimeout(capTimer);if(reduce){paint();return}cap.classList.add('out');capTimer=setTimeout(()=>{paint();cap.classList.remove('out')},wipe?560:280)}
function toast(t){if(toastEl)toastEl.remove();toastEl=document.createElement('div');toastEl.className='toast';toastEl.textContent=t;document.body.append(toastEl);const e=toastEl;setTimeout(()=>e.style.opacity=0,1600);setTimeout(()=>e.remove(),2100)}
const closeList=()=>{if(listEl){listEl.remove();listEl=null}};
function list(){if(listEl){closeList();return}listEl=document.createElement('div');listEl.className='panel list';let last='';
  DATA.forEach((f,i)=>{if(f.sec!==last){last=f.sec;const h=document.createElement('h2');h.textContent=f.sec;listEl.append(h)}const b=document.createElement('button');b.innerHTML=`<span>${String(i+1).padStart(2,'0')}</span>`;b.append(document.createTextNode(f.t));b.setAttribute('aria-current',i===cur);b.onclick=()=>{closeList();silent=true;go(i,true)};listEl.append(b)});
  document.body.append(listEl);(listEl.querySelector('[aria-current=true]')||listEl.querySelector('button')).focus()}
function help(){if(helpEl){helpEl.remove();helpEl=null;return}helpEl=document.createElement('div');helpEl.className='panel help';
  helpEl.innerHTML=[['Next','→, space or click'],['Back','←'],['All frames','O'],['Narration on or off','T'],['Play by itself','A'],['Sound on or off','M'],['Full screen','F']].map(([a,b])=>`<b>${a}</b><span>${b}</span>`).join('');document.body.append(helpEl)}
const setText=on=>{document.body.classList.toggle('notext',!on);$('#bText').setAttribute('aria-pressed',on);requestAnimationFrame(measure)};
const setAuto=on=>{auto=on;hold=0;$('#bAuto').setAttribute('aria-pressed',on);toast(on?'Playing by itself':'Manual')};
const sound=()=>{muted=!muted;$('#bSound').setAttribute('aria-pressed',!muted);toast(muted?'Sound off':'Sound on')};
$('#bNext').onclick=advance;$('#bBack').onclick=backF;$('#bList').onclick=list;$('#bHelp').onclick=help;
$('#bText').onclick=()=>setText(document.body.classList.contains('notext'));$('#bAuto').onclick=()=>{wake();setAuto(!auto)};$('#bSound').onclick=()=>{wake();sound()};
canvas.addEventListener('click',advance);
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key;if(listEl&&k!=='Escape'&&k!=='o'&&k!=='O')return;
  if(['ArrowRight','ArrowDown',' ','PageDown'].includes(k)||(k==='Enter'&&document.activeElement.tagName!=='BUTTON')){e.preventDefault();if(!e.repeat)advance()}
  else if(['ArrowLeft','ArrowUp','PageUp','Backspace'].includes(k)){e.preventDefault();if(!e.repeat)backF()}
  else if(k==='Home'){silent=true;go(0,true)}else if(k==='End'){silent=true;go(N-1,true)}
  else if(k==='o'||k==='O')list();else if(k==='?'||k==='h'||k==='H')help();else if(k==='t'||k==='T')setText(document.body.classList.contains('notext'));
  else if(k==='m'||k==='M'){wake();sound()}else if(k==='a'||k==='A'){wake();setAuto(!auto)}
  else if(k==='f'||k==='F'){try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})}catch(x){}}
  else if(k==='Escape'){closeList();if(helpEl)help()}});
const fromHash=()=>{const m=/^#frame-(\d+)$/.exec(location.hash||'');if(!m)return false;const i=clamp(+m[1]-1,0,N-1);if(i!==cur||!frames[i]||frames[i].state!=='in'){silent=true;go(i,true)}return true};
addEventListener('hashchange',fromHash);
if(innerWidth<700)setText(false);
/* fit the scene into the space between the top bar and the caption */
let vK=1,vOff=0,tK=1,tOff=0;
function measure(){const h=innerHeight,top=$('.hud').getBoundingClientRect().bottom+10,bot=Math.min(cap.getBoundingClientRect().top,$('.ctl').getBoundingClientRect().top)-10;
  const avail=Math.max(h*.38,bot-top);tK=clamp(h/avail*.96,1,2.3);tOff=h/2-(top+avail/2)}
function resize(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();ovM.uniforms.asp.value=w/h;measure()}
addEventListener('resize',resize);resize();

/* ---------- the clock ---------- */
const cp=new THREE.Vector3(0,.7,17),cl=new THREE.Vector3(0,-.15,0),tp=new THREE.Vector3(),tl=new THREE.Vector3(0,-.15,0);let prev=performance.now();
function frame(now){const dt=Math.min(.05,(now-prev)/1000);prev=now;time+=dt;
  if(wipe){wipe.t+=dt/(wipe.fast?.7:1.15);if(wipe.t>=.5&&!wipe.swapped){wipe.swapped=true;const fa=frames[wipe.a];if(fa){fa.state='hidden';fa.G.visible=false}applyEnv(DATA[wipe.b].sec);enter(wipe.b,.15,wipe.fast);const yaw=[-.16,.14,-.1,.12][wipe.b%4];cp.set(Math.sin(yaw)*19,1.6,Math.cos(yaw)*19)}if(wipe.t>=1)wipe=null}
  {const keep=new Set([cur]);if(wipe&&!wipe.swapped)keep.add(wipe.a);frames.forEach(f=>{if(f&&f.state==='in'&&!keep.has(f.i))leave(f.i)})}
  frames.forEach(f=>{if(!f||f.state==='hidden')return;
    if(f.state==='out'){f.to+=dt;const s=1-E(f.to/.32);f.items.forEach(it=>{if(it.shown)it.g.scale.setScalar(Math.max(.0001,s*(it.sc||1)))});if(f.to>.34){f.state='hidden';f.G.visible=false}return}
    f.t+=dt*f.speed;f.items.forEach(it=>{const p=(f.t-it.t0)/(reduce?.15:.5);if(p<=0){it.g.visible=false;return}it.g.visible=true;const s=reduce?1:back(p);it.sc=s;it.g.scale.setScalar(Math.max(.0001,s));if(!it.shown){it.shown=true;if(!silent&&f.speed===1)tick(it.kind)}
      if(it.pk){const sp=.32/Math.max(1,it.len/6);it.pk.forEach(([s2,gl],j)=>{const u=((time*sp*3+j/3)%1);const q=it.cv.getPoint(u).sub(it.off);s2.position.copy(q);gl.position.set(q.x,q.y,q.z+.05)})}});
    f.cards.forEach(c=>{const lt=f.t-c.t0-.2;const chars=Math.floor(clamp(lt/c.typeDur)*c.total);c.draw(chars,c.hasHl&&lt>c.typeDur+.15)})});
  spinners.forEach(([m,v])=>{m.rotation.y+=dt*v});floorMat.uniforms.t.value=reduce?0:time;
  const f=frames[cur];const yaw=[-.16,.14,-.1,.12][cur%4],k=clamp(1.55/cam.aspect,1,2.5),push=f&&f.state==='in'?1+.07*(1-E(f.t/3)):1;const a0=1-Math.exp(-dt*3);vK=lerp(vK,tK,a0);vOff=lerp(vOff,tOff,a0);const D=15.6*k*push*vK;cam.setViewOffset(innerWidth,innerHeight,0,vOff,innerWidth,innerHeight);
  tp.set(Math.sin(yaw)*D+(reduce?0:Math.sin(time*.21)*.25),.7+(reduce?0:Math.cos(time*.17)*.12),Math.cos(yaw)*D);const a=1-Math.exp(-dt*2.4);cp.lerp(tp,a);cl.lerp(tl,a);cam.position.copy(cp);cam.lookAt(cl);
  R.render(S,cam);
  if(wipe){ovM.uniforms.ph.value=clamp(wipe.t);ovM.uniforms.mode.value=wipe.mode;ovM.uniforms.col.value.set(wipe.col);R.autoClear=false;R.render(ovS,ovC);R.autoClear=true}
  if(auto&&f&&f.state==='in'&&f.t>f.done){hold+=dt;const words=DATA[cur].say.split(/\s+/).length;if(hold>Math.max(4,words/2.8)&&cur<N-1){silent=false;go(cur+1)}}
  requestAnimationFrame(frame)}
applyEnv(DATA[0].sec);
if(!fromHash()){enter(0,.3);paint();capShown=0}
silent=false;
window.__ex={go,get cur(){return cur},frames};
requestAnimationFrame(frame);
})();
