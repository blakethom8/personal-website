// Rebuild how-agents-work.html from its three parts.
// 1) node mkdata.js 27   (re-resolve Order C frames 1-27 from frames.js, frames_c.js and the board's Order C list)
// 2) node build-explainer.js
const fs=require('fs');
const h=fs.readFileSync('explainer_head.html','utf8'),d=fs.readFileSync('explainer_data.js','utf8'),e=fs.readFileSync('explainer_engine.js','utf8');
fs.writeFileSync('how-agents-work.html',h+'<script>\n'+d+'</script>\n<script>\n'+e+'</script>\n');
console.log('wrote how-agents-work.html',fs.statSync('how-agents-work.html').size,'bytes');
