// Prints question-bank statistics and runs integrity checks.
// Usage: npm run bank:stats   (add --sample N to print N random items)
import { getBank, DIFF } from '../src/data/questions/bank.js';

const t0 = Date.now();
const { items, stats } = getBank();
console.log(`Question bank: ${stats.total} items (built in ${Date.now() - t0} ms)\n`);
console.log('By difficulty:', [1, 2, 3, 4].map((d) => `${DIFF[d].name} ${stats.byDiff[d]}`).join(' · '));
console.log('By type:', Object.entries(stats.byType).map(([k, v]) => `${k} ${v}`).join(' · '));
console.log('\nBy category:');
for (const [k, v] of Object.entries(stats.byCat).sort((a, b) => b[1] - a[1])) {
  const ds = [1, 2, 3, 4].map((d) => items.filter((q) => q.cat === k && q.d === d).length);
  console.log(`  ${k.padEnd(42)} ${String(v).padStart(5)}   B${ds[0]} I${ds[1]} A${ds[2]} E${ds[3]}`);
}
const banned = /nclex|nmc|osce|\bahpra\b|\bcbt\b(?!-style)/i;
const bad = items.filter((q) => banned.test(JSON.stringify(q)));
console.log(`\nTrademark scan: ${bad.length ? bad.length + ' items contain banned exam names!' : 'clean'}`);
const i = process.argv.indexOf('--sample');
if (i > 0) {
  const n = +process.argv[i + 1] || 5;
  for (let k = 0; k < n; k++) {
    const q = items[Math.floor(Math.random() * items.length)];
    console.log(`\n[${q.id}] ${q.cat} › ${q.sub} · ${DIFF[q.d].name} · ${q.type}\n${q.stem}`);
    (q.parts || [q]).forEach((p) => { if (p !== q) console.log('  ▸ ' + p.stem); (p.opts || []).forEach((o, j) => console.log(`   ${(Array.isArray(p.ans) ? p.ans.includes(j) : p.ans === j) ? '✔' : ' '} ${o}`)); });
    console.log('  Rationale: ' + q.rat);
  }
}

// Clinical skills stations: counts and the same trademark scan.
const { loadStations } = await import('../src/data/stations/index.js');
const SB = await loadStations();
const badSt = SB.procs.filter((p) => banned.test(JSON.stringify(p)));
console.log(`\nClinical skills stations: ${SB.procs.length} procedures, ${SB.stations.length} stations in ${SB.cats.length} categories · trademark scan: ${badSt.length ? badSt.map((p) => p.title).join(', ') : 'clean'}`);

// Equipment & Machines: counts and the same trademark scan.
const { loadEquipment } = await import('../src/data/equipment/index.js');
const EQ = await loadEquipment();
const badEq = EQ.items.filter((e) => banned.test(JSON.stringify({ ...e, id: '' }))); // ids are hashes, not words
console.log(`Equipment & Machines: ${EQ.items.length} items in ${EQ.cats.length} groups · trademark scan: ${badEq.length ? badEq.map((e) => e.n).join(', ') : 'clean'}`);
