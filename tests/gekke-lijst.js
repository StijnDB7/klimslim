/* Every sentence of Gekke zinnen in French, English and Dutch, to proofread: node tests/gekke-lijst.js
   writes tests/gekke-zinnen.txt (made by this script: change assets/gekke-data.js, never the list). With --kijk it only prints. */
const fs = require('fs'), path = require('path');
const G = require('../assets/gekke-data.js');
const line = z => ['fr', 'en', 'nl'].map(l => G.tekst(z, l)).join(' | ');
function lijst() {
  const out = ['Gekke zinnen: every sentence, French | English | Dutch. Made by node tests/gekke-lijst.js from assets/gekke-data.js.', ''];
  for (const s of G.STORIES) out.push(`== Verhaal: ${s.name}`, ...s.z.map(line), '');
  for (const act of Object.keys(G.ACTS)) out.push(`== Mix: ${act}`, ...G.POOL.filter(z => z.act === act).map(line).sort((a, b) => a.localeCompare(b, 'fr')), '');
  return out.join('\n');
}
module.exports = lijst;
if (require.main === module) {
  if (process.argv.includes('--kijk')) process.stdout.write(lijst());
  else { const f = path.join(__dirname, 'gekke-zinnen.txt'); fs.writeFileSync(f, lijst()); console.log(f, lijst().split('\n').filter(l => l.includes(' | ')).length - 1, 'sentences') }
}
