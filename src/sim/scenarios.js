// Ward scenarios. Every admission is one condition met in one real-life
// situation: what tipped the patient over (precipitant), what else they live
// with (background), how ill they are (severity) and their circumstances
// (social context). Each part changes the story told at handover and
// clerking, the long-term medicines on the chart, the length of stay and what
// to watch out for — the way two patients with the same diagnosis differ.

// precipitants by body system
const TRIG = {
  cardio: [['after stopping their usual medicines a week ago', 'Find out why the medicines were stopped (cost, side effects, confusion) and plan for adherence.'], ['during a chest infection', 'Infection raises heart rate and oxygen demand — treat the trigger as well.'], ['after a long-haul journey', 'Immobility is a clot risk — check calves and VTE prophylaxis.'], ['with a high-salt diet and extra fluids over a festive weekend', 'Daily weights and a fluid chart show whether fluid is coming off.'], ['while under heavy work stress and poor sleep', 'Stress and sleep loss raise BP and heart rate; teach and signpost support.']],
  resp: [['after a viral cold', 'Viral triggers are common; watch for a secondary bacterial infection.'], ['after running out of inhalers', 'Check inhaler technique and supply before discharge.'], ['with exposure to smoke from cooking fires at home', 'Ask about smoke exposure and give practical advice to reduce it.'], ['after a sudden change in weather', 'Cold air and humidity changes can trigger bronchospasm.'], ['while still smoking 15 cigarettes a day', 'Offer smoking cessation support — the single most helpful intervention.']],
  endo: [['after missing doses during an illness', 'Teach sick-day rules: never stop insulin or steroids without advice.'], ['during a urinary tract infection', 'Infection is the commonest trigger — send urine for culture.'], ['after a change of medicine dose by the clinic', 'Review the recent change and the instructions the patient was given.'], ['during fasting for a religious observance', 'Plan safe fasting advice with the diabetes team.'], ['after a period of poor appetite and vomiting', 'Vomiting means tablets may not be absorbed — check levels and fluids.']],
  neuro: [['after a fall at home', 'Check for injury, anticoagulants and the cause of the fall.'], ['with a sudden onset while at work', 'Time of onset matters — record the exact time last seen well.'], ['after poor sleep and missed medicines', 'Sleep loss and missed doses lower the seizure threshold.'], ['during a febrile illness', 'Fever can unmask or worsen neurological symptoms — treat it.'], ['after drinking heavily over the weekend', 'Think about thiamine and alcohol withdrawal timing.']],
  gi: [['after a heavy alcohol binge', 'Watch for alcohol withdrawal 6–72 h after the last drink.'], ['after several days of NSAID use for back pain', 'NSAIDs injure the gut and kidneys — stop them and review analgesia.'], ['after eating at a roadside food stall', 'Ask about others who ate the same food; send stool samples if indicated.'], ['with symptoms worsening slowly over two weeks', 'A slow course may mean dehydration and weight loss — weigh and screen nutrition.'], ['after missing follow-up appointments', 'Link back into follow-up before discharge.']],
  renal: [['during a hot spell with little to drink', 'Dehydration is a common trigger — fluid balance and daily weights.'], ['after starting a new blood-pressure tablet', 'ACE inhibitors and diuretics can tip kidney function — review on the chart.'], ['after a bout of diarrhoea and vomiting', 'Hold nephrotoxic and sick-day medicines (SADMANS) while unwell.'], ['after taking herbal remedies', 'Ask about herbal and over-the-counter products — some harm the kidneys.'], ['with a blocked urinary catheter at home', 'Exclude obstruction — check the catheter and do a bladder scan.']],
  heme: [['during a cold spell', 'Keep warm and well hydrated — cold triggers crises.'], ['after a long flight', 'Hypoxia and dehydration in flight trigger crises and clots.'], ['during an infection', 'Infection is a major trigger — cultures and early antibiotics.'], ['after missing folic acid and follow-up', 'Restart regular medicines and arrange clinic follow-up.'], ['while pregnant (first trimester)', 'Pregnancy changes risk — involve the obstetric team.']],
  infect: [['after travel to a high-risk area', 'Travel history guides tests — ask where, when and for how long.'], ['after contact with a sick family member', 'Consider isolation and contact tracing.'], ['while living in a crowded household', 'Crowding spreads infection — advise on prevention at home.'], ['after self-treating with leftover antibiotics', 'Partial treatment can mask signs and breed resistance — teach.']],
  msk: [['after tripping on a loose rug', 'Do a falls risk assessment and home-hazard check before discharge.'], ['after slipping in the bathroom at night', 'Night-time falls: check lighting, toileting and sedatives.'], ['after feeling dizzy on standing', 'Check lying and standing BP — postural hypotension causes falls.'], ['while walking the dog on an icy path', 'Assess bone health and future fall prevention.']],
  skin: [['after a cooking-gas explosion at home', 'Check for inhalation injury: hoarseness, soot, singed nasal hair.'], ['while refuelling a generator', 'Petrol burns are deep — monitor fluid resuscitation closely.'], ['after a scald with boiling water', 'Cool with running water for 20 min; check depth again at 48 h.']],
  immune: [['after eating a dish containing peanuts', 'Read labels and teach allergen avoidance.'], ['after an insect sting in the garden', 'Refer to allergy services and teach auto-injector use.'], ['after a first dose of a new antibiotic', 'Record the allergy clearly in the notes and on the wristband.']],
  psych: [['after a relationship break-up', 'Ask directly about suicidal thoughts and plans.'], ['after losing their job', 'Practical problems (money, housing) fuel distress — involve social work.'], ['after stopping medicines because of side effects', 'Ask which side effects — they can often be managed.'], ['after heavy cannabis use', 'Substance use worsens psychosis — offer support to cut down.'], ['after a bereavement', 'Grief can tip into depression — listen and assess risk.']],
  onc: [['seven days after a chemotherapy cycle', 'Neutrophils are lowest 7–14 days after chemotherapy — strict infection control.'], ['after a sore throat at home', 'Any fever on chemotherapy is an emergency — antibiotics within 1 hour.'], ['while waiting for the next treatment cycle', 'Liaise with the oncology team about the plan.']],
  repro: [['at term after an uneventful pregnancy', 'Low risk does not mean no risk — keep observing.'], ['after missing antenatal appointments', 'Fill in the gaps: blood group, haemoglobin, scans and screening.'], ['after travelling a long distance to hospital', 'Delays matter — escalate early.'], ['with an unbooked pregnancy', 'Check blood group, HIV, hepatitis B and syphilis results urgently.']],
};
TRIG.default = [['at home', 'Ask what happened just before symptoms began.']];

// young children and newborns get their own, age-appropriate precipitants
const TRIG_CHILD = {
  resp: [['after catching a cold from an older sibling', 'Viral infections spread in families — hand hygiene at home.'], ['after starting nursery two weeks ago', 'New nursery means many new viruses — expect repeat colds.'], ['with cigarette smoke in the home', 'Smoke exposure worsens chest illness — advise a smoke-free home.'], ['during the rainy season', 'Seasonal viruses peak — watch for dehydration from poor feeding.']],
  infect: [['after sleeping without a treated mosquito net', 'Teach consistent use of insecticide-treated nets.'], ['after a sibling was unwell with fever', 'Ask about others at home; check immunisations.'], ['after a visit to relatives in a rural village', 'Travel and exposure history guide the tests.'], ['during the rainy season', 'Malaria and diarrhoea peak in the rains — prevention advice.']],
  gi: [['after drinking untreated water', 'Teach safe water: boil or treat drinking water.'], ['after an outbreak of diarrhoea at nursery', 'Isolate and keep hands clean to stop spread.'], ['during weaning onto solid foods', 'Food hygiene and safe weaning advice for the parent.'], ['after a sibling had diarrhoea and vomiting', 'Family outbreak — handwashing and ORS teaching.']],
  neuro: [['on the first day of a feverish cold', 'Most febrile seizures happen as the temperature rises — reassure and teach.'], ['during an ear infection', 'Treat the cause of the fever; check the ears.'], ['after a high fever overnight', 'Antipyretics make the child comfortable but do not prevent seizures.']],
  default: [['after being unwell for two days', 'Ask how much the child has drunk and how many wet nappies.'], ['after a sibling was unwell', 'Ask about others at home.'], ['during the rainy season', 'Seasonal illness — prevention advice for the family.']],
};
// a few conditions need their own precipitants
const TRIG_ID = {
  stemi: [['while climbing stairs carrying shopping', 'Exertional onset; note the time pain started — door-to-balloon time matters.'], ['at rest in the early morning', 'Record the time of onset precisely.'], ['during an argument at work', 'Emotional stress can trigger a heart attack.'], ['after shovelling heavy loads in the heat', 'Record the time of onset; check for dehydration.']],
  af: [['after a weekend of heavy drinking', 'Alcohol is a common trigger — advise and screen for harmful drinking.'], ['during a chest infection', 'Treat the infection; rate often settles as it improves.'], ['after several strong coffees and little sleep', 'Check thyroid function and electrolytes.']],
  sepsis: [['five days after bowel surgery', 'Look for the source: wound, anastomotic leak, chest, urine and lines.'], ['from an infected central line', 'Take cultures from the line and a vein; consider removing the line.'], ['with a post-operative chest infection', 'Encourage deep breathing and early mobility.'], ['from a wound infection', 'Inspect and swab the wound; mark spreading redness.']],
  urosepsis: [['after a urinary catheter change', 'Catheter care and the need for the catheter reviewed daily.'], ['with a kidney stone blocking the ureter', 'An obstructed infected kidney needs urgent drainage — escalate.'], ['after ignoring bladder symptoms for a week', 'Teach early recognition of urine infection.'], ['after an untreated bladder infection', 'Send urine for culture before antibiotics.']],
  cellulitis: [['from cracked skin between the toes (athlete’s foot)', 'Treat the athlete’s foot too, or the cellulitis comes back.'], ['after an insect bite on the leg', 'Mark the edge of the redness to track spread.'], ['from a small cut while gardening', 'Check tetanus status and wound care.'], ['with long-standing leg swelling', 'Elevate the leg; swelling slows healing.']],
  meningitis: [['while living in student halls', 'Close contacts may need antibiotic prophylaxis — inform public health.'], ['after a recent ear infection', 'Spread from the ear — imaging may be needed.'], ['after a friend was treated for meningitis', 'Contact tracing and prophylaxis.'], ['after taking leftover antibiotics at home', 'Partial treatment can change the CSF picture.']],
  tbi: [['riding a motorcycle without a helmet', 'Hourly neuro observations; a falling GCS needs immediate escalation.'], ['after drinking alcohol before riding', 'Alcohol does not explain a falling GCS — always look for a bleed.'], ['on a wet road at night', 'Check for other injuries (secondary survey).']],
  burns: [['in a house fire started by a candle', 'Check for smoke inhalation and carbon monoxide.'], ['in a house fire started by an electrical fault', 'Check for electrical injury and an ECG.'], ['in a house fire started by a cooking-gas leak', 'Check for inhalation injury: hoarseness, soot, singed nasal hair.']],
  stroke: [['while gardening', 'Record the exact time of onset — treatment depends on it.'], ['on waking (last seen well at bedtime)', 'Onset is the time last seen well, not the time found.'], ['while at work', 'Time of onset matters — record it precisely.'], ['after missing blood-pressure tablets for weeks', 'Restart secondary prevention and support adherence.']],
  gbs: [['two weeks after a diarrhoeal illness', 'Check forced vital capacity regularly — breathing can fail.'], ['three weeks after a chest infection', 'Watch swallowing and breathing; escalate a falling FVC.'], ['after a recent viral illness', 'Autonomic instability: watch pulse and BP closely.']],
  hipfx: [['at night on the way to the toilet', 'Night-time falls: lighting, toileting plan and sedative review.'], ['on a wet bathroom floor', 'Home hazards check before discharge.'], ['after a new sleeping tablet was started', 'Review sedatives — a common cause of falls.']],
  anaphylaxis: [['right after a first dose of IV antibiotic', 'Record the allergy and inform pharmacy.'], ['right after an IV contrast injection', 'Report the reaction to radiology and record it.'], ['right after an injection of a pain-killer', 'Record the drug clearly in the allergy record.']],
  paracetamolod: [['after a relationship break-up', 'Ask directly about suicidal thoughts and plans.'], ['after losing their job', 'Involve the liaison psychiatry team before discharge.'], ['after an argument at home', 'Assess safety at home.'], ['after months of low mood', 'Depression needs treatment as well as the overdose.']],
  opioidod: [['after a period of abstinence (lower tolerance)', 'Lost tolerance is a major overdose risk — teach and offer naloxone.'], ['after using a new, stronger supply', 'Naloxone wears off before many opioids — observe for re-sedation.'], ['after mixing with alcohol and benzodiazepines', 'Mixed sedatives deepen respiratory depression.'], ['shortly after release from prison', 'Link to drug services and offer take-home naloxone.']],
  etoh: [['two days after stopping drinking suddenly', 'Withdrawal peaks at 24–72 h; seizures and delirium tremens risk.'], ['after a hospital stay stopped their drinking', 'Plan for withdrawal on admission for anyone who drinks heavily.'], ['after running out of money for alcohol', 'Offer alcohol services and social support.']],
  hyperk_ckd: [['after missing two dialysis sessions', 'Continuous ECG; urgent dialysis plan.'], ['after eating high-potassium foods over a weekend', 'Dietitian advice on potassium.'], ['after starting a new blood-pressure tablet', 'Review ACE inhibitors and potassium-sparing drugs.']],
  aki: [['after diarrhoea while still taking blood-pressure tablets', 'Sick-day rules: pause ACE inhibitors, diuretics and metformin when unwell.'], ['during a hot spell with little to drink', 'Fluid balance and daily weight.'], ['after taking ibuprofen for joint pain', 'Avoid NSAIDs — they harm the kidneys.'], ['after diarrhoea and herbal remedies', 'Ask about herbal products.']],
  pe: [['ten days after orthopaedic surgery', 'Check VTE prophylaxis was given and continued.'], ['after stopping blood thinners early after surgery', 'Teach why the full course matters.'], ['during reduced mobility after surgery', 'Early mobility prevents clots.']],
  dvt: [['a week after knee arthroscopy', 'Measure calf circumference; teach PE warning signs.'], ['after a long drive home from hospital', 'Movement and fluids on long journeys.'], ['after not wearing compression stockings', 'Stocking fitting and use taught again.']],
  ugib: [['after several days of NSAID use for arthritis', 'Stop NSAIDs; give a proton pump inhibitor as prescribed.'], ['after a heavy alcohol binge', 'Think of varices and Mallory–Weiss tears.'], ['while taking aspirin and an SSRI', 'This combination raises bleeding risk — review.'], ['after a stressful week with little food', 'Ask about indigestion and stomach ulcer symptoms.']],
  pancreatitis: [['after a heavy alcohol binge', 'Alcohol withdrawal may follow — monitor.'], ['after a fatty meal (gallstones)', 'Gallstones may need removal before discharge.'], ['after starting a new medicine', 'Some medicines cause pancreatitis — review the list.']],
  appendicitis: [['over the past 24 hours', 'Nil by mouth until the surgical plan is clear.'], ['after a day off food', 'Watch for perforation: sudden widespread pain and rigidity.'], ['while away from home', 'Contact family; plan for surgery.']],
  sbo: [['years after abdominal surgery (adhesions)', 'NG tube on free drainage; strict fluid balance.'], ['with a hernia that would not go back in', 'An irreducible hernia needs urgent surgical review.'], ['after several days of constipation', 'Watch for perforation and strangulation.']],
  cirrhosis: [['after a chest infection', 'Infection triggers encephalopathy — cultures and antibiotics.'], ['after four days of constipation', 'Lactulose to 2–3 soft stools a day.'], ['after a small gastrointestinal bleed', 'Blood in the gut raises ammonia — look for bleeding.'], ['after starting a sleeping tablet', 'Sedatives worsen encephalopathy — avoid them.']],
  thyroidstorm: [['after stopping antithyroid tablets', 'Restart and support adherence.'], ['during a chest infection', 'Infection is a common trigger — treat it.'], ['after recent surgery', 'Stress of surgery can trigger a storm.']],
  hypoglycaemia: [['after eating less than usual', 'Match medicines to intake; check glucose often.'], ['with worsening kidney function (gliclazide building up)', 'Long-acting sulfonylureas cause prolonged hypos — monitor for 24 h.'], ['after a dose increase of gliclazide', 'Review the dose with the diabetes team.'], ['during a stomach upset with poor eating', 'Teach sick-day rules.']],
  dfu: [['after walking barefoot at home', 'Never walk barefoot with neuropathy — daily foot checks.'], ['from new shoes that rubbed', 'Footwear advice and podiatry.'], ['after missing podiatry appointments', 'Link back into the foot-protection service.']],
  ectopic: [['about seven weeks after the last period', 'Any woman of childbearing age with abdominal pain needs a pregnancy test.'], ['after a past pelvic infection', 'Previous pelvic infection damages the tubes — a known risk factor.'], ['during fertility treatment', 'Assisted conception raises the risk of ectopic pregnancy.'], ['after a previous ectopic pregnancy', 'A previous ectopic is the strongest risk factor — early scans next time.']],
  gdm: [['at the routine glucose tolerance test at 26 weeks', 'Teach capillary glucose testing and targets.'], ['after a large baby in a previous pregnancy', 'A previous big baby is a risk factor — screening was right.'], ['with a family history of diabetes', 'Family history raises risk — lifelong screening after birth.'], ['with a BMI above 30', 'Healthy eating and activity advice; dietitian referral.']],
};
const TRIG_NEWBORN = [['on day 3 while breastfeeding was being established', 'Support feeding — frequent feeds help clear bilirubin and prevent low glucose.'], ['after a long labour with a vacuum delivery', 'Bruising (cephalhaematoma) adds to jaundice — check the scalp.'], ['after going home early from the birth unit', 'Teach the parent the warning signs to come back for.'], ['with sleepy, infrequent feeds since day 2', 'Count feeds, wet and dirty nappies; weigh the baby.']];
// backgrounds that make no sense for a condition (it would be the same illness twice)
const SKIP_BG = {
  stemi: ['type 2 diabetes', 'hypertension'], stroke: ['hypertension', 'atrial fibrillation on an anticoagulant'], cirrhosis: ['harmful alcohol use'], htn_emerg: ['hypertension'],
  hipfx: ['atrial fibrillation on an anticoagulant'], sepsis: ['hypertension'], dfu: ['type 2 diabetes'], cellulitis: ['type 2 diabetes'], thyroidstorm: ['hypothyroidism'],
  bronchiolitis: ['born preterm (32 weeks)'],
  pph: ['first pregnancy', 'third pregnancy'], preeclampsia: ['first pregnancy', 'third pregnancy', 'previous caesarean section'],
  dka: ['type 2 diabetes'], hypoglycaemia: ['type 2 diabetes', 'chronic kidney disease (stage 3)'], gdm: ['twin pregnancy', 'first pregnancy'], hivpcp: ['HIV on treatment'], etoh: ['harmful alcohol use', 'epilepsy'],
  copd: ['COPD'], adhf: ['heart failure', 'hypertension'], af: ['atrial fibrillation on an anticoagulant', 'hypertension', 'type 2 diabetes'], hyperk_ckd: ['chronic kidney disease (stage 3)'], aki: ['chronic kidney disease (stage 3)', 'hypertension'],
  ectopic: ['twin pregnancy', 'previous caesarean section'], mdd_si: ['depression'], paracetamolod: ['depression'], asthma: ['asthma'], sickle: ['sickle cell disease'], sam: ['underweight for age'],
};

// backgrounds: [label, story, long-term medicines, extra days in hospital, watch-out]
const BG = {
  adult: [
    ['no significant background', 'No other long-term conditions.', [], 0, null],
    ['type 2 diabetes', 'Has type 2 diabetes on tablets.', ['Metformin', 'Gliclazide'], 1, 'Diabetes: capillary glucose before meals and at bedtime; illness and steroids raise it.'],
    ['chronic kidney disease (stage 3)', 'Has chronic kidney disease, stage 3.', ['Amlodipine', 'Calcium carbonate'], 1, 'Kidney disease: renal doses, avoid NSAIDs and nephrotoxins, watch potassium.'],
    ['heart failure', 'Has heart failure with reduced ejection fraction.', ['Furosemide', 'Bisoprolol', 'Ramipril'], 1, 'Heart failure: daily weight, fluid balance and careful IV fluids.'],
    ['COPD', 'Has COPD and still uses inhalers daily.', ['Tiotropium', 'Salbutamol'], 1, 'COPD: oxygen target 88–92% unless told otherwise.'],
    ['atrial fibrillation on an anticoagulant', 'Has atrial fibrillation and takes an anticoagulant.', ['Apixaban', 'Bisoprolol'], 0, 'Anticoagulated: bleeding risk — check before procedures and after falls.'],
    ['frailty with dementia', 'Lives with dementia and moderate frailty.', ['Donepezil'], 2, 'Dementia: high delirium and falls risk — orientate, involve family, avoid sedatives.'],
    ['hypertension', 'Has high blood pressure.', ['Amlodipine'], 0, 'Hypertension: compare today’s BP with the usual reading.'],
    ['harmful alcohol use', 'Drinks heavily most days.', ['Thiamine'], 1, 'Alcohol: withdrawal 6–72 h after the last drink — use a withdrawal score; give thiamine.'],
    ['obesity (BMI 38)', 'Lives with obesity (BMI 38).', [], 1, 'Obesity: VTE and pressure-injury risk; check cuff size and manual-handling plan.'],
    ['HIV on treatment', 'Lives with HIV and takes daily antiretrovirals.', ['Tenofovir/lamivudine/dolutegravir (TLD)'], 0, 'HIV: never miss antiretroviral doses; check interactions.'],
    ['epilepsy', 'Has epilepsy, well controlled.', ['Levetiracetam'], 0, 'Epilepsy: give antiseizure medicines on time; seizure precautions.'],
    ['hypothyroidism', 'Has an underactive thyroid.', ['Levothyroxine'], 0, 'Levothyroxine: give on an empty stomach, apart from iron and calcium.'],
    ['depression', 'Has depression treated by the GP.', ['Sertraline'], 0, 'Mood: ask how they are feeling; SSRIs raise bleeding risk with anticoagulants and NSAIDs.'],
  ],
  child: [
    ['no significant background', 'No other health problems; immunisations up to date.', [], 0, null],
    ['asthma', 'Has asthma with a reliever inhaler.', ['Salbutamol'], 0, 'Asthma: check inhaler and spacer technique with the parent.'],
    ['sickle cell disease', 'Has sickle cell disease.', ['Folic acid'], 1, 'Sickle cell: fever and pain need prompt review; keep warm and hydrated.'],
    ['born preterm (32 weeks)', 'Was born at 32 weeks.', [], 1, 'Ex-preterm: lower reserve — escalate early when breathing or feeding worsens.'],
    ['underweight for age', 'Weight has been below the 2nd centile.', ['Ferrous sulfate'], 1, 'Underweight: weigh daily, involve the dietitian, watch refeeding.'],
    ['epilepsy', 'Has epilepsy on daily medicine.', ['Levetiracetam'], 0, 'Epilepsy: seizure plan and rescue medicine at the bedside.'],
    ['eczema', 'Has eczema.', ['Emollient (paraffin-based)'], 0, 'Eczema: broken skin is an infection route — emollients and skin checks.'],
  ],
  newborn: [
    ['term baby', 'Born at term by normal delivery.', [], 0, null],
    ['late preterm (35 weeks)', 'Born at 35 weeks.', [], 1, 'Late preterm: feeding, temperature and glucose need closer watching.'],
    ['small for gestational age', 'Birth weight below the 10th centile.', [], 1, 'Small baby: risk of low glucose and low temperature.'],
    ['mother with diabetes', 'Mother has diabetes in pregnancy.', [], 0, 'Infant of a diabetic mother: early glucose checks and feeds.'],
  ],
  maternity: [
    ['first pregnancy', 'First pregnancy (primigravida).', [], 0, null],
    ['third pregnancy', 'Has two children (para 2).', [], 0, 'Multiparous: labour can be quick — be ready.'],
    ['previous caesarean section', 'Had a caesarean section before.', [], 1, 'Previous caesarean: watch for scar pain and abnormal bleeding.'],
    ['twin pregnancy', 'Expecting twins.', ['Folic acid'], 1, 'Twins: higher risk of anaemia, pre-eclampsia and bleeding after birth.'],
    ['anaemia in pregnancy', 'Has anaemia in pregnancy.', ['Ferrous sulfate', 'Folic acid'], 0, 'Anaemia: less reserve for blood loss — group and save, monitor closely.'],
    ['aged over 40', 'Is over 40 in this pregnancy.', [], 0, 'Older mother: higher risk of hypertension, diabetes and clots.'],
    ['sickle cell trait', 'Has sickle cell trait.', ['Folic acid'], 0, 'Haemoglobinopathy: check the partner’s status and newborn screening.'],
  ],
};

// circumstances: [story, extra days, watch-out]
const SOCIAL = {
  adult: [['Lives with family who visit daily.', 0, null], ['Lives alone on the second floor without a lift.', 1, 'Lives alone: start discharge planning early — home help and an OT assessment.'], ['Is the main carer for a disabled spouse.', 1, 'Carer at home: arrange cover for the person they look after.'], ['Speaks limited English; a professional interpreter is needed.', 0, 'Use a professional interpreter, not family, for consent and teaching.'], ['Works night shifts as a security guard.', 0, 'Shift work: plan medicine times around sleep.'], ['Has no fixed address at present.', 1, 'Homeless: involve social work early; secure follow-up and medicines.'], ['Is very anxious about being in hospital.', 0, 'Anxiety: explain each step; anxiety can raise HR and RR.'], ['Declines blood products for religious reasons.', 0, 'Declines blood: document wishes clearly; plan to reduce blood loss.']],
  child: [['Both parents are at the bedside.', 0, null], ['Single parent with two siblings at home.', 0, 'Single parent: help plan childcare so they can stay.'], ['The parent speaks limited English; an interpreter is needed.', 0, 'Use a professional interpreter for history and teaching.'], ['The parent is very anxious after a previous admission.', 0, 'Explain each step; involve the parent in care.'], ['Lives far from hospital with limited transport.', 1, 'Distance: plan follow-up and safety-netting before discharge.'], ['The health visitor is already involved with the family.', 0, 'Share information with the health visitor; follow safeguarding policy.']],
  maternity: [['Partner is present and supportive.', 0, null], ['Came alone; partner works away.', 0, 'Alone: offer a birth companion and extra support.'], ['Speaks limited English; an interpreter is needed.', 0, 'Use a professional interpreter for consent.'], ['Declines blood products for religious reasons.', 0, 'Declines blood: document an advance decision; plan active management of bleeding.'], ['Lives far from hospital with limited transport.', 0, 'Distance: plan transport and safety-netting.'], ['Has a history of depression.', 0, 'Mental health: screen for postnatal mood changes.']],
};

const SEV = ['mild', 'moderate', 'severe'];
function groupOf(c, age) {
  if (age <= 0.1 || c.id === 'neojaundice') return 'newborn';
  if (c.unit === 'maternity' || (c.sys === 'repro' && age >= 14)) return 'maternity';
  return age < 16 ? 'child' : 'adult';
}
const socialGroup = (g) => (g === 'newborn' || g === 'child' ? 'child' : g === 'maternity' ? 'maternity' : 'adult');
function trigsOf(c, g, age, female) {
  const list = TRIG_ID[c.id] ? TRIG_ID[c.id] : g === 'newborn' ? TRIG_NEWBORN : g === 'child' && age < 12 ? (TRIG_CHILD[c.sys] || TRIG_CHILD.default) : (TRIG[c.sys] || TRIG.default);
  return list.filter((t) => !/pregnan/.test(t[0]) || (female && age >= 16));
}
function bgsOf(c, g, age) {
  const skip = SKIP_BG[c.id] || [];
  return BG[g].filter((b) => !skip.includes(b[0]) && !(age < 1 && /asthma|epilepsy/.test(b[0])));
}

/** A ward scenario for this condition and patient. */
export function scenarioFor(c, r, age, female) {
  const g = groupOf(c, age); const trigs = trigsOf(c, g, age, female); const bgs = bgsOf(c, g, age); const soc = SOCIAL[socialGroup(g)];
  const ti = Math.floor(r() * trigs.length);
  const bi = r() < 0.3 ? 0 : Math.floor(r() * bgs.length); // about a third have nothing else going on
  const si = r() < 0.35 ? 0 : Math.floor(r() * soc.length);
  const [trig, trigTip] = trigs[ti];
  const hasPmh = c.pmh && !/^(nil|none|unknown|immunisations|uncomplicated|term)/i.test(c.pmh.trim()); const [bgLabel, bgStory, meds, bgDays, bgWatch] = bgs[bi]; const [socStory, socDays, socWatch] = soc[si];
  return {
    id: `${c.id}-${g}-${ti}-${bi}-${si}`, group: g, trig, bg: bgLabel,
    story: `This began ${trig}. ${hasPmh && bi ? bgStory.replace(/^(Has|Lives with|Drinks|Is) /, (m) => 'Also ' + m.toLowerCase()) : bgStory} ${socStory}`,
    meds: meds.slice(), extraDays: bgDays + socDays,
    watch: [trigTip, bgWatch, socWatch].filter(Boolean),
  };
}

/** How many distinct ward scenarios the game can produce: every combination
 *  of severity × precipitant × background × circumstances that a patient of
 *  this condition (at any age and either sex it allows) can be given. */
export function scenarioCount(conditions) {
  let n = 0; const memo = new Map();
  for (const c of conditions) {
    // conditions with no scenario lists of their own share their system's, so count each shape once
    const shape = TRIG_ID[c.id] || SKIP_BG[c.id] || c.id === 'neojaundice' ? null : `${c.sys}|${c.unit}|${c.age}|${c.sex}`;
    if (shape && memo.has(shape)) { n += memo.get(shape); continue; }
    const seen = new Set();
    // the lists only change at these ages, so checking them covers every age
    const ages = c.age[1] <= 0 ? [0] : c.age[1] <= 1 ? [0.5] : [...new Set([c.age[0], c.age[1], 11, 12, 13, 14, 15, 16])].filter((a) => a >= c.age[0] && a <= c.age[1]);
    for (const age of ages) for (const female of [true, false]) {
      if ((c.sex === 'F' && !female) || (c.sex === 'M' && female)) continue;
      const g = groupOf(c, age);
      for (const t of trigsOf(c, g, age, female)) for (const b of bgsOf(c, g, age)) for (const so of SOCIAL[socialGroup(g)]) seen.add(`${t[0]}|${b[0]}|${so[0]}`);
    }
    n += seen.size * SEV.length; if (shape) memo.set(shape, seen.size * SEV.length);
  }
  return n;
}
