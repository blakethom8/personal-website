const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
 const pg=await b.newPage({viewport:{width:1280,height:720}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+process.cwd()+'/render_b.html');await pg.waitForFunction(()=>window.ready,{timeout:20000});
 const names=['b-q','b-map','b-map1','b-map2','b-map3','b-map4','b-map5','b-map6'];
 for(let i=0;i<names.length;i++){await pg.evaluate(i=>window.show(i),i);await pg.waitForTimeout(120);await pg.screenshot({path:`frames/${names[i]}.jpg`,type:'jpeg',quality:84})}
 console.log('b frames',names.length,'errors',errs);await b.close()})();
