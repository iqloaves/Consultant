// The ward's full condition pool: the richly written core cases plus the
// thousands of distinct conditions across every specialty in data/lite/.
// The large set loads in the background (its own file) so the menu appears
// quickly; the ward waits for it before admitting anyone.
import { ALL_CONDITIONS } from '../data/questions/genClinical.js';

export const POOL = [...ALL_CONDITIONS];
const byId = new Map(POOL.map((c) => [c.id, c]));
const listeners = [];
let loading = null;
export let LITE_COUNT = 0;

export const condById = (id) => byId.get(id);
export const liteReady = () => LITE_COUNT > 0;
/** Run fn now if the large set is in, else when it arrives. */
export function onLite(fn) { if (LITE_COUNT) fn(); else listeners.push(fn); }

export function loadLite() {
  return (loading ||= import('../data/lite/index.js').then(({ LITE }) => {
    for (const c of LITE) if (!byId.has(c.id)) { POOL.push(c); byId.set(c.id, c); }
    LITE_COUNT = LITE.length;
    for (const fn of listeners.splice(0)) { try { fn(); } catch (e) { console.error(e); } }
    return POOL;
  }).catch((e) => { loading = null; console.error('Condition pool failed to load', e); return POOL; }));
}
/** Distinct conditions in the ward pool. */
export const conditionCount = () => POOL.length;

/** The same condition as a catalogue care plan (the shape mastery reads). */
export function asPlan(c, vitalsText, sysName) {
  return {
    key: `w:${c.id}`, ward: c.id, name: c.name, sys: c.spec || sysName, sysKey: c.sys,
    f: c.clue, v: vitalsText(c.vit), dx: c.ix[0] ? `${c.ix[0][0]}: ${c.ix[0][1]}` : c.clue, tests: c.ix,
    ro: c.ddx.map((d) => [d, `Favour ${c.name.toLowerCase()} when: ${c.clue}`]),
    nd: [c.priority], i: c.nursing, m: c.mx, e: c.comps.map((x) => [`${x[0]} — ${x[1]}`, x[2]]), comps: c.comps.map((x) => x[0]).join(', '), ed: c.teach, los: c.los,
  };
}
