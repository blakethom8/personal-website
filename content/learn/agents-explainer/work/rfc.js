const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
 const pg=await b.newPage({viewport:{width:1280,height:720}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+process.cwd()+'/render_c.html');await pg.waitForFunction(()=>window.ready,{timeout:20000});
 const names=['c-1','c-2','c-3'];
 for(let i=0;i<names.length;i++){await pg.evaluate(i=>window.show(i),i);await pg.waitForTimeout(120);await pg.screenshot({path:`frames/${names[i]}.jpg`,type:'jpeg',quality:84})}
 console.log('c frames',names.length,'errors',errs);await b.close()})();
