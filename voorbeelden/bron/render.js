// node render.js <playwright> <svg> <out.jpg|png> [width]
const {chromium}=require(process.argv[2]);const fs=require('fs');
(async()=>{const w=+(process.argv[5]||1240),h=Math.round(w*1754/1240);
const b=await chromium.launch();const p=await b.newPage({viewport:{width:w,height:h}});
const svg=fs.readFileSync(process.argv[3],'utf8').replace(/width="1240" height="1754"/,`width="${w}" height="${h}"`);
await p.goto('http://localhost:8765/assets/fonts.css');
await p.setContent(`<html><head><link rel="stylesheet" href="http://localhost:8765/assets/fonts.css"><style>body{margin:0}svg{display:block}</style></head><body>${svg}</body></html>`);
await p.evaluate(async()=>{await document.fonts.load('bold 34px Andika');await document.fonts.load('34px Andika');await document.fonts.ready});await p.waitForTimeout(200);
const jpg=/\.jpe?g$/.test(process.argv[4]);
await p.screenshot({path:process.argv[4],type:jpg?'jpeg':'png',quality:jpg?82:undefined});await b.close()})();
