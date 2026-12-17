// The formulary: medicines as they are actually stocked — each generic in each
// form and strength (a "preparation"), the way a national formulary counts
// them. Generic names only (no brand names). Strengths are common published
// strengths; availability varies by country — always check the local formulary.
//
// Source lines: Name;classKey;preparations
// Preparations: "code strengths | code strengths", e.g. "t 5,10mg | s 5mg/5mL".
// A strength without a unit takes the unit of the next one that has it.
import { CLS, FSYS } from './classes.js';
import cardio from './cardio.js';
import resp from './resp.js';
import infect from './infect.js';
import giendo from './giendo.js';
import neuro from './neuro.js';
import onc from './onc.js';
import other from './other.js';
import { DRUGS } from '../drugs.js';

export const FORMS = {
  t: 'tablets', c: 'capsules', mr: 'modified-release tablets', mc: 'modified-release capsules', d: 'dispersible tablets', od: 'orodispersible tablets',
  ec: 'gastro-resistant tablets', ch: 'chewable tablets', ef: 'effervescent tablets', sl: 'sublingual tablets', bu: 'buccal tablets', s: 'oral solution',
  su: 'oral suspension', sy: 'syrup', dr: 'oral drops', gr: 'granules', pw: 'oral powder (sachets)', i: 'injection', inf: 'infusion', ip: 'powder for injection',
  inh: 'pressurised inhaler (per dose)', dpi: 'dry powder inhaler (per dose)', neb: 'nebuliser solution', ns: 'nasal spray', nd: 'nasal drops', ed: 'eye drops',
  eo: 'eye ointment', eg: 'eye gel', ear: 'ear drops', cr: 'cream', oi: 'ointment', gel: 'gel', lo: 'lotion', sh: 'shampoo', pa: 'transdermal patch',
  sp: 'suppositories', pe: 'pessaries', vc: 'vaginal cream', vg: 'vaginal gel', en: 'enema', rf: 'rectal foam', mw: 'mouthwash', lz: 'lozenges',
  og: 'oromucosal gel', spr: 'oromucosal / sublingual spray', im: 'implant', pf: 'prefilled syringe or pen', fi: 'film-coated tablets', cs: 'cutaneous spray',
  fo: 'cutaneous foam', ps: 'paste', pd: 'dusting powder', dres: 'dressing', vr: 'vaginal ring', iud: 'intrauterine system', liq: 'oral liquid', gu: 'chewing gum',
  sub: 'subcutaneous injection', depot: 'depot injection', it: 'intrathecal injection', irr: 'irrigation solution', tf: 'enteral feed', inhv: 'inhalation vapour',
};

function prep(code, strength) {
  const form = FORMS[code] || code;
  return strength ? `${strength} ${form}` : form;
}
const UNIT_RE = /[a-zA-Z%µ]/;
function expand(segment) {
  const m = segment.trim().match(/^(\S+)\s*(.*)$/); if (!m) return [];
  const [, code, rest] = m;
  if (!rest) return [prep(code, '')];
  const vols = rest.match(/\[([^\]]+)\]$/); const body = vols ? rest.slice(0, vols.index).trim() : rest.trim();
  const toks = body.split(',').map((x) => x.trim()).filter(Boolean);
  const unitOf = (t) => { const i = t.search(UNIT_RE); return i < 0 ? '' : t.slice(i); };
  const withUnits = toks.map((t, i) => { if (UNIT_RE.test(t)) return t; const next = toks.slice(i + 1).find((x) => UNIT_RE.test(x)); return t + (next ? unitOf(next) : ''); });
  const tidy = (s) => s.replace(/^([\d.,/]+)([a-zA-Zµ])/, '$1 $2').replace(/\s*\/\s*(\d)/g, '/$1');
  const out = [];
  for (const w of withUnits) {
    if (vols) for (const v of vols[1].split(',')) out.push(prep(code, `${tidy(w)} (${v.trim()}${/[a-z]/i.test(v) ? '' : ' mL'})`));
    else out.push(prep(code, tidy(w)));
  }
  return out;
}

function parse(src) {
  const out = [];
  for (const line of src.split('\n')) {
    if (!line.trim() || line.startsWith('//')) continue;
    const [n, k, p = ''] = line.split(';').map((x) => x.trim());
    const cls = CLS[k] || CLS[`${k}_o`] || (k === 'inhv' ? CLS.resp_o : CLS.resp_o);
    const preps = p.split('|').flatMap(expand);
    out.push({ n, cls: k, c: cls[0], sys: cls[1], note: cls[2], preps });
  }
  return out;
}

function build() {
  const seen = new Map();
  for (const src of [cardio, resp, infect, giendo, neuro, onc, other]) for (const g of parse(src)) {
    const key = g.n.toLowerCase();
    if (seen.has(key)) { const a = seen.get(key); for (const x of g.preps) if (!a.preps.includes(x)) a.preps.push(x); }
    else seen.set(key, g);
  }
  // every medicine in the clinical monographs is in the formulary too
  const nameKey = (s) => s.toLowerCase().replace(/\s*\(.*\)\s*/g, '').trim();
  const byShort = new Map([...seen.values()].map((g) => [nameKey(g.n), g]));
  for (const d of DRUGS) {
    const g = seen.get(d.n.toLowerCase()) || byShort.get(nameKey(d.n));
    if (g) { g.mono = d.n; continue; }
    seen.set(d.n.toLowerCase(), { n: d.n, cls: '', c: d.c, sys: d.s, note: d.pre || d.teach || '', preps: [d.route ? `${d.route.replace(/\//g, ' / ')} preparation` : 'preparation'], mono: d.n });
  }
  return [...seen.values()].sort((a, b) => a.n.localeCompare(b.n));
}

export const FORMULARY = build();
export const FORMULARY_SYS = FSYS;
export const PREPARATION_COUNT = FORMULARY.reduce((a, g) => a + g.preps.length, 0);
export const GENERIC_COUNT = FORMULARY.length;
