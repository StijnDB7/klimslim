/* The texts of the help page as plain HTML, so search engines and a browser without JavaScript can read them:
   node tests/hulp-lijst.js
   writes them from assets/help.js (GAMES) into hulp.html, between the <!--hulp:...--> marks. tests/hulp.test.js checks that they are fresh. */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), FILE = path.join(root, 'hulp.html');
/* help.js only needs a page for its pop-ups and bars, not for its texts */
function help() {
  const window = {}, document = { addEventListener() {}, querySelectorAll: () => [], getElementById: () => null, querySelector: () => null };
  new Function('window', 'document', 'addEventListener', fs.readFileSync(path.join(root, 'assets/help.js'), 'utf8'))(window, document, () => {});
  return window.Help;
}
function hulp(html) {
  const H = help(), parts = { lead: H.GAMES.klimslim.intro, kort: '\n' + H.overview() + '\n', lang: '\n' + H.page() + '\n' };
  for (const [id, text] of Object.entries(parts)) {
    const a = `<!--hulp:${id}-->`, b = `<!--/hulp:${id}-->`, i = html.indexOf(a), j = html.indexOf(b);
    if (i < 0 || j < i) throw new Error('no marks for ' + id);
    html = html.slice(0, i + a.length) + text + html.slice(j);
  }
  return html;
}
module.exports = { hulp, help, FILE };
if (require.main === module) { fs.writeFileSync(FILE, hulp(fs.readFileSync(FILE, 'utf8'))); console.log('hulp.html written') }
