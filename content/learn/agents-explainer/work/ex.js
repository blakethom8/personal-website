const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 fs.writeFileSync('exw.html','<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>[hidden]{display:none!important}</style></head><body>'+fs.readFileSync('how-agents-work.html','utf8')+'</body></html>');
 const pg=await b.newPage({viewport:{width:1280,height:720}});const errs=[];pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});pg.on('pageerror',e=>errs.push('PAGEERR '+e.message));
 await pg.goto('file://'+process.cwd()+'/exw.html');await pg.waitForFunction(()=>window.__ex,{timeout:20000});await pg.waitForTimeout(3500);
 await pg.screenshot({path:'ex01.png'});
 const shots=process.argv.slice(2).map(Number);
 for(const i of shots){await pg.evaluate(i=>window.__ex.go(i-1),i);await pg.waitForTimeout(i===8||i===9?5200:4200);await pg.screenshot({path:`ex${String(i).padStart(2,'0')}.png`})}
 // mid-animation and mid-wipe checks
 await pg.evaluate(()=>window.__ex.go(12));await pg.waitForTimeout(3500);await pg.evaluate(()=>window.__ex.go(13));await pg.waitForTimeout(700);await pg.screenshot({path:'exmid.png'});
 await pg.evaluate(()=>window.__ex.go(15));await pg.waitForTimeout(3000);await pg.evaluate(()=>window.__ex.go(16));await pg.waitForTimeout(420);await pg.screenshot({path:'exwipe.png'});
 console.log('errors',errs.slice(0,8));await b.close()})();
