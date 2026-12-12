// Core nursing practice generators: clinical-skills stations (built from the
// procedure library), delegation, "who do you see first" prioritisation,
// infection prevention, safety, and ethics & law. Every family spans all four
// difficulty tiers so a new graduate meets beginner and expert items together.
import { PROCEDURES } from '../procedures.js';
import { rngFor, shuffle, pick, sba, sata, clampD, FIRST_F, FIRST_M, LAST } from './common.js';

const ST = 'Clinical Skills Stations', LD = 'Leadership, Delegation & Prioritisation', IP = 'Infection Prevention', F = 'Fundamentals & Safety', ETH = 'Ethics, Law & Professional Practice', SIT = 'Situational Judgement', MG = 'Management & Prioritisation';
const name = (r) => `${pick(r, r() < 0.5 ? FIRST_F : FIRST_M)} ${pick(r, LAST)}`;
const meta = (cat, sub, d, style = 'licensure', x = {}) => ({ cat, sub, d: clampD(d), style, ...x });
const UNIVERSAL = /hand hygiene|identity|consent|introduce|document|explain|dispose|record/i;

// --------------------------------------------------------------- stations
function stations(out) {
  const all = Object.entries(PROCEDURES);
  for (const [key, p] of all) {
    const s = p.steps; const n = s.length; if (n < 4) continue;
    const others = all.filter(([k]) => k !== key).flatMap(([, o]) => o.steps).filter((t) => !UNIVERSAL.test(t));
    const m = (sub, d) => meta(ST, sub, d, 'station', { tags: [p.name] });
    // first step
    out.push(sba(`st-${key}-first`, m('Procedure sequence', 1), `Station: ${p.name}. Which action comes FIRST?`, s[0], shuffle(rngFor(key + 'f'), s.slice(2)).slice(0, 3),
      `The first step is: ${s[0]}. Full sequence: ${s.join(' → ')}.`));
    // next step (each transition)
    for (let i = 1; i < n - 1; i++) {
      const r = rngFor(`${key}-nx${i}`);
      const wrong = shuffle(r, s.filter((_, j) => j !== i + 1 && j !== i)).slice(0, 3);
      out.push(sba(`st-${key}-nx${i}`, m('Procedure sequence', i < n / 2 ? 2 : 3), `Station: ${p.name}. You have just completed: "${s[i]}". What is the NEXT step?`, s[i + 1], wrong,
        `After "${s[i]}" comes "${s[i + 1]}". Full sequence: ${s.join(' → ')}.`));
    }
    // last step
    out.push(sba(`st-${key}-last`, m('Procedure sequence', 2), `Station: ${p.name}. Which action completes the procedure?`, s[n - 1], shuffle(rngFor(key + 'l'), s.slice(0, n - 2)).slice(0, 3),
      `The procedure ends with: ${s[n - 1]}.`));
    // ordering: two different subsets
    for (let v = 0; v < 2; v++) {
      const r = rngFor(`${key}-ord${v}`);
      const idx = shuffle(r, s.map((_, i) => i)).slice(0, Math.min(n, 4 + v)).sort((a, b) => a - b);
      out.push({ id: `st-${key}-ord${v}`, type: 'order', stem: `Station: ${p.name}. Arrange these steps in the correct order.`, opts: idx.map((i) => s[i]), ans: idx.map((_, i) => i),
        rat: `Correct order: ${idx.map((i) => s[i]).join(' → ')}.`, ...m('Procedure sequence', 3 + v) });
    }
    // does not belong
    const r = rngFor(key + 'odd');
    const intruder = pick(r, others);
    if (intruder) out.push(sba(`st-${key}-odd`, m('Station knowledge', 4), `Station: ${p.name}. Which of these actions does NOT belong to this procedure?`, intruder, shuffle(r, s.filter((t) => !UNIVERSAL.test(t))).slice(0, 3),
      `"${intruder}" belongs to a different procedure. ${p.name}: ${s.join(' → ')}.`));
    // examiner's knowledge check
    const [stem, opts, ai, rat] = p.check;
    out.push(sba(`st-${key}-chk`, m('Examiner questions', 3), `Station: ${p.name}. Examiner asks: ${stem}`, opts[ai], opts.filter((_, i) => i !== ai), rat));
  }
}

// ------------------------------------------------------------- delegation
const UAP = ['Measuring and recording vital signs on a stable patient', 'Assisting a stable patient with a bed bath', 'Helping a patient with no swallowing difficulty to eat lunch', 'Recording fluid intake and urine output', 'Making an occupied bed', 'Walking a stable post-operative day-3 patient to the bathroom', 'Repositioning an immobile patient every 2 hours', 'Collecting a routine midstream urine specimen', 'Providing oral hygiene to a stable patient', 'Weighing a patient with heart failure each morning', 'Applying anti-embolism stockings that have already been measured', 'Restocking the bedside with linen and supplies'];
const EN = ['Giving scheduled oral medications to a stable patient', 'Changing a simple dry dressing on a healing surgical wound', 'Administering a scheduled subcutaneous injection to a stable patient', 'Performing tracheostomy suctioning on a stable long-term patient', 'Giving an intermittent nasogastric feed through a tube with confirmed placement', 'Inserting a urinary catheter in a stable patient', 'Reinforcing diabetic foot-care teaching already given by the RN', 'Monitoring a stable patient’s capillary glucose and reporting results'];
const RN = ['Performing the admission assessment of a newly arrived patient', 'Initial teaching for a patient newly started on insulin', 'Assessing a post-operative patient on return from theatre', 'Evaluating whether a patient’s pain relief has worked', 'Caring for a patient whose blood pressure has fallen to 82/48 mmHg', 'Monitoring a patient during the first 15 minutes of a blood transfusion', 'Developing the nursing care plan', 'Discharge teaching for a patient going home on warfarin', 'Triage of a new emergency arrival', 'Assessing a patient who reports new chest pain', 'Giving an IV push medication to a patient with a new arrhythmia', 'Interpreting a patient’s deteriorating early-warning score'];
const RNWHY = 'Assessment, care planning, initial teaching, evaluation and care of unstable or unpredictable patients remain with the registered nurse. Stable, predictable, routine tasks with standard procedures can be delegated — the RN stays accountable for the delegation.';

function delegation(out) {
  for (let v = 0; v < 36; v++) {
    const r = rngFor('dlg' + v);
    const kind = v % 4;
    if (kind === 0) out.push(sba(`dlg-${v}`, meta(LD, 'Delegation', 1 + (v % 3)), 'Which task can the registered nurse appropriately delegate to an unlicensed healthcare assistant?', pick(r, UAP), shuffle(r, RN).slice(0, 3), RNWHY));
    else if (kind === 1) out.push(sba(`dlg-${v}`, meta(LD, 'Delegation', 2 + (v % 3)), 'Which task must the registered nurse NOT delegate?', pick(r, RN), shuffle(r, [...UAP, ...EN]).slice(0, 3), RNWHY));
    else if (kind === 2) out.push(sba(`dlg-${v}`, meta(LD, 'Delegation', 3), 'Which task is most appropriate to assign to the enrolled/practical nurse rather than the healthcare assistant?', pick(r, EN), shuffle(r, UAP).slice(0, 3), 'Enrolled/practical nurses can perform technical tasks such as medications, simple dressings and catheterisation for stable patients; routine personal care and measurement go to assistants. Assessment and teaching stay with the RN.'));
    else out.push(sata(`dlg-${v}`, meta(LD, 'Delegation', 4, 'board'), 'The RN is planning the shift with an unlicensed healthcare assistant. Which tasks can be delegated to the assistant?', shuffle(r, UAP).slice(0, 2 + (v % 2)), shuffle(r, RN).slice(0, 3), RNWHY));
  }
  // five rights of delegation
  out.push(sba('dlg-5r', meta(LD, 'Delegation', 2), 'Which of the following is one of the "five rights" of delegation?', 'Right supervision and evaluation', ['Right diagnosis', 'Right uniform', 'Right shift pattern'], 'Five rights: right task, right circumstance, right person, right direction/communication, right supervision/evaluation.'));
  out.push(sba('dlg-acc', meta(LD, 'Delegation', 3), 'A healthcare assistant records a blood pressure incorrectly after being delegated the task. Who remains accountable for the overall patient care?', 'The registered nurse who delegated the task — accountability for delegation cannot be transferred', ['Only the healthcare assistant', 'The ward manager', 'The doctor on call'], 'The delegatee is responsible for performing the task correctly, but the RN remains accountable for the decision to delegate and for supervision.'));
}

// --------------------------------------------------------- prioritisation
// acuity: 4 emergency, 3 urgent, 2 stable/expected, 1 routine
const PTS = [
  [4, 'Post-thyroidectomy patient with new stridor and a hoarse voice', 'Airway compromise (stridor) after neck surgery is an emergency — haematoma or laryngeal nerve injury.'],
  [4, 'Patient with crushing chest pain radiating to the jaw, sweaty and pale', 'Possible acute coronary syndrome — time is myocardium.'],
  [4, 'Post-operative day-2 patient with sudden breathlessness and pleuritic chest pain, SpO₂ 88%', 'Possible pulmonary embolism with hypoxia.'],
  [4, 'Patient on a heparin infusion with black tarry stools and BP 84/50 mmHg', 'Active bleeding with hypotension on anticoagulation.'],
  [4, 'Patient with type 1 diabetes who is confused and sweaty, capillary glucose 2.4 mmol/L', 'Symptomatic hypoglycaemia needs immediate treatment.'],
  [4, 'Child with fever who is drooling and sitting forward in the tripod position', 'Possible epiglottitis — impending airway obstruction.'],
  [4, 'Patient 2 hours after femoral cardiac catheterisation with an expanding groin swelling', 'Expanding haematoma / arterial bleeding.'],
  [4, 'Patient rescued from a house fire with singed nasal hair and a hoarse voice', 'Inhalation injury — airway oedema can develop rapidly.'],
  [4, 'Patient with potassium 6.9 mmol/L and peaked T waves on the monitor', 'Life-threatening hyperkalaemia with ECG changes.'],
  [4, 'Woman at 34 weeks’ gestation with severe headache, visual disturbance and BP 168/112 mmHg', 'Severe pre-eclampsia — risk of eclampsia and stroke.'],
  [4, 'Patient with a fractured femur who is newly confused with petechiae and SpO₂ 88%', 'Fat embolism syndrome.'],
  [4, 'Patient receiving blood who develops fever, loin pain and dark urine', 'Acute haemolytic transfusion reaction — stop the transfusion.'],
  [4, 'Patient with head injury whose GCS has dropped from 14 to 10', 'Falling consciousness suggests rising intracranial pressure.'],
  [4, 'Patient with acute asthma who has become quiet with a silent chest', 'Silent chest is life-threatening asthma.'],
  [4, 'Postpartum woman with a boggy uterus soaking a pad every 15 minutes', 'Postpartum haemorrhage from uterine atony.'],
  [3, 'Patient with pneumonia, temperature 38.6 °C and respiratory rate 24/min', 'Needs prompt review and escalation but is maintaining oxygenation.'],
  [3, 'Patient with new atrial fibrillation, rate 118/min, BP 124/76 mmHg, no chest pain', 'Haemodynamically stable new arrhythmia — urgent but not first.'],
  [3, 'Post-operative patient reporting pain 8/10, due analgesia now', 'Uncontrolled pain needs timely treatment.'],
  [3, 'Patient with a sickle cell crisis reporting pain 9/10', 'Severe pain needing rapid analgesia within 30 minutes.'],
  [3, 'Patient with diabetes, glucose 19 mmol/L, alert, eating normally', 'Hyperglycaemia without ketosis symptoms — urgent review.'],
  [3, 'Patient with a urinary tract infection and new mild confusion, observations stable', 'New confusion needs assessment soon (possible delirium/sepsis).'],
  [2, 'Patient with COPD, SpO₂ 89% on 2 L/min, talking comfortably — at their usual baseline', 'Expected target range (88–92%) for many people with COPD.'],
  [2, 'Patient 1 day after prostatectomy with pink-tinged urine on continuous bladder irrigation', 'Expected finding after prostate surgery.'],
  [2, 'Patient with an intercostal chest drain showing gentle tidalling in the water-seal chamber', 'Tidalling is expected and shows the system is patent.'],
  [2, 'Patient with heart failure whose weight is 0.3 kg higher than yesterday', 'Within normal daily variation (concern is > 1–2 kg in a day).'],
  [2, 'Patient with a plaster cast reporting itching under the cast', 'Common and non-urgent; check neurovascular status when convenient.'],
  [2, 'Patient with chronic kidney disease due for dialysis this afternoon', 'Stable and scheduled.'],
  [2, 'Patient after thyroid surgery reporting a mild sore throat', 'Expected after intubation and neck surgery.'],
  [1, 'Patient awaiting discharge teaching who is ready to go home', 'Routine — can wait until urgent needs are met.'],
  [1, 'Patient requesting a change of bed linen', 'Routine comfort care, can be delegated.'],
  [1, 'Patient asking about visiting hours', 'Information request — non-urgent.'],
  [1, 'Patient scheduled for an outpatient scan tomorrow', 'Routine.'],
  [1, 'Patient asleep 1 hour after analgesia with respiratory rate 16/min', 'Comfortable and stable.'],
];
function priority(out) {
  const by = (a) => PTS.filter((p) => p[0] === a);
  for (let v = 0; v < 90; v++) {
    const r = rngFor('pri' + v);
    const mode = v % 3;
    if (mode < 2) {
      // see first: one top-acuity vs lower; difficulty grows as the gap narrows
      const topA = mode === 0 ? 4 : pick(r, [4, 3]);
      const top = pick(r, by(topA));
      const gap = v % 4; // 0 easy … 3 hard
      const pool = PTS.filter((p) => p[0] < topA && p[0] >= Math.max(1, topA - (gap >= 2 ? 1 : 3)));
      const dis = shuffle(r, pool).slice(0, 3);
      if (dis.length < 3) continue;
      const d = topA === 4 && gap < 2 ? 1 + (gap === 1 ? 1 : 0) : 2 + Math.min(2, gap);
      out.push(sba(`pri-${v}`, meta(MG, 'Who do you see first?', d, v % 2 ? 'board' : 'licensure'), 'After receiving handover, which patient should the nurse see FIRST?', { t: top[1], why: top[2] }, dis.map((x) => ({ t: x[1], why: x[2] })),
        `${top[1]}: ${top[2]} Use ABCs, acute over chronic, unexpected over expected, and actual over potential problems.`));
    } else {
      // most stable for a new or floating nurse / can wait
      const calm = pick(r, by(pick(r, [1, 2])));
      const dis = shuffle(r, PTS.filter((p) => p[0] >= 3)).slice(0, 3);
      out.push(sba(`pri-${v}`, meta(LD, 'Assignment', calm[0] === 2 ? 3 : 2), 'A nurse floated from another unit joins the team. Which patient is most appropriate to assign to this nurse?', { t: calm[1], why: calm[2] }, dis.map((x) => ({ t: x[1], why: x[2] })),
        'Float or newly orientated staff should receive stable, predictable patients; unstable or complex patients stay with experienced unit nurses.'));
    }
  }
  // expected vs unexpected (traps)
  const expected = PTS.filter((p) => p[0] === 2 && /expected|baseline|tidal/i.test(p[2]));
  expected.forEach((p, i) => {
    const r = rngFor('exp' + i);
    out.push(sba(`pri-exp${i}`, meta(MG, 'Expected vs unexpected', 4, 'board'), 'Which finding is EXPECTED and does not need urgent action?', { t: p[1], why: p[2] }, shuffle(r, PTS.filter((x) => x[0] === 4)).slice(0, 3).map((x) => ({ t: x[1], why: x[2] })),
      `${p[2]} Learn which alarming-looking findings are expected — it frees you to act on the truly unexpected.`));
  });
}

// ------------------------------------------------------ infection control
const ISO = [
  ['pulmonary tuberculosis', 'Airborne', 'Respirator (FFP2/N95) and a negative-pressure single room'],
  ['measles', 'Airborne', 'Respirator, negative-pressure room, only immune staff where possible'],
  ['chickenpox (varicella)', 'Airborne and contact', 'Negative-pressure room, respirator, gown and gloves'],
  ['disseminated herpes zoster', 'Airborne and contact', 'Negative-pressure room, respirator, gown and gloves'],
  ['influenza', 'Droplet', 'Surgical mask within 1–2 metres, single room or cohort'],
  ['pertussis (whooping cough)', 'Droplet', 'Surgical mask, single room'],
  ['meningococcal meningitis', 'Droplet', 'Surgical mask until 24 hours of effective antibiotics'],
  ['mumps', 'Droplet', 'Surgical mask, single room'],
  ['rubella', 'Droplet', 'Surgical mask; non-immune pregnant staff should not care for the patient'],
  ['Clostridioides difficile diarrhoea', 'Contact (enteric)', 'Gloves and apron/gown; soap-and-water hand washing (alcohol gel does not kill spores); sporicidal cleaning'],
  ['MRSA wound infection', 'Contact', 'Gloves and apron/gown, dedicated equipment'],
  ['vancomycin-resistant enterococcus (VRE)', 'Contact', 'Gloves and apron/gown, dedicated equipment'],
  ['scabies', 'Contact', 'Gloves and gown, launder linen on a hot cycle'],
  ['norovirus gastroenteritis', 'Contact (enteric)', 'Gloves and apron, soap-and-water hand washing, close the bay to admissions if an outbreak'],
  ['carbapenem-resistant Enterobacterales', 'Contact', 'Single room, gloves and gown, screening of contacts'],
  ['respiratory syncytial virus (RSV) in an infant', 'Contact and droplet', 'Gloves, gown and mask; cohort infants'],
];
const MOMENTS = ['Before touching a patient', 'Before a clean/aseptic procedure', 'After body-fluid exposure risk', 'After touching a patient', 'After touching patient surroundings'];
function infection(out) {
  ISO.forEach(([dz, type, detail], i) => {
    const r = rngFor('iso' + i);
    const types = ['Airborne', 'Droplet', 'Contact', 'Standard precautions only', 'Airborne and contact', 'Contact (enteric)', 'Contact and droplet'];
    out.push(sba(`ipc-${i}-t`, meta(IP, 'Transmission-based precautions', 1 + (i % 2)), `A patient is admitted with ${dz}. Which transmission-based precautions are required in addition to standard precautions?`, type, shuffle(r, types.filter((t) => t !== type && !(type.startsWith('Contact') && t.startsWith('Contact')))).slice(0, 3), `${dz}: ${type}. ${detail}.`));
    out.push(sba(`ipc-${i}-d`, meta(IP, 'Transmission-based precautions', 3), `Which measure is MOST important when caring for a patient with ${dz}?`, detail, shuffle(r, ISO.filter((x) => x[1] !== type).map((x) => x[2])).slice(0, 3), `${dz} spreads by ${type.toLowerCase()} transmission: ${detail}.`));
  });
  out.push({ id: 'ipc-don', type: 'order', stem: 'Arrange the steps for putting on (donning) personal protective equipment for contact and droplet precautions.', opts: ['Perform hand hygiene', 'Put on gown/apron', 'Put on mask or respirator', 'Put on eye protection', 'Put on gloves (over the gown cuffs)'], ans: [0, 1, 2, 3, 4], rat: 'Donning: hand hygiene → gown → mask/respirator → eye protection → gloves.', ...meta(IP, 'PPE', 2) });
  out.push({ id: 'ipc-doff', type: 'order', stem: 'Arrange the steps for removing (doffing) PPE to minimise self-contamination.', opts: ['Remove gloves', 'Remove gown/apron (roll inward)', 'Perform hand hygiene', 'Remove eye protection by the arms/headband', 'Remove mask/respirator by the ties/loops', 'Perform hand hygiene again'], ans: [0, 1, 2, 3, 4, 5], rat: 'The most contaminated items (gloves, gown) come off first, then hand hygiene, then face protection handled by the clean ties, then hand hygiene. Local policy may combine gown and glove removal.', ...meta(IP, 'PPE', 3) });
  MOMENTS.forEach((mo, i) => {
    const sc = ['before palpating a patient’s abdomen', 'before inserting a urinary catheter', 'after emptying a urinary catheter bag', 'after taking a patient’s blood pressure', 'after adjusting a patient’s bed rails and bedside table'][i];
    out.push(sba(`ipc-m${i}`, meta(IP, 'Hand hygiene', 1 + (i % 3)), `A nurse performs hand hygiene ${sc}. Which of the five moments for hand hygiene does this represent?`, mo, MOMENTS.filter((x) => x !== mo).slice(0, 3), `Five moments: before patient contact, before aseptic task, after body-fluid exposure risk, after patient contact, after contact with patient surroundings. This is "${mo.toLowerCase()}".`));
  });
  const facts = [
    ['How long should hands be rubbed with alcohol-based hand rub?', '20–30 seconds, until dry', ['3–5 seconds', '2 minutes', 'Until the skin tingles'], 'Alcohol rub takes 20–30 s covering all surfaces; soap-and-water washing takes 40–60 s.', 1],
    ['When must soap and water be used instead of alcohol hand rub?', 'When hands are visibly soiled or caring for a patient with C. difficile or norovirus', ['Before every patient contact', 'Only after removing gloves', 'Never — alcohol rub is always superior'], 'Alcohol does not remove visible soil and does not kill C. difficile spores or reliably inactivate norovirus.', 2],
    ['A nurse sustains a needlestick injury from a used needle. What is the FIRST action?', 'Encourage bleeding and wash the site under running water with soap', ['Suck the wound', 'Scrub the area with bleach', 'Finish the shift, then report it'], 'Encourage gentle bleeding, wash with soap and water, cover, then report immediately for risk assessment and possible post-exposure prophylaxis (ideally within hours).', 2],
    ['Which action breaks a sterile field?', 'Reaching across the sterile field', ['Keeping sterile items above waist level', 'Facing the sterile field at all times', 'Treating the outer 2.5 cm border as non-sterile'], 'Never reach across a sterile field; keep it in view and above waist level. The outer 2.5 cm (1 inch) border is considered contaminated.', 1],
    ['A blood spill of 30 mL is on the floor. What is the correct approach?', 'Wear gloves and apron, contain with absorbent material, then disinfect with a chlorine-releasing agent per policy', ['Mop it with water', 'Cover it with paper towels and leave it for domestic staff', 'Spray with alcohol gel'], 'Blood spills are managed with PPE and chlorine-releasing granules/solution (often 10,000 ppm) or a spill kit, then the area is cleaned and dried.', 3],
    ['Which patient should be placed in a single room FIRST when only one room is free?', 'A patient with suspected pulmonary tuberculosis', ['A patient with MRSA in the nose who is continent', 'A patient with a urinary catheter', 'A patient with a healed wound'], 'Airborne infections take priority for single (ideally negative-pressure) rooms.', 3],
    ['Which practice best prevents catheter-associated urinary tract infection?', 'Remove the catheter as soon as it is no longer indicated', ['Change the catheter every 3 days routinely', 'Irrigate the catheter daily', 'Disconnect the drainage bag to empty it'], 'The strongest prevention is avoiding unnecessary catheters and early removal; keep a closed system and the bag below bladder level.', 2],
    ['Which practice best prevents central-line bloodstream infection during dressing changes?', 'Clean with 2% chlorhexidine in 70% alcohol and allow it to dry fully', ['Apply antibiotic ointment to the site', 'Use a clean (non-sterile) technique', 'Leave the dressing for 4 weeks'], 'Chlorhexidine-alcohol antisepsis, aseptic technique and scheduled dressing changes (transparent dressing usually every 7 days) are core bundle elements.', 3],
    ['The chain of infection is broken most effectively at which link by hand hygiene?', 'Mode of transmission', ['Reservoir', 'Portal of exit', 'Susceptible host'], 'Hand hygiene interrupts the mode of transmission (indirect contact) — the most common route for healthcare-associated infection.', 4],
    ['An outbreak of diarrhoea affects four patients in one bay within 48 hours. What is the most appropriate nursing action?', 'Isolate or cohort affected patients, use contact precautions and inform the infection prevention team', ['Wait for stool culture results before changing anything', 'Give all patients antidiarrhoeal medication', 'Move affected patients to different wards'], 'Suspected outbreaks need immediate source control: cohort/isolate, enteric precautions, soap-and-water hand washing, notify infection prevention, and avoid moving patients between wards.', 4],
  ];
  facts.forEach(([stem, c, d, rat, lvl], i) => out.push(sba(`ipc-f${i}`, meta(IP, 'Infection prevention practice', lvl), stem, c, d, rat)));
}

// ------------------------------------------------------- safety & fundamentals
const PRESSURE = [
  ['Intact skin with non-blanchable redness over the sacrum', 'Stage 1'],
  ['Partial-thickness skin loss with a shallow, pink wound bed and no slough', 'Stage 2'],
  ['Full-thickness skin loss with visible subcutaneous fat; no bone or tendon visible', 'Stage 3'],
  ['Full-thickness tissue loss with exposed bone and tendon', 'Stage 4'],
  ['Full-thickness loss where the base is covered by slough and eschar so the depth cannot be seen', 'Unstageable'],
  ['Intact, deep purple-maroon discoloured skin over the heel that does not blanch', 'Deep tissue injury'],
];
const POSITIONS = [
  ['enteral tube feeding', 'Head of bed elevated 30–45° during and for 30–60 minutes after feeds', 'reduces aspiration risk'],
  ['raised intracranial pressure', 'Head of bed at 30° with the head and neck in neutral alignment', 'promotes venous drainage from the brain'],
  ['suspected hypovolaemic shock', 'Lie flat with legs raised (passive leg raise)', 'increases venous return; avoid steep head-down tilt'],
  ['acute pulmonary oedema', 'Sit upright with legs dependent', 'reduces venous return and work of breathing'],
  ['after a lumbar puncture', 'Position for comfort; encourage fluids — prolonged flat bed rest is not required', 'evidence does not support routine flat bed rest'],
  ['an unconscious patient who is breathing', 'Recovery (lateral) position', 'keeps the airway clear and allows drainage'],
  ['a left-sided pneumonectomy', 'Supine or on the operative (left) side', 'allows the remaining lung to expand fully'],
  ['labour with umbilical cord prolapse', 'Knee–chest or exaggerated Sims position, elevate the presenting part', 'relieves pressure on the cord'],
  ['a late-pregnancy woman who feels faint lying flat', 'Left lateral tilt', 'relieves aortocaval compression'],
  ['after a total hip replacement (posterior approach)', 'Keep the hip abducted; avoid flexion beyond 90° and internal rotation', 'prevents dislocation'],
];
function safety(out) {
  PRESSURE.forEach(([desc, stage], i) => {
    const r = rngFor('pu' + i);
    out.push(sba(`saf-pu${i}`, meta(F, 'Pressure injury', 1 + (i % 4)), `During a skin assessment the nurse finds: ${desc}. How is this classified?`, stage, shuffle(r, PRESSURE.map((x) => x[1]).filter((x) => x !== stage)).slice(0, 3),
      `${stage}. Stage 1: non-blanchable erythema; Stage 2: partial thickness; Stage 3: full thickness to fat; Stage 4: bone/tendon/muscle; Unstageable: base obscured; DTI: persistent deep red/maroon/purple discoloration.`));
  });
  POSITIONS.forEach(([cond, pos, why], i) => {
    const r = rngFor('pos' + i);
    out.push(sba(`saf-pos${i}`, meta(F, 'Positioning', 1 + (i % 4)), `Which position is most appropriate for a patient with ${cond}?`, pos, shuffle(r, POSITIONS.filter((x) => x[1] !== pos).map((x) => x[1])).slice(0, 3), `${pos} — ${why}.`));
  });
  const facts = [
    ['A fire starts in a patient’s room. What is the nurse’s FIRST action?', 'Rescue/remove anyone in immediate danger', ['Activate the alarm', 'Contain the fire by closing doors', 'Extinguish the fire'], 'R-A-C-E: Rescue, Alarm, Contain, Extinguish/Evacuate. Using an extinguisher: P-A-S-S (pull, aim at the base, squeeze, sweep).', 1],
    ['Which is the most reliable bedside method to confirm nasogastric tube position before the first feed?', 'Aspirate pH of 5.5 or below (or chest X-ray if pH is not obtainable)', ['Whoosh test with air and a stethoscope', 'Placing the end in water to watch for bubbles', 'Patient can talk normally'], 'Auscultation ("whoosh") and bubbling tests are unreliable and unsafe. Use aspirate pH ≤ 5.5; if it fails, X-ray confirmation.', 2],
    ['A confused patient keeps trying to get out of bed. What should the nurse try FIRST?', 'Identify causes (pain, toileting, delirium) and use low bed, close observation and orientation', ['Apply wrist restraints', 'Raise all four bed rails', 'Give a sedative'], 'Restraints and four bed rails increase injury risk. Treat causes, use the least restrictive alternatives, and only restrain under policy as a last resort.', 2],
    ['When restraints are used under policy, how often must the patient’s circulation and skin be checked at minimum?', 'At least every 15 minutes initially, with release and repositioning at least every 2 hours', ['Once a shift', 'Every 8 hours', 'Only if the patient complains'], 'Frequent neurovascular checks and regular release, toileting, hydration and repositioning are required; follow local law and policy.', 3],
    ['A patient falls in the bathroom. What does the nurse do FIRST?', 'Assess the patient for injury (ABCs, head injury, limb deformity) before moving them', ['Help the patient straight back to bed', 'Complete the incident report', 'Call the family'], 'Assess before moving; if injury is suspected use safe lifting equipment and get medical review. Then document and report.', 1],
    ['Which wound sign suggests dehiscence on day 6 after abdominal surgery?', 'A sudden gush of serosanguineous fluid and a feeling that something "gave way"', ['Mild itching around the staples', 'A small amount of dry crust on the incision', 'Bruising around the incision on day 1'], 'Serosanguineous discharge is a warning sign of dehiscence (most common days 5–8). If evisceration occurs: cover with sterile saline-moistened dressings, position with knees flexed, call for help.', 3],
    ['Organs protrude through an abdominal incision. What is the immediate action?', 'Cover with sterile saline-moistened dressings and keep the patient supine with knees flexed', ['Push the organs back in gently', 'Cover with a dry gauze dressing', 'Sit the patient upright to cough'], 'Never attempt to replace viscera. Moist sterile cover, knees flexed to reduce tension, NBM, urgent surgical review.', 4],
    ['Which time frame is typical for post-operative atelectasis?', 'First 24–48 hours', ['Day 5–7', 'Day 10–14', 'After 3 weeks'], 'Atelectasis is the common early fever cause (day 1–2); UTI/phlebitis day 3–5; wound infection day 5–7; DVT/PE day 7–10 or later (memory aid "wind, water, wound, walking").', 3],
    ['Which is a correct use of a cane for a patient with a weak left leg?', 'Hold the cane in the right hand and advance it with the left leg', ['Hold the cane in the left hand', 'Advance the cane after both legs', 'Lean the cane against the body when walking'], 'The cane is held on the stronger side and moves with the weaker leg to widen the base of support.', 2],
    ['When climbing stairs with crutches, what is the correct sequence?', 'Strong leg up first, then crutches and the affected leg', ['Crutches up first, then both legs', 'Affected leg first', 'Both legs together then crutches'], '"Up with the good, down with the bad": strong leg leads upstairs; crutches and affected leg lead downstairs.', 3],
    ['Which oxygen safety measure is essential in a patient’s home?', 'No smoking or open flames near the oxygen supply', ['Store cylinders lying near a heater', 'Use oil-based lip balm on the nares', 'Turn the flow up when breathless without advice'], 'Oxygen supports combustion: no smoking/flames, keep away from heat, avoid oil-based products, secure cylinders upright.', 1],
    ['What is the correct way to safely lift a box from the floor?', 'Bend at the knees and hips, keep the load close, avoid twisting', ['Bend at the waist with straight legs', 'Hold the load at arm’s length', 'Twist to place the load behind you'], 'Use a wide base of support, bend knees, keep back straight and load close, pivot the feet rather than twist.', 1],
    ['A patient receiving a blood transfusion develops itching and hives but is otherwise stable. What is the FIRST action?', 'Stop or pause the transfusion and assess the patient', ['Increase the transfusion rate to finish quickly', 'Ignore it — urticaria is expected', 'Remove the cannula'], 'Any reaction: stop the transfusion, keep the line open with saline via new tubing, assess, inform the prescriber; mild allergic reactions may be resumed after antihistamine per policy.', 2],
    ['Which practice reduces medication errors at handover of high-risk infusions?', 'Independent double-check of drug, concentration, rate and line at the bedside', ['Verbal handover at the desk only', 'Checking the infusion at the end of the shift', 'Relying on the pump’s default settings'], 'Bedside line-tracing and independent double checks catch rate and drug errors.', 3],
  ];
  facts.forEach(([stem, c, d, rat, lvl], i) => out.push(sba(`saf-f${i}`, meta(F, 'Safety practice', lvl), stem, c, d, rat)));
}

// ------------------------------------------------------------ ethics & law
const PRINCIPLES = {
  Autonomy: 'respecting a capable person’s right to make their own decisions',
  Beneficence: 'acting to do good for the patient',
  'Non-maleficence': 'avoiding harm',
  Justice: 'fair distribution of care and resources',
  Veracity: 'telling the truth',
  Fidelity: 'keeping promises and commitments',
  Confidentiality: 'protecting personal health information',
  Accountability: 'answering for one’s own actions',
};
const ETHS = [
  ['A capable patient declines a blood transfusion for religious reasons and the nurse respects the decision', 'Autonomy'],
  ['The nurse returns to a patient at the exact time promised to help with a walk', 'Fidelity'],
  ['The nurse allocates the last ICU bed according to clinical need rather than social status', 'Justice'],
  ['The nurse refuses to give a drug dose that would be dangerous and clarifies the order', 'Non-maleficence'],
  ['The nurse answers a patient’s question about their diagnosis honestly', 'Veracity'],
  ['The nurse reports a medication error they made to the charge nurse', 'Accountability'],
  ['The nurse stops a visitor reading another patient’s chart', 'Confidentiality'],
  ['The nurse spends extra time comforting a frightened patient before surgery', 'Beneficence'],
  ['A nurse supports a patient’s decision to stop chemotherapy after a full explanation of options', 'Autonomy'],
  ['A nurse turns a frail patient every two hours to prevent skin breakdown', 'Non-maleficence'],
  ['A nurse declines to discuss a celebrity patient with friends on social media', 'Confidentiality'],
  ['A nurse admits to the family that they do not yet know the results and promises to find out', 'Veracity'],
];
const LAW = [
  ['For consent to be valid, which elements are required?', 'The patient has capacity, is adequately informed and gives it voluntarily', ['The patient’s family signs the form', 'The doctor documents that the procedure is needed', 'The patient is over 21 years old'], 'Valid consent: capacity, information (risks, benefits, alternatives) and voluntariness. The person performing the procedure obtains it; the nurse may witness the signature.', 2],
  ['Who is responsible for explaining the risks of a surgical procedure to obtain informed consent?', 'The clinician performing the procedure', ['The nurse witnessing the signature', 'The ward clerk', 'The patient’s next of kin'], 'The nurse’s role is to confirm understanding, witness the signature and escalate if the patient is unsure — not to provide the procedural explanation.', 2],
  ['Which elements must be proven for a claim of negligence?', 'Duty of care, breach of that duty, causation and resulting harm', ['Intent to harm and malice', 'Any adverse outcome after care', 'Failure to follow a patient’s wishes only'], 'Negligence requires duty, breach (care below the expected standard), causation and damage.', 3],
  ['A nurse makes an error in a paper chart. What is the correct way to correct it?', 'Draw a single line through it, keep it legible, write "error", initial, date and time', ['Use correction fluid', 'Tear out the page', 'Scribble over it until unreadable'], 'Records must stay legible and traceable — never erase or obliterate.', 1],
  ['A patient lacks capacity and has a valid advance decision refusing ventilation. What should the team do?', 'Follow the advance decision as it applies to the current situation', ['Ventilate because the family wants it', 'Ignore it because the patient cannot speak now', 'Ask the patient’s friend to decide'], 'A valid and applicable advance decision is legally binding in many jurisdictions; check its validity and applicability.', 4],
  ['A nurse suspects a child has non-accidental injuries. What is the nurse’s duty?', 'Report the concern through the safeguarding/child-protection process immediately', ['Confront the parents', 'Wait until certain before telling anyone', 'Document only and say nothing'], 'Safeguarding concerns must be escalated promptly — certainty is not required to report a reasonable suspicion.', 2],
  ['A colleague arrives on shift smelling of alcohol and unsteady. What should the nurse do?', 'Prevent the colleague from providing care and report to the person in charge immediately', ['Cover for them by taking their patients quietly', 'Discuss it with them next week', 'Post a warning on social media'], 'Patient safety comes first; impaired practice must be escalated through the proper channel.', 3],
  ['A patient asks the nurse to witness their will. What is the best response?', 'Follow organisational policy — many organisations advise staff not to witness wills and to refer to the appropriate service', ['Sign immediately as a kindness', 'Refuse and say nothing further', 'Ask another patient to witness it'], 'Witnessing legal documents can create conflicts of interest; follow policy and refer appropriately.', 4],
  ['When may confidential information be shared without consent?', 'When required by law or to prevent serious harm to the patient or others', ['When a relative asks politely', 'When the patient is a well-known person', 'When colleagues not involved in care are curious'], 'Exceptions are limited: legal requirement, court order, or a serious public-interest risk. Share only what is necessary.', 3],
  ['A mentally capable adult patient wants to leave against medical advice. What should the nurse do?', 'Explain the risks, inform the medical team, document the discussion and request a signature on the discharge-against-advice form', ['Lock the ward doors', 'Sedate the patient', 'Hide the patient’s clothes'], 'Detaining a capable adult without legal authority may be false imprisonment. Inform, escalate and document.', 2],
];
function ethics(out) {
  const names = Object.keys(PRINCIPLES);
  ETHS.forEach(([sc, pr], i) => {
    const r = rngFor('eth' + i);
    out.push(sba(`eth-${i}`, meta(ETH, 'Ethical principles', 1 + (i % 4)), `${sc}. Which ethical principle is the nurse demonstrating?`, pr, shuffle(r, names.filter((n) => n !== pr)).slice(0, 3), `${pr}: ${PRINCIPLES[pr]}.`));
  });
  LAW.forEach(([stem, c, d, rat, lvl], i) => out.push(sba(`law-${i}`, meta(ETH, 'Law & professional practice', lvl), stem, c, d, rat)));
}


// ------------------------------------------------------------ situational
const SITU = [
  ['A patient says they feel dizzy as they stand up from the chair. What should the nurse do FIRST?', 'Help the patient sit or lie down safely', ['Fetch the blood pressure machine and leave them standing', 'Tell them to walk it off', 'Call the doctor before doing anything'], 'Prevent a fall first, then measure lying and standing blood pressure and investigate.', 1],
  ['A patient on the ward is found unresponsive and not breathing normally. What is the FIRST action?', 'Call for help/activate the emergency team and start chest compressions', ['Check the blood glucose', 'Take a full set of observations', 'Look for the patient’s notes'], 'Unresponsive + not breathing normally = cardiac arrest: call for help, start CPR, get the defibrillator.', 1],
  ['A patient chokes while eating and cannot speak or cough. What is the first intervention?', 'Give up to 5 back blows, then up to 5 abdominal thrusts', ['Give a glass of water', 'Perform a blind finger sweep', 'Lie the patient flat and wait'], 'Severe airway obstruction (ineffective cough): back blows then abdominal thrusts; if unconscious, start CPR.', 1],
  ['A patient’s IV site is red, swollen and painful along the vein. What should the nurse do first?', 'Stop the infusion and remove the cannula', ['Flush the cannula forcefully', 'Increase the infusion rate', 'Apply a tighter dressing'], 'Phlebitis: stop, remove the cannula, elevate, warm compress per policy, document (phlebitis score), re-site elsewhere if still needed.', 1],
  ['A patient who has just received IV antibiotics develops wheeze, lip swelling and BP 78/40 mmHg. What is the FIRST drug?', 'Intramuscular adrenaline 0.5 mg (1 mg/mL) into the anterolateral thigh', ['Oral antihistamine', 'IV hydrocortisone alone', 'Nebulised saline'], 'Anaphylaxis: stop the trigger, call for help, IM adrenaline (repeat after 5 minutes if needed), high-flow oxygen, IV fluids.', 2],
  ['During a medication round a patient says "That is not the tablet I usually have." What should the nurse do?', 'Stop and recheck the prescription and the medication before giving it', ['Reassure the patient and give it', 'Give half the dose', 'Ask the patient to take it later'], 'A patient’s query is a valuable safety check — always stop and verify.', 1],
  ['A patient with a nasogastric feed starts coughing and becomes breathless during the feed. What is the priority?', 'Stop the feed immediately and assess the airway and breathing', ['Increase the feed rate to finish quickly', 'Flush the tube with 50 mL water', 'Lay the patient flat'], 'Possible aspiration or tube displacement: stop feed, sit upright, assess, suction if needed, escalate and check tube position.', 2],
  ['A post-operative patient has a urine output of 15 mL/h for 2 consecutive hours (weight 70 kg). What should the nurse do?', 'Assess for causes (catheter blockage, hypovolaemia) and escalate to the medical team', ['Document and recheck at the end of the shift', 'Encourage tea and coffee', 'Remove the catheter'], 'Output < 0.5 mL/kg/h (35 mL/h for 70 kg) is oliguria: check the catheter, fluid status and observations; escalate.', 2],
  ['A patient on a morphine PCA is difficult to rouse with respiratory rate 7/min. What is the FIRST action?', 'Stop the PCA, stimulate the patient, give oxygen and call for help to give naloxone', ['Let them sleep — they are comfortable', 'Increase the PCA dose', 'Recheck in 1 hour'], 'Opioid-induced respiratory depression: stop opioid, airway support and oxygen, naloxone titrated per protocol, close monitoring (naloxone wears off faster than many opioids).', 2],
  ['Two patients ring at the same time: one needs a bedpan urgently, the other reports new crushing chest pain. What should the nurse do?', 'Attend the patient with chest pain and ask a colleague to help with the bedpan', ['Attend the bedpan request first because it was first', 'Ask both to wait', 'Phone the doctor without seeing either patient'], 'Potential life threat first; delegate the routine need.', 1],
  ['A patient is having a generalised tonic-clonic seizure in bed. Which action is correct?', 'Protect the head, remove hazards, time the seizure and turn into recovery position when it stops', ['Restrain the limbs', 'Insert a tongue depressor', 'Give oral medication during the seizure'], 'Never restrain or put anything in the mouth. Emergency medication if > 5 minutes per protocol.', 1],
  ['A patient becomes acutely agitated and threatens staff with a chair. What is the nurse’s first priority?', 'Maintain personal and others’ safety: keep distance, keep an exit route and call for help', ['Approach alone to take the chair', 'Argue with the patient', 'Give oral sedation immediately'], 'Safety first, then verbal de-escalation with a calm voice; restrictive interventions only as a last resort per policy.', 2],
  ['Handing over a deteriorating patient to the medical team by phone, which format is recommended?', 'A structured format: situation, background, assessment, recommendation', ['A detailed chronological story of the whole admission', 'Only the observations', 'The patient’s social history'], 'Structured handover (SBAR) improves clarity, speed and safety.', 1],
  ['A patient with known heart failure becomes acutely breathless at night with pink frothy sputum. What is the nurse’s first action?', 'Sit the patient upright with legs down, give oxygen and call for urgent medical help', ['Lay the patient flat', 'Encourage oral fluids', 'Give a sleeping tablet'], 'Acute pulmonary oedema: upright position, oxygen to target, urgent medical review (diuretic, nitrates, non-invasive ventilation).', 2],
  ['A confused older patient has not opened their bowels for 6 days and is now restless. What should the nurse consider first?', 'Constipation or urinary retention as a reversible cause of delirium', ['That this is normal ageing', 'Moving the patient to a single room only', 'Sedating the patient'], 'Treat reversible causes of delirium: pain, constipation, retention, infection, hypoxia, drugs, dehydration (PINCH ME).', 3],
  ['A nurse notices a colleague has signed for a controlled drug they did not witness. What should the nurse do?', 'Raise the concern with the person in charge and follow the controlled-drug policy', ['Ignore it to avoid conflict', 'Sign the record too', 'Discuss it with the patient'], 'Controlled-drug discrepancies and false witnessing are serious safety and legal issues requiring escalation.', 3],
  ['A patient after spinal anaesthesia cannot feel their legs 10 hours later and has new back pain. What is the priority?', 'Urgent escalation — possible epidural/spinal haematoma or abscess', ['Reassure that it is expected', 'Massage the legs', 'Give laxatives'], 'Prolonged or worsening block with back pain is a neurosurgical emergency (cord compression); time-critical imaging.', 4],
  ['A patient with a tracheostomy is in respiratory distress and no air is felt at the tube. What is the first step?', 'Call for help, apply oxygen to the face and stoma, and remove the inner tube/cannula to check patency', ['Deflate the cuff and wait', 'Give a bronchodilator', 'Inflate the cuff more'], 'Blocked tracheostomy: call for help, oxygen to face and stoma, remove inner tube, pass suction catheter; if unsuccessful deflate cuff then remove the tracheostomy per emergency algorithm.', 4],
  ['A patient with a femoral line has a sudden drop in blood pressure and the dressing is soaked with blood. What is the first action?', 'Apply firm direct pressure to the site and call for urgent help', ['Remove the dressing to inspect slowly', 'Raise the head of the bed to 90°', 'Increase the IV fluid rate only'], 'Control haemorrhage with pressure first, then resuscitation and escalation.', 3],
  ['A patient is receiving an IV potassium infusion and complains of burning at the cannula site. What should the nurse do?', 'Stop the infusion, assess the site and consider dilution/central access per policy', ['Continue — burning is normal', 'Speed up the infusion to finish', 'Flush with hot water'], 'Peripheral potassium is irritant; extravasation risk. Maximum peripheral concentration and rate are limited by policy.', 3],
];
function situational(out) {
  SITU.forEach(([stem, c, d, rat, lvl], i) => out.push(sba(`sit-${i}`, meta(SIT, 'Immediate actions', lvl, i % 2 ? 'board' : 'licensure'), stem, c, d, rat)));
}

export function genCore() {
  const out = [];
  stations(out); delegation(out); priority(out); infection(out); safety(out); ethics(out); situational(out);
  return out.filter(Boolean);
}
