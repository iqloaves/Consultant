// Dosage-calculation generators. Every item is self-contained arithmetic with
// clinically realistic drugs/strengths, a worked rationale and options built
// from the most common calculation errors (inverted ratio, missed unit
// conversion, forgetting ×60, per-day vs per-dose confusion, etc.).
import { rngFor, num, sba, pick, randInt, randStep, fmtNum, clampD } from './common.js';

const DC = 'Dosage Calculation';
const meta = (sub, d, style = 'licensure') => ({ cat: DC, sub, d: clampD(d), style });

const TABS = [['Metoprolol', 'mg', [25, 50, 100]], ['Furosemide', 'mg', [20, 40]], ['Prednisolone', 'mg', [5, 25]], ['Amlodipine', 'mg', [5, 10]], ['Warfarin', 'mg', [1, 3, 5]], ['Paracetamol', 'mg', [500]], ['Levothyroxine', 'mcg', [25, 50, 100]], ['Diazepam', 'mg', [2, 5, 10]], ['Carvedilol', 'mg', [6.25, 12.5, 25]], ['Lisinopril', 'mg', [5, 10, 20]], ['Metformin', 'mg', [500, 850]], ['Atenolol', 'mg', [25, 50]], ['Spironolactone', 'mg', [25, 50]], ['Haloperidol', 'mg', [5]], ['Labetalol', 'mg', [100, 200]], ['Nifedipine MR', 'mg', [10, 20]], ['Ciprofloxacin', 'mg', [250, 500]], ['Allopurinol', 'mg', [100, 300]], ['Digoxin', 'mcg', [62.5, 125, 250]], ['Hydrochlorothiazide', 'mg', [25]], ['Lorazepam', 'mg', [1]], ['Quetiapine', 'mg', [25, 100]], ['Sertraline', 'mg', [50]], ['Clopidogrel', 'mg', [75]], ['Phenytoin', 'mg', [100]]];
const LIQ = [['Amoxicillin suspension', 250, 5], ['Paracetamol suspension', 120, 5], ['Paracetamol suspension (6+ years)', 250, 5], ['Ibuprofen suspension', 100, 5], ['Morphine oral solution', 10, 5], ['Phenytoin suspension', 30, 5], ['Furosemide oral solution', 20, 5], ['Co-trimoxazole suspension', 240, 5], ['Prednisolone oral solution', 5, 5], ['Erythromycin suspension', 125, 5], ['Cefalexin suspension', 250, 5], ['Lactulose (g)', 3.35, 5], ['Metronidazole suspension', 200, 5], ['Chloral hydrate', 500, 5], ['Phenobarbital elixir', 15, 5]];
const INJ = [['Gentamicin', 'mg', 80, 2], ['Morphine', 'mg', 10, 1], ['Heparin', 'units', 5000, 1], ['Furosemide', 'mg', 20, 2], ['Ondansetron', 'mg', 4, 2], ['Metoclopramide', 'mg', 10, 2], ['Diclofenac', 'mg', 75, 3], ['Naloxone', 'mcg', 400, 1], ['Atropine', 'mcg', 600, 1], ['Promethazine', 'mg', 25, 1], ['Haloperidol', 'mg', 5, 1], ['Diazepam', 'mg', 10, 2], ['Hydralazine (reconstituted)', 'mg', 20, 1], ['Enoxaparin', 'mg', 100, 1], ['Dexamethasone', 'mg', 4, 1], ['Phenytoin', 'mg', 250, 5], ['Ketorolac', 'mg', 30, 1], ['Oxytocin', 'units', 10, 1], ['Magnesium sulfate 50%', 'g', 5, 10], ['Pethidine', 'mg', 50, 1], ['Vitamin K (phytomenadione)', 'mg', 10, 1], ['Labetalol', 'mg', 100, 20], ['Tramadol', 'mg', 100, 2]];
const MGKG = [['Paracetamol', 15, 'mg', 'per dose (child)', [5, 40]], ['Ibuprofen', 10, 'mg', 'per dose (child)', [5, 40]], ['Gentamicin', 7, 'mg', 'once daily (adult, extended-interval)', [45, 110]], ['Gentamicin', 5, 'mg', 'once daily (child)', [3, 40]], ['Amoxicillin', 25, 'mg', 'per dose (child, severe infection)', [4, 40]], ['Ceftriaxone', 50, 'mg', 'once daily (child)', [3, 40]], ['Ceftriaxone', 80, 'mg', 'once daily (child meningitis)', [3, 40]], ['Enoxaparin', 1, 'mg', 'every 12 hours (treatment)', [45, 120]], ['Enoxaparin', 1.5, 'mg', 'once daily (treatment)', [45, 120]], ['Vancomycin', 15, 'mg', 'per dose', [40, 110]], ['Morphine', 0.1, 'mg', 'per dose IV', [8, 90]], ['Artesunate', 2.4, 'mg', 'per dose IV (≥ 20 kg)', [20, 90]], ['Artesunate', 3, 'mg', 'per dose IV (< 20 kg)', [5, 19]], ['Ondansetron', 0.15, 'mg', 'per dose', [8, 40]], ['Dexamethasone', 0.15, 'mg', 'single dose (croup)', [6, 25]], ['Dexamethasone', 0.6, 'mg', 'single dose (severe croup)', [6, 25]], ['Ketamine', 1, 'mg', 'IV induction', [40, 100]], ['Adrenaline 1:1000', 0.01, 'mg', 'IM (anaphylaxis, child)', [5, 40]], ['Benzylpenicillin', 50, 'mg', 'per dose (child)', [3, 40]], ['Phenytoin (loading)', 20, 'mg', 'IV loading', [10, 90]], ['Levetiracetam (loading)', 40, 'mg', 'IV loading (child)', [5, 40]], ['Midazolam (buccal)', 0.3, 'mg', 'single dose', [5, 40]], ['Acyclovir', 10, 'mg', 'every 8 hours', [10, 90]], ['Metronidazole', 7.5, 'mg', 'every 8 hours (child)', [5, 40]], ['Calcium gluconate 10%', 0.5, 'mL', 'slow IV (child, hypocalcaemia)', [5, 30]], ['Glucose 10%', 2, 'mL', 'IV bolus (child hypoglycaemia)', [3, 40]], ['Sodium chloride 0.9% bolus', 10, 'mL', 'bolus (child)', [3, 40]], ['Sodium chloride 0.9% bolus', 20, 'mL', 'bolus (child shock)', [3, 40]], ['Packed red cells', 15, 'mL', 'transfusion (child)', [3, 40]]];
const DAILY = [['Amoxicillin', 40, 3], ['Amoxicillin', 90, 2], ['Cefalexin', 25, 4], ['Cefalexin', 50, 4], ['Metronidazole', 22.5, 3], ['Azithromycin', 10, 1], ['Co-amoxiclav', 30, 3], ['Erythromycin', 40, 4], ['Ibuprofen', 30, 3], ['Paracetamol', 60, 4], ['Nitrofurantoin', 3, 4], ['Phenobarbital', 5, 2], ['Cefuroxime', 60, 3], ['Gentamicin', 7.5, 3], ['Ampicillin', 200, 4], ['Hydrocortisone', 4, 4]];
const TITRATE = [['Dopamine', 400, 250, [2, 20], 'mg'], ['Dobutamine', 250, 250, [2.5, 20], 'mg'], ['Dobutamine', 500, 250, [2.5, 20], 'mg'], ['Noradrenaline', 4, 250, [0.02, 0.5], 'mg'], ['Noradrenaline', 4, 50, [0.02, 0.5], 'mg'], ['Adrenaline', 4, 250, [0.02, 0.3], 'mg'], ['Milrinone', 20, 100, [0.25, 0.75], 'mg'], ['Esmolol', 2500, 250, [50, 300], 'mg'], ['Dexmedetomidine', 0.4, 100, [0.2, 0.7], 'mg']]; // mcg/kg/min except dexmed (mcg/kg/h) handled below
const WATCH = new Set(['Dexmedetomidine']);

export function genCalc() {
  const out = [];
  const seen = new Set();
  const push = (x) => { if (x && !seen.has(x.stem)) { seen.add(x.stem); out.push(x); } };
  const N = 360; // attempts per family

  // 1. Tablets (with unit conversion variants)
  for (let i = 0; i < N; i++) {
    const id = `dc-tab-${i}`; const r = rngFor(id);
    const [drug, unit, strengths] = pick(r, TABS); const s = pick(r, strengths);
    const n = pick(r, [0.5, 1, 1.5, 2, 2, 3, 4]); const ordered = s * n;
    const conv = r() < 0.3 && (unit === 'mg' && ordered >= 250 ? 'g' : unit === 'mcg' ? 'mg' : null);
    const ordTxt = conv === 'g' ? `${fmtNum(ordered / 1000, 3)} g` : conv === 'mg' ? `${fmtNum(ordered / 1000, 4)} mg` : `${fmtNum(ordered, 3)} ${unit}`;
    push(num(id, meta('Tablets & capsules', conv ? 2 : 1), `Prescribed: ${drug} ${ordTxt} orally. Available: ${fmtNum(s, 3)} ${unit} tablets (scored). How many tablets will you give?`, n, 'tablet(s)', 1,
      [s / ordered, n * 2, n / 2, conv ? n * 1000 : n + 1, conv ? n / 1000 : n - 0.5],
      `Desired ÷ Have = ${ordTxt}${conv ? ` (= ${fmtNum(ordered, 3)} ${unit})` : ''} ÷ ${fmtNum(s, 3)} ${unit} = ${fmtNum(n, 1)} tablet(s).${n % 1 ? ' Only split scored tablets.' : ''}`));
  }
  // 2. Oral liquids
  for (let i = 0; i < N; i++) {
    const id = `dc-liq-${i}`; const r = rngFor(id);
    const [drug, mg, per] = pick(r, LIQ); const mL = randStep(r, 1, 20, 0.5); const dose = +(mg / per * mL).toFixed(2);
    const u = drug.includes('(g)') ? 'g' : 'mg';
    push(num(id, meta('Oral liquids', 1 + (mL % 1 ? 1 : 0)), `Prescribed: ${drug.replace(' (g)', '')} ${fmtNum(dose, 2)} ${u}. Available: ${mg} ${u} in ${per} mL. What volume will you give?`, mL, 'mL', 1,
      [dose / mg, mg / dose * per, dose / mg * per * 2, mL * 5 / per + 1],
      `(Desired ÷ Have) × Volume = (${fmtNum(dose, 2)} ÷ ${mg}) × ${per} mL = ${fmtNum(mL, 1)} mL. Use an oral syringe for accuracy.`));
  }
  // 3. Injections
  for (let i = 0; i < N; i++) {
    const id = `dc-inj-${i}`; const r = rngFor(id);
    const [drug, unit, amt, vol] = pick(r, INJ); const frac = pick(r, [0.25, 0.4, 0.5, 0.6, 0.75, 1, 1.25, 1.5, 2]); const dose = +(amt * frac).toFixed(3); const mL = vol * frac;
    if (mL > 10) continue;
    push(num(id, meta('Injections', 2), `Prescribed: ${drug} ${fmtNum(dose, 3)} ${unit}. The ampoule/vial contains ${amt} ${unit} in ${vol} mL. How many mL will you draw up?`, mL, 'mL', 2,
      [amt / dose * vol, dose / amt, mL * 10, mL / 10],
      `(${fmtNum(dose, 3)} ÷ ${amt}) × ${vol} mL = ${fmtNum(mL, 2)} mL.`));
  }
  // 4. IV infusion rate mL/h (pump)
  for (let i = 0; i < N; i++) {
    const id = `dc-mlh-${i}`; const r = rngFor(id);
    const vol = pick(r, [50, 100, 100, 250, 500, 500, 1000, 1000]); const mins = r() < 0.35;
    const t = mins ? pick(r, [15, 20, 30, 45, 60, 90]) : pick(r, [1, 2, 3, 4, 6, 8, 10, 12, 24]);
    const rate = mins ? vol / t * 60 : vol / t;
    push(num(id, meta('IV infusion rates', mins ? 2 : 1), `Infuse ${vol} mL of ${pick(r, ['0.9% sodium chloride', 'compound sodium lactate (Hartmann’s)', '5% glucose', 'antibiotic in 0.9% sodium chloride', 'Ringer lactate'])} over ${t} ${mins ? 'minutes' : t === 1 ? 'hour' : 'hours'} by volumetric pump. Rate in mL/h?`, rate, 'mL/h', 0,
      mins ? [vol / t, vol * t / 60, rate / 2, rate * 2] : [vol * t, t / vol * 1000, rate * 2, rate / 60],
      `mL/h = volume ÷ time (h) = ${vol} ÷ ${mins ? `(${t}/60)` : t} = ${fmtNum(rate, 0)} mL/h.`));
  }
  // 5. Gravity drip rate gtt/min
  for (let i = 0; i < N; i++) {
    const id = `dc-gtt-${i}`; const r = rngFor(id);
    const vol = pick(r, [100, 250, 500, 1000, 1000]); const h = pick(r, [0.5, 1, 2, 4, 6, 8, 12]); const df = pick(r, [10, 15, 20, 20, 60]);
    const gtt = vol * df / (h * 60);
    push(num(id, meta('Drip rates', 2 + (df === 60 ? 0 : 0)), `Infuse ${vol} mL over ${h < 1 ? `${h * 60} minutes` : `${h} hour${h > 1 ? 's' : ''}`} using a giving set with a drop factor of ${df} drops/mL. Calculate the drip rate (drops/min).`, gtt, 'drops/min', 0,
      [vol / h, vol * df / h, gtt * 2, vol / (h * 60)],
      `drops/min = (volume × drop factor) ÷ minutes = (${vol} × ${df}) ÷ ${h * 60} = ${fmtNum(gtt, 0)} drops/min (round to whole drops).`));
  }
  // 6. Weight-based single dose (+ volume)
  for (let i = 0; i < N * 1.5; i++) {
    const id = `dc-kg-${i}`; const r = rngFor(id);
    const [drug, per, unit, when, [w0, w1]] = pick(r, MGKG); const kg = randStep(r, w0, w1, w1 < 41 ? 0.5 : 1); const dose = per * kg;
    const lb = r() < 0.2 && w1 > 40;
    const wTxt = lb ? `${fmtNum(kg * 2.2, 1)} lb` : `${fmtNum(kg, 1)} kg`;
    push(num(id, meta('Weight-based dosing', lb ? 3 : 2), `${drug} ${per} ${unit}/kg ${when} is prescribed for a patient weighing ${wTxt}. Calculate the dose in ${unit}.`, dose, unit, 2,
      [per * kg * 2.2, per / kg, dose * 10, dose / 10, per * kg * 3],
      `${lb ? `${fmtNum(kg * 2.2, 1)} lb ÷ 2.2 = ${fmtNum(kg, 1)} kg. ` : ''}Dose = ${per} ${unit}/kg × ${fmtNum(kg, 1)} kg = ${fmtNum(dose, 2)} ${unit}.`));
  }
  // 7. Daily dose divided
  for (let i = 0; i < N; i++) {
    const id = `dc-day-${i}`; const r = rngFor(id);
    const [drug, perDay, divs] = pick(r, DAILY); const kg = randStep(r, 4, 40, 0.5); const day = perDay * kg; const each = day / divs;
    const f = { 1: 'once daily', 2: 'every 12 hours', 3: 'every 8 hours', 4: 'every 6 hours' }[divs];
    push(num(id, meta('Divided daily doses', 3), `A child weighing ${fmtNum(kg, 1)} kg is prescribed ${drug} ${perDay} mg/kg/day given ${f}. How many mg per dose?`, each, 'mg', 1,
      [day, perDay * kg * divs, each / 2, perDay / divs],
      `Daily total = ${perDay} × ${fmtNum(kg, 1)} = ${fmtNum(day, 1)} mg/day; ÷ ${divs} doses = ${fmtNum(each, 1)} mg per dose.`));
  }
  // 8. Titrated infusions mcg/kg/min → mL/h
  for (let i = 0; i < N * 1.2; i++) {
    const id = `dc-tit-${i}`; const r = rngFor(id);
    const [drug, mg, mL, [lo, hi]] = pick(r, TITRATE); const kg = randInt(r, 45, 120);
    const dose = +(lo + (hi - lo) * Math.floor(r() * 6) / 5).toPrecision(2);
    const conc = mg * 1000 / mL; // mcg/mL
    const perHour = WATCH.has(drug);
    const rate = perHour ? dose * kg / conc : dose * kg * 60 / conc;
    push(num(id, meta('Titrated critical-care infusions', 4), `${drug} ${mg} mg in ${mL} mL is prescribed at ${dose} mcg/kg/${perHour ? 'h' : 'min'} for a ${kg} kg patient. Set the pump to how many mL/h?`, rate, 'mL/h', 1,
      perHour ? [rate * 60, rate / kg, dose * kg / mg] : [rate / 60, dose * kg / conc, rate * 1000 / 1000 * 10, dose * kg * 60 / mg],
      `Concentration = ${mg} mg × 1000 ÷ ${mL} mL = ${fmtNum(conc, 2)} mcg/mL. Rate = (${dose} × ${kg}${perHour ? '' : ' × 60'}) ÷ ${fmtNum(conc, 2)} = ${fmtNum(rate, 1)} mL/h.`));
  }
  // 9. Reverse: mL/h → mcg/kg/min
  for (let i = 0; i < N * 0.6; i++) {
    const id = `dc-rev-${i}`; const r = rngFor(id);
    const [drug, mg, mL] = pick(r, TITRATE.filter((t) => !WATCH.has(t[0]))); const kg = randInt(r, 50, 110); const rate = randStep(r, 2, 30, 0.5);
    const conc = mg * 1000 / mL; const dose = rate * conc / (kg * 60);
    push(num(id, meta('Titrated critical-care infusions', 4, 'board'), `${drug} ${mg} mg in ${mL} mL is running at ${rate} mL/h in a ${kg} kg patient. What dose is the patient receiving in mcg/kg/min?`, dose, 'mcg/kg/min', 2,
      [rate * conc / kg, dose * 60, rate * mg / kg, dose * 1000],
      `mcg/min = ${rate} mL/h × ${fmtNum(conc, 2)} mcg/mL ÷ 60 = ${fmtNum(rate * conc / 60, 2)}; ÷ ${kg} kg = ${fmtNum(dose, 3)} mcg/kg/min.`));
  }
  // 10. Heparin infusion & bolus
  for (let i = 0; i < N; i++) {
    const id = `dc-hep-${i}`; const r = rngFor(id);
    const [u, mL] = pick(r, [[25000, 500], [25000, 250], [20000, 500], [25000, 50]]); const conc = u / mL;
    if (r() < 0.5) {
      const uh = randStep(r, 600, 2000, 50); const rate = uh / conc;
      push(num(id, meta('Heparin protocols', 3), `Heparin ${u.toLocaleString('en-GB')} units in ${mL} mL is to run at ${uh} units/h. Calculate the rate in mL/h.`, rate, 'mL/h', 1,
        [uh / u * 100, conc / uh, rate * 2, uh / mL],
        `Concentration = ${u} ÷ ${mL} = ${conc} units/mL. Rate = ${uh} ÷ ${conc} = ${fmtNum(rate, 1)} mL/h.`));
    } else {
      const kg = randInt(r, 50, 120); const bolus = 80 * kg; const per = 18; const rate = per * kg / conc;
      const ask = r() < 0.5;
      push(num(id, meta('Heparin protocols', 4), ask ? `Weight-based heparin protocol: bolus 80 units/kg then ${per} units/kg/h. Patient weighs ${kg} kg. What is the bolus dose in units?` : `Weight-based heparin protocol: ${per} units/kg/h. Patient weighs ${kg} kg; the bag contains ${u.toLocaleString('en-GB')} units in ${mL} mL. Set the pump to how many mL/h?`,
        ask ? bolus : rate, ask ? 'units' : 'mL/h', ask ? 0 : 1,
        ask ? [per * kg, bolus / 10, 80 * kg * 2.2, bolus * 2] : [per * kg, rate * 10, per * kg / u * mL * 10, rate / 2],
        ask ? `80 × ${kg} = ${bolus} units.` : `${per} × ${kg} = ${per * kg} units/h ÷ ${conc} units/mL = ${fmtNum(rate, 1)} mL/h.`));
    }
  }
  // 11. Fixed-rate insulin infusion (DKA)
  for (let i = 0; i < N * 0.4; i++) {
    const id = `dc-ins-${i}`; const r = rngFor(id);
    const kg = randInt(r, 40, 130); const rate = 0.1 * kg;
    push(num(id, meta('Insulin infusions', 3), `DKA protocol: fixed-rate IV insulin 0.1 units/kg/h. Soluble insulin 50 units in 50 mL 0.9% sodium chloride. Patient weight ${kg} kg. Rate in mL/h?`, rate, 'mL/h', 1,
      [kg, rate * 10, 0.1 * kg / 50, rate / 2],
      `0.1 × ${kg} = ${fmtNum(rate, 1)} units/h; at 1 unit/mL this is ${fmtNum(rate, 1)} mL/h. Check potassium before and during.`));
  }
  // 12. Paediatric safe-dose check (self-contained reference range)
  for (let i = 0; i < N; i++) {
    const id = `dc-safe-${i}`; const r = rngFor(id);
    const [drug, perDay, divs] = pick(r, DAILY); const lo = perDay * 0.5, hi = perDay; const kg = randStep(r, 5, 35, 0.5);
    const verdict = pick(r, ['safe', 'over', 'under']);
    const target = verdict === 'safe' ? (lo + (hi - lo) * (0.2 + r() * 0.6)) : verdict === 'over' ? hi * (1.15 + r() * 0.6) : lo * (0.4 + r() * 0.4);
    const dose = Math.round(target * kg / divs);
    const daily = dose * divs; const dmin = lo * kg, dmax = hi * kg;
    const real = daily > dmax ? 'over' : daily < dmin ? 'under' : 'safe';
    const f = { 1: 'once daily', 2: 'every 12 hours', 3: 'every 8 hours', 4: 'every 6 hours' }[divs];
    const A = { safe: 'Safe — within the recommended range; administer', over: 'Unsafe — exceeds the maximum; withhold and clarify with the prescriber', under: 'Below the recommended range — likely subtherapeutic; clarify with the prescriber' };
    push(sba(id, meta('Paediatric safe-dose checks', 3 + (real === 'under' ? 1 : 0)), `A ${fmtNum(kg, 1)} kg child is prescribed ${drug} ${dose} mg ${f}. The reference range is ${fmtNum(lo, 1)}–${fmtNum(hi, 1)} mg/kg/day. What should the nurse do?`, A[real],
      Object.values(A).filter((x) => x !== A[real]).concat(['Give half the dose and recheck later']),
      `Safe daily range = ${fmtNum(dmin, 1)}–${fmtNum(dmax, 1)} mg/day. Prescribed = ${dose} × ${divs} = ${daily} mg/day → ${real === 'safe' ? 'within range' : real === 'over' ? 'above maximum' : 'below minimum'}.`));
  }
  // 13. Reconstitution
  const RECON = [['Ceftriaxone', 1000, [9.6, 10]], ['Ceftriaxone', 2000, [19.2, 20]], ['Co-amoxiclav', 1200, [20]], ['Benzylpenicillin', 1200, [4, 6, 10]], ['Flucloxacillin', 1000, [10, 20]], ['Vancomycin', 500, [10]], ['Vancomycin', 1000, [20]], ['Hydrocortisone', 100, [2]], ['Meropenem', 1000, [20]], ['Ampicillin', 500, [5]], ['Acyclovir', 250, [10]], ['Cefuroxime', 750, [7.5]], ['Piperacillin–tazobactam', 4500, [20]], ['Omeprazole', 40, [10]], ['Artesunate', 60, [6]]];
  for (let i = 0; i < N; i++) {
    const id = `dc-rec-${i}`; const r = rngFor(id);
    const [drug, mg, dils] = pick(r, RECON); const dil = pick(r, dils); const conc = mg / dil;
    const frac = pick(r, [0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8, 1]); const dose = Math.round(mg * frac); const mL = dose / conc;
    push(num(id, meta('Reconstitution', 3), `A vial of ${drug} ${mg >= 1000 ? `${mg / 1000} g` : `${mg} mg`} powder is reconstituted with diluent to a final volume of ${dil} mL. The prescribed dose is ${dose} mg. How many mL do you draw up?`, mL, 'mL', 1,
      [dose / mg, mg / dose * dil, conc, mL * 2, dose / dil],
      `Concentration = ${mg} mg ÷ ${dil} mL = ${fmtNum(conc, 2)} mg/mL. Volume = ${dose} ÷ ${fmtNum(conc, 2)} = ${fmtNum(mL, 1)} mL.`));
  }
  // 14. Conversions
  const CONV = [['mg', 'mcg', 1000], ['g', 'mg', 1000], ['L', 'mL', 1000], ['mcg', 'mg', 0.001], ['mg', 'g', 0.001], ['lb', 'kg', 1 / 2.2], ['kg', 'lb', 2.2], ['mL', 'L', 0.001], ['tsp (5 mL)', 'mL', 5], ['fl oz (30 mL)', 'mL', 30], ['inches', 'cm', 2.54]];
  for (let i = 0; i < N * 0.6; i++) {
    const id = `dc-cv-${i}`; const r = rngFor(id);
    const [a, b, f] = pick(r, CONV); const v = +(pick(r, [0.025, 0.05, 0.1, 0.125, 0.25, 0.4, 0.5, 0.75, 1, 1.5, 2, 2.5, 3, 4, 7.5, 10, 12, 25, 44, 66, 150, 250, 500, 750]) ).toPrecision(3);
    const ans = v * f; const dp = ans < 1 ? 4 : ans < 10 ? 2 : 1;
    push(num(id, meta('Unit conversions', 1), `Convert ${v} ${a} to ${b}.`, ans, b, dp, [v / f, v * f * 10, v * f / 10], `${v} ${a} × ${fmtNum(f, 4)} = ${fmtNum(ans, dp)} ${b}.`));
  }
  // 15. Infusion time remaining / completion
  for (let i = 0; i < N * 0.6; i++) {
    const id = `dc-time-${i}`; const r = rngFor(id);
    const left = pick(r, [150, 200, 250, 300, 400, 450, 500, 600, 750, 800, 900, 1000]); const rate = pick(r, [50, 60, 75, 80, 100, 120, 125, 150, 200, 250]);
    const h = left / rate; const sh = randInt(r, 6, 20); const sm = pick(r, [0, 15, 30, 45]);
    const end = sh * 60 + sm + Math.round(h * 60); const fmtT = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
    const wrong = [sh * 60 + sm + Math.round(rate / left * 60 * 10), sh * 60 + sm + Math.round(h * 100), end + 60, end - 30].map(fmtT);
    push(sba(id, meta('Infusion timing', 2), `At ${fmtT(sh * 60 + sm)} there are ${left} mL remaining in the bag, infusing at ${rate} mL/h. At what time will the infusion finish?`, fmtT(end),
      [...new Set(wrong.filter((w) => w !== fmtT(end)))].slice(0, 3), `${left} ÷ ${rate} = ${fmtNum(h, 2)} h (${Math.floor(h)} h ${Math.round((h % 1) * 60)} min) → finishes at ${fmtT(end)}.`));
  }
  // 16. Fluid balance
  for (let i = 0; i < N * 0.8; i++) {
    const id = `dc-io-${i}`; const r = rngFor(id);
    const cups = randInt(r, 0, 5); const cupV = pick(r, [150, 200, 240]); const iv = pick(r, [0, 500, 750, 1000, 1500]); const ivab = pick(r, [0, 100, 200]); const feed = pick(r, [0, 0, 480, 720]);
    const urine = [randInt(r, 150, 500), randInt(r, 100, 450), randInt(r, 50, 400)]; const vom = pick(r, [0, 0, 150, 250]); const drain = pick(r, [0, 0, 80, 120, 200]);
    const inn = cups * cupV + iv + ivab + feed; const outp = urine.reduce((a, b) => a + b, 0) + vom + drain; const bal = inn - outp;
    const ins = [cups ? `${cups} cups of water (${cupV} mL each)` : null, iv ? `IV fluids ${iv} mL` : null, ivab ? `IV antibiotics ${ivab} mL` : null, feed ? `enteral feed ${feed} mL` : null].filter(Boolean);
    const outs = [`urine ${urine.join(' mL, ')} mL`, vom ? `vomit ${vom} mL` : null, drain ? `wound drain ${drain} mL` : null].filter(Boolean);
    if (!ins.length) continue;
    push(num(id, meta('Fluid balance', 2), `Calculate the 12-hour fluid balance. Intake: ${ins.join('; ')}. Output: ${outs.join('; ')}. (Enter a negative number for a negative balance.)`, bal, 'mL', 0,
      [inn + outp, -bal, inn - outp + (vom || 100), bal - cupV], `Intake ${inn} mL − output ${outp} mL = ${bal > 0 ? '+' : ''}${bal} mL (${bal >= 0 ? 'positive' : 'negative'} balance).`));
  }
  // 17. Potassium infusion safety
  for (let i = 0; i < N * 0.4; i++) {
    const id = `dc-k-${i}`; const r = rngFor(id);
    const mmol = pick(r, [10, 20, 40]); const vol = pick(r, [100, 250, 500, 1000]); const h = pick(r, [1, 2, 4, 6, 8, 12]); const rate = mmol / h;
    const safe = rate <= 10;
    push(sba(id, meta('Electrolyte infusion safety', 3), `Potassium chloride ${mmol} mmol in ${vol} mL 0.9% sodium chloride is prescribed over ${h} hour${h > 1 ? 's' : ''} via a peripheral cannula on a general ward. What is the rate in mmol/h and is it acceptable (usual peripheral maximum 10 mmol/h)?`,
      `${fmtNum(rate, 1)} mmol/h — ${safe ? 'acceptable; infuse via pump with monitoring' : 'too fast; clarify — requires a slower rate or critical-care setting with cardiac monitoring'}`,
      [`${fmtNum(rate, 1)} mmol/h — ${safe ? 'too fast; withhold and clarify' : 'acceptable; give as an IV push'}`, `${fmtNum(mmol / vol * 60, 2)} mmol/h — acceptable`, `${fmtNum(rate * 2, 1)} mmol/h — give as a bolus`],
      `Rate = ${mmol} ÷ ${h} = ${fmtNum(rate, 1)} mmol/h. KCl is never given as an IV push; use pre-mixed bags and a volumetric pump.`));
  }
  // 18. Body surface area & mg/m² dosing
  for (let i = 0; i < N * 0.5; i++) {
    const id = `dc-bsa-${i}`; const r = rngFor(id);
    const h = randInt(r, 145, 195); const w = randInt(r, 45, 110); const bsa = Math.sqrt(h * w / 3600); const per = pick(r, [75, 100, 135, 175, 400, 500, 750, 1000]);
    const ask = r() < 0.5;
    push(num(id, meta('Body surface area dosing', 4, 'board'), ask ? `Using the Mosteller formula, calculate BSA for height ${h} cm and weight ${w} kg (to 2 decimal places).` : `A drug is prescribed at ${per} mg/m². Height ${h} cm, weight ${w} kg (Mosteller BSA). Calculate the dose in mg (nearest whole mg).`,
      ask ? bsa : per * +bsa.toFixed(2), ask ? 'm²' : 'mg', ask ? 2 : 0,
      ask ? [h * w / 3600, Math.sqrt(h * w) / 60 * 1.2, bsa + 0.3] : [per * w, per * bsa * 1.5, per / bsa],
      `BSA = √(height × weight ÷ 3600) = √(${h} × ${w} ÷ 3600) = ${bsa.toFixed(2)} m²${ask ? '' : `; dose = ${per} × ${bsa.toFixed(2)} = ${Math.round(per * +bsa.toFixed(2))} mg`}.`));
  }
  // 19. Percentage / ratio strength
  const PCT = [['glucose', 5], ['glucose', 10], ['glucose', 50], ['sodium chloride', 0.9], ['sodium chloride', 3], ['lidocaine', 1], ['lidocaine', 2], ['magnesium sulfate', 50], ['calcium gluconate', 10], ['sodium bicarbonate', 8.4], ['chlorhexidine', 2]];
  for (let i = 0; i < N * 0.4; i++) {
    const id = `dc-pct-${i}`; const r = rngFor(id);
    const [what, p] = pick(r, PCT); const vol = pick(r, [5, 10, 20, 50, 100, 250, 500, 1000]); const g = p * vol / 100;
    const asMg = g < 1;
    push(num(id, meta('Percentage strengths', 3), `How many ${asMg ? 'mg' : 'g'} of ${what} are contained in ${vol} mL of a ${p}% solution?`, asMg ? g * 1000 : g, asMg ? 'mg' : 'g', 2,
      asMg ? [g, p * vol, g * 100] : [p * vol, g * 10, g / 10], `${p}% w/v = ${p} g per 100 mL → ${p} × ${vol} ÷ 100 = ${fmtNum(g, 3)} g${asMg ? ` = ${fmtNum(g * 1000, 1)} mg` : ''}.`));
  }
  // 20. Urine output per kg per hour
  for (let i = 0; i < N * 0.5; i++) {
    const id = `dc-uo-${i}`; const r = rngFor(id);
    const kg = randInt(r, 8, 110); const h = pick(r, [2, 4, 6, 8, 12]); const vol = randInt(r, Math.round(kg * h * 0.2), Math.round(kg * h * 1.5)); const v = vol / kg / h;
    const target = kg < 40 ? 1 : 0.5;
    push(num(id, meta('Urine output', 2), `A ${kg} kg ${kg < 40 ? 'child' : 'adult'} passed ${vol} mL of urine over ${h} hours. Calculate the urine output in mL/kg/h (target ≥ ${target}).`, v, 'mL/kg/h', 2,
      [vol / h, vol / kg, v * h], `${vol} ÷ ${kg} ÷ ${h} = ${fmtNum(v, 2)} mL/kg/h → ${v < target ? 'below target: assess and escalate' : 'adequate'}.`));
  }
  return out;
}
