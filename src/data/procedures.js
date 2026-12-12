// Bedside procedures: ordered steps (for the sequencing stage), the 3D pose
// the nurse acts out, the interactive mini-game used, and a knowledge check.
// game: 'bp' | 'ecg' | 'cannula' | 'inject' | 'cpr' | 'glucose' | 'o2' | 'count' | 'steps'
export const PROCEDURES = {
  vitals: {
    name: 'Full set of observations (manual BP)', game: 'bp', pose: 'reach', mins: 10,
    steps: ['Introduce yourself, confirm identity, explain and gain consent', 'Perform hand hygiene', 'Count respirations for 60 seconds discreetly', 'Apply pulse oximeter and record SpO₂ with oxygen delivery', 'Palpate radial pulse for rate, rhythm and volume', 'Measure blood pressure with the correct cuff size', 'Measure temperature', 'Assess level of consciousness (ACVPU)', 'Calculate early warning score and escalate if triggered', 'Document and inform the patient'],
    check: ['The aggregate early warning score is 7. What is the correct response?', ['Emergency response: continuous monitoring and immediate review by a clinician with critical-care competencies', 'Repeat observations in 12 hours', 'Inform the patient’s family', 'Document only'], 0, 'A high early warning score (typically ≥ 7) triggers an emergency response and continuous monitoring.'],
  },
  iv: {
    name: 'Peripheral IV cannulation', game: 'cannula', pose: 'procedure', mins: 15,
    steps: ['Confirm indication, identity and consent', 'Hand hygiene and gather equipment on a clean tray', 'Apply tourniquet 7–10 cm above the site and select a straight, palpable vein', 'Clean with 2% chlorhexidine in 70% alcohol for 30 seconds and allow to dry', 'Anchor the vein and insert bevel up at 10–30°', 'Observe flashback, lower angle and advance cannula off the needle', 'Release tourniquet, occlude vein, remove needle into sharps bin', 'Attach primed extension, flush with 0.9% sodium chloride and secure with sterile dressing', 'Document date, site, gauge and VIP score'],
    check: ['Which finding at a cannula site indicates phlebitis requiring removal?', ['Pain, redness and a palpable venous cord along the vein', 'Dressing intact, no pain', 'Slight bruising at insertion only', 'Patient asks when it will be removed'], 0, 'VIP score ≥ 2 (pain, erythema, swelling, palpable cord) → remove and resite.'],
  },
  injection: {
    name: 'Intramuscular / subcutaneous injection', game: 'inject', pose: 'procedure', mins: 8,
    steps: ['Check prescription, allergies and identity; explain and consent', 'Hand hygiene; prepare the drug using aseptic non-touch technique', 'Select and landmark the site', 'Clean skin per local policy and allow to dry', 'Insert needle at the correct angle with a dart-like action', 'Inject slowly, wait 10 seconds, withdraw', 'Activate safety device and discard sharps immediately', 'Document and monitor for reactions'],
    check: ['Which needle angle is used for subcutaneous injection in an average adult with a 4–6 mm pen needle?', ['90°', '15°', '45° only in obese patients', '10° bevel down'], 0, 'Short pen needles are inserted at 90°; 45° may be used with a pinch in very thin patients.'],
  },
  ecg: {
    name: '12-lead ECG recording', game: 'ecg', pose: 'reach', mins: 10,
    steps: ['Explain, consent and ensure privacy', 'Position supine/semi-recumbent, relaxed, limbs supported', 'Prepare skin (clean, dry, clip hair if needed)', 'Place limb electrodes: RA, LA, RL, LL', 'Place V1 4th ICS right sternal edge and V2 4th ICS left sternal edge', 'Place V4 5th ICS mid-clavicular line, then V3 midway between V2 and V4', 'Place V5 anterior axillary line and V6 mid-axillary line level with V4', 'Record with patient still; check calibration 10 mm/mV and 25 mm/s', 'Label, show to clinician immediately (within 10 minutes for chest pain)'],
    check: ['Where is lead V1 placed?', ['4th intercostal space, right sternal edge', '5th intercostal space, mid-clavicular line', '2nd intercostal space, left sternal edge', 'Mid-axillary line, 5th intercostal space'], 0, 'V1: 4th ICS right sternal border; V2: 4th ICS left sternal border.'],
  },
  o2: {
    name: 'Oxygen therapy set-up', game: 'o2', pose: 'reach', mins: 5,
    steps: ['Check prescription and target saturation range', 'Explain to the patient; no smoking/naked flames', 'Select the correct delivery device', 'Connect to oxygen supply and humidify if high-flow or prolonged', 'Set flow rate appropriate to the device', 'Fit device comfortably; protect ears/nose from pressure', 'Reassess SpO₂, RR and work of breathing; titrate to target', 'Document device, flow and saturations'],
    check: ['Target SpO₂ for a patient with COPD known to retain CO₂ (unless otherwise prescribed):', ['88–92%', '94–98%', '100%', '80–85%'], 0, 'Controlled oxygen avoids hypercapnic respiratory failure.'],
  },
  glucose: {
    name: 'Capillary blood glucose', game: 'glucose', pose: 'procedure', mins: 5,
    steps: ['Identify patient; explain and consent', 'Check meter quality control and strip expiry', 'Hand hygiene; patient washes and dries hands', 'Lance side of fingertip', 'Apply blood drop to strip', 'Apply pressure with gauze', 'Dispose of lancet in sharps bin', 'Record and act on the result per protocol'],
    check: ['Capillary glucose is 3.1 mmol/L (56 mg/dL) in a conscious patient who can swallow. First action?', ['Give 15–20 g fast-acting carbohydrate, recheck in 15 minutes', 'Give IV insulin', 'Give IM glucagon immediately', 'Wait for the next meal'], 0, 'Rule of 15: treat, recheck after 15 minutes, then a long-acting carbohydrate.'],
  },
  catheter: {
    name: 'Urinary catheterisation', game: 'steps', pose: 'procedure', mins: 20,
    steps: ['Confirm indication and consent; ensure privacy', 'Hand hygiene; position patient', 'Open sterile pack; don sterile gloves', 'Clean meatus with sterile saline', 'Instil anaesthetic lubricating gel and wait', 'Insert catheter until urine drains, then advance slightly', 'Inflate balloon with sterile water to manufacturer volume', 'Attach closed drainage bag below bladder level and secure', 'Document residual volume, catheter size and batch number'],
    check: ['Which practice reduces catheter-associated UTI?', ['Daily review of the need and earliest removal', 'Routine bladder washouts', 'Disconnecting the bag to empty', 'Keeping the bag on the bed'], 0, 'Remove as soon as not needed; maintain a closed system with the bag below bladder level.'],
  },
  neuro: {
    name: 'Neurological observations (GCS & pupils)', game: 'count', pose: 'reach', mins: 8,
    steps: ['Explain to the patient', 'Assess eye opening (spontaneous → to voice → to pressure)', 'Assess best verbal response', 'Assess best motor response (central then peripheral stimulus)', 'Assess pupils: size, equality and reaction to light', 'Assess limb power bilaterally', 'Record vital signs', 'Escalate a drop of 2 or more GCS points immediately'],
    check: ['A previously reactive pupil becomes fixed and dilated on one side in a head-injured patient. This suggests:', ['Raised intracranial pressure with uncal herniation — emergency', 'Normal variation', 'Opioid effect', 'Dehydration'], 0, 'Unilateral fixed dilated pupil = compression of CN III — neurosurgical emergency.'],
  },
  wound: {
    name: 'Aseptic wound dressing', game: 'steps', pose: 'procedure', mins: 15,
    steps: ['Explain, consent; give analgesia beforehand if needed', 'Hand hygiene; clean trolley; gather equipment', 'Position and expose the wound only', 'Remove old dressing with non-sterile gloves; assess', 'Hand hygiene; open sterile field; don sterile gloves', 'Irrigate/clean from least to most contaminated', 'Apply the appropriate dressing', 'Dispose of waste; document wound assessment (size, bed, exudate, edges, odour)'],
    check: ['Which wound bed appearance indicates healthy healing?', ['Moist, red granulation tissue', 'Yellow slough throughout', 'Black dry eschar', 'Green purulent exudate with odour'], 0, 'Healthy granulation is red, moist and bumpy.'],
  },
  transfusion: {
    name: 'Blood transfusion bedside check', game: 'steps', pose: 'reach', mins: 25,
    steps: ['Confirm valid prescription and informed consent', 'Record baseline observations', 'Collect blood unit per protocol within the allowed time', 'Two-person (or electronic) bedside check: patient ID band vs unit tag vs prescription', 'Check expiry, unit appearance and leaks', 'Prime blood giving set (filter) with the unit', 'Start slowly; observations at 15 minutes', 'Complete within 4 hours of removal from storage', 'Monitor for reactions; document'],
    check: ['15 minutes into a transfusion the patient has rigors, hypotension and loin pain. First action?', ['Stop the transfusion immediately and keep the line open with saline via new tubing', 'Slow the transfusion', 'Give paracetamol and continue', 'Finish the unit quickly'], 0, 'Suspected acute haemolytic reaction: stop, maintain access, ABC, escalate and inform the blood bank.'],
  },
  bloodculture: {
    name: 'Blood cultures (aseptic collection)', game: 'steps', pose: 'procedure', mins: 10,
    steps: ['Identify patient, explain, consent', 'Hand hygiene; apply tourniquet', 'Clean skin with 2% chlorhexidine/70% alcohol and allow to dry', 'Clean bottle tops; do not palpate the vein after cleaning', 'Collect blood: aerobic bottle first with a winged set', 'Fill to the recommended volume (usually 8–10 mL per bottle)', 'Label at the bedside; send promptly', 'Start antibiotics within 1 hour in suspected sepsis — do not delay for cultures'],
    check: ['Why are blood cultures taken BEFORE the first antibiotic dose (when it causes no delay)?', ['To identify the organism and sensitivities before antibiotics reduce the yield', 'Antibiotics react with culture bottles', 'It is a legal requirement', 'To reduce cost'], 0, 'Antibiotics sterilise cultures; but never delay antibiotics in sepsis.'],
  },
  weight: {
    name: 'Daily weight', game: 'steps', pose: 'reach', mins: 4,
    steps: ['Same scales each day', 'Same time (before breakfast, after voiding)', 'Similar clothing', 'Record and compare with the previous day', 'Report a gain of > 1–2 kg in a day or 2–3 kg in a week (heart failure)'],
    check: ['A gain of 1 kg body weight in 24 hours approximates:', ['1 litre of retained fluid', '100 mL of fluid', 'Fat gain', 'Nothing significant'], 0, '1 kg ≈ 1 L of fluid.'],
  },
  sputum: {
    name: 'Sputum specimen', game: 'steps', pose: 'reach', mins: 5,
    steps: ['Explain; ideally first thing in the morning', 'Rinse mouth with water (no mouthwash)', 'Deep breaths then cough deeply from the chest', 'Expectorate into a sterile pot without touching inside', 'Label and send promptly (with TB precautions if suspected)'],
    check: ['For suspected pulmonary TB, how many sputum samples are usually collected?', ['Two to three, including an early-morning sample', 'One at any time', 'A 24-hour collection', 'None — blood test only'], 0, 'Multiple samples improve diagnostic yield (microscopy, NAAT, culture).'],
  },
  neb: {
    name: 'Nebuliser administration', game: 'steps', pose: 'reach', mins: 12,
    steps: ['Check prescription and identity', 'Sit patient upright', 'Add medication to chamber', 'Connect to driving gas (oxygen or air as prescribed) at 6–8 L/min', 'Mask/mouthpiece; breathe normally until misting stops', 'Assess response: RR, SpO₂, peak flow, wheeze', 'Clean and dry equipment'],
    check: ['In a patient with COPD and hypercapnia, nebulisers should usually be driven by:', ['Compressed air (with supplemental nasal oxygen if needed)', 'High-flow oxygen 15 L/min', 'No gas', 'Nitrous oxide'], 0, 'Oxygen-driven nebulisers can worsen CO₂ retention.'],
  },
  ngt: {
    name: 'Nasogastric tube insertion', game: 'steps', pose: 'procedure', mins: 15,
    steps: ['Explain, consent and agree a stop signal', 'Sit upright; measure nose–ear–xiphisternum and mark', 'Lubricate and insert along the floor of the nostril', 'Ask patient to swallow as the tube advances', 'Advance to the mark and secure', 'Confirm position: aspirate pH ≤ 5.5 or X-ray', 'Document length and method of confirmation'],
    check: ['Before each feed the nurse should:', ['Confirm tube position (external length and aspirate pH)', 'Flush with air and listen', 'Place the tube end in water', 'Nothing if it was confirmed yesterday'], 0, 'Tubes migrate; confirm before every use.'],
  },
  ctg: {
    name: 'Cardiotocograph (CTG) monitoring', game: 'steps', pose: 'reach', mins: 10,
    steps: ['Explain; position in left lateral tilt', 'Palpate abdomen to locate fetal back', 'Apply ultrasound transducer over fetal heart', 'Apply tocodynamometer at the fundus', 'Confirm maternal pulse is different from fetal heart rate', 'Record and classify (baseline, variability, accelerations, decelerations)', 'Escalate a pathological trace'],
    check: ['Normal baseline fetal heart rate:', ['110–160 bpm', '60–100 bpm', '160–200 bpm', '90–110 bpm'], 0, 'Baseline 110–160 with variability 5–25 bpm.'],
  },
  abg: {
    name: 'Arterial blood gas — nurse support', game: 'steps', pose: 'reach', mins: 8,
    steps: ['Perform/confirm modified Allen test (radial site)', 'Record FiO₂ and oxygen device', 'Heparinised syringe; expel air bubbles after sampling', 'Apply firm pressure for at least 5 minutes (longer if anticoagulated)', 'Analyse within 10–15 minutes or on ice per policy'],
    check: ['After a radial arterial puncture, pressure is applied for:', ['At least 5 minutes (longer if anticoagulated)', '30 seconds', 'Not needed', '1 hour'], 0, 'Prevents haematoma formation.'],
  },
  swallow: {
    name: 'Bedside swallow screen', game: 'steps', pose: 'reach', mins: 6,
    steps: ['Ensure patient alert and sitting upright', 'Check oral cavity', 'Give a teaspoon of water and observe for coughing/wet voice', 'If safe, progress to sips then a glass of water', 'Stop if coughing, choking or wet voice; keep nil by mouth and refer to speech therapy'],
    check: ['A post-stroke patient coughs after a teaspoon of water. Action?', ['Keep nil by mouth and refer for speech and language assessment', 'Try thicker food immediately', 'Give oral medications', 'Lie the patient flat'], 0, 'Failed screen = aspiration risk.'],
  },
  suction: {
    name: 'Oropharyngeal / airway suction', game: 'steps', pose: 'procedure', mins: 5,
    steps: ['Assess need (audible secretions, falling SpO₂)', 'Pre-oxygenate', 'Set suction pressure (adults ~80–150 mmHg)', 'Insert without suction; apply suction while withdrawing', 'Limit to 10–15 seconds per pass', 'Reassess and document secretions'],
    check: ['Maximum duration of each suction pass:', ['10–15 seconds', '60 seconds', '2 minutes', 'Until no secretions'], 0, 'Limits hypoxia and vagal stimulation.'],
  },
  pressure: {
    name: 'Pressure-area care & risk assessment', game: 'steps', pose: 'reach', mins: 10,
    steps: ['Assess risk with a validated tool (e.g., Braden/Waterlow)', 'Inspect skin over bony prominences', 'Reposition at least every 2–4 hours', 'Use pressure-redistributing mattress', 'Manage moisture and nutrition', 'Document skin assessment and repositioning'],
    check: ['Lower Braden score means:', ['Higher risk of pressure injury', 'Lower risk', 'No relation to risk', 'Patient is mobile'], 0, 'Braden ≤ 18 indicates risk; lower is worse.'],
  },
  peakflow: {
    name: 'Peak expiratory flow', game: 'steps', pose: 'reach', mins: 5,
    steps: ['Set marker to zero', 'Stand or sit upright', 'Deep breath in, seal lips around mouthpiece', 'Blow out as hard and fast as possible', 'Repeat three times; record the best', 'Compare with best/predicted value'],
    check: ['PEF 40% of best in acute asthma indicates:', ['Acute severe asthma (33–50%) — urgent treatment', 'Mild asthma', 'Normal', 'Life-threatening only if < 80%'], 0, 'PEF 33–50% = acute severe; < 33% = life-threatening.'],
  },
  paracentesis: {
    name: 'Assisting with paracentesis', game: 'steps', pose: 'reach', mins: 30,
    steps: ['Confirm consent; ask patient to void', 'Baseline vital signs and weight', 'Position upright/semi-Fowler', 'Assist with aseptic field', 'Monitor BP during drainage; albumin as prescribed for large volumes', 'Record volume and fluid appearance; send samples', 'Monitor site for leakage and observations after'],
    check: ['Why is the patient asked to void before paracentesis?', ['To reduce the risk of bladder puncture', 'To measure urine output', 'For comfort only', 'To reduce ascites'], 0, 'An empty bladder reduces perforation risk.'],
  },
  cpr: {
    name: 'Cardiopulmonary resuscitation', game: 'cpr', pose: 'cpr', mins: 10,
    steps: ['Check safety, responsiveness; shout for help', 'Open airway; check breathing ≤ 10 seconds', 'Call the arrest team; get defibrillator', 'Start compressions 100–120/min, 5–6 cm, full recoil', '30:2 with bag-valve-mask', 'Attach pads; follow prompts; minimise pauses', 'Rotate compressors every 2 minutes'],
    check: ['Correct hand position for adult chest compressions:', ['Centre of the chest, lower half of the sternum', 'Upper sternum', 'Left of the sternum over the apex', 'Epigastrium'], 0, 'Lower half of the sternum, heel of the hand, arms straight.'],
  },
};
