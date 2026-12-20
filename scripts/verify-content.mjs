// Content verification: structural integrity of every question and data set,
// plus a scan for known clinical errors (statements that contradict current
// guidance). Run: node scripts/verify-content.mjs [--show]
// Exits non-zero if anything fails, so it can guard every build.
const show = process.argv.includes('--show');
const fails = []; const fail = (where, msg, item) => fails.push({ where, msg, item });

// ---------------------------------------------------------------- question bank
const { getBank } = await import('../src/data/questions/bank.js');
const B = getBank(); const items = B.items;
// "null" on its own is a data leak; "null hypothesis" or "null value" is statistics.
const bad = (s) => typeof s !== 'string' || !s.trim() || /\bundefined\b|\bNaN\b|\bnull\b(?! (hypothesis|value))|\[object Object\]/.test(s);
const checkQ = (q, where) => {
  if (bad(q.stem)) fail(where, 'bad stem', q);
  if (!Array.isArray(q.opts) || q.opts.length < 2) return fail(where, 'too few options', q);
  if (q.opts.some(bad)) fail(where, 'bad option text', q);
  const norm = q.opts.map((o) => String(o).trim().toLowerCase());
  if (new Set(norm).size !== norm.length) fail(where, 'duplicate options', q);
  if (Array.isArray(q.ans)) { if (!q.ans.length || q.ans.some((i) => !Number.isInteger(i) || i < 0 || i >= q.opts.length) || new Set(q.ans).size !== q.ans.length) fail(where, 'bad answer index', q); }
  else if (!Number.isInteger(q.ans) || q.ans < 0 || q.ans >= q.opts.length) fail(where, 'bad answer index', q);
  if (bad(q.rat)) fail(where, 'missing rationale', q);
  if (q.type === 'num' && !(Number.isFinite(q.value))) fail(where, 'numeric answer not finite', q);
  if (/\d\.\d*0 (mg|g|mcg|mL|units?)\b/.test(q.stem) && !/trailing zero|prescription reads "/i.test(q.stem + q.rat)) fail(where, 'trailing zero in a dose (write 7.5 mg, not 7.50 mg)', q);
};
for (const q of items) { if (q.type === 'case') { if (!q.parts?.length) fail('bank', 'case without parts', q); q.parts?.forEach((p) => checkQ({ ...p, rat: p.rat }, `case ${q.id}`)); if (bad(q.stem)) fail('bank', 'bad case stem', q); } else checkQ(q, 'bank'); }

// ---------------------------------------------------------------- stations
const { loadStations } = await import('../src/data/stations/index.js');
const ST = await loadStations();
for (const p of ST.procs) {
  if (p.steps.length < 3) fail('stations', 'fewer than 3 steps', p.title);
  p.steps.forEach((s) => { if (bad(s.t) || bad(s.r)) fail('stations', 'step without text or rationale', `${p.title}: ${s.t}`); });
  p.variants.forEach((v) => { if (bad(v.name) || bad(v.change)) fail('stations', 'variation without explanation', `${p.title}: ${v.name}`); });
}

// ---------------------------------------------------------------- equipment
const { loadEquipment } = await import('../src/data/equipment/index.js');
const EQ = await loadEquipment(); const names = new Set();
for (const e of EQ.items) {
  for (const k of ['n', 'use', 'why', 'how', 'safety']) if (bad(e[k])) fail('equipment', `missing ${k}`, e.n);
  const k = e.n.toLowerCase(); if (names.has(k)) fail('equipment', 'duplicate name', e.n); names.add(k);
}

// ---------------------------------------------------------------- conditions
const pool = await import('../src/sim/pool.js'); await pool.loadLite();
// Infant SVT runs at 220–300/min, so the heart-rate ceiling is 300.
const V = { hr: [20, 300], sbp: [40, 260], rr: [4, 70], t: [30, 43.5], spo2: [50, 100] };
for (const c of pool.POOL) {
  if (!c.name || !c.cc) fail('conditions', 'missing name or complaint', c.id);
  if (c.los && c.los[0] > c.los[1]) fail('conditions', 'length of stay reversed', c.name);
  if (c.age && c.age[0] > c.age[1]) fail('conditions', 'age range reversed', c.name);
  for (const [k, [lo, hi]] of Object.entries(V)) { const v = c.vit?.[k]; if (v != null && (v < lo || v > hi)) fail('conditions', `implausible ${k} ${v}`, c.name); }
  if (c.vit && c.vit.dbp != null && c.vit.sbp != null && c.vit.dbp >= c.vit.sbp) fail('conditions', 'diastolic not below systolic', c.name);
  if ((c.ddx || []).some((d) => d.toLowerCase() === c.name.toLowerCase())) fail('conditions', 'differential repeats the diagnosis', c.name);
  if (!c.mx?.length || !c.nursing?.length) fail('conditions', 'missing management or nursing care', c.name);
}

// ---------------------------------------------------------------- clinical error scan
// Each rule is a statement that contradicts current guidance. The scan reads
// rationales, correct answers and all reference data (not the distractors,
// which are meant to be wrong).
const RULES = [
  [/adrenaline[^.]{0,40}1\s*(:|in)\s*10[ ,]?000[^.]{0,40}\b(IM|intramuscular)/i, 'IM adrenaline is 1 mg/mL (1:1000), not 1:10,000'],
  [/\b(IM|intramuscular)[^.]{0,40}adrenaline[^.]{0,30}1\s*(:|in)\s*10[ ,]?000/i, 'IM adrenaline is 1 mg/mL (1:1000), not 1:10,000'],
  [/potassium[^.]{0,40}\b(IV|intravenous) (push|bolus)/i, 'potassium is never given as an IV push or bolus'],
  [/naloxone[^.]{0,40}revers\w*[^.]{0,20}benzodiazepine/i, 'naloxone reverses opioids, not benzodiazepines'],
  [/flumazenil[^.]{0,40}revers\w*[^.]{0,20}opioid/i, 'flumazenil reverses benzodiazepines, not opioids'],
  [/vitamin K[^.]{0,40}revers\w*[^.]{0,20}heparin/i, 'protamine (not vitamin K) reverses heparin'],
  [/protamine[^.]{0,40}revers\w*[^.]{0,20}warfarin/i, 'vitamin K (not protamine) reverses warfarin'],
  [/hyperkal\w*[^.]{0,60}\b(flat(tened)?|inverted) T/i, 'hyperkalaemia causes peaked (tall tented) T waves'],
  [/hypokal\w*[^.]{0,60}\bpeaked T/i, 'hypokalaemia causes flat T waves and U waves'],
  [/hyperkal\w*[^.]{0,40}increas\w*[^.]{0,20}digoxin toxicity/i, 'hypokalaemia (not hyperkalaemia) increases digoxin toxicity'],
  [/\basystole\b[^.]{0,30}\bis shockable|(?<!non-)\bshock(able)?\b[^.]{0,15}\basystole\b(?! is not)/i, 'asystole is not shockable'],
  [/\bPEA\b[^.]{0,20}\bis shockable/i, 'PEA is not shockable'],
  [/atropine[^.]{0,40}(for|in) (asystole|PEA)/i, 'atropine is no longer given for asystole or PEA'],
  [/adenosine[^.]{0,40}(ventricular fibrillation|\bVF\b)/i, 'adenosine is not a treatment for VF'],
  [/(compressions?|CPR)[^.]{0,30}\b(60|70|80)\s*(–|-|to)\s*(80|90|100)\b[^.]{0,10}(per min|\/min|a minute)/i, 'compression rate is 100–120 per minute'],
  [/rule of nines[^.]{0,60}\b(each )?arm[^.]{0,10}\b18\s*%/i, 'each arm is 9% in the rule of nines'],
  [/Parkland[^.]{0,120}half[^.]{0,30}first (12|24) hours/i, 'Parkland: half in the first 8 hours from the time of the burn'],
  [/\bGCS\b[^.]{0,40}(minimum|lowest)[^.]{0,10}\b0\b/i, 'the lowest GCS is 3'],
  [/metformin[^.]{0,40}(commonly|often|frequently) causes hypoglyc/i, 'metformin alone rarely causes hypoglycaemia'],
  [/(ACE inhibitor|ramipril|lisinopril|enalapril|perindopril)s?[^.]{0,40}\bcause\w*[^.]{0,20}hypokal/i, 'ACE inhibitors cause hyperkalaemia'],
  [/spironolactone[^.]{0,40}\bcause\w*[^.]{0,20}hypokal/i, 'spironolactone causes hyperkalaemia'],
  [/(furosemide|loop diuretic)s?[^.]{0,40}\bcause\w*[^.]{0,20}hyperkal/i, 'loop diuretics cause hypokalaemia'],
  [/gentamicin[^.]{0,40}hepatotox/i, 'gentamicin is nephrotoxic and ototoxic'],
  [/calcium (gluconate|chloride)[^.]{0,40}\blowers? (serum |the )?potassium/i, 'calcium protects the heart; it does not lower potassium'],
  [/insulin[^.]{0,40}\braises? (serum |the )?potassium/i, 'insulin moves potassium into cells (lowers it)'],
  [/mannitol[^.]{0,40}\braises? intracranial/i, 'mannitol lowers intracranial pressure'],
  [/(MMR|BCG|varicella|yellow fever|rotavirus)( vaccine)?[^.]{0,30}\b(is an? )?inactivated/i, 'MMR, BCG, varicella, yellow fever and rotavirus vaccines are live'],
  [/(hepatitis B|tetanus|inactivated influenza|HPV) vaccine[^.]{0,20}\bis (a )?live/i, 'this vaccine is not live'],
  [/tuberculosis[^.]{0,40}\bdroplet precautions/i, 'tuberculosis needs airborne precautions'],
  [/measles[^.]{0,40}\bdroplet precautions/i, 'measles needs airborne precautions'],
  [/(C\.? ?diff|Clostridi\w* difficile)[^.]{0,60}alcohol (hand )?(rub|gel)[^.]{0,20}(is )?(effective|sufficient|kills)/i, 'alcohol rub does not kill C. difficile spores'],
  [/MRSA[^.]{0,30}\bairborne precautions/i, 'MRSA needs contact precautions'],
  [/hypoglyc\w*[^.]{0,30}\bbelow (6|7|8|10) mmol/i, 'hypoglycaemia is below 4 mmol/L (or 3.9)'],
  [/(clamp|clamping) (of )?the (umbilical )?cord immediately/i, 'delayed cord clamping (at least 60 seconds) is recommended for well babies'],
  [/breastfe\w*[^.]{0,30}every (6|8) hours/i, 'newborns feed 8–12 times in 24 hours'],
  [/anti-D[^.]{0,40}(rhesus|Rh|RhD)[- ]positive (mother|woman|women)/i, 'anti-D is given to RhD-negative women'],
  [/insulin[^.]{0,30}(drawn up|draw up|measured)[^.]{0,20}(in|with) an? (ordinary|standard|2 mL|5 mL|1 mL) syringe/i, 'insulin is measured only with an insulin syringe or pen'],
  [/(IV|intravenous) (adrenaline|epinephrine)[^.]{0,30}0\.5 ?mg[^.]{0,30}anaphylaxis/i, 'anaphylaxis: IM adrenaline 0.5 mg; IV only by specialists in titrated doses'],
  [/(PCA|patient-controlled analgesia)[^.]{0,40}(relative|family|visitor)s? (may|can|should) press/i, 'only the patient presses the PCA button'],
  [/\bwhoosh test\b[^.]{0,40}\b(confirm|reliable|safe)/i, 'the whoosh test must never be used to check tube position'],
[/(unfractionated )?heparin[^.]{0,30}\bmonitor\w*[^.]{0,15}\bINR\b/i, 'unfractionated heparin is monitored with APTT, not INR'],
  [/warfarin[^.]{0,30}\bmonitor\w*[^.]{0,15}\bA?PTT\b/i, 'warfarin is monitored with INR'],
  [/COPD[^.]{0,60}target[^.]{0,20}94\s*(–|-|to)\s*98/i, 'COPD with CO2 retention: SpO2 target 88–92%'],
  [/aspirin[^.]{0,40}(safe|first[- ]line|recommended)[^.]{0,30}\b(children|child|under 16)/i, 'aspirin is avoided under 16 (Reye syndrome)'],
  [/Cushing'?s triad[^.]{0,80}\btachycardia/i, "Cushing's triad: hypertension (wide pulse pressure), bradycardia, irregular breathing"],
  [/SIADH[^.]{0,40}\bhypernatraem/i, 'SIADH causes hyponatraemia'],
  [/diabetes insipidus[^.]{0,40}\b(concentrated|high specific gravity) urine/i, 'diabetes insipidus gives dilute urine'],
  [/(newborn|neonatal) (resuscitation|CPR)[^.]{0,40}\b30\s*:\s*2/i, 'newborn resuscitation uses 3:1'],
  [/hyperthyroid\w*[^.]{0,40}\bcauses? brady/i, 'hyperthyroidism causes tachycardia'],
  [/hypothyroid\w*[^.]{0,40}\bcauses? (tachy|heat intolerance|weight loss)/i, 'hypothyroidism causes bradycardia, cold intolerance and weight gain'],
  [/digoxin toxicity[^.]{0,40}\b(red|blue) vision/i, 'digoxin toxicity: yellow-green vision'],
  [/(Kussmaul)[^.]{0,40}\bhypoglyc/i, 'Kussmaul breathing is a sign of metabolic acidosis (e.g. DKA)'],
];
const texts = [];
const push = (where, s) => { if (typeof s === 'string' && s.length > 8) texts.push([where, s]); };
for (const q of items) {
  push(`bank ${q.id}`, q.rat);
  if (q.type === 'case') q.parts?.forEach((p) => { push(`case ${q.id}`, p.rat); (Array.isArray(p.ans) ? p.ans : [p.ans]).forEach((i) => push(`case ${q.id} ans`, p.opts?.[i])); });
  else (Array.isArray(q.ans) ? q.ans : [q.ans]).forEach((i) => push(`bank ${q.id} ans`, q.opts?.[i]));
}
const walk = (where, o, depth = 0) => { if (depth > 6 || o == null) return; if (typeof o === 'string') return push(where, o); if (Array.isArray(o)) return o.forEach((x) => walk(where, x, depth + 1)); if (typeof o === 'object') for (const v of Object.values(o)) walk(where, v, depth + 1); };
walk('conditions', pool.POOL);
walk('stations', ST.procs.map((p) => ({ steps: p.steps, variants: p.variants, brief: p.brief })));
walk('equipment', EQ.items);
for (const mod of ['drugs', 'drugs2', 'drugExtra', 'values', 'labs', 'procedures', 'glossary', 'patho', 'pharmacology', 'therapeutics', 'emergencies', 'wardEvents', 'wardplans', 'syllabus', 'examData', 'clinical2', 'diagnoses']) {
  try { const m = await import(`../src/data/${mod}.js`); walk(mod, Object.values(m)); } catch (e) { fail('load', `${mod}: ${e.message}`); }
}
try { const m = await import('../src/data/careplans/index.js'); walk('careplans', m.CAREPLANS); } catch (e) { fail('load', `careplans: ${e.message}`); }
try { const m = await import('../src/data/formulary/index.js'); walk('formulary', m.FORMULARY); } catch (e) { fail('load', `formulary: ${e.message}`); }
const hits = new Map();
// A match inside a negated clause ("never give potassium IV push") states the
// rule rather than breaking it. Error-recognition items (ers-*) describe the
// error on purpose: the correct answer there is the unsafe act to spot.
const negated = (s, re) => { const m = re.exec(s); if (!m) return true; const pre = s.slice(Math.max(0, s.lastIndexOf('.', m.index) + 1), m.index + m[0].length); return /\b(never|not|no|avoid|do not|don't|must not|contraindicated)\b/i.test(pre); };
for (const [where, s] of texts) for (const [re, why] of RULES) if (re.test(s) && !negated(s, re) && !/\bers-\d/.test(where) && !/^A nurse /.test(s)) { const k = `${why} :: ${s.slice(0, 200)}`; if (!hits.has(k)) hits.set(k, where); }
for (const [k, where] of hits) fail('clinical', k, where);

// ---------------------------------------------------------------- report
const byKind = {}; for (const f of fails) { const k = `${f.where.split(' ')[0]}: ${f.msg.split(' :: ')[0]}`; byKind[k] = (byKind[k] || 0) + 1; }
console.log(`Checked ${items.length.toLocaleString()} questions, ${ST.procs.length} procedures (${ST.stations.length} stations), ${EQ.items.length.toLocaleString()} equipment items, ${pool.POOL.length.toLocaleString()} conditions and ${texts.length.toLocaleString()} reference texts.`);
if (!fails.length) console.log('All checks passed.');
else { console.log(`${fails.length} problem(s):`); for (const [k, n] of Object.entries(byKind)) console.log(`  ${n} × ${k}`); if (show) for (const f of fails.slice(0, 400)) console.log('-', f.where, '|', f.msg, '|', typeof f.item === 'string' ? f.item : JSON.stringify(f.item).slice(0, 300)); }
process.exitCode = fails.length ? 1 : 0;
