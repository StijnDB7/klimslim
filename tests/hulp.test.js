/* The help page reads without JavaScript, with the texts of assets/help.js as they are now: node tests/hulp.test.js */
const fs = require('fs'), assert = require('assert');
const { hulp, help, FILE } = require('./hulp-lijst.js');
const html = fs.readFileSync(FILE, 'utf8'), G = help().GAMES;
assert(html === hulp(html), 'hulp.html is older than assets/help.js: run node tests/hulp-lijst.js');
const ids = Object.keys(G).filter(id => G[id].group !== 'experiment');
for (const id of ids) assert(html.includes(`id="${id}"`), id + ' is not on the help page');
for (const id of Object.keys(G)) if (!ids.includes(id)) assert(!html.includes(`id="${id}"`), id + ' is an experiment: not on the help page');
console.log('hulp ok,', ids.length, 'explanations');
