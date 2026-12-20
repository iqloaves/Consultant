// A full admission clerking in the structure used across the UK, US,
// Australia, Canada and Nigeria: opening, presenting complaint, history of the
// presenting complaint, past medical and surgical history, drug history and
// allergies, family history, social history, the patient's ideas, concerns and
// expectations, systems review, the nursing admission risk assessments and a
// one-line summary. Each section teaches why it matters.
import { h } from '../ui/dom.js';
import { mulberry, shuffle, pick } from '../data/questions/common.js';
import { termsBox } from '../ui/terms.js';

const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const lc = (s) => s.charAt(0).toLowerCase() + s.slice(1);

// ---------------------------------------------------------------- the patient's story
// Generated once per patient from their own seed, so the story never changes
// between visits, and kept consistent with the condition's own history.
export function storyFor(p, c) {
  const r = mulberry((p.seed || 1) * 7 + 13);
  const hx = (re) => c.hx.find(([t, a]) => re.test(t) || re.test(a))?.[1] || (re.test(c.pmh || '') ? c.pmh : null);
  const child = p.age < 16, old = p.age >= 65;
  const pregnant = /pregnan|labou?r|postpartum|antenatal|eclampsia|gestation|ectopic|miscarr/i.test(`${c.name} ${c.cc}`);
  // past surgical history
  const ops = child ? ['No operations.', 'No operations.', 'Grommets aged 3, no anaesthetic problems.', 'Tonsillectomy aged 6, no anaesthetic problems.']
    : ['No operations.', 'Appendicectomy aged 19, no problems with the anaesthetic.', 'Gallbladder removed (laparoscopic cholecystectomy) 6 years ago, no anaesthetic problems.', 'Knee arthroscopy 10 years ago, felt very sick after the anaesthetic.', 'Hernia repair 4 years ago, no problems.', p.female ? 'Caesarean birth 8 years ago, no problems.' : 'Vasectomy 12 years ago.'];
  const surg = pick(r, ops);
  // drug history: prescribed, over the counter and herbal
  const otc = pick(r, ['Paracetamol now and then. No herbal remedies.', 'No over-the-counter medicines or herbal remedies.', 'Ibuprofen from the pharmacy a few times a week for aches.', 'A multivitamin daily and a herbal sleep remedy.', 'Antacids from the pharmacy most evenings.']);
  const adherence = pick(r, ['Takes them every day with a pill organiser.', 'Sometimes forgets the evening doses.', 'Stopped one of them last month because of side effects.', 'A family member helps with the tablets.']);
  const reaction = p.allergy ? pick(r, ['an itchy rash all over (urticaria)', 'swollen lips and wheeze — needed adrenaline (anaphylaxis)', 'a widespread red rash', 'facial swelling (angioedema)']) : '';
  // family history
  const fh = child ? pick(r, ['Parents and two siblings well. No inherited conditions known. Parents not related.', 'Mother has asthma and eczema. Siblings well. Parents not related.', 'Father has type 1 diabetes. Parents not related.', 'Older brother had febrile convulsions. Parents not related.'])
    : pick(r, ['Father had a heart attack at 52; mother has type 2 diabetes.', 'Mother had breast cancer at 61; father has high blood pressure.', 'Both parents alive and well in their 70s.', 'Father died of a stroke at 74; a sister has hypothyroidism.', 'Mother had bowel cancer at 68; father had COPD.', 'Brother had a clot in the leg at 40; parents well.']);
  // social history
  const smokeHx = hx(/smok|pack-year|cigarette/i);
  const cig = ri(r, 1, 3) * 10, yrs = ri(r, Math.min(5, Math.max(1, p.age - 16)), Math.max(1, Math.min(45, p.age - 16)));
  const smoking = child ? null : smokeHx ? `As in the history: ${smokeHx}` : pick(r, ['Never smoked.', 'Never smoked.', `Ex-smoker: ${cig} a day for ${yrs} years, stopped ${ri(r, 2, 15)} years ago.`, `Smokes ${cig} cigarettes a day for ${yrs} years.`]);
  const drinks = [['pints of beer (568 mL, 4%)', 568, 4], ['cans of lager (440 mL, 5%)', 440, 5], ['glasses of wine (175 mL, 12%)', 175, 12], ['bottles of wine (750 mL, 13%)', 750, 13], ['single spirit measures (25 mL, 40%)', 25, 40]];
  const dk = pick(r, drinks); const nDrink = dk[1] === 750 ? ri(r, 1, 3) : ri(r, 2, 14);
  const alcHx = hx(/alcohol|units|drinks? (a|per)|last drink/i);
  const alcohol = child ? null : alcHx ? `As in the history: ${alcHx}` : (r() < 0.3 ? 'Does not drink alcohol.' : `About ${nDrink} ${dk[0]} a week.`);
  const job = child ? pick(r, ['Attends primary school.', 'Attends secondary school.', 'At nursery three days a week.', 'Cared for at home by a parent.'])
    : old ? pick(r, ['Retired teacher.', 'Retired engineer.', 'Retired market trader.', 'Retired nurse.', 'Retired farmer.'])
      : pick(r, ['Works as a bus driver.', 'Office administrator.', 'Construction worker.', 'Secondary school teacher.', 'Self-employed trader.', 'Software developer.', 'Hairdresser.', 'University student.']);
  const home = child ? pick(r, ['Lives with both parents and a sibling.', 'Lives with mother and grandmother.', 'Lives with father and stepmother; sees mother at weekends.'])
    : old ? pick(r, ['Lives alone in a ground-floor flat; a daughter visits daily.', 'Lives with spouse in a two-storey house; bedroom upstairs.', 'Lives in a care home; walks with a frame.', 'Lives with son’s family; independent with personal care.'])
      : pick(r, ['Lives with partner and two children.', 'Lives alone in a flat.', 'Lives with parents.', 'Lives with spouse; no dependants.']);
  const fn = child ? pick(r, ['Development on track; immunisations up to date.', 'Immunisations up to date; walked at 12 months.', 'Immunisations behind (missed the 12-month vaccines); development normal.'])
    : old ? pick(r, ['Independent with washing and dressing; uses a stick outdoors.', 'Needs help with bathing; one fall in the last year.', 'Independent; still drives.', 'Carers twice a day; two falls in the last 6 months.'])
      : 'Fully independent with daily activities.';
  const travel = pick(r, ['No recent travel.', 'No recent travel.', 'Visited family abroad 3 weeks ago.', 'No travel outside the country this year.']);
  // ideas, concerns and expectations
  const ice = {
    idea: pick(r, ['I think it might be something I ate.', 'I wonder if it is my heart.', 'I think I have just been overdoing it.', 'My friend had the same and it was an infection.', 'I think it is stress.']),
    concern: pick(r, ['I am frightened it is cancer — my uncle died of it.', 'I am worried about who will look after my children.', 'I am scared I will lose my job if I am off for long.', 'I am worried I will end up like my father, who never came home from hospital.', 'I am worried this will stop me caring for my husband.']),
    expect: pick(r, ['I hope you can tell me what it is and send me home today.', 'I would like the pain to stop first.', 'I want to see a specialist.', 'I expect a scan to find out what is going on.']),
  };
  return { child, old, pregnant, surg, otc, adherence, reaction, fh, smoking, alcohol, job, home, fn, travel, ice, cig, yrs, dk, nDrink };
}

// ---------------------------------------------------------------- systems review
const ROS = {
  General: ['Fever or night sweats', 'Unintended weight loss', 'Fatigue', 'Loss of appetite'],
  Cardiovascular: ['Chest pain', 'Palpitations', 'Breathless lying flat (orthopnoea)', 'Waking breathless at night (paroxysmal nocturnal dyspnoea)', 'Ankle swelling'],
  Respiratory: ['Cough', 'Sputum and its colour', 'Coughing up blood (haemoptysis)', 'Wheeze', 'Breathlessness on exertion'],
  Gastrointestinal: ['Difficulty swallowing (dysphagia)', 'Indigestion or heartburn', 'Change in bowel habit', 'Blood in the stool or black stools', 'Abdominal pain', 'Nausea or vomiting'],
  Genitourinary: ['Pain passing urine (dysuria)', 'Passing urine more often (frequency)', 'Blood in the urine (haematuria)', 'Waking at night to pass urine (nocturia)', 'Vaginal or penile discharge'],
  Neurological: ['Headache', 'Weakness of a limb', 'Numbness or tingling', 'Fits or blackouts', 'Changes in vision', 'Problems with speech'],
  Musculoskeletal: ['Joint pain or swelling', 'Morning stiffness', 'Back pain', 'Muscle weakness'],
  Skin: ['Rashes', 'Itching', 'New or changing moles', 'Wounds that do not heal'],
};
const SYS_OF = { cardio: 'Cardiovascular', resp: 'Respiratory', gi: 'Gastrointestinal', renal: 'Genitourinary', neuro: 'Neurological', msk: 'Musculoskeletal', skin: 'Skin', repro: 'Genitourinary' };

// ---------------------------------------------------------------- the risk assessments
export function riskTools(p, st) {
  const right = [], wrong = [];
  if (st.child) {
    right.push('Paediatric early warning score with age-specific ranges', 'Weight plotted on a growth centile chart (doses are by weight)', 'Pain score with an age-appropriate tool (faces or observational)', 'Safeguarding check (who has parental responsibility, any concerns)');
    wrong.push('Obstetric early warning score', 'Delirium screen for older adults (4AT)', 'Adult nutrition screen without centiles (MUST)');
  } else {
    right.push(st.pregnant ? 'Obstetric (maternity) early warning score — the adult score is not validated in pregnancy' : 'Early warning score (NEWS2) on every set of observations', 'Venous thromboembolism (VTE) risk assessment', 'Pressure ulcer risk (Braden or Waterlow) within 6 hours', 'Nutrition screen (MUST), with weight and height');
    if (st.old) right.push('Falls risk assessment (everyone aged 65 or over)', 'Delirium screen (4AT) and baseline cognition');
    wrong.push('Paediatric early warning score', 'Plot weight on a child growth centile chart', 'Newborn Apgar score');
  }
  return { right, wrong };
}

// ---------------------------------------------------------------- the teaching questions
const OPENING = [
  { stem: (n) => `You arrive to clerk ${n}. How do you begin?`, correct: 'Introduce yourself and your role, confirm identity with three identifiers, explain the purpose, gain consent and make sure there is privacy', wrong: ['Begin with a list of closed yes/no questions to save time', 'Read the referral letter aloud and ask the patient to confirm it', 'Check the wristband only after the history so the patient is not interrupted'], rat: 'A structured opening (Calgary–Cambridge) builds trust, prevents a wrong-patient error and makes consent valid. Identity is confirmed with three identifiers: full name, date of birth and hospital number.' },
  { stem: () => 'What is the best FIRST question about the problem?', correct: 'An open question, e.g. “What has brought you into hospital today?”', wrong: ['“Is the pain in your chest?”', '“You have had this before, haven’t you?”', '“Have you got chest pain, breathlessness or a cough?”'], rat: 'Open questions let the patient tell the story in their own words and reveal the problems that matter to them. Closed questions come later to clarify details; leading questions suggest an answer and bias the history.' },
];
const HPC_NOT_PAIN = ['Onset: sudden or gradual, and when it started', 'Duration and progression since it started', 'Pattern: constant or coming and going', 'What makes it better or worse', 'Associated symptoms', 'Previous similar episodes and any treatment tried', 'Its effect on daily life'];
const SOCRATES = ['Site: where exactly is the pain?', 'Onset: sudden or gradual?', 'Character: sharp, dull, burning, crushing?', 'Radiation: does it spread anywhere?', 'Associated symptoms, e.g. sweating or vomiting', 'Timing: constant or coming and going, and how long?', 'Exacerbating and relieving factors', 'Severity on a 0–10 scale'];
const OTHER_SECTIONS = ['Number of alcohol units per week (social history)', 'Illnesses in the parents (family history)', 'Previous operations (past surgical history)', 'Allergies and the reactions (drug history)', 'Occupation and housing (social history)'];

function pmhQ(r) {
  return pick(r, [
    { stem: 'Which belong in the past medical and surgical history?', multi: true, correct: ['Previous illnesses and long-term conditions', 'Previous operations and any problems with anaesthetics', 'Previous hospital admissions', 'Previous blood transfusions'], wrong: ['Current medicines and doses', 'Smoking and alcohol', 'Illnesses in parents and siblings'], rat: 'Past medical history covers illnesses, operations (and anaesthetic problems), admissions and transfusions. A memory aid for common conditions is “MJ THREADS”: myocardial infarction, jaundice, tuberculosis, hypertension, rheumatic fever, epilepsy, asthma, diabetes, stroke. Medicines belong in the drug history; parents’ illnesses in the family history.' },
    { stem: 'Why ask about problems with previous anaesthetics?', correct: 'Some reactions are inherited and life-threatening, such as malignant hyperthermia, and change how the next anaesthetic is given', wrong: ['It is only needed for children', 'It decides which ward the patient goes to', 'It replaces the need to record allergies'], rat: 'Malignant hyperthermia and suxamethonium (pseudocholinesterase) deficiency run in families. A history of severe sickness or a difficult airway also changes the anaesthetic plan.' },
  ]);
}
function dhQ(r) {
  return pick(r, [
    { stem: 'What must be recorded for every allergy?', correct: 'The substance, the reaction, its severity and when it happened', wrong: ['Only the name of the substance', 'Only allergies confirmed by a blood test', 'Nothing, if the patient already wears a red wristband'], rat: 'The reaction separates a true allergy (rash, swelling, wheeze, anaphylaxis) from a side effect or intolerance (e.g. nausea). Severity guides whether a related drug can ever be used. A red wristband is a prompt, not the record.' },
    { stem: 'Which belong in a complete drug history?', multi: true, correct: ['Prescribed medicines with dose, route and frequency', 'Over-the-counter medicines', 'Herbal remedies and supplements', 'Whether the medicines are actually taken as prescribed (adherence)'], wrong: ['Medicines taken by other family members', 'Vaccines given to the patient’s children', 'Only the medicines brought into hospital'], rat: 'Over-the-counter and herbal products interact (e.g. St John’s wort with warfarin and the contraceptive pill; NSAIDs with kidney function). Poor adherence explains many admissions. Recreational drugs are asked about too.' },
    { stem: 'How is the medicines list confirmed on admission (medicines reconciliation)?', correct: 'Using at least two sources, e.g. the patient and the GP record or the patient’s own medicines, ideally within 24 hours', wrong: ['From the patient’s memory alone', 'By copying the previous discharge letter', 'Only when the pharmacist has time later in the week'], rat: 'Errors at transfer of care are common. Two independent sources catch omissions, wrong doses and stopped medicines before they are re-prescribed.' },
  ]);
}
function fhQ(r, st) {
  if (st.child) return { stem: 'In a child’s family history, what extra question is important?', correct: 'Whether the parents are related (consanguinity), and the health of siblings', wrong: ['The parents’ occupation only', 'Whether grandparents smoke', 'The child’s favourite food'], rat: 'Consanguinity raises the risk of recessive inherited conditions. Siblings’ health can reveal inherited disease or shared exposures.' };
  return pick(r, [
    { stem: 'Which family history counts as premature coronary heart disease?', correct: 'A first-degree male relative affected before 55, or a female relative before 65', wrong: ['Any relative affected at any age', 'A grandparent affected after 80', 'A cousin affected before 70'], rat: 'First-degree relatives (parents, siblings, children) with early heart disease raise the patient’s own cardiovascular risk and change risk scores and screening.' },
    { stem: 'Why ask about the age at which a relative developed cancer?', correct: 'Cancers at a young age, or several relatives with related cancers, suggest an inherited syndrome that may need genetic referral', wrong: ['It predicts exactly when the patient will develop it', 'Age does not matter, only the type', 'It decides which antibiotics to use'], rat: 'For example, breast or ovarian cancer in young relatives (BRCA genes) or bowel cancer under 50 (Lynch syndrome) leads to screening and genetic counselling.' },
  ]);
}
function shQ(r, st) {
  if (st.child) return { stem: 'Which sections are added to the history of a child?', multi: true, correct: ['Pregnancy and birth history', 'Immunisations', 'Developmental milestones', 'Feeding and growth'], wrong: ['Smoking pack-years', 'Alcohol units', 'Occupation'], rat: 'Birth history, immunisations, development and feeding help diagnose and show whether the child is thriving. Ask who lives at home and who has parental responsibility, which also matters for safeguarding and consent.' };
  if (st.smoking && /a day for/.test(st.smoking) && r() < 0.5) {
    const py = (st.cig / 20) * st.yrs; const ans = `${+py.toFixed(1)} pack-years`;
    const w = [...new Set([st.cig * st.yrs, +(py * 2).toFixed(1), +(py / 2).toFixed(1), st.yrs].map((x) => `${x} pack-years`))].filter((x) => x !== ans);
    return { stem: `The patient smokes (or smoked) ${st.cig} cigarettes a day for ${st.yrs} years. How many pack-years is that?`, correct: ans, wrong: w, rat: `Pack-years = (cigarettes per day ÷ 20) × years smoked = (${st.cig} ÷ 20) × ${st.yrs} = ${+py.toFixed(1)}. One pack is 20 cigarettes. Risk of lung cancer and COPD rises with pack-years.` };
  }
  if (st.alcohol && /a week/.test(st.alcohol) && !/Does not/.test(st.alcohol)) {
    const [name, ml, abv] = st.dk; const u = +((st.nDrink * ml * abv) / 1000).toFixed(1); const ans = `${u} units`;
    const w = [...new Set([+(u * 2).toFixed(1), +(u / 2).toFixed(1), st.nDrink, +((st.nDrink * ml * abv) / 100).toFixed(0)].map((x) => `${x} units`))].filter((x) => x !== ans);
    return { stem: `The patient drinks about ${st.nDrink} ${name} a week. How many units is that?`, correct: ans, wrong: w, rat: `Units = volume (mL) × strength (% ABV) ÷ 1000 = ${st.nDrink} × ${ml} × ${abv} ÷ 1000 = ${u}. One unit is 10 mL (8 g) of pure alcohol. The UK low-risk guide is no more than 14 units a week, spread over 3 or more days.` };
  }
  return { stem: 'Why does the social history ask about home and daily activities?', correct: 'It shows what support the patient needs to recover and be discharged safely, and risks such as falls or self-neglect', wrong: ['It is only for the social worker to complete', 'It replaces the nursing assessment', 'It is asked only of patients over 80'], rat: 'Function before admission (washing, dressing, walking, stairs), who lives at home, carers and the home layout set realistic goals and start discharge planning on day one.' };
}
function iceQ(r, st) {
  const which = pick(r, ['concern', 'idea', 'expect']);
  const label = { concern: 'CONCERN (what worries them)', idea: 'IDEA (what they think is wrong)', expect: 'EXPECTATION (what they hope will happen)' }[which];
  const others = ['concern', 'idea', 'expect'].filter((k) => k !== which).map((k) => st.ice[k]);
  return { stem: `Which of the patient’s statements is their ${label}?`, correct: st.ice[which], wrong: [...others, 'I have had this cough for three days.'], rat: 'Ideas, concerns and expectations (ICE) show the illness from the patient’s side. Addressing them improves trust, adherence and satisfaction, and a hidden worry (such as fear of cancer) is often why the patient came.' };
}
function rosQ(r, c) {
  const sys = SYS_OF[c.sys] && r() < 0.5 ? SYS_OF[c.sys] : pick(r, Object.keys(ROS).filter((k) => k !== 'General'));
  const mine = shuffle(r, ROS[sys]).slice(0, 3);
  const other = shuffle(r, Object.entries(ROS).filter(([k]) => k !== sys && k !== 'General').flatMap(([, v]) => v)).slice(0, 3);
  return { stem: `Which questions belong to the ${lc(sys)} part of the systems review?`, multi: true, correct: mine, wrong: other, rat: `${sys} systems review: ${ROS[sys].join('; ')}. The systems review screens each body system for symptoms the patient did not mention, which can change the diagnosis or reveal a second problem.` };
}

// ---------------------------------------------------------------- the clerking itself
/** Runs the clerking inside an encounter (E). Returns a score 0..1. */
export async function clerk(E, { p, c, r, relevant, irrelevant }) {
  const st = storyFor(p, c); const scores = []; const ask = async (q) => scores.push(await E.ask({ d: 2, cat: 'Clinical Reasoning & Diagnosis', ...q }));
  const section = (title, sub) => { E.clear(); E.ui.body.append(h('h3', title), sub ? h('p.small.mute', sub) : null); };
  const note = (k, v) => h('div.found', h('b', `${k}: `), v);

  // 1. Opening
  section('Clerking 1 · Opening', 'Introduction, identity, consent, privacy.');
  const op = OPENING[0]; await ask({ stem: op.stem(p.name.split(' ')[0]), correct: op.correct, wrong: op.wrong, rat: op.rat });
  await E.next('Presenting complaint');
  section('Clerking 2 · Presenting complaint', 'In the patient’s own words.');
  await ask({ ...OPENING[1], stem: OPENING[1].stem() });
  E.say(c.cc);
  await E.next('History of the presenting complaint');

  // 2. History of the presenting complaint: the player chooses the questions
  section('Clerking 3 · History of the presenting complaint', 'Choose up to 6 questions. Relevant questions reveal key clues; irrelevant ones waste time.');
  E.tick(3);
  const list = shuffle(r, [...relevant, ...irrelevant]); let asked = 0, good = 0;
  const qbox = h('div.hx-q'); const found = h('div', { style: { marginTop: '12px' } }); E.ui.body.append(qbox, found);
  await new Promise((res) => {
    const fin = h('button.btn', { onclick: res }, 'Finish this section');
    list.forEach((it) => {
      const b = h('button.btn', { onclick: () => {
        if (asked >= 6) return; asked++; b.disabled = true; good += it.rel ? 1 : 0; E.tick(2);
        found.append(h('div.speech.nurse', `Can you tell me about: ${lc(it.t)}?`), h('div.speech', it.a));
        found.lastChild.scrollIntoView({ behavior: 'smooth' });
        if (asked >= 6 || asked >= list.length) { qbox.querySelectorAll('button').forEach((x) => (x.disabled = true)); fin.textContent = 'Continue'; fin.classList.add('primary'); }
      } }, it.t);
      qbox.append(b);
    });
    E.ui.foot.innerHTML = ''; E.ui.foot.append(fin);
  });
  const hpcScore = Math.min(1, good / Math.min(6, relevant.length)); scores.push(hpcScore);
  E.record(hpcScore >= 0.7, 2, 'Clinical Reasoning & Diagnosis', hpcScore);
  E.clear();
  const pain = /pain|ache|hurt|sore|tender/i.test(c.cc);
  if (pain) await ask({ stem: 'This is a pain history. Which questions belong to SOCRATES?', multi: true, correct: shuffle(r, SOCRATES).slice(0, 4), wrong: shuffle(r, OTHER_SECTIONS).slice(0, 2), rat: `SOCRATES: ${SOCRATES.join('; ')}. The other options are asked too, but in their own sections of the history.` });
  else await ask({ stem: 'Which questions belong to the history of the presenting complaint (not to other sections)?', multi: true, correct: shuffle(r, HPC_NOT_PAIN).slice(0, 4), wrong: shuffle(r, OTHER_SECTIONS).slice(0, 2), rat: `Explore any symptom with: ${HPC_NOT_PAIN.join('; ')}. For pain, use SOCRATES. The other options are asked in their own sections.` });
  await E.next('Past medical history');

  // 3. Past medical and surgical history
  section('Clerking 4 · Past medical and surgical history');
  E.ui.body.append(note('Medical', c.pmh || 'Nothing significant.'), note('Surgical and anaesthetic', st.surg));
  await ask(pmhQ(r));
  await E.next('Drug history and allergies');

  // 4. Drug history and allergies
  section('Clerking 5 · Drug history and allergies');
  const medHx = c.hx.find(([t]) => /medic|inhaler|tablet|drug/i.test(t))?.[1];
  E.ui.body.append(note('Prescribed', [p.chronic?.length ? p.chronic.join(', ') : '', medHx ? `From the history: ${medHx}` : ''].filter(Boolean).join(' · ') || 'None regularly.'), p.chronic?.length ? note('Adherence', st.adherence) : null, note('Over the counter and herbal', st.otc),
    note('Allergies', p.allergy ? `${p.allergy} — ${st.reaction}` : 'No known drug allergies (asked about medicines, foods, latex and plasters).'));
  await ask(dhQ(r));
  await E.next('Family history');

  // 5. Family history
  section('Clerking 6 · Family history');
  E.ui.body.append(note('Family', st.fh));
  await ask(fhQ(r, st));
  await E.next('Social history');

  // 6. Social history
  section('Clerking 7 · Social history');
  E.ui.body.append(...[st.smoking && note('Smoking', st.smoking), st.alcohol && note('Alcohol', st.alcohol), note(st.child ? 'School' : 'Occupation', st.job), note('Home', st.home), note(st.child ? 'Development and immunisations' : 'Daily activities', st.fn), note('Travel', st.travel)].filter(Boolean));
  await ask(shQ(r, st));
  await E.next('Ideas, concerns and expectations');

  // 7. Ideas, concerns and expectations
  section('Clerking 8 · Ideas, concerns and expectations');
  E.say(`${st.ice.idea} ${st.ice.concern} ${st.ice.expect}`);
  await ask(iceQ(r, st));
  await E.next('Systems review');

  // 8. Systems review
  section('Clerking 9 · Systems review', 'Every system screened; positives belong in the history of the presenting complaint.');
  const own = SYS_OF[c.sys];
  E.ui.body.append(h('div.small', { style: { lineHeight: 1.6 } }, Object.keys(ROS).map((k) => h('div', h('b', `${k}: `), k === own ? 'positives as in the history of the presenting complaint' : 'nothing new'))));
  await ask(rosQ(r, c));
  await E.next('Nursing admission assessment');

  // 9. Nursing admission assessment and risk tools
  section('Clerking 10 · Nursing admission assessment', 'Risk assessments completed on admission, then repeated when the patient changes.');
  const rt = riskTools(p, st);
  await ask({ stem: `Which assessments must be completed for ${p.name.split(' ')[0]} on admission?`, multi: true, correct: shuffle(r, rt.right).slice(0, 4), wrong: rt.wrong, rat: `For this patient: ${rt.right.join('; ')}. Each tool turns a risk into an action: a VTE score into thromboprophylaxis, a pressure score into a mattress and turning plan, a nutrition score into a dietitian referral.` });
  await E.next('Summarise');

  // 10. One-line summary
  section('Clerking 11 · Summary', 'Every presentation and handover starts with one clear line.');
  const who = st.child ? (p.female ? 'girl' : 'boy') : p.female ? 'woman' : 'man';
  const ageS = p.age < 1 ? 'An infant' : `A ${p.age}-year-old`;
  const bg = c.pmh ? `on a background of ${lc(c.pmh)}` : 'with no significant past history';
  const right = `${ageS} ${who} presenting with “${c.cc}” ${bg}${p.allergy ? `, allergic to ${p.allergy}` : ''}.`;
  const other = E.otherSys(c).filter((o) => o.cc !== c.cc);
  const wrong = [
    `${ageS} ${st.child ? (p.female ? 'boy' : 'girl') : p.female ? 'man' : 'woman'} presenting with “${c.cc}” ${bg}${p.allergy ? `, allergic to ${p.allergy}` : ''}.`,
    `${ageS} ${who} presenting with “${pick(r, other).cc}” ${bg}${p.allergy ? `, allergic to ${p.allergy}` : ''}.`,
    p.allergy ? `${ageS} ${who} presenting with “${c.cc}” ${bg}, no known drug allergies.` : `${ageS} ${who} presenting with “${c.cc}” with no significant past history, allergic to penicillin.`,
  ];
  await ask({ stem: 'Which one-line summary is accurate?', correct: right, wrong, rat: 'A summary states who (age, sex), what (the presenting complaint and how long), the relevant background, and anything safety-critical such as allergies. One wrong detail, such as the sex or the allergy, can lead to a wrong decision later.' });
  await E.next('Read the clerking record');

  // the clerking record, as it would be written in the notes
  E.clear();
  E.ui.body.append(h('h3', '📋 The clerking record'),
    h('div.card.clerk-rec', note('PC', `“${c.cc}”`), note('HPC', relevant.map((x) => `${x.t}: ${x.a}`).join(' · ')), note('PMH', c.pmh || 'Nothing significant'), note('PSH', st.surg),
      note('DH', `${[p.chronic?.length ? p.chronic.join(', ') : '', medHx || ''].filter(Boolean).join(' · ') || 'None regularly'}. ${st.otc}`), note('Allergies', p.allergy ? `${p.allergy} — ${st.reaction}` : 'NKDA'), note('FH', st.fh),
      note('SH', [st.smoking, st.alcohol, st.job, st.home, st.fn, st.travel].filter(Boolean).join(' ')), note('ICE', `${st.ice.idea} ${st.ice.concern} ${st.ice.expect}`), note('Risk assessments', rt.right.join('; ')), note('Summary', right)),
    termsBox(c.cc, relevant.map((x) => x.a).join(' '), c.pmh) || h('div.small.mute', 'No difficult words in this history.'),
    h('div.explain', h('b', 'Why a full history matters: '), 'Most diagnoses are suggested by the history alone. The structure makes sure nothing is missed: the story, the background, the medicines and allergies, the family, the life the patient goes home to, and what they themselves fear and expect.'));
  return scores.reduce((a, b) => a + b, 0) / scores.length;
}
