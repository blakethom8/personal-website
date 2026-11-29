const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 fs.writeFileSync('exw.html','<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>[hidden]{display:none!important}</style></head><body>'+fs.readFileSync('how-agents-work.html','utf8')+'</body></html>');
 const pg=await b.newPage({viewport:{width:1280,height:720}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+process.cwd()+'/exw.html');await pg.waitForFunction(()=>window.__ex,{timeout:20000});await pg.waitForTimeout(1500);
 const vis=()=>pg.evaluate(()=>window.__ex.frames.map((f,i)=>f&&f.G.visible?i+1:0).filter(Boolean));
 // forward through 26 frames quickly, as a presenter clicking fast
 for(let i=0;i<26;i++){await pg.keyboard.press('ArrowRight');await pg.waitForTimeout(i%3?120:900)}
 await pg.waitForTimeout(2000);console.log('after forward: cur',await pg.evaluate(()=>window.__ex.cur+1),'visible',await vis());
 // back rapidly through everything, including mid-wipe presses
 for(let i=0;i<26;i++){await pg.keyboard.press('ArrowLeft');await pg.waitForTimeout(i%4?90:500)}
 await pg.waitForTimeout(2500);console.log('after back: cur',await pg.evaluate(()=>window.__ex.cur+1),'visible',await vis());
 await pg.screenshot({path:'exback.png'});
 // slow back, one at a time
 await pg.evaluate(()=>window.__ex.go(17));await pg.waitForTimeout(3000);
 for(let i=0;i<4;i++){await pg.keyboard.press('ArrowLeft');await pg.waitForTimeout(1600);console.log('slow back to',await pg.evaluate(()=>window.__ex.cur+1),'visible',await vis())}
 await pg.screenshot({path:'exback2.png'});
 console.log('errors',errs);await b.close()})();
