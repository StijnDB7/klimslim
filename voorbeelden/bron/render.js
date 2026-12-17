// node render.js <playwright> <svg> <out.jpg|png> [width]
// Andika is font-display:optional on the site, so it is loaded here with block: the sheet never falls back to Fredoka.
// The page size comes from the svg (portrait A4 sheets are 1240x1754, the world map is landscape); width scales it.
const {chromium}=require(process.argv[2]);const fs=require('fs');
(async()=>{let svg=fs.readFileSync(process.argv[3],'utf8');
const m=svg.match(/width="(\d+)" height="(\d+)"/),W0=+m[1],H0=+m[2];
const w=+(process.argv[5]||W0),h=Math.round(w*H0/W0);
svg=svg.replace(m[0],`width="${w}" height="${h}"`);
const b=await chromium.launch();const p=await b.newPage({viewport:{width:w,height:h}});
await p.goto('http://localhost:8765/assets/fonts.css');
await p.setContent(`<html><head><link rel="stylesheet" href="http://localhost:8765/assets/fonts.css"><style>@font-face{font-family:'Andika';font-weight:400;font-display:block;src:url(http://localhost:8765/assets/fonts/andika-400.woff2) format('woff2')}@font-face{font-family:'Andika';font-weight:700;font-display:block;src:url(http://localhost:8765/assets/fonts/andika-700.woff2) format('woff2')}body{margin:0}svg{display:block}</style></head><body>${svg}</body></html>`);
await p.evaluate(async()=>{await document.fonts.load('bold 34px Andika');await document.fonts.load('34px Andika');await document.fonts.ready});await p.waitForTimeout(200);
const jpg=/\.jpe?g$/.test(process.argv[4]);
await p.screenshot({path:process.argv[4],type:jpg?'jpeg':'png',quality:jpg?82:undefined});await b.close()})();
