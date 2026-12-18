// Observation and assessment stations (format in build.js).
export default `
# Observations and assessment
## Manual blood pressure measurement | 8 | Aneroid sphygmomanometer; Appropriately sized cuff; Stethoscope; Alcohol wipe; Observation chart
? Measure the blood pressure of {name} manually and record it.
@intro @hh
- Seat the patient with back supported, legs uncrossed, arm supported at heart level after 5 minutes’ rest >> Posture, an unsupported arm or recent activity falsely raise the reading
! Choose a cuff whose bladder covers 80% of the arm circumference >> A cuff too small over-reads; too large under-reads
- Place the cuff 2–3 cm above the antecubital fossa with the arrow over the brachial artery >> Correct placement compresses the artery evenly
- Palpate the radial pulse and inflate until it disappears to estimate systolic pressure, then deflate >> Avoids missing an auscultatory gap
- Place the stethoscope diaphragm over the brachial artery and inflate 20–30 mmHg above the estimate >> Ensures the artery is fully occluded
- Deflate at 2–3 mmHg per second; note the first sound (systolic) and disappearance of sounds (diastolic) >> Korotkoff phase I and V give systolic and diastolic pressure; fast deflation under-reads
- Clean the stethoscope and cuff >> Shared equipment spreads organisms
@doc
v Automated device >> Validated automated machine; check the reading manually if pulse is irregular or the value is unexpected | Automated blood pressure monitor
v Lying and standing blood pressure >> Lying after 5 minutes, then standing at 1 and 3 minutes; a fall of 20 systolic or 10 diastolic is postural hypotension
v Obese patient >> Large adult cuff or forearm cuff if the upper arm cannot be fitted | Large adult cuff
v Child >> Paediatric cuff; compare with age-specific centile charts | Paediatric cuff
v Pregnant woman >> Sitting or left lateral tilt; Korotkoff V for diastolic; 140/90 or more needs review for pre-eclampsia
v Atrial fibrillation >> Repeat readings and average them; automated devices are unreliable in an irregular rhythm

## Radial pulse and respiratory rate | 4 | Watch with second hand; Observation chart
? Assess {name}’s pulse and breathing.
@intro @hh
- Palpate the radial pulse with two fingers for 60 seconds >> A full minute detects irregularity; thumbs have their own pulse
- Note rate, rhythm and volume >> Irregular or weak pulse may mean arrhythmia or shock
! Count respirations for 60 seconds while still appearing to take the pulse >> People change their breathing when they know it is being counted; respiratory rate is the earliest sign of deterioration
- Note depth, effort, use of accessory muscles and symmetry >> Work of breathing shows respiratory distress
@doc
v Irregular pulse >> Count the apical pulse with a stethoscope for 60 seconds and compare with radial (pulse deficit) | Stethoscope
v Infant >> Count the apical or brachial pulse and watch the abdomen for breaths for a full minute
v Unconscious patient >> Use the carotid pulse and look, listen and feel for breathing

## Tympanic temperature | 3 | Tympanic thermometer; Probe covers; Observation chart
? Take {name}’s temperature.
@intro @hh
- Fit a new probe cover >> Prevents cross-infection and gives an accurate reading
- Gently pull the ear up and back (adult) to straighten the canal >> The probe must point at the tympanic membrane
- Seal the probe in the canal and press the button >> Ambient air entering gives a low reading
- Use the same ear each time and avoid an ear with wax or infection >> Consistency improves trend accuracy
@doc
v Child under 2 >> Pull the ear down and back; use an axillary electronic thermometer in infants under 4 weeks | Electronic thermometer
v Oral thermometer >> Wait 15–30 minutes after hot or cold drinks; place under the tongue in the sublingual pocket | Electronic thermometer
v Temporal artery thermometer >> Sweep across the forehead to the hairline; sweating lowers the reading | Infrared thermometer

## Pulse oximetry | 3 | Pulse oximeter; Alcohol wipe; Observation chart
? Measure {name}’s oxygen saturation.
@intro @hh
- Choose a warm, well-perfused finger free of nail varnish >> Poor perfusion and nail polish cause false low readings
- Wait for a good waveform before reading >> A poor trace is unreliable
- Record SpO2 with the oxygen device and flow rate >> The same saturation means different things on air and on oxygen
- Compare with the target range on the prescription >> Usual target 94–98%; 88–92% for patients at risk of hypercapnia
@doc
v Darker skin >> Pulse oximeters can over-read in darker skin; use clinical signs and blood gases if in doubt
v Carbon monoxide poisoning >> Pulse oximetry falsely reads normal; arterial co-oximetry is needed
v Neonate >> Use the right hand (pre-ductal) and a foot (post-ductal) for screening

## Early warning score assessment | 8 | Observation chart; Pulse oximeter; Thermometer; Automated blood pressure monitor
? Complete a full set of observations and calculate the early warning score.
@intro @hh
- Record respiratory rate, SpO2 and oxygen, blood pressure, pulse, level of consciousness and temperature >> All parameters are needed for an aggregate score
- Score each parameter against the chart >> Each abnormal value adds points
- Add the scores and check for a single red score >> One extreme parameter alone needs urgent review
! Escalate according to the score: 5–6 urgent review, 7 or more emergency response >> Timely escalation prevents avoidable deaths
- Increase frequency of observations as the score requires >> Closer monitoring detects further deterioration
@doc
v New confusion >> New confusion scores as a red flag (3) even if other values are normal
v Patient on oxygen with COPD >> Use the hypercapnic SpO2 scale if prescribed
v Child >> Use a paediatric early warning tool with age-specific ranges
v Pregnant woman >> Use the obstetric early warning chart

## Neurological observations (Glasgow Coma Scale) | 8 | Pen torch; Neurological observation chart
? {name} had a head injury. Perform neurological observations.
@intro @hh
- Assess eye opening: spontaneous, to voice, to pressure, none >> Eye opening reflects arousal
- Assess best verbal response: orientated, confused, words, sounds, none >> Verbal response reflects awareness
! Apply a central or peripheral pressure stimulus only if needed and record best motor response >> Motor response is the strongest predictor of outcome
- Check pupil size, shape and reaction to light >> A new unequal or sluggish pupil suggests raised intracranial pressure
- Assess limb power in all four limbs >> One-sided weakness suggests a focal lesion
! Report a fall of 2 or more points or any new pupil change immediately >> These are signs of neurological deterioration needing urgent review
@doc
v Child under 5 >> Use the paediatric Glasgow Coma Scale with age-appropriate verbal responses
v Patient with a tracheostomy >> Record verbal as ‘T’ (unable to speak) rather than scoring 1
v Patient with eye swelling >> Record eyes as ‘C’ (closed by swelling)

## Pain assessment | 5 | Pain scale chart; Observation chart
? Assess {name}’s pain after surgery.
@intro @hh
- Ask about site, onset, character, radiation, timing, severity and what helps (SOCRATES) >> A structured history characterises pain and points to its cause
- Rate severity with a 0–10 numerical scale at rest and on movement >> Movement-related pain affects breathing and mobilisation
- Look for non-verbal signs and sedation >> Sedation guides safe opioid use
- Reassess after giving analgesia at the expected peak effect >> Confirms the treatment worked
@doc
v Patient with dementia >> Use an observational scale such as the Abbey pain scale
v Child aged 3–7 >> Use a faces scale
v Neonate >> Use a neonatal pain score (facial expression, cry, behaviour, physiology)

## Fluid balance chart | 6 | Fluid balance chart; Measuring jug; Calculator
? Complete the 24-hour fluid balance for {name}.
@intro @hh
- Record all intake: oral, enteral, intravenous and flushes >> Missed inputs give a false negative balance
- Measure all output: urine, vomit, drains, stoma, nasogastric aspirate >> Accurate output shows fluid loss
- Total and calculate the running balance >> Shows trends in dehydration or overload
! Report urine output below 0.5 mL/kg/h for 2 hours >> Low urine output is an early sign of acute kidney injury and shock
@doc
v Patient with heart failure >> Daily weight at the same time is more accurate than the chart alone | Weighing scale
v Insensible losses >> Add about 500–800 mL per day for sweat and breathing, more with fever

## Weight, height and nutrition screen | 6 | Calibrated weighing scale; Height measure; Nutrition screening tool
? Screen {name} for malnutrition on admission.
@intro @hh
- Weigh in light clothing on calibrated scales at the same time of day >> Consistency allows meaningful comparison
- Measure height or estimate from ulna length if the patient cannot stand >> Needed to calculate body mass index
- Calculate BMI and weight loss over 3–6 months >> Both predict malnutrition risk
- Score acute disease effect and total the screening tool >> Identifies those needing a dietitian
@doc
v Bed-bound patient >> Use bed or hoist scales | Hoist
v Amputee >> Adjust BMI for the missing limb
v Child >> Plot weight and height on a growth chart | Growth chart

## Capillary refill and peripheral perfusion | 3 | Watch with second hand
? Assess {name}’s peripheral perfusion.
@intro @hh
- Press the nail bed or sternum for 5 seconds >> Blanches the capillary bed
- Count the seconds for colour to return >> More than 2 seconds suggests poor perfusion
- Compare limb temperature and colour >> Cold mottled skin suggests shock
@doc
v Cold environment >> Use the sternum: cold fingers falsely prolong refill
v Child >> Central refill on the sternum; more than 2 seconds is abnormal

## Urinalysis | 5 | Reagent strips; Clean urine container; Non-sterile gloves; Watch
? Test {name}’s urine with a reagent strip.
@intro @hh @ppe
- Check strip expiry and that the pot is sealed >> Expired or exposed strips give false results
- Dip the strip fully and briefly, removing excess on the container rim >> Over-wet strips bleed between pads
! Read each pad at the time stated on the container >> Reading early or late gives wrong results
- Note colour, smell and clarity >> Cloudy, smelly urine suggests infection
@close @doc
v Pregnancy test needed >> Use an hCG test before imaging or medicines in women of childbearing age
v Diabetic ketone check >> Read the ketone pad and test blood ketones if positive

## Capillary blood glucose | 5 | Blood glucose meter; Test strips; Single-use lancet; Gauze; Sharps bin; Non-sterile gloves
? Check {name}’s capillary blood glucose before lunch.
@intro @hh
- Check the meter has passed quality control and strips are in date >> Ensures an accurate result
- Ask the patient to wash and dry their hands >> Sugar on the skin gives false high readings
@ppe
- Use the side of a fingertip, rotating sites >> The side has fewer nerve endings; rotating prevents soreness
@sharps
- Apply the first adequate drop to the strip >> Squeezing hard dilutes blood with tissue fluid
! Act on the result: below 4 mmol/L treat hypoglycaemia >> Hypoglycaemia can cause seizures and coma
@close @doc
v Hypoglycaemia found >> 15–20 g fast-acting carbohydrate, recheck in 10–15 minutes, repeat up to 3 times then a longer-acting snack
v Blood ketones >> Use a ketone strip if glucose is above 14 mmol/L in type 1 diabetes | Ketone test strips
v Neonate >> Heel prick on the outer heel; never the back of the heel

## 12-lead ECG recording | 10 | ECG machine; Electrodes; Razor or clippers; Alcohol wipe
? Record a 12-lead ECG for {name}, who has chest pain.
@intro @hh @priv
- Position semi-recumbent, relaxed, with limbs supported >> Muscle tremor causes artefact
- Clean and dry the skin, clip hair if needed >> Good contact reduces interference
- Apply limb electrodes on the wrists and ankles (or proximal limbs) >> Limb leads look at the heart in the frontal plane
! Place V1 4th intercostal space right sternal edge, V2 left sternal edge, V4 5th space midclavicular, V3 between, V5 anterior axillary, V6 mid-axillary >> Correct chest lead placement is essential; misplacement mimics infarction
- Check the calibration and speed (10 mm/mV, 25 mm/s) and record >> Standard settings allow interpretation
- Label with patient details, date, time and symptoms >> An unlabelled ECG cannot be used
! Show the ECG to a doctor immediately if the patient has chest pain >> ST elevation needs immediate treatment
@doc
v Right-sided ECG >> Mirror the chest leads on the right to detect right ventricular infarction
v Posterior leads >> Add V7–V9 on the back for suspected posterior infarction
v Female patient >> Place V3–V6 under the breast, not on it

## Peak expiratory flow | 4 | Peak flow meter; Disposable mouthpiece; Peak flow chart
? Measure {name}’s peak flow.
@intro @hh
- Fit a new mouthpiece and set the pointer to zero >> Hygiene and accuracy
- Stand or sit upright >> Allows full lung expansion
- Take a deep breath, seal lips around the mouthpiece and blow as hard and fast as possible >> Peak flow measures maximal expiratory speed
- Repeat three times and record the best >> The highest reading is the true value
- Compare with predicted or personal best >> Below 50% of best is a severe asthma attack
@doc
v Child >> Use a low-range meter and child predicted values
v Diary monitoring >> Morning and evening readings show diurnal variation typical of asthma

## Respiratory assessment | 10 | Stethoscope; Pulse oximeter; Watch
? {name} is breathless. Perform a respiratory assessment.
@intro @hh
- Observe colour, work of breathing, position and ability to speak >> Inability to finish sentences shows severe distress
- Count respiratory rate and measure SpO2 >> Objective severity
- Inspect chest shape and expansion >> Asymmetry suggests pneumothorax or collapse
- Percuss and auscultate front and back comparing sides >> Dull or absent sounds suggest effusion or consolidation; wheeze suggests airway narrowing
! Escalate if severe: give prescribed oxygen and call for review >> Hypoxia is life-threatening
@doc
v Child >> Look for recession, nasal flaring and grunting
v COPD patient >> Controlled oxygen to target 88–92% while awaiting blood gases

## Neurovascular limb observations | 5 | Observation chart
? {name} has a new plaster cast on the leg. Perform neurovascular observations.
@intro @hh
- Check colour and temperature of toes compared with the other side >> Pale cold toes suggest arterial compromise
- Check capillary refill and pulses distal to the cast >> Shows circulation
- Check sensation and movement of the toes >> Nerve compression causes numbness and weakness
! Report pain out of proportion or on passive stretch at once >> These are early signs of compartment syndrome
- Elevate the limb >> Reduces swelling
@doc
v Upper limb cast >> Check fingers, radial pulse and the three nerves of the hand
v After vascular surgery >> Check pedal pulses with a Doppler | Hand-held Doppler

## Delirium screening | 5 | Screening tool
? {name}, aged 84, is suddenly confused. Screen for delirium.
@intro
- Assess alertness >> Altered alertness is a key feature
- Test orientation (age, date, place, year) >> Disorientation shows cognitive change
- Test attention (months of the year backwards) >> Inattention is the core of delirium
- Ask family about acute change from baseline >> Delirium is new or fluctuating
! Escalate and look for causes: infection, pain, constipation, retention, drugs, dehydration >> Delirium has treatable causes and raises the risk of death
@doc
v Known dementia >> Compare with usual function from family or carers
v Hypoactive delirium >> Quiet, withdrawn patients are often missed; screen them too

## Head-to-toe assessment (ABCDE) | 12 | Stethoscope; Pulse oximeter; Thermometer; Blood glucose meter; Pen torch
? Perform an ABCDE assessment of a deteriorating patient.
@intro @hh
! Airway: is it patent? Look, listen, feel >> An obstructed airway kills in minutes and comes first
- Breathing: rate, SpO2, effort, chest sounds >> Hypoxia is treated before circulation problems
- Circulation: pulse, blood pressure, capillary refill, urine output >> Detects shock
- Disability: consciousness (ACVPU), pupils, blood glucose >> Hypoglycaemia is quickly reversible
- Exposure: temperature, rashes, wounds, bleeding, drains, dignity maintained >> Finds hidden causes
! Treat problems as found and call for help early >> Simultaneous assessment and treatment saves time
@doc
v Child >> Use paediatric normal ranges and weight-based treatment
v Trauma patient >> Catastrophic haemorrhage first (cABCDE) and spinal protection
`;
