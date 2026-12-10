// Prova a compilare firestore.rules togliendo una sezione alla volta, per capire quale e' troppo pesante.
// Uso (dalla cartella del progetto):  node tools/prova-regole.js
// Non modifica firestore.rules: lavora su file temporanei che cancella alla fine.
// Attenzione: una variante che compila viene anche pubblicata; alla fine rilancia la pubblicazione vera.
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const PROJECT = 'terrahound-b01cb';
const root = path.join(__dirname, '..');
const rulesFile = path.join(root, 'firestore.rules');
const tmpRules = path.join(root, 'firestore.prova.rules');
const tmpConfig = path.join(root, 'firebase.prova-regole.json');
const text = fs.readFileSync(rulesFile, 'utf8');

function matchEnd(src, open) {
  let depth = 0;
  for (let i = open; i < src.length; i++) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}') { depth--; if (depth === 0) return i; }
  }
  throw new Error('graffe non bilanciate');
}

// Trova i blocchi "match" con una certa indentazione: [{ name, start, end }]
function findMatches(src, indent) {
  const out = [];
  const re = new RegExp('^' + ' '.repeat(indent) + 'match\\s+(\\S+)\\s*\\{', 'gm');
  let m;
  while ((m = re.exec(src))) {
    const open = m.index + m[0].length - 1;
    out.push({ name: m[1], start: m.index, end: matchEnd(src, open) + 1 });
  }
  return out;
}

const top = findMatches(text, 4);
const nested = findMatches(text, 6);
const names = (list) => list.map((b) => b.name);
console.log('Sezioni trovate:', names(top).join('  '));
console.log('Sotto-sezioni di users:', names(nested).join('  '));

function without(blocks) {
  let out = text;
  [...blocks].sort((a, b) => b.start - a.start).forEach((b) => { out = out.slice(0, b.start) + out.slice(b.end); });
  return out;
}
function only(block) {
  // intero file ma con tutte le altre sezioni principali tolte
  return without(top.filter((b) => b !== block));
}
const pick = (list, ...parts) => list.filter((b) => parts.some((p) => b.name.includes(p)));

const variants = [];
variants.push(['file intero (riferimento)', text]);
variants.push(['senza collections (cartoline)', without(pick(nested, '/collections/'))]);
variants.push(['senza results', without(pick(nested, '/results/'))]);
variants.push(['senza gameState', without(pick(nested, '/gameState/'))]);
variants.push(['senza bonuses e devices', without(pick(nested, '/bonuses/', '/devices/'))]);
variants.push(['senza leaderboard', without(pick(top, '/leaderboard/'))]);
variants.push(['senza tournaments', without(pick(top, '/tournaments/'))]);
variants.push(['senza duels', without(pick(top, '/duels/'))]);
variants.push(['senza nicknames', without(pick(top, '/nicknames/'))]);
variants.push(['solo leaderboard', only(pick(top, '/leaderboard/')[0])]);
variants.push(['solo tournaments', only(pick(top, '/tournaments/')[0])]);
variants.push(['solo duels', only(pick(top, '/duels/')[0])]);
variants.push(['solo users (profilo e sotto-sezioni)', only(pick(top, '/users/')[0])]);

fs.writeFileSync(tmpConfig, JSON.stringify({ firestore: { rules: 'firestore.prova.rules' } }));

const results = [];
try {
  for (const [label, content] of variants) {
    fs.writeFileSync(tmpRules, content);
    process.stdout.write(`Provo: ${label} ... `);
    const r = spawnSync('npx', ['firebase-tools', 'deploy', '--only', 'firestore:rules', '--config', 'firebase.prova-regole.json', '--project', PROJECT], { cwd: root, encoding: 'utf8', shell: true });
    const out = (r.stdout || '') + (r.stderr || '');
    let esito;
    if (/too complex/i.test(out)) esito = 'TROPPO COMPLESSA';
    else if (/Deploy complete|released rules|rules.*released/i.test(out)) esito = 'OK (compila)';
    else {
      const err = out.split('\n').find((l) => /error/i.test(l)) || out.trim().split('\n').slice(-1)[0];
      esito = 'ALTRO: ' + err.trim().slice(0, 160);
    }
    console.log(esito);
    results.push([label, esito]);
  }
} finally {
  for (const f of [tmpRules, tmpConfig]) { try { fs.unlinkSync(f); } catch (e) { /* ignora */ } }
}

console.log('\n=== RIEPILOGO ===');
results.forEach(([l, e]) => console.log(e.padEnd(18), '-', l));
console.log('\nCopia qui sopra e incollami questo riepilogo.');
console.log('Ricorda: alcune varianti sono state pubblicate. Alla fine rilancia la pubblicazione vera delle regole.');
