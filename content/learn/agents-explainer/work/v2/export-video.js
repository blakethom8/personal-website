// Render the desk build to an MP4: draw every frame headless, then join the frames and the narration with ffmpeg.
// usage: node export-video.js <voiceDir> <outDir> [fps=24] [width=1280] [height=720]
//   voiceDir holds the per-beat clips (b01.mp3 ...) made by make-voice.py; outDir gets frames/ and agents-desk.mp4.
// Needs Playwright with Chromium and ffmpeg on PATH. Takes roughly 0.18 s a frame under software rendering.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {execFileSync}=require('child_process');
const [voiceDir,outDir,fpsArg,wArg,hArg]=process.argv.slice(2);
if(!voiceDir||!outDir){console.error('usage: node export-video.js <voiceDir> <outDir> [fps] [width] [height]');process.exit(2)}
const fps=+(fpsArg||24),W=+(wArg||1280),H=+(hArg||720);
(async()=>{
  const frames=path.join(outDir,'frames');fs.mkdirSync(frames,{recursive:true});
  const page=path.join(outDir,'page.html');
  fs.writeFileSync(page,'<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>:root{color-scheme:light}body{margin:0;font:14px sans-serif}[hidden]{display:none!important}</style></head><body>'+fs.readFileSync(path.join(__dirname,'agents-desk.html'),'utf8')+'</body></html>');
  const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const pg=await b.newPage({viewport:{width:W,height:H}});
  await pg.goto('file://'+page);await pg.waitForFunction(()=>window.__desk,{timeout:30000});await pg.waitForTimeout(1500);
  const total=await pg.evaluate(()=>window.__desk.total),sched=await pg.evaluate(()=>window.__desk.schedule);
  const n=Math.ceil(total*fps);const t0=Date.now();
  for(let i=0;i<n;i++){await pg.evaluate(T=>window.__desk.filmAt(T),i/fps);
    await pg.screenshot({path:path.join(frames,'f'+String(i).padStart(5,'0')+'.jpg'),type:'jpeg',quality:92});
    if(i%240===0)console.log('frame',i,'of',n,((Date.now()-t0)/1000).toFixed(0)+'s')}
  await b.close();
  // narration: each clip placed at its beat's start
  const voiced=sched.filter(s=>s.voice&&fs.existsSync(path.join(voiceDir,s.id+'.mp3')));
  const args=['-y','-loglevel','error','-framerate',String(fps),'-i',path.join(frames,'f%05d.jpg')];
  voiced.forEach(s=>args.push('-i',path.join(voiceDir,s.id+'.mp3')));
  if(voiced.length){const f=voiced.map((s,k)=>`[${k+1}:a]adelay=${Math.round(s.start*1000)}:all=1[a${k}]`).join(';')+';'+voiced.map((s,k)=>`[a${k}]`).join('')+`amix=inputs=${voiced.length}:normalize=0[a]`;
    args.push('-filter_complex',f,'-map','0:v','-map','[a]','-c:a','aac','-b:a','160k')}
  args.push('-c:v','libx264','-pix_fmt','yuv420p','-crf','19','-preset','medium','-movflags','+faststart','-t',String(total),path.join(outDir,'agents-desk.mp4'));
  execFileSync('ffmpeg',args,{stdio:'inherit'});
  console.log('wrote',path.join(outDir,'agents-desk.mp4'),total.toFixed(1)+'s',n,'frames');
})();
