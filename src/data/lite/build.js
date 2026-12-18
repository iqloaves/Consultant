// Turns the compact condition lines (one real, distinct condition per line,
// written by specialty in this folder) into full ward cases that every game
// flow can use — admission, clerking, prescribing, rounds, complications,
// discharge teaching — and into catalogue care plans.
//
// File format (a template string per specialty file):
//   # Specialty label            starts a section; resets section settings
//   @sys cardio                  ward system key (cardio resp gi renal endo neuro heme onc infect msk repro psych skin immune)
//   @age a | @unit w | @los 3-6  section defaults (see AGES / UNITS below)
//   @nurse a;b;c                 nursing care shared by the section
//   @teach a;b                   discharge teaching shared by the section
//   @pri text                    nursing priority shared by the section
//   @time text                   expected course shared by the section
//   @proc vitals,iv              procedures shared by the section
//   @wrong a;b                   unsafe teaching shared by the section (for "which needs correcting?")
//   @rx Drug dose ROUTE freq;…   drug-chart orders used when a line names no dosed medicine ('none' for none)
//   name | meta | history | exam | tests | treatment | complications | priority | teaching
// meta: space-separated tokens — age code (AGES), F or M, @w/@i/@e/@m/@p (unit), d3-7 (stay in days)
// history: ';' list, first item is the presenting complaint
// exam: ';' list of "Area: finding" (or just a finding)
// tests: ';' list of "Test: result" — the first one confirms the diagnosis
// treatment: ';' list; "Drug dose ROUTE frequency" items become drug-chart orders
// complications: ' ~ ' list of "Name > what happens > what to do" (or "Name > what to do")
// priority / teaching: optional, else the section's

const AGES = {
  a: [18, 80], y: [16, 40], m: [40, 75], e: [65, 92], o: [50, 85], c: [2, 12], t: [11, 17], i: [0, 1], n: [0, 0], w: [16, 45], b: [5, 80], k: [1, 5],
};
const UNITS = { w: 'ward', i: 'icu', e: 'er', m: 'maternity', p: 'peds' };
const ROUTES = 'PO|IV|IM|SC|SL|PR|INH|NEB|TOP|NG|PV|IO|EYE|EAR|NASAL|BUCCAL|IT|TD|IVI|ID|INTRAVITREAL|INTRA-ARTICULAR';
const ORDER_RE = new RegExp(`^([A-Za-z][A-Za-z0-9\\-/(),.% ]*?) ((?:\\d|0\\.)[\\d.,/–-]*\\s?(?:mg|g|mcg|micrograms?|units?|mL|L|mmol|%|nanograms?|million units|drops?|puffs?|sachets?|tablets?|applications?)?(?:/kg|/m²|/h|/day|/min)*(?:/(?:kg|h|day|min))?) (${ROUTES})\\b\\s*(.*)$`);
const NORMAL = { hr: 78, sbp: 122, dbp: 76, rr: 16, t: 36.8, spo2: 97 };
const CHILD = { hr: 110, sbp: 100, dbp: 62, rr: 24, t: 36.8, spo2: 98 };
const BABY = { hr: 140, sbp: 75, dbp: 45, rr: 40, t: 36.9, spo2: 97 };

const SYS_DEFAULTS = {
  cardio: { proc: ['vitals', 'ecg', 'iv'], wrong: ['Stop your heart medicines as soon as you feel well', 'Chest pain that settles on its own never needs checking'] },
  resp: { proc: ['vitals', 'neb', 'iv'], wrong: ['Stop the inhalers once you can breathe easily', 'Oxygen can be turned up as high as you like at home'] },
  gi: { proc: ['vitals', 'iv', 'ng'], wrong: ['Black stools are nothing to worry about', 'Eat nothing at all for a week after you go home'] },
  renal: { proc: ['vitals', 'iv', 'catheter'], wrong: ['Drink as much as you like whatever your fluid plan says', 'Over-the-counter anti-inflammatories are safe for your kidneys'] },
  endo: { proc: ['vitals', 'glucose', 'iv'], wrong: ['Stop your hormone or diabetes medicines when you are ill', 'Blood sugar checks are only needed once a month'] },
  neuro: { proc: ['vitals', 'neuro', 'iv'], wrong: ['A new weakness that comes and goes can wait for your next routine appointment', 'Drive as soon as you feel ready, whatever the diagnosis'] },
  heme: { proc: ['vitals', 'iv', 'transfusion'], wrong: ['Bruising and bleeding gums are normal on your treatment', 'Fever at home can wait until the next clinic visit'] },
  onc: { proc: ['vitals', 'iv'], wrong: ['A fever during chemotherapy can wait until the morning', 'Mouth ulcers and diarrhoea never need reporting'] },
  infect: { proc: ['vitals', 'iv', 'culture'], wrong: ['Stop the antibiotics when you feel better', 'Share leftover antibiotics with family who have similar symptoms'] },
  msk: { proc: ['vitals', 'iv'], wrong: ['Increasing pain under a cast is normal and needs no review', 'Stay in bed until the pain has completely gone'] },
  repro: { proc: ['vitals', 'iv'], wrong: ['Heavy bleeding or fever after the procedure is normal', 'Reduced fetal movements can wait until the next appointment'] },
  psych: { proc: ['vitals'], wrong: ['Stop the medicine suddenly once you feel better', 'Thoughts of self-harm should be kept to yourself'] },
  skin: { proc: ['vitals', 'dressing'], wrong: ['Rub the eye or pick at the skin to speed healing', 'Sudden loss of vision or hearing can wait for a routine appointment'] },
  immune: { proc: ['vitals', 'iv'], wrong: ['Carry your emergency adrenaline only when you remember', 'Symptoms that settle need no follow-up'] },
};

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const list = (s) => (s || '').split(';').map((x) => x.trim()).filter(Boolean);
// A test written without its result gets a result line that still teaches:
// "None" is dropped, a clinical diagnosis says so, a tissue test confirms, and
// after a procedure a test is a check against the patient's baseline.
const CLIN_RE = /^clinical( diagnosis| assessment| examination| picture)?(\s*\(.*\))?$/i;
// "CRP normal" carries its own result: split it rather than call it abnormal
const RESULT_END_RE = /^(.+?)\s+(normal(?:ly)?|negative|positive|raised|high|low|elevated|reduced|absent|present|unremarkable|clear|(?:may be|often|usually) .+)$/i;
const RESULT_WORD_RE = /\b(normal|negative|positive|raised|elevated|reduced|absent|unremarkable)\b/i;
const TISSUE_RE = /biopsy|histology|cytology|genetic|culture|serology|antibod/i;
function testPairs(ix, postop) {
  const out = [];
  for (const x of ix) {
    if (/^none$/i.test(x)) continue;
    const i = x.indexOf(':');
    if (i > 0) {
      const t = x.slice(0, i).trim(), r = x.slice(i + 1).trim();
      out.push(CLIN_RE.test(t) ? ['Clinical assessment', r] : [t, r]);
    } else if (RESULT_END_RE.test(x)) { const m = x.match(RESULT_END_RE); out.push([m[1].trim(), m[2].trim()]); }
    else if (RESULT_WORD_RE.test(x)) out.push([x, 'As described: this finding is part of the picture']);
    else if (CLIN_RE.test(x)) out.push(['Clinical assessment', 'History and examination are typical; no single test confirms it']);
    else if (TISSUE_RE.test(x)) out.push([x, 'Confirms the diagnosis']);
    else if (postop) out.push([x, 'Checked after the procedure and compared with the baseline']);
    else out.push([x, 'Abnormal, in keeping with the diagnosis']);
  }
  return out.length ? out : [['Clinical assessment', postop ? 'Observations and wound checks guide care after the procedure' : 'History and examination are typical; no single test confirms it']];
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const hash = (s) => { let x = 2166136261; for (let i = 0; i < s.length; i++) x = Math.imul(x ^ s.charCodeAt(i), 16777619); return x >>> 0; };

function vitals(text, age, sysKey) {
  const base = age[1] <= 1 ? BABY : age[1] <= 12 ? CHILD : NORMAL;
  const v = { ...base }; const t = text.toLowerCase();
  const fever = /\b(fever|febrile|pyrexi|rigors?|sepsis|septic|hot to touch|high temperature)/.test(t);
  if (fever) { v.t = 38.7; v.hr += 20; v.rr += 3; }
  if (/\b(shock|haemorrhag|massive bleed|hypotensi|melaena|haematemesis|collapse|cold peripher)/.test(t)) { v.sbp = Math.round(base.sbp * 0.72); v.dbp = Math.round(base.dbp * 0.68); v.hr += 30; v.rr += 4; }
  if (/\b(breathless|short of breath|dyspnoea|wheez|hypox|cyanos|respiratory distress|tachypnoea|grunting|stridor|recession)/.test(t)) { v.rr += 10; v.spo2 = 91; v.hr += 12; }
  if (/\b(hypertensi|very high blood pressure|bp 1[6-9]\d|bp 2\d\d)/.test(t)) { v.sbp = Math.round(base.sbp * 1.42); v.dbp = Math.round(base.dbp * 1.35); }
  if (/\b(bradycardi|heart block|slow pulse|slow heart)/.test(t)) v.hr = Math.round(base.hr * 0.55);
  if (/\b(tachycardi|palpitat|racing heart|fast heart|atrial fibrillation|flutter)/.test(t)) v.hr = Math.round(base.hr * 1.7);
  if (/\bhypotherm/.test(t)) { v.t = 33.8; v.hr = Math.round(base.hr * 0.7); }
  if (/\b(heatstroke|hyperthermi|malignant hyperth|neuroleptic malignant|serotonin syndrome|thyroid storm)/.test(t)) { v.t = 40.4; v.hr = Math.round(base.hr * 1.6); }
  if (/\b(coma|unconscious|reduced consciousness|gcs [3-8]\b)/.test(t) && !fever) v.rr = Math.max(10, v.rr - 4);
  if (/\b(opioid|respiratory depression)/.test(t)) { v.rr = 7; v.spo2 = 88; v.hr = Math.round(base.hr * 0.8); }
  if (/\b(severe pain|excruciating|agonising|colic)/.test(t)) { v.hr += 14; v.sbp += 12; }
  if (sysKey === 'resp' && v.spo2 === base.spo2 && /\b(cough|chest)/.test(t)) v.spo2 = 95;
  // numbers written in the examination or complaint win ("Pulse: 48/min", "BP 228/136", "SpO2 85%")
  let m;
  if ((m = text.match(/\bBP (\d{2,3})\/(\d{2,3})/))) { v.sbp = +m[1]; v.dbp = +m[2]; }
  if ((m = text.match(/\b(?:Pulse|HR|heart rate)\b:?\s*(?:irregular(?:ly irregular)?\s*|regular\s*)?(\d{2,3})/i))) v.hr = +m[1];
  if ((m = text.match(/\bRR\s*(\d{1,2})\b/))) v.rr = +m[1];
  if ((m = text.match(/SpO2\s*(\d{2,3})\s*%/))) v.spo2 = +m[1];
  if ((m = text.match(/(?:temperature|Temp|T)\s*(\d{2}\.\d)/)) && +m[1] > 32 && +m[1] < 43) v.t = +m[1];
  v.spo2 = Math.min(100, v.spo2); v.dbp = Math.min(v.dbp, v.sbp - 20);
  return v;
}

function parseOrder(item) {
  const m = item.match(ORDER_RE);
  if (!m) return null;
  const route = m[3] === 'IVI' ? 'IV' : m[3];
  return [m[1].trim(), m[2].trim(), route, (m[4] || 'as prescribed').trim()];
}

function comps(field, name) {
  return (field || '').split(' ~ ').map((x) => x.split('>').map((y) => y.trim())).filter((x) => x[0])
    .map((x) => (x.length >= 3 ? [x[0], cap(x[1]).replace(/([^.])$/, '$1.'), x.slice(2).join(' — ')] : [x[0], `New signs of ${x[0].toLowerCase()} develop on the ward.`, x[1] || `Escalate to the team caring for ${name.toLowerCase()}`]));
}

/** Parse one specialty file into ward-case objects. */
export function parseLite(src, fileSys) {
  const out = []; let sec = {}; const sections = [];
  const reset = (label) => { sec = { spec: label, sys: fileSys, age: 'a', unit: 'w', los: [2, 6], nurse: [], teach: [], rx: '', pri: '', time: '', proc: null, wrong: null, members: [] }; sections.push(sec); };
  reset('General');
  for (const raw of src.split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('//')) continue;
    if (line.startsWith('#')) { reset(line.slice(1).trim()); continue; }
    if (line.startsWith('@')) {
      const sp = line.indexOf(' '); const k = line.slice(1, sp < 0 ? undefined : sp); const v = sp < 0 ? '' : line.slice(sp + 1).trim();
      if (k === 'sys') sec.sys = v; else if (k === 'age') sec.age = v; else if (k === 'unit') sec.unit = v;
      else if (k === 'los') sec.los = v.split('-').map(Number);
      else if (k === 'nurse') sec.nurse = list(v); else if (k === 'teach') sec.teach = list(v); else if (k === 'pri') sec.pri = v;
      else if (k === 'time') sec.time = v; else if (k === 'proc') sec.proc = v.split(',').map((x) => x.trim()); else if (k === 'wrong') sec.wrong = list(v);
      else if (k === 'rx') sec.rx = v;
      continue;
    }
    const f = line.split('|').map((x) => x.trim());
    if (f.length < 6) continue;
    const [name, meta, hist, exam, tests, treat, compF, pri, teach] = f;
    let ageCode = sec.age, sex = 'any', unit = sec.unit, los = sec.los;
    for (const tok of (meta || '').split(/\s+/).filter(Boolean)) {
      if (tok === 'F' || tok === 'M') sex = tok;
      else if (tok.startsWith('@')) unit = tok.slice(1);
      else if (/^d\d+-\d+$/.test(tok)) los = tok.slice(1).split('-').map(Number);
      else if (AGES[tok]) ageCode = tok;
    }
    if (ageCode === 'w') sex = 'F';
    const age = AGES[ageCode] || AGES.a;
    if (['c', 'i', 'n', 'k'].includes(ageCode) && sec.unit === 'w' && !/@/.test(meta || '')) unit = 'p';
    const hx = list(hist); const ex = list(exam); const ix = list(tests); const tx = list(treat);
    const orders = []; const mx = [];
    for (const t of tx) { const o = parseOrder(t); if (o) { orders.push(o); mx.push(`${o[0]} ${o[1]} ${o[2]} ${o[3]}`); } else mx.push(t); }
    // nobody leaves the admission without something on the drug chart: the section's usual
    // supportive medicine (or simple analgesia) when the treatment is a procedure
    if (!orders.length && sec.rx !== 'none') {
      const kid = age[1] <= 12;
      for (const t of sec.rx ? list(sec.rx) : [kid ? 'Paracetamol 15 mg/kg PO 6-hourly as needed for pain or fever' : 'Paracetamol 1 g PO 6-hourly as needed for pain']) { const o = parseOrder(t); if (o) orders.push(o); }
    }
    const examPairs = ex.map((x) => { const i = x.indexOf(':'); return i > 0 && i < 28 ? [x.slice(0, i).trim(), x.slice(i + 1).trim()] : ['Examination', x]; });
    const ixPairs = testPairs(ix, /^After /.test(name));
    const sysKey = sec.sys;
    const defs = SYS_DEFAULTS[sysKey] || SYS_DEFAULTS.immune;
    const priority = pri || sec.pri || `Assess ABCDE, start ${mx[0] ? mx[0].charAt(0).toLowerCase() + mx[0].slice(1) : 'treatment'} and escalate any deterioration`;
    const id = `L${slug(name)}`;
    const clue = [cap(hx[0] || name), examPairs[0] && (examPairs[0][0] === 'Examination' ? examPairs[0][1] : `${examPairs[0][0]}: ${examPairs[0][1]}`), ixPairs[0] && `${ixPairs[0][0]}: ${ixPairs[0][1]}`].filter(Boolean).join('; ');
    const text = [name, ...hx, ...ex].join(' ');
    const c = {
      id, name, sys: sysKey, spec: sec.spec, unit: UNITS[unit] || unit, age, sex, los,
      cc: `${cap(hx[0] || name)}.`.replace(/\.\.$/, '.'),
      hx: hx.map((a, i) => [i === 0 ? 'Main complaint' : i === 1 ? 'Associated symptoms' : i === 2 ? 'Background' : 'Also reports', cap(a).replace(/([^.])$/, '$1.')]),
      pmh: hx[2] ? cap(hx[2]) : 'Nil significant',
      exam: examPairs, vit: vitals(text, age, sysKey), ix: ixPairs, ddx: [], clue,
      mx, orders, nursing: [...new Set([priority.split(/[,;]/)[0], ...sec.nurse])].slice(0, 7), priority,
      comps: comps(compF, name), teach: list(teach).length ? list(teach) : sec.teach.length ? sec.teach : ['Take treatment exactly as prescribed and attend follow-up', 'Return at once if the symptoms come back or worsen'],
      wrongTeach: sec.wrong || defs.wrong, proc: sec.proc || defs.proc,
      timeline: sec.time || `Usually ${los[0]}–${los[1]} days in hospital for ${name.toLowerCase()}, then follow-up in the ${sec.spec.toLowerCase()} clinic.`,
      lite: true,
    };
    if (!c.comps.length) c.comps = [['Clinical deterioration', 'NEWS2 rises with new tachycardia and falling blood pressure.', 'ABCDE assessment, call for senior review, repeat observations every 15 minutes']];
    out.push(c); sec.members.push(c);
  }
  // differentials: other conditions of the same section (these look alike at the bedside)
  for (const s of sections) {
    const m = s.members;
    for (const c of m) {
      const others = m.filter((o) => o !== c);
      const h = hash(c.id); const pickN = Math.min(4, others.length);
      const ddx = [];
      for (let i = 0; ddx.length < pickN && i < others.length * 2; i++) { const o = others[(h + i * 7) % others.length]; if (!ddx.includes(o.name)) ddx.push(o.name); }
      c.ddx = ddx;
    }
  }
  return out;
}
