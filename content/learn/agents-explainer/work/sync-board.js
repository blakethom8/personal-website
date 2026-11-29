// Copy frames.js into the board page, which embeds its own copy as `const B=[...]`.
// Run after editing frames.js, then re-render stills with `node rf.js`.
const fs=require('fs');
const f='agents-narration-board.html',b=fs.readFileSync(f,'utf8'),d=fs.readFileSync('frames.js','utf8');
const i=b.indexOf('const B=['),j=b.indexOf('];\nlet k=0')+2;
if(i<0||j<2)throw new Error('could not find the embedded frame data in '+f);
fs.writeFileSync(f,b.slice(0,i)+d.replace('window.B=','const B=').trim()+b.slice(j));
console.log('board updated from frames.js');
