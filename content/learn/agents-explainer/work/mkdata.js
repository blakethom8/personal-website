const fs=require('fs');global.window={};
require('./frames.js');const F=[];window.B.forEach(s=>s.f.forEach(f=>F.push(f)));
const FA=window.B;delete require.cache[require.resolve('./frames.js')];
window.B=null;require('./frames_c.js');const FC=window.B[0].f;
const html=fs.readFileSync('agents-narration-board.html','utf8');
const src=html.slice(html.indexOf('const OC=['),html.indexOf('];\n const oc=')+2);
const OC=eval('['+src.slice(src.indexOf('[')+1,src.lastIndexOf(']'))+']');
const CIMG={'frames/c-1.jpg':0,'frames/c-2.jpg':1,'frames/c-3.jpg':2};
const out=[];
OC.forEach(sec=>sec.f.forEach(it=>{if(typeof it==='number')it={n:it};let o;
 if(it.n){const s=F[it.n-1];let say=it.say||s.say;if(it.sub)say=say.replace(it.sub[0],it.sub[1]);o={t:it.t||s.t,say,mv:s.mv,d:s.d,from:it.n}}
 else{o={t:it.t,say:it.say,mv:it.mv,d:FC[CIMG[it.img]].d,from:'new'}}
 o.sec=sec.s;out.push(o)}));
const N=+process.argv[2]||27;const sel=out.slice(0,N);
fs.writeFileSync('explainer_data.js','const DATA='+JSON.stringify(sel)+';\n');
sel.forEach((o,i)=>console.log(i+1,o.sec,'|',o.t,'| from',o.from,'| words',o.say.split(/\s+/).length,'| d:',Object.keys(o.d).join(',')));
