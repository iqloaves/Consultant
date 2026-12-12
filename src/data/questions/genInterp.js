// Interpretation generators: laboratory values, arterial blood gases, ECG
// rhythm strips (rendered by the UI from {rhythm, hr}), clinical scores and
// formulas (GCS, APGAR, MAP, BMI, Parkland, rule of nines, maintenance fluids,
// anion gap, creatinine clearance, QTc, Naegele), isolation precautions and
// developmental milestones.
import { LABS, RHYTHMS } from '../labs.js';
import { rngFor, distract, sba, sata, num, pick, randInt, randStep, fmtNum, clampD, shuffle } from './common.js';

const LB = 'Laboratory & ABG Interpretation', EC = 'ECG & Rhythm Recognition', SC = 'Clinical Scores & Formulas', IP = 'Infection Prevention', PE = 'Paediatrics';

export function genInterp() {
  const out = [];
  const seen = new Set();
  const push = (x) => { if (x && !seen.has(x.stem)) { seen.add(x.stem); out.push(x); } };

  // ---------------- LABS ----------------
  LABS.forEach(([name, unit, lo, hi, step, lowM, highM, action, cat, dp]) => {
    const span = hi - lo;
    const vals = [];
    if (lo > 0 && !/^(Not |Normal)/.test(lowM)) for (const f of [0.05, 0.12, 0.25, 0.4]) vals.push(['low', Math.max(step, lo - span * f * (1 + f) - step), f]);
    for (const f of [0.08, 0.2, 0.5, 1.0]) vals.push(['high', hi + span * f + step, f]);
    vals.push(['normal', lo + span * 0.3, 0], ['normal', lo + span * 0.7, 0]);
    const ref = `${fmtNum(lo, dp)}–${fmtNum(hi, dp)}${unit ? ' ' + unit : ''}`;
    vals.forEach(([kind, raw, f], i) => {
      const v = Math.round(raw / step) * step; const vt = fmtNum(v, dp);
      if (kind === 'low' && v >= lo) return; if (kind === 'high' && v <= hi) return; if (kind === 'normal' && (v < lo || v > hi)) return;
      const id = `lab-${slug(name)}-${i}`; const r = rngFor(id);
      const correct = kind === 'low' ? lowM : kind === 'high' ? highM : 'Within the reference range — no action needed for this value';
      const pool = [kind !== 'low' ? lowM : null, kind !== 'high' ? highM : null, kind !== 'normal' ? 'Within the reference range — no action needed for this value' : null].filter(Boolean).map((t) => ({ t, why: 'Does not match this value.' }))
        .concat(LABS.filter((l) => l[0] !== name && l[8] === cat).flatMap((l) => [{ t: l[5], why: `Relates to ${l[0]}.` }, { t: l[6], why: `Relates to ${l[0]}.` }]).filter((o) => !/^(Not |Normal)/.test(o.t)));
      const sev = kind === 'normal' ? 1 : f <= 0.08 ? 3 : f >= 0.4 ? 1 : 2;
      push(sba(id, { cat: LB, sub: 'Laboratory values', d: clampD(sev + (cat === 'drug' || cat === 'coag' ? 1 : 0)), style: 'licensure', tags: [name] },
        `A patient’s ${name} result is ${vt}${unit ? ' ' + unit : ''} (reference ${ref}). Which interpretation is correct?`, correct, distract(r, pool, [correct], 3, 0.6),
        `${name} ${vt} is ${kind === 'normal' ? 'within range' : kind === 'low' ? 'LOW' : 'HIGH'} (ref ${ref}). ${kind === 'low' ? lowM : kind === 'high' ? highM : ''} Nursing: ${action}.`));
      if (kind !== 'normal' && i % 2 === 0) {
        const id2 = `lab-${slug(name)}-a${i}`; const r2 = rngFor(id2);
        push(sba(id2, { cat: LB, sub: 'Acting on results', d: clampD(sev + 1), style: 'licensure', tags: [name] },
          `${name} returns at ${vt}${unit ? ' ' + unit : ''} (reference ${ref}). Which nursing action is most appropriate?`, action,
          distract(r2, LABS.filter((l) => l[0] !== name).map((l) => ({ t: l[7], why: `Action relevant to ${l[0]}.` })), [action], 3, 0.4), `${name}: ${action}.`));
      }
    });
  });

  // ---------------- ABG ----------------
  const TYPES = {
    ra: { name: 'Respiratory acidosis', causes: ['Opioid overdose with hypoventilation', 'Acute exacerbation of COPD with CO₂ retention', 'Guillain–Barré syndrome with respiratory muscle weakness', 'Severe life-threatening asthma (tiring)'] },
    ral: { name: 'Respiratory alkalosis', causes: ['Anxiety-related hyperventilation', 'Early pulmonary embolism', 'High-altitude exposure', 'Pain-related tachypnoea'] },
    ma: { name: 'Metabolic acidosis', causes: ['Diabetic ketoacidosis', 'Septic shock with lactic acidosis', 'Acute kidney injury', 'Severe diarrhoea'] },
    mal: { name: 'Metabolic alkalosis', causes: ['Prolonged vomiting', 'Continuous nasogastric suction', 'Excessive loop-diuretic use', 'Excess antacid/bicarbonate ingestion'] },
  };
  const classify = (pH, co2, hco3) => {
    const rA = co2 > 45, rAl = co2 < 35, mA = hco3 < 22, mAl = hco3 > 26;
    if (pH >= 7.35 && pH <= 7.45) {
      if (!rA && !rAl && !mA && !mAl) return { k: 'normal', label: 'Normal acid–base status' };
      const acidSide = pH < 7.40;
      if (acidSide && rA && mAl) return { k: 'ra', comp: 'fully compensated' };
      if (acidSide && mA && rAl) return { k: 'ma', comp: 'fully compensated' };
      if (!acidSide && rAl && mA) return { k: 'ral', comp: 'fully compensated' };
      if (!acidSide && mAl && rA) return { k: 'mal', comp: 'fully compensated' };
      return null;
    }
    if (pH < 7.35) {
      if (rA && mA) return { k: 'mixedA', label: 'Mixed respiratory and metabolic acidosis' };
      if (rA) return { k: 'ra', comp: mAl ? 'partially compensated' : 'uncompensated' };
      if (mA) return { k: 'ma', comp: rAl ? 'partially compensated' : 'uncompensated' };
      return null;
    }
    if (rAl && mAl) return { k: 'mixedAl', label: 'Mixed respiratory and metabolic alkalosis' };
    if (rAl) return { k: 'ral', comp: mA ? 'partially compensated' : 'uncompensated' };
    if (mAl) return { k: 'mal', comp: rA ? 'partially compensated' : 'uncompensated' };
    return null;
  };
  const labelOf = (c) => c.label || `${TYPES[c.k].name}, ${c.comp}`;
  const ALL_LABELS = [];
  for (const k of Object.keys(TYPES)) for (const comp of ['uncompensated', 'partially compensated', 'fully compensated']) ALL_LABELS.push(`${TYPES[k].name}, ${comp}`);
  ALL_LABELS.push('Normal acid–base status', 'Mixed respiratory and metabolic acidosis', 'Mixed respiratory and metabolic alkalosis');
  const counts = {};
  for (let i = 0; i < 2600 && out.length < 99999; i++) {
    const id = `abg-${i}`; const r = rngFor(id);
    const co2 = randInt(r, 18, 80); const hco3 = randInt(r, 8, 42);
    const pH = +(6.1 + Math.log10(hco3 / (0.03 * co2))).toFixed(2);
    if (pH < 6.95 || pH > 7.70) continue;
    const c = classify(pH, co2, hco3); if (!c) continue;
    const lab = labelOf(c); counts[lab] = (counts[lab] || 0) + 1; if (counts[lab] > 38) continue;
    const pao2 = randInt(r, 55, 98);
    const d = c.k === 'normal' ? 2 : c.comp === 'uncompensated' ? 2 : c.comp === 'partially compensated' ? 3 : 4;
    const stem = `Arterial blood gas: pH ${pH.toFixed(2)}, PaCO₂ ${co2} mmHg, HCO₃⁻ ${hco3} mmol/L, PaO₂ ${pao2} mmHg. How should this be interpreted?`;
    const near = ALL_LABELS.filter((l) => l !== lab);
    const same = near.filter((l) => c.k in TYPES && l.startsWith(TYPES[c.k].name));
    const dis = shuffle(r, same).slice(0, 2).concat(shuffle(r, near.filter((l) => !same.includes(l)))).slice(0, 3);
    push(sba(id, { cat: LB, sub: 'Arterial blood gases', d: clampD(d + (c.k.startsWith('mixed') ? 1 : 0)), style: 'licensure' }, stem, lab, dis,
      `pH ${pH < 7.35 ? '< 7.35 = acidaemia' : pH > 7.45 ? '> 7.45 = alkalaemia' : 'within 7.35–7.45'}. PaCO₂ ${co2} (${co2 > 45 ? 'high → respiratory acid' : co2 < 35 ? 'low → respiratory alkaline' : 'normal'}); HCO₃⁻ ${hco3} (${hco3 < 22 ? 'low → metabolic acid' : hco3 > 26 ? 'high → metabolic alkaline' : 'normal'}). Match the value that agrees with the pH to find the primary problem; the other moving in the opposite direction indicates compensation. → ${lab}.`));
    if (c.k in TYPES && counts[lab] % 3 === 0) {
      const t = TYPES[c.k]; const cause = pick(r, t.causes);
      const id2 = `abgc-${i}`;
      push(sba(id2, { cat: LB, sub: 'Arterial blood gases', d: clampD(d + 1), style: 'board' }, `${stem.replace(' How should this be interpreted?', '')} Which clinical situation is most likely to produce this result?`, cause,
        shuffle(r, Object.entries(TYPES).filter(([kk]) => kk !== c.k).map(([, v]) => pick(r, v.causes))).slice(0, 3), `${lab}. Typical causes: ${t.causes.join('; ')}.`));
    }
  }

  // ---------------- ECG ----------------
  const rd = { nsr: 1, sb: 1, st: 1, af: 2, svt: 2, vt: 2, vf: 2, asys: 2, aflutter: 3, avb1: 3, pvc: 3, avb2m1: 4, avb2m2: 4, avb3: 4, torsades: 4 };
  RHYTHMS.forEach((rh) => {
    const variants = rh.hr[1] === 0 ? 3 : 7;
    for (let v = 0; v < variants; v++) {
      const id = `ecg-${rh.id}-${v}`; const r = rngFor(id);
      const hr = rh.hr[1] === 0 ? 0 : randInt(r, rh.hr[0], rh.hr[1]);
      const visual = { kind: 'ecg', rhythm: rh.id, hr, seed: v };
      const d = rd[rh.id] || 2;
      const ctx = pick(r, ['on the cardiac monitor', 'on a 6-second rhythm strip', 'during routine telemetry', 'after the patient reports palpitations']);
      push(sba(id, { cat: EC, sub: 'Rhythm identification', d, style: 'licensure', visual }, `Interpret the rhythm shown ${ctx}${hr ? ` (rate ≈ ${hr}/min)` : ''}.`, rh.name,
        distract(r, RHYTHMS.filter((o) => o.id !== rh.id).map((o) => ({ t: o.name, why: `${o.name}: ${o.p}; ${o.qrs}.` })), [rh.name], 3, 0.99),
        `${rh.name}: rate ${rh.hr[1] ? `${rh.hr[0]}–${rh.hr[1]}` : 'none'}; ${rh.regular ? 'regular' : 'irregular'}; P waves — ${rh.p}; QRS — ${rh.qrs}.`));
      if (v % 2 === 0) push(sba(`${id}-act`, { cat: EC, sub: 'Rhythm management', d: clampD(d + 1), style: 'licensure', visual }, `This rhythm appears ${ctx}${hr ? ` (rate ≈ ${hr}/min)` : ''}. ${rh.id === 'vf' || rh.id === 'asys' ? 'The patient is unresponsive.' : pick(r, ['The patient is conscious.', 'The patient reports feeling dizzy.', 'The patient is asymptomatic.'])} What is the most appropriate action?`, rh.action,
        distract(r, RHYTHMS.filter((o) => o.id !== rh.id).map((o) => ({ t: o.action, why: `Appropriate for ${o.name}.` })), [rh.action], 3, 0.5), `${rh.name}: ${rh.action}.`));
      if (v === 1) push(sba(`${id}-drug`, { cat: EC, sub: 'Rhythm management', d: clampD(d + 1), style: 'board', visual }, `Which drug or therapy is most associated with managing the rhythm shown?`, rh.drug,
        distract(r, RHYTHMS.filter((o) => o.drug !== rh.drug).map((o) => ({ t: o.drug, why: `Used for ${o.name}.` })), [rh.drug], 3, 0.5), `${rh.name} → ${rh.drug}.`));
    }
  });

  // ---------------- SCORES & FORMULAS ----------------
  const EYE = ['No eye opening', 'Eyes open to pain', 'Eyes open to voice', 'Eyes open spontaneously'];
  const VERB = ['No verbal response', 'Incomprehensible sounds', 'Inappropriate words', 'Confused conversation', 'Oriented'];
  const MOT = ['No motor response', 'Extension to pain', 'Abnormal flexion to pain', 'Withdraws from pain', 'Localises to pain', 'Obeys commands'];
  for (let e = 1; e <= 4; e++) for (let vv = 1; vv <= 5; vv++) for (let m = 1; m <= 6; m++) {
    const id = `gcs-${e}${vv}${m}`; const tot = e + vv + m;
    push(num(id, { cat: SC, sub: 'Glasgow Coma Scale', d: m === 3 || m === 2 ? 3 : 2, style: 'licensure' }, `Calculate the Glasgow Coma Scale score: ${EYE[e - 1].toLowerCase()}; verbal — ${VERB[vv - 1].toLowerCase()}; motor — ${MOT[m - 1].toLowerCase()}.`, tot, '', 0,
      [tot + 1, tot - 1, tot + 2, e * vv * m % 15 + 3], `E${e} + V${vv} + M${m} = ${tot}/15.${tot <= 8 ? ' GCS ≤ 8: airway at risk — call for senior/anaesthetic help.' : ''}`));
  }
  const APG = [['Heart rate', ['Absent', 'Below 100/min', '100/min or above']], ['Respiratory effort', ['Absent', 'Slow, irregular, weak cry', 'Good, strong cry']], ['Muscle tone', ['Limp', 'Some flexion', 'Active movement']], ['Reflex irritability', ['No response', 'Grimace', 'Cry, cough or sneeze']], ['Colour', ['Blue or pale all over', 'Body pink, extremities blue', 'Completely pink']]];
  for (let i = 0; i < 243; i++) {
    const sc = [0, 1, 2, 3, 4].map((j) => Math.floor(i / Math.pow(3, j)) % 3); const tot = sc.reduce((a, b) => a + b, 0);
    if (rngFor('apg' + i)() < 0.45) continue;
    push(num(`apgar-${i}`, { cat: SC, sub: 'APGAR score', d: 2, style: 'licensure' }, `APGAR at 1 minute — ${APG.map((a, j) => `${a[0].toLowerCase()}: ${a[1][sc[j]].toLowerCase()}`).join('; ')}. What is the score?`, tot, '', 0,
      [tot + 1, tot - 1, tot + 2], `${APG.map((a, j) => `${a[0]} ${sc[j]}`).join(' + ')} = ${tot}/10. ${tot >= 7 ? '7–10 reassuring' : tot >= 4 ? '4–6 moderately abnormal: stimulate, support breathing' : '0–3 low: immediate resuscitation'}.`));
  }
  for (let i = 0; i < 260; i++) {
    const id = `map-${i}`; const r = rngFor(id); const s = randInt(r, 70, 210); const dd = randInt(r, 35, Math.min(125, s - 20)); const m = (s + 2 * dd) / 3;
    push(num(id, { cat: SC, sub: 'Mean arterial pressure', d: m < 65 ? 2 : 1, style: 'licensure' }, `BP is ${s}/${dd} mmHg. Calculate the mean arterial pressure (nearest whole number).`, m, 'mmHg', 0,
      [(s + dd) / 2, (2 * s + dd) / 3, s - dd], `MAP = (SBP + 2 × DBP) ÷ 3 = (${s} + ${2 * dd}) ÷ 3 = ${Math.round(m)} mmHg.${m < 65 ? ' Below 65 mmHg — inadequate organ perfusion; escalate.' : ''}`));
  }
  const bmiCat = (b) => (b < 18.5 ? 'Underweight' : b < 25 ? 'Healthy weight' : b < 30 ? 'Overweight' : b < 35 ? 'Obesity class I' : b < 40 ? 'Obesity class II' : 'Obesity class III');
  for (let i = 0; i < 220; i++) {
    const id = `bmi-${i}`; const r = rngFor(id); const h = randInt(r, 145, 200); const w = randInt(r, 38, 160); const b = w / (h / 100) ** 2;
    if (i % 2) push(num(id, { cat: SC, sub: 'Body mass index', d: 1, style: 'licensure' }, `Calculate the BMI for a person who weighs ${w} kg and is ${h} cm tall (1 decimal place).`, b, 'kg/m²', 1,
      [w / h * 100, w / (h / 100), b * 1.1], `BMI = ${w} ÷ (${(h / 100).toFixed(2)})² = ${b.toFixed(1)} kg/m² (${bmiCat(b).toLowerCase()}).`));
    else push(sba(id, { cat: SC, sub: 'Body mass index', d: 2, style: 'board' }, `Weight ${w} kg, height ${h} cm. Which BMI category applies?`, bmiCat(b),
      ['Underweight', 'Healthy weight', 'Overweight', 'Obesity class I', 'Obesity class II', 'Obesity class III'].filter((x) => x !== bmiCat(b)).slice(0, 3), `BMI = ${b.toFixed(1)} → ${bmiCat(b)}.`));
  }
  for (let i = 0; i < 300; i++) {
    const id = `park-${i}`; const r = rngFor(id); const kg = randInt(r, 40, 110); const tb = randInt(r, 15, 70); const tot = 4 * kg * tb; const kind = i % 3;
    const val = kind === 0 ? tot : kind === 1 ? tot / 2 / 8 : tot / 2;
    push(num(id, { cat: SC, sub: 'Burns fluid resuscitation', d: kind === 1 ? 4 : 3, style: 'licensure' }, `An adult weighing ${kg} kg has ${tb}% TBSA partial/full-thickness burns. Using the Parkland formula (4 mL × kg × %TBSA), calculate ${kind === 0 ? 'the total crystalloid for the first 24 hours (mL)' : kind === 1 ? 'the infusion rate for the first 8 hours from the time of the burn (mL/h)' : 'the volume to give in the first 8 hours (mL)'}.`,
      val, kind === 1 ? 'mL/h' : 'mL', 0, kind === 1 ? [tot / 24, tot / 8, tot / 16] : kind === 0 ? [2 * kg * tb, tot / 2, kg * tb] : [tot, tot / 4, tot / 3],
      `Total = 4 × ${kg} × ${tb} = ${tot} mL in 24 h; half (${tot / 2} mL) in the first 8 h (${fmtNum(tot / 16, 0)} mL/h), the rest over the next 16 h. Titrate to urine output 0.5 mL/kg/h.`));
  }
  const REG = [['the head and neck', 9], ['the right arm', 9], ['the left arm', 9], ['the anterior trunk', 18], ['the posterior trunk', 18], ['the right leg', 18], ['the left leg', 18], ['the perineum', 1]];
  for (let i = 0; i < 260; i++) {
    const id = `nines-${i}`; const r = rngFor(id); const n = randInt(r, 2, 4); const parts = shuffle(r, REG).slice(0, n); const half = parts.map(() => r() < 0.3);
    const tot = parts.reduce((a, p, j) => a + (half[j] ? p[1] / 2 : p[1]), 0);
    push(num(id, { cat: SC, sub: 'Rule of nines', d: half.some(Boolean) ? 3 : 2, style: 'licensure' }, `Using the adult rule of nines, estimate the %TBSA burned: ${parts.map((p, j) => (half[j] ? `half of ${p[0]}` : `all of ${p[0]}`)).join(', ')}.`, tot, '%', 1,
      [tot + 9, tot - 4.5, parts.length * 9], `${parts.map((p, j) => `${half[j] ? p[1] / 2 : p[1]}%`).join(' + ')} = ${tot}% TBSA.`));
  }
  const hs = (kg) => (kg <= 10 ? 4 * kg : kg <= 20 ? 40 + 2 * (kg - 10) : 60 + (kg - 20));
  const hsDay = (kg) => (kg <= 10 ? 100 * kg : kg <= 20 ? 1000 + 50 * (kg - 10) : 1500 + 20 * (kg - 20));
  for (let kg = 3; kg <= 70; kg++) {
    push(num(`hs-h-${kg}`, { cat: SC, sub: 'Maintenance fluids', d: kg > 20 ? 3 : 2, style: 'licensure' }, `Using the 4-2-1 rule, calculate the hourly maintenance fluid rate for a ${kg} kg patient.`, hs(kg), 'mL/h', 0,
      [4 * kg, hsDay(kg) / 24 * 2, kg * 2], `4 mL/kg/h for the first 10 kg, 2 for the next 10 kg, 1 for each kg above 20 → ${hs(kg)} mL/h.`));
    push(num(`hs-d-${kg}`, { cat: SC, sub: 'Maintenance fluids', d: kg > 20 ? 3 : 2, style: 'board' }, `Using the 100/50/20 (Holliday–Segar) method, calculate daily maintenance fluid for a ${kg} kg child or adult.`, hsDay(kg), 'mL/day', 0,
      [100 * kg, hs(kg) * 12, hsDay(kg) + 500], `100 mL/kg for the first 10 kg, 50 mL/kg for the next 10, 20 mL/kg thereafter = ${hsDay(kg)} mL/day.`));
  }
  for (let i = 0; i < 200; i++) {
    const id = `ag-${i}`; const r = rngFor(id); const na = randInt(r, 128, 150); const cl = randInt(r, 90, 112); const hc = randInt(r, 6, 28); const ag = na - (cl + hc);
    if (ag < 4) continue;
    push(num(id, { cat: SC, sub: 'Anion gap', d: 3, style: 'board' }, `Na⁺ ${na}, Cl⁻ ${cl}, HCO₃⁻ ${hc} mmol/L. Calculate the anion gap.`, ag, 'mmol/L', 0,
      [na - cl, na + cl - hc, na - cl + hc], `AG = Na − (Cl + HCO₃) = ${na} − ${cl + hc} = ${ag} mmol/L (${ag > 12 ? 'raised: e.g., DKA, lactate, renal failure, toxins' : 'normal'}).`));
  }
  for (let i = 0; i < 220; i++) {
    const id = `crcl-${i}`; const r = rngFor(id); const age = randInt(r, 25, 92); const kg = randInt(r, 42, 110); const f = r() < 0.5; const cr = randStep(r, 55, 400, 5);
    const crcl = ((140 - age) * kg * (f ? 1.04 : 1.23)) / cr;
    push(num(id, { cat: SC, sub: 'Renal dose adjustment', d: 4, style: 'board' }, `Estimate creatinine clearance (Cockcroft–Gault, µmol/L version): ${f ? 'female' : 'male'}, ${age} years, ${kg} kg, serum creatinine ${cr} µmol/L. Constant: ${f ? '1.04' : '1.23'}.`, crcl, 'mL/min', 0,
      [((140 - age) * kg) / cr, crcl * 1.5, ((140 - age) * kg * (f ? 1.23 : 1.04)) / cr], `CrCl = (140 − ${age}) × ${kg} × ${f ? 1.04 : 1.23} ÷ ${cr} = ${Math.round(crcl)} mL/min.${crcl < 30 ? ' Below 30: many drugs (e.g., enoxaparin, metformin) need adjustment.' : ''}`));
  }
  for (let i = 0; i < 160; i++) {
    const id = `qtc-${i}`; const r = rngFor(id); const hr = randInt(r, 50, 130); const qt = randStep(r, 300, 520, 10); const rr = 60 / hr; const qtc = qt / Math.sqrt(rr);
    push(num(id, { cat: EC, sub: 'QT interval', d: 4, style: 'board' }, `Measured QT ${qt} ms, heart rate ${hr}/min. Calculate QTc using Bazett’s formula (QT ÷ √RR, RR in seconds).`, qtc, 'ms', 0,
      [qt * rr, qt / rr, qt * Math.sqrt(rr)], `RR = 60 ÷ ${hr} = ${rr.toFixed(3)} s; QTc = ${qt} ÷ √${rr.toFixed(3)} = ${Math.round(qtc)} ms.${qtc > 500 ? ' Above 500 ms — high torsades risk: review QT-prolonging drugs, check K and Mg.' : ''}`));
  }
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  for (let i = 0; i < 240; i++) {
    const id = `edd-${i}`; const r = rngFor(id); const lmp = new Date(Date.UTC(2025, 0, 1 + randInt(r, 0, 364)));
    const edd = new Date(lmp.getTime() + 280 * 864e5); const f = (d) => `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
    const alt = [new Date(edd.getTime() - 14 * 864e5), new Date(edd.getTime() + 30 * 864e5), new Date(lmp.getTime() + 266 * 864e5)].map(f);
    push(sba(id, { cat: 'Maternal & Newborn', sub: 'Dating pregnancy', d: 2, style: 'licensure' }, `The first day of the last menstrual period was ${f(lmp)} (regular 28-day cycles). What is the estimated date of delivery?`, f(edd),
      [...new Set(alt.filter((a) => a !== f(edd)))].slice(0, 3), `Naegele’s rule: LMP + 7 days − 3 months + 1 year (≈ LMP + 280 days) = ${f(edd)}.`));
  }
  for (let i = 0; i < 120; i++) {
    const id = `py-${i}`; const r = rngFor(id); const cpd = pick(r, [5, 10, 15, 20, 25, 30, 40, 60]); const yrs = randInt(r, 3, 50); const py = cpd * yrs / 20;
    push(num(id, { cat: SC, sub: 'Pack-years', d: 1, style: 'licensure' }, `A patient has smoked ${cpd} cigarettes a day for ${yrs} years. Calculate the pack-year history.`, py, 'pack-years', 1,
      [cpd * yrs, cpd * yrs / 10, yrs], `Pack-years = (cigarettes/day ÷ 20) × years = ${cpd / 20} × ${yrs} = ${fmtNum(py, 1)}.`));
  }
  for (let i = 0; i < 120; i++) {
    const id = `dehyd-${i}`; const r = rngFor(id); const kg = randStep(r, 4, 30, 0.5); const pct = pick(r, [3, 5, 7, 10]); const def = kg * pct * 10;
    push(num(id, { cat: PE, sub: 'Dehydration deficit', d: 3, style: 'licensure' }, `A ${fmtNum(kg, 1)} kg child is estimated to be ${pct}% dehydrated. Calculate the fluid deficit in mL (% × weight × 10).`, def, 'mL', 0,
      [kg * pct, def / 10, kg * pct * 100], `Deficit = ${pct} × ${fmtNum(kg, 1)} × 10 = ${fmtNum(def, 0)} mL, replaced over 24–48 h plus maintenance (as per local protocol).`));
  }

  // ---------------- ISOLATION PRECAUTIONS ----------------
  const ISO = [['Pulmonary tuberculosis', 'Airborne'], ['Measles', 'Airborne'], ['Varicella (chickenpox)', 'Airborne + contact'], ['Disseminated herpes zoster', 'Airborne + contact'], ['Influenza', 'Droplet'], ['Pertussis', 'Droplet'], ['Meningococcal meningitis (first 24 h of antibiotics)', 'Droplet'], ['Mumps', 'Droplet'], ['Rubella', 'Droplet'], ['Mycoplasma pneumonia', 'Droplet'], ['Streptococcal pharyngitis (first 24 h)', 'Droplet'], ['Diphtheria (pharyngeal)', 'Droplet'], ['Adenovirus in infants', 'Droplet + contact'], ['MRSA wound infection', 'Contact'], ['VRE colonisation', 'Contact'], ['Clostridioides difficile', 'Contact (soap-and-water hand washing)'], ['Scabies', 'Contact'], ['Head lice', 'Contact'], ['RSV bronchiolitis', 'Contact + droplet'], ['Rotavirus in a nappy-wearing child', 'Contact'], ['Norovirus', 'Contact (and droplet if vomiting)'], ['Impetigo', 'Contact'], ['Hepatitis B', 'Standard'], ['HIV', 'Standard'], ['Hepatitis C', 'Standard'], ['Malaria', 'Standard'], ['Uncomplicated urinary tract infection', 'Standard'], ['Carbapenemase-producing Enterobacterales', 'Contact'], ['COVID-19 (aerosol-generating procedure)', 'Airborne + contact + eye protection'], ['Smallpox', 'Airborne + contact'], ['Viral haemorrhagic fever', 'Enhanced contact + droplet with full PPE'], ['Herpes simplex (localised, intact host)', 'Standard'], ['Pneumonic plague', 'Droplet'], ['Typhoid fever (continent adult)', 'Standard'], ['Cholera in an incontinent patient', 'Contact'], ['Neonatal herpes simplex', 'Contact']];
  const TYPES_ISO = [...new Set(ISO.map((x) => x[1]))];
  ISO.forEach(([dz, p], i) => {
    const id = `iso-${i}`; const r = rngFor(id);
    push(sba(id, { cat: IP, sub: 'Transmission-based precautions', d: p.includes('+') ? 3 : 2, style: 'licensure' }, `A patient is admitted with ${dz}. Which precautions are required in addition to standard precautions?`, p,
      distract(r, TYPES_ISO.map((t) => ({ t, why: 'Not the correct transmission route.' })), [p], 3, 0.99), `${dz}: ${p}.`));
  });
  for (const t of ['Airborne', 'Droplet', 'Contact']) for (let v = 0; v < 3; v++) {
    const id = `iso-s-${t}-${v}`; const r = rngFor(id);
    const has = (x) => x[1].toLowerCase().includes(t.toLowerCase());
    const yes = shuffle(r, ISO.filter(has)).slice(0, 2 + (v % 2)); const no = shuffle(r, ISO.filter((x) => !has(x))).slice(0, 5 - yes.length);
    push(sata(id, { cat: IP, sub: 'Transmission-based precautions', d: 3 + (v === 2 ? 1 : 0), style: 'licensure' }, `Which patients require ${t.toLowerCase()} precautions?`, yes.map((x) => ({ t: x[0], why: x[1] })), no.map((x) => ({ t: x[0], why: x[1] })), yes.map((x) => `${x[0]}: ${x[1]}`).join('; ')));
  }

  // ---------------- DEVELOPMENTAL MILESTONES ----------------
  const MS = [['Social smile', '6 weeks'], ['Holds head steady when supported sitting', '3–4 months'], ['Rolls front to back', '4–5 months'], ['Sits without support', '6–8 months'], ['Pincer grasp', '9–10 months'], ['Stranger anxiety begins', '6–9 months'], ['Walks independently', '12–15 months'], ['First meaningful words', '12 months'], ['Two-word phrases', '2 years'], ['Rides a tricycle', '3 years'], ['Copies a circle', '3 years'], ['Hops on one foot', '4 years'], ['Copies a triangle', '5 years'], ['Ties shoelaces', '5–6 years'], ['Anterior fontanelle closes', '12–18 months'], ['Posterior fontanelle closes', '6–8 weeks'], ['Birth weight doubles', '5–6 months'], ['Birth weight triples', '12 months'], ['Object permanence', '8–9 months'], ['Builds a tower of 6 cubes', '2 years'], ['Toilet training readiness', '18–24 months'], ['Uses a spoon well', '18 months']];
  MS.forEach(([m, age], i) => {
    const r = rngFor('ms' + i);
    push(sba(`ms-${i}`, { cat: PE, sub: 'Growth & development', d: 1 + (i % 3), style: 'licensure' }, `At what age is the following typically expected: "${m}"?`, age,
      distract(r, [...new Set(MS.map((x) => x[1]))], [age], 3, 0.99), `${m}: ~${age}. Delay warrants developmental assessment.`));
  });
  return out;
}
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
