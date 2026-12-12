// Specialty generators: mental health (therapeutic communication, defence
// mechanisms, risk), maternal & newborn (labour, fetal heart patterns,
// postpartum, newborn), paediatrics (age-based norms, growth & development,
// emergencies). Original items in international licensure / board styles.
import { rngFor, shuffle, pick, sba, sata, clampD } from './common.js';

const MH = 'Mental Health', MAT = 'Maternal & Newborn', PED = 'Paediatrics', ED = 'Patient Education';
const meta = (cat, sub, d, style = 'licensure') => ({ cat, sub, d: clampD(d), style });

// ---------------------------------------------------------- mental health
// [patient statement, therapeutic response, specific non-therapeutic responses (optional)]
const TC = [
  ['"I don’t think I’ll ever get better."', 'You’re feeling hopeless about your recovery. Tell me more about that.'],
  ['"My husband never visits. He doesn’t care about me."', 'It sounds like you feel alone. What has it been like without his visits?'],
  ['"I’m scared about my operation tomorrow."', 'You’re feeling frightened. What worries you most about tomorrow?'],
  ['"There’s no point in living any more."', 'Are you thinking about killing yourself?'],
  ['"The voices are telling me the staff want to poison me."', 'I don’t hear the voices, but I can see they are frightening you. You are safe here.'],
  ['"I can’t stop crying since my baby was born."', 'You’ve been crying a lot since the birth. How have you been sleeping and coping each day?'],
  ['"I’m fine. I don’t need to be here."', 'You feel you don’t need to be in hospital. What led to you coming in?'],
  ['"I was just diagnosed with cancer. Why me?"', 'This news must be overwhelming. I’m here to listen.'],
  ['"Nobody understands what I’m going through."', 'Help me understand what you are going through.'],
  ['"I drink a bit to calm my nerves, but it’s not a problem."', 'Tell me about a typical day’s drinking and how it affects your nerves.'],
  ['"I’m a burden to my family."', 'What makes you feel you are a burden?'],
  ['"I keep washing my hands until they bleed; I can’t help it."', 'It sounds exhausting. Let’s talk about what happens before you feel the urge to wash.'],
  ['"Should I sign the consent form? What would you do?"', 'What are your thoughts about the choices the doctor explained?'],
  ['"My son died last month and I still set a place for him at dinner."', 'You’re still feeling his absence very strongly. Tell me about him.'],
];
const NT = [
  ['Don’t worry, everything will be fine.', 'False reassurance dismisses the person’s feelings.'],
  ['Why do you feel that way?', '"Why" questions feel judgemental and put people on the defensive.'],
  ['You should try to think more positively.', 'Giving advice/approval shifts responsibility and blocks exploration.'],
  ['Let’s talk about something more cheerful.', 'Changing the subject avoids the person’s concern.'],
  ['Everyone feels like that sometimes.', 'Minimising/generalising dismisses the individual’s experience.'],
  ['I know exactly how you feel.', 'Claiming to know someone’s feelings is presumptuous and blocks disclosure.'],
  ['You shouldn’t say things like that.', 'Disapproval/judgement shuts the conversation down.'],
];
const DEFENCE = [
  ['A student who failed an exam says the questions were unfair and the teacher hates them', 'Projection', 'attributing one’s own unacceptable feelings or faults to others'],
  ['A patient newly diagnosed with diabetes keeps eating cake, saying "I don’t really have diabetes"', 'Denial', 'refusing to acknowledge a painful reality'],
  ['A man angry with his manager goes home and shouts at his dog', 'Displacement', 'redirecting feelings to a safer target'],
  ['A patient explains that they missed medication because "the tablets were probably out of date anyway"', 'Rationalisation', 'creating logical-sounding excuses for behaviour'],
  ['An adult in hospital begins sucking their thumb and asking to be fed', 'Regression', 'returning to behaviour from an earlier developmental stage'],
  ['A person with aggressive urges becomes a successful boxer', 'Sublimation', 'channelling unacceptable impulses into socially acceptable activity'],
  ['A person who dislikes a colleague is excessively friendly and complimentary to them', 'Reaction formation', 'behaving in the opposite way to one’s true feelings'],
  ['A survivor of an assault cannot recall the event at all', 'Repression', 'unconsciously blocking painful memories'],
  ['A short young man becomes an outstanding chess champion after being rejected from basketball', 'Compensation', 'overachieving in one area to offset a perceived weakness'],
  ['A patient recently told about their poor prognosis talks only about lab values and drug mechanisms', 'Intellectualisation', 'using reasoning to avoid emotional distress'],
];
const MHFACTS = [
  ['Which finding most suggests delirium rather than dementia?', 'Acute onset with fluctuating attention over hours', ['Gradual decline over years', 'Stable level of consciousness', 'Long-standing memory loss only'], 'Delirium: acute, fluctuating, impaired attention/consciousness — usually reversible with a cause (infection, drugs, retention, hypoxia). Dementia: chronic, progressive.', 2],
  ['Which is a NEGATIVE symptom of schizophrenia?', 'Flat affect and lack of motivation (avolition)', ['Auditory hallucinations', 'Persecutory delusions', 'Disorganised speech'], 'Negative symptoms are deficits: alogia, avolition, anhedonia, flat affect, asociality. Positive symptoms are additions (hallucinations, delusions).', 2],
  ['A patient with severe depression suddenly appears calm and gives away possessions. What is the priority?', 'Assess immediately for suicidal intent and increase observation', ['Document improvement in mood', 'Plan discharge', 'Encourage visits from friends only'], 'Sudden calm and giving away belongings can signal a decision to die by suicide. Ask directly, ensure safety and escalate.', 3],
  ['Which nursing approach is best for a patient in an acute manic phase?', 'Provide a low-stimulus environment, simple clear communication and finger foods', ['Encourage competitive group games', 'Long detailed discussions about behaviour', 'Allow unlimited visitors'], 'Reduce stimulation, set calm limits, provide high-calorie portable food and fluids, and protect from exhaustion and impulsive harm.', 2],
  ['A patient with anorexia nervosa starts refeeding. Which electrolyte must be monitored closely?', 'Phosphate (with potassium and magnesium)', ['Sodium only', 'Calcium only', 'Chloride only'], 'Refeeding syndrome causes hypophosphataemia, hypokalaemia and hypomagnesaemia, risking arrhythmias and heart failure — start feeding slowly with monitoring.', 3],
  ['What is the priority nursing intervention for a person experiencing a panic attack?', 'Stay with the person, speak calmly and guide slow breathing', ['Leave them alone to calm down', 'Teach detailed cognitive therapy techniques now', 'Ask them why they are panicking'], 'During acute panic, learning is impaired; provide safety, presence and simple directions. Teaching comes later.', 1],
  ['Which statement about asking directly about suicide is correct?', 'Asking directly does not increase risk and is an essential part of assessment', ['It plants the idea in the person’s mind', 'It should only be done by psychiatrists', 'It should be avoided in young people'], 'Direct questions (thoughts, plan, means, intent, protective factors) are safe and necessary.', 1],
  ['A patient in alcohol withdrawal 48 hours after the last drink becomes confused, tremulous and sees insects on the wall. What is happening?', 'Delirium tremens — a medical emergency', ['Normal hangover', 'Early mild withdrawal only', 'An allergic reaction to food'], 'Delirium tremens typically appears 48–96 h after the last drink with confusion, hallucinations, autonomic instability and seizures risk. Benzodiazepines, thiamine, fluids, close monitoring.', 3],
  ['Before giving glucose to a malnourished patient with alcohol dependence, what should be given?', 'Thiamine (parenteral)', ['Vitamin K', 'Folic acid only', 'Potassium chloride bolus'], 'Thiamine first protects against precipitating Wernicke encephalopathy (confusion, ataxia, ophthalmoplegia).', 3],
  ['Which is the most important element of a safe environment for a patient at high suicide risk?', 'Removal of ligature points and means of self-harm, with an appropriate observation level', ['A single room far from the nurses’ station', 'Allowing personal belts and cords for comfort', 'Hourly checks only'], 'Environmental safety and observation level matched to risk are core.', 2],
  ['A patient on an antipsychotic develops high fever, rigidity, confusion and a very high creatine kinase. What is suspected?', 'Neuroleptic malignant syndrome', ['Serotonin syndrome', 'Tardive dyskinesia', 'Akathisia'], 'NMS: hyperthermia, lead-pipe rigidity, altered mental state, autonomic instability, high CK. Stop the antipsychotic, cool, supportive care, escalate.', 4],
  ['Which feature helps distinguish serotonin syndrome from neuroleptic malignant syndrome?', 'Hyperreflexia and clonus with rapid onset after a serotonergic drug change', ['Lead-pipe rigidity developing over days', 'Bradycardia', 'Low temperature'], 'Serotonin syndrome develops within hours with clonus, hyperreflexia, agitation, diarrhoea; NMS develops over days with bradykinesia and rigidity.', 4],
];
function mental(out) {
  TC.forEach(([s, good], i) => {
    const r = rngFor('tc' + i);
    const bad = shuffle(r, NT).slice(0, 3);
    out.push(sba(`mh-tc${i}`, meta(MH, 'Therapeutic communication', 1 + (i % 4), i % 2 ? 'board' : 'licensure'), `A patient says: ${s} Which response by the nurse is MOST therapeutic?`, { t: good, why: 'Therapeutic: reflects feelings, invites exploration, stays with the person (or asks directly about safety).' }, bad.map(([t, w]) => ({ t, why: w })),
      `Best: "${good}" It acknowledges feelings and opens discussion. Avoid false reassurance, "why" questions, advice, changing the subject and minimising.`));
  });
  NT.forEach(([t, w], i) => {
    const r = rngFor('nt' + i);
    out.push(sba(`mh-nt${i}`, meta(MH, 'Therapeutic communication', 2), `A nurse replies to a distressed patient: "${t}" What is the main problem with this response?`, w, shuffle(r, NT.filter((x) => x[1] !== w).map((x) => x[1])).slice(0, 3), w));
  });
  DEFENCE.forEach(([sc, mech, def], i) => {
    const r = rngFor('def' + i);
    out.push(sba(`mh-def${i}`, meta(MH, 'Defence mechanisms', 2 + (i % 3)), `${sc}. Which defence mechanism is this?`, mech, shuffle(r, DEFENCE.map((x) => x[1]).filter((x) => x !== mech)).slice(0, 3), `${mech}: ${def}.`));
  });
  MHFACTS.forEach(([stem, c, d, rat, lvl], i) => out.push(sba(`mh-f${i}`, meta(MH, 'Mental health nursing', lvl), stem, c, d, rat)));
}

// ------------------------------------------------------- maternal & newborn
const CTG = [
  ['early decelerations that mirror the contractions', 'Head compression', 'Usually benign — continue monitoring'],
  ['late decelerations that begin after the peak of each contraction', 'Uteroplacental insufficiency', 'Left lateral position, stop oxytocin, IV fluids, oxygen per policy, urgent obstetric review'],
  ['variable, abrupt V-shaped decelerations unrelated to contractions', 'Umbilical cord compression', 'Change maternal position; if severe or persistent, urgent review (check for cord prolapse)'],
  ['a fetal heart baseline of 175 bpm for 20 minutes', 'Fetal tachycardia (e.g., maternal fever, infection, hypoxia)', 'Check maternal temperature and pulse, look for infection, escalate'],
  ['a fetal heart baseline of 95 bpm for 10 minutes', 'Fetal bradycardia', 'Reposition, check maternal pulse, emergency obstetric review — prepare for expedited birth'],
  ['a sinusoidal pattern', 'Severe fetal anaemia or hypoxia', 'Immediate obstetric emergency review'],
];
const LOCHIA = [['Days 1–3', 'Lochia rubra (red)'], ['Days 4–10', 'Lochia serosa (pink-brown)'], ['Day 10 to about 6 weeks', 'Lochia alba (yellow-white)']];
const LABOUR = [
  ['Regular painful contractions with progressive cervical change from 4 cm', 'First stage — active phase'],
  ['Full cervical dilatation until the baby is born', 'Second stage'],
  ['From the birth of the baby until delivery of the placenta and membranes', 'Third stage'],
  ['The first 1–4 hours after delivery of the placenta', 'Fourth stage (immediate recovery)'],
];
const MATFACTS = [
  ['What is the normal baseline fetal heart rate at term?', '110–160 beats per minute', ['60–100 beats per minute', '160–200 beats per minute', '80–120 beats per minute'], 'Normal baseline 110–160 bpm with variability of 5–25 bpm.', 1],
  ['At about 20 weeks’ gestation, where is the uterine fundus normally palpated?', 'At the level of the umbilicus', ['Just above the symphysis pubis', 'At the xiphisternum', 'Halfway between umbilicus and symphysis'], 'Fundus: 12 weeks just above symphysis, 20 weeks at the umbilicus, 36 weeks near the xiphisternum.', 1],
  ['Immediately after birth, the fundus should be:', 'Firm, midline and around the level of the umbilicus', ['Soft and boggy', 'Deviated to the left side', 'Not palpable'], 'A firm, central fundus indicates good contraction. Deviation suggests a full bladder; a boggy uterus suggests atony.', 1],
  ['The uterus is boggy and displaced to the right. What is the FIRST action?', 'Massage the fundus and help the woman empty her bladder', ['Give a sedative', 'Apply ice to the perineum only', 'Document and recheck in 4 hours'], 'Fundal massage stimulates contraction; a full bladder displaces the uterus and impairs contraction. Escalate if bleeding continues (uterotonics).', 2],
  ['A woman receiving magnesium sulfate has respiratory rate 10/min and absent knee reflexes. What should the nurse do?', 'Stop the infusion and prepare calcium gluconate', ['Increase the rate', 'Give a sedative', 'Recheck in 1 hour'], 'Magnesium toxicity: loss of reflexes (~>3.5 mmol/L), respiratory depression (~>5 mmol/L). Stop infusion, call for help, calcium gluconate 10% 10 mL IV.', 3],
  ['The umbilical cord is visible at the vulva after membranes rupture. What is the FIRST action?', 'Call for help and relieve pressure on the cord by elevating the presenting part', ['Push the cord back into the uterus', 'Ask the woman to push', 'Clamp and cut the cord'], 'Cord prolapse: call for emergency help, manually elevate the presenting part or fill the bladder, knee–chest position, keep the cord moist and avoid handling, prepare for urgent birth.', 3],
  ['When is jaundice in a newborn considered pathological until proven otherwise?', 'When it appears in the first 24 hours of life', ['When it appears on day 3', 'When it fades by day 10', 'When it is mild in a breastfed baby'], 'Jaundice < 24 hours (e.g., haemolysis) needs urgent bilirubin measurement. Physiological jaundice appears after 24 hours.', 2],
  ['Why is vitamin K given to newborns?', 'To prevent vitamin K deficiency bleeding', ['To prevent jaundice', 'To boost immunity', 'To prevent hypoglycaemia'], 'Newborns have low vitamin K stores and sterile guts; prophylaxis prevents haemorrhagic disease.', 1],
  ['A term newborn of a mother with diabetes is jittery at 2 hours. What should the nurse check first?', 'Blood glucose', ['Bilirubin', 'Hearing', 'Weight'], 'Infants of diabetic mothers are at risk of hypoglycaemia due to fetal hyperinsulinism. Check glucose and feed/treat per protocol.', 2],
  ['Which sign in a woman 2 days after birth needs urgent escalation?', 'Unilateral calf pain and swelling', ['Afterpains during breastfeeding', 'Lochia rubra on day 2', 'Breast fullness on day 3'], 'Unilateral calf pain/swelling suggests DVT — the postpartum period is high risk for venous thromboembolism.', 2],
  ['What is the leading cause of postpartum haemorrhage?', 'Uterine atony (tone)', ['Retained urine', 'Perineal oedema', 'Breastfeeding'], 'The "4 Ts": Tone (most common), Trauma, Tissue (retained placenta), Thrombin (coagulopathy).', 2],
  ['Which statement indicates correct understanding of breastfeeding?', '"I will feed on demand, about 8–12 times in 24 hours."', ['"I should feed exactly every 4 hours only."', '"I will give water between feeds."', '"I should stop if my nipples feel sore at first latch."'], 'Feed on cue 8–12 times per day; no water is needed for exclusively breastfed babies; sore nipples usually mean the latch needs correcting.', 1],
  ['A woman at 30 weeks reports sudden painful vaginal bleeding with a rigid, tender uterus. What is most likely?', 'Placental abruption', ['Placenta praevia', 'Normal show', 'Urinary tract infection'], 'Abruption: painful bleeding, rigid "woody" uterus, possible fetal distress. Praevia: painless bright red bleeding — avoid digital vaginal examination.', 3],
  ['A woman at 32 weeks has painless bright red bleeding. What must the nurse avoid?', 'Digital vaginal examination', ['Monitoring the fetal heart', 'IV access', 'Lying on her side'], 'Placenta praevia is suspected until ultrasound excludes it; digital examination can provoke massive haemorrhage.', 3],
  ['What is the correct timing for Rh(D) immunoglobulin after birth for an Rh-negative mother with an Rh-positive baby?', 'Within 72 hours of birth', ['Only at the 6-week check', 'Within 2 weeks', 'Not needed if the baby is healthy'], 'Anti-D within 72 hours prevents maternal sensitisation; also given antenatally and after sensitising events per protocol.', 3],
];
function maternal(out) {
  CTG.forEach(([pat, cause, act], i) => {
    const r = rngFor('ctg' + i);
    out.push(sba(`mat-ctg${i}c`, meta(MAT, 'Fetal heart monitoring', 2 + (i % 2)), `The fetal heart trace shows ${pat}. What is the most likely cause?`, cause, shuffle(r, CTG.filter((x) => x[1] !== cause).map((x) => x[1])).slice(0, 3), `${cause}. Action: ${act}.`));
    const WRONG = ['Increase the oxytocin infusion rate', 'Lie the woman flat on her back', 'Encourage active pushing before full dilatation', 'Document only and review at the next routine check'];
    const dis = i === 0 ? ['Prepare for immediate caesarean birth', 'Stop the oxytocin and call the emergency team', 'Give a fluid bolus and oxygen immediately'] : shuffle(r, WRONG).slice(0, 3);
    out.push(sba(`mat-ctg${i}a`, meta(MAT, 'Fetal heart monitoring', 3 + (i % 2)), `During labour the trace shows ${pat}. What is the most appropriate nursing/midwifery action?`, act, dis, `${pat}: ${cause}. ${act}.`));
  });
  LOCHIA.forEach(([t, l], i) => out.push(sba(`mat-lo${i}`, meta(MAT, 'Postpartum', 1 + i), `Which type of lochia is expected during ${t.toLowerCase()} after birth?`, l, LOCHIA.filter((x) => x[1] !== l).map((x) => x[1]).concat(['Clear watery discharge only']).slice(0, 3), `Rubra days 1–3, serosa days 4–10, alba from about day 10 to 6 weeks. Return to bright red bleeding or large clots, or a foul smell, needs review.`)));
  LABOUR.forEach(([d, st], i) => out.push(sba(`mat-lab${i}`, meta(MAT, 'Labour', 1 + (i % 3)), `${d}. Which stage of labour is this?`, st, LABOUR.filter((x) => x[1] !== st).map((x) => x[1]), `${st}: ${d.toLowerCase()}.`)));
  MATFACTS.forEach(([stem, c, d, rat, lvl], i) => out.push(sba(`mat-f${i}`, meta(MAT, 'Maternal & newborn care', lvl), stem, c, d, rat)));
}

// --------------------------------------------------------------- paediatrics
const AGES = [
  ['newborn', [110, 160], [30, 60]], ['6-month-old infant', [100, 160], [30, 50]], ['2-year-old toddler', [90, 140], [24, 40]],
  ['5-year-old child', [80, 120], [20, 30]], ['10-year-old child', [70, 110], [18, 25]], ['15-year-old adolescent', [60, 100], [12, 20]],
];
const PLAY = [
  ['infant (under 1 year)', 'Solitary play with mobiles, rattles and peek-a-boo'],
  ['toddler (1–3 years)', 'Parallel play — playing beside, not with, other children'],
  ['preschool child (3–5 years)', 'Associative and imaginative play, such as dressing up and role play'],
  ['school-age child (6–12 years)', 'Cooperative play with rules, such as board games and team sports'],
  ['adolescent', 'Peer-group activities, music and social media'],
];
const FEARS = [
  ['toddler', 'Separation anxiety (protest, despair, detachment)'],
  ['preschool child', 'Fear of bodily injury and mutilation; magical thinking that illness is punishment'],
  ['school-age child', 'Loss of control and fear of disability or death'],
  ['adolescent', 'Altered body image and separation from peers'],
];
const PEDFACTS = [
  ['A 4-year-old has a barking cough, inspiratory stridor at rest and mild retractions. Which treatment is expected first?', 'Oral or IM dexamethasone (with nebulised adrenaline if stridor at rest is significant)', ['Intravenous antibiotics', 'Throat examination with a tongue depressor', 'Salbutamol nebuliser only'], 'Croup: steroid for all; nebulised adrenaline for moderate–severe stridor at rest. Keep the child calm on the parent’s lap.', 3],
  ['A febrile child is drooling, anxious and leaning forward. What must the nurse NOT do?', 'Examine the throat with a tongue depressor', ['Keep the child with the parent', 'Prepare emergency airway equipment', 'Call senior anaesthetic help'], 'Suspected epiglottitis: do not inspect the throat or distress the child — risk of complete obstruction.', 2],
  ['A 6-week-old has forceful projectile non-bilious vomiting after feeds and seems hungry. What is most likely?', 'Pyloric stenosis', ['Gastroenteritis', 'Intussusception', 'Gastro-oesophageal reflux only'], 'Pyloric stenosis (2–8 weeks): projectile vomiting, hungry baby, possible olive-shaped mass, hypochloraemic metabolic alkalosis.', 2],
  ['An 8-month-old has episodes of drawing up the legs and screaming, and passes "redcurrant jelly" stool. What is most likely?', 'Intussusception', ['Constipation', 'Colic', 'Meckel’s diverticulum'], 'Intussusception: intermittent colicky pain, sausage-shaped mass, late redcurrant-jelly stool — surgical emergency.', 2],
  ['Why is aspirin avoided in children with viral illnesses?', 'Risk of Reye syndrome', ['Risk of kidney stones', 'It causes growth delay', 'It worsens dental caries'], 'Reye syndrome (acute encephalopathy and liver failure) is associated with aspirin in viral illness such as influenza or chickenpox. Kawasaki disease is a supervised exception.', 1],
  ['A child has fever for 6 days, red cracked lips, conjunctival injection, rash and swollen hands. What is the main concern?', 'Kawasaki disease with risk of coronary artery aneurysm', ['Scarlet fever only', 'Measles', 'Allergic reaction'], 'Kawasaki: fever ≥ 5 days plus mucocutaneous signs; treat with IV immunoglobulin and aspirin under specialist supervision; echocardiography.', 3],
  ['Which sign best indicates severe dehydration in a toddler?', 'Lethargy, sunken eyes, very slow skin pinch and reduced urine output', ['Thirst only', 'Moist mucous membranes', 'Normal capillary refill'], 'Severe: altered consciousness, sunken eyes, skin pinch > 2 s, poor perfusion. Requires IV fluid resuscitation.', 2],
  ['What is the best way to give oral medicine to an infant?', 'Using an oral syringe along the inside of the cheek in small amounts', ['Mixed into a full bottle of formula', 'Squirted quickly to the back of the throat', 'Added to the infant’s bath water'], 'Small amounts into the cheek pouch reduce choking; avoid mixing in a whole feed (dose lost if not finished).', 1],
  ['Which immunisation precaution applies to live vaccines?', 'They are generally avoided in significant immunosuppression and pregnancy', ['They must always be given intravenously', 'They are contraindicated in a mild cold', 'They are safe in all chemotherapy patients'], 'Live attenuated vaccines (e.g., MMR, varicella, BCG, oral rotavirus) are generally contraindicated in significant immunosuppression and pregnancy. Minor illness is not a contraindication.', 3],
  ['How should a nurse prepare a 4-year-old for a procedure?', 'Use simple, honest explanations shortly before, with play and a doll to demonstrate', ['Explain in detail one week before', 'Say it will not hurt at all', 'Avoid explanations to prevent fear'], 'Preschoolers have limited time concepts and fear bodily harm: prepare just before, honestly, with play.', 2],
  ['What is the first-line treatment for a child having a tonic-clonic seizure lasting longer than 5 minutes at home?', 'Buccal midazolam or rectal diazepam per protocol, then call emergency services', ['Place an object in the mouth to stop tongue biting', 'Restrain the limbs', 'Give water to drink'], 'Treat at 5 minutes; protect from injury, never put objects in the mouth, recovery position afterwards.', 3],
  ['A child with type 1 diabetes is vomiting and drowsy with deep rapid breathing. What is suspected?', 'Diabetic ketoacidosis', ['Gastroenteritis only', 'Hypoglycaemia', 'Asthma'], 'DKA in children: vomiting, abdominal pain, Kussmaul breathing, ketotic breath, drowsiness. Careful fluid replacement due to cerebral oedema risk.', 3],
];
function paeds(out) {
  AGES.forEach(([age, hr, rr], i) => {
    const r = rngFor('age' + i);
    const others = AGES.filter((a) => a[0] !== age);
    out.push(sba(`ped-hr${i}`, meta(PED, 'Normal values by age', 1 + (i % 3)), `What is the approximate normal resting heart rate range for a ${age}?`, `${hr[0]}–${hr[1]} beats/min`, shuffle(r, others).slice(0, 3).map((a) => `${a[1][0]}–${a[1][1]} beats/min`), `Approximate resting HR for a ${age}: ${hr[0]}–${hr[1]}/min (ranges vary slightly between references). Heart and respiratory rates fall with age.`));
    out.push(sba(`ped-rr${i}`, meta(PED, 'Normal values by age', 2 + (i % 3)), `What is the approximate normal respiratory rate for a ${age}?`, `${rr[0]}–${rr[1]} breaths/min`, shuffle(r, others).slice(0, 3).map((a) => `${a[2][0]}–${a[2][1]} breaths/min`), `Approximate RR for a ${age}: ${rr[0]}–${rr[1]}/min.`));
  });
  PLAY.forEach(([age, play], i) => out.push(sba(`ped-pl${i}`, meta(PED, 'Growth & development', 1 + (i % 3)), `Which type of play is typical of a ${age}?`, play, PLAY.filter((p) => p[1] !== play).map((p) => p[1]).slice(0, 3), `${age}: ${play}.`)));
  FEARS.forEach(([age, fear], i) => out.push(sba(`ped-fe${i}`, meta(PED, 'Hospitalised child', 2 + (i % 2)), `What is the main stressor of hospitalisation for a ${age}?`, fear, FEARS.filter((f) => f[1] !== fear).map((f) => f[1]), `${age}: ${fear}. Encourage rooming-in for toddlers, honest preparation for preschoolers, involvement in care for school-age children and privacy for adolescents.`)));
  PEDFACTS.forEach(([stem, c, d, rat, lvl], i) => out.push(sba(`ped-f${i}`, meta(PED, 'Paediatric nursing', lvl), stem, c, d, rat)));
  // SATA: signs of respiratory distress in infants
  out.push(sata('ped-rd', meta(PED, 'Paediatric assessment', 2), 'Which findings indicate increased work of breathing in an infant?', ['Nasal flaring', 'Subcostal and intercostal recession', 'Head bobbing', 'Grunting'], ['Pink, well-perfused skin', 'Respiratory rate of 40/min while feeding happily', 'Playing and smiling'], 'Nasal flaring, recession, head bobbing, grunting, tracheal tug and tachypnoea indicate respiratory distress. Grunting is a late, serious sign.'));
  out.push(sata('ped-ed', meta(ED, 'Parent teaching', 2), 'Which instructions are appropriate for parents of a child with gastroenteritis being managed at home?', ['Give small, frequent amounts of oral rehydration solution', 'Continue breastfeeding', 'Seek help if the child is drowsy or passing very little urine', 'Wash hands after nappy changes'], ['Give fruit juice and fizzy drinks to rehydrate', 'Stop all food for 3 days', 'Give antidiarrhoeal medicine to toddlers'], 'ORS little and often, continue breastfeeding and normal diet as tolerated, watch red flags, strict hand hygiene. Avoid sugary drinks and antidiarrhoeals in young children.'));
}

export function genSpecialty() {
  const out = [];
  mental(out); maternal(out); paeds(out);
  return out.filter(Boolean);
}
