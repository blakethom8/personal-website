const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();
 fs.writeFileSync('nbw.html','<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}</style></head><body>'+fs.readFileSync('agents-narration-board.html','utf8')+'</body></html>');
 const pg=await b.newPage({viewport:{width:1360,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await pg.goto('file://'+process.cwd()+'/nbw.html');await pg.waitForTimeout(1200);
 console.log(await pg.evaluate(()=>document.getElementById('facts').textContent),'| overflowX',await pg.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
 await pg.screenshot({path:'nb1.png',clip:{x:0,y:0,width:1360,height:1500},fullPage:true});
 await pg.screenshot({path:'nb2.png',clip:{x:0,y:1500,width:1360,height:1500},fullPage:true});
 console.log('errors',errs);await b.close()})();
