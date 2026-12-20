/* sw.js must name every page and script of the site, and nothing that does not exist: node tests/sw.test.js */
const fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.join(__dirname,'..'),src=fs.readFileSync(path.join(root,'sw.js'),'utf8');
const FILES=eval(/const FILES=(\[[\s\S]*?\]);/.exec(src)[1]);
for(const f of FILES)assert(f==='./'||fs.existsSync(path.join(root,f)),'in FILES but gone: '+f);
const want=[...fs.readdirSync(root).filter(f=>f.endsWith('.html')&&f!=='index.html'),
  ...fs.readdirSync(path.join(root,'assets')).filter(f=>/\.(js|css)$/.test(f)).map(f=>'assets/'+f)];
for(const f of want)assert(FILES.includes(f),'not in FILES: '+f);
assert.equal(new Set(FILES).size,FILES.length,'twice in FILES');
assert(/--ver:"v\d+ · \d\d-\d\d-\d{4}"/.test(fs.readFileSync(path.join(root,'assets/base.css'),'utf8')),'--ver in base.css: sw.js reads it');
console.log('sw ok,',FILES.length,'files');
