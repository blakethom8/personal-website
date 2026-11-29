const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
 const pg=await b.newPage({viewport:{width:1280,height:720}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await pg.goto('file://'+process.cwd()+'/render.html');await pg.waitForFunction(()=>window.ready,{timeout:20000});
 const n=await pg.evaluate(()=>window.count);
 for(let i=0;i<n;i++){await pg.evaluate(i=>window.show(i),i);await pg.waitForTimeout(120);await pg.screenshot({path:`frames/${String(i+1).padStart(2,'0')}.jpg`,type:'jpeg',quality:84})}
 console.log('frames',n,'errors',errs.slice(0,5));await b.close()})();
