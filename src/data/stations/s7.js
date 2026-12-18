// Emergency care and perioperative care stations (format in build.js).
export default `
# Emergency care
## Adult basic life support | 6 | Resuscitation manikin; Pocket mask; Defibrillator
? You find {name} collapsed on the ward. Start basic life support.
@noctx
- Check for danger and response; shout for help >> Safety first; help is needed early
- Open the airway with head tilt and chin lift >> The tongue obstructs the unconscious airway
! Look, listen and feel for normal breathing for no more than 10 seconds >> Agonal gasps are not normal breathing
- Call the arrest team and send for the defibrillator >> Early defibrillation doubles survival
! Start chest compressions: centre of the chest, 5–6 cm deep, 100–120 per minute >> Effective compressions perfuse the heart and brain
- Give 2 breaths after every 30 compressions with a pocket mask >> Oxygenates the blood
- Attach the defibrillator as soon as it arrives and follow prompts >> Shockable rhythms need prompt shocks
v Two rescuers with bag-valve-mask >> Change compressors every 2 minutes | Bag-valve-mask
v Pregnant woman >> Manual left uterine displacement during CPR
v Suspected opioid overdose >> Give naloxone while continuing CPR | Naloxone

## Paediatric basic life support | 6 | Child resuscitation manikin; Bag-valve-mask
? A child collapses in clinic.
@noctx
- Check for danger and response; shout for help >> Safety and help
- Open the airway: neutral head in infants, sniffing in children >> Infants have large heads
! Give 5 rescue breaths first >> Children usually arrest from hypoxia
- Check for signs of life for no more than 10 seconds >> Decide on compressions quickly
! Give 15 compressions to 2 breaths, one-third of the chest depth >> Paediatric ratio
- Call for help after one minute if alone >> Children need oxygen first
v Infant >> Two-thumb encircling or two-finger technique on the lower sternum | Infant manikin
v Newborn >> Inflation breaths then 3:1 compressions to ventilations

## Choking adult | 4 | Resuscitation manikin
? {name} is choking on food.
@noctx
- Encourage coughing if effective >> Coughing is the best way to clear
! Give up to 5 back blows between the shoulder blades >> Sharp blows dislodge the object
! Then up to 5 abdominal thrusts >> Raises pressure in the chest
- Alternate until cleared or unconscious; then start CPR >> Compressions may dislodge the object
v Infant >> Back blows and chest thrusts, never abdominal thrusts
v Pregnant or obese >> Chest thrusts instead of abdominal thrusts

## Recovery position | 3 | Blanket
? {name} is unconscious but breathing normally.
@noctx
- Kneel beside and place the near arm at right angles >> Prepares the roll
- Bring the far hand to the cheek and bend the far knee >> Lever for the roll
- Roll towards you and tilt the head to keep the airway open >> Allows fluid to drain
- Monitor breathing continuously >> Breathing may stop
v Suspected spinal injury >> Keep the spine in line; jaw thrust if airway at risk

## Managing hypoglycaemia | 6 | Glucose gel; Blood glucose meter; Glucagon kit; Medicine chart
? {name}’s glucose is 2.8 mmol/L and they are confused.
@noctx
- Check the airway and ability to swallow >> Unsafe swallow risks aspiration
- If able, give 15–20 g fast-acting carbohydrate or glucose gel >> Raises glucose quickly
- Recheck in 10–15 minutes and repeat up to 3 times >> Confirms recovery
! If unconscious or unable to swallow, give glucagon IM or IV glucose and call for help >> Severe hypoglycaemia is an emergency
- Give a longer-acting carbohydrate once above 4 mmol/L >> Prevents recurrence
@doc
v Insulin-induced in alcohol excess >> Glucagon may not work; give IV glucose | IV glucose
v Child >> Weight-based glucose; IV 10% glucose 2 mL/kg

## Managing a seizure | 5 | Oxygen mask; Suction; Watch; Buccal midazolam
? {name} starts having a tonic-clonic seizure.
@noctx
- Note the time and keep the patient safe; do not restrain >> Timing guides treatment; restraint causes injury
- Protect the head and remove dangers >> Prevents injury
- Give oxygen and check glucose when possible >> Treats hypoxia and a reversible cause
! Give prescribed emergency medicine if the seizure lasts 5 minutes >> Status epilepticus causes brain injury
- Recovery position afterwards and monitor >> Protects the airway
@doc
v Pregnant woman >> Think of eclampsia; magnesium sulphate is the treatment | Magnesium sulphate
v Febrile convulsion in a child >> Treat fever; most stop without medicine

## Recognising and responding to sepsis | 8 | Blood culture bottles; Oxygen mask; Fluid bag; Observation chart
? {name} has a fever, rapid breathing and low blood pressure.
@noctx
- Screen using the sepsis tool and early warning score >> Early recognition saves lives
! Escalate immediately to a senior clinician >> Sepsis needs treatment within the hour
- Give oxygen to target >> Treats hypoxia
- Take blood cultures and lactate before antibiotics if possible >> Identifies the organism without delaying treatment
- Give IV antibiotics and fluids as prescribed >> Treats infection and hypotension
- Monitor urine output hourly >> Shows organ perfusion
@doc
v Neutropenic patient >> Antibiotics within one hour regardless of observations
v Child >> Paediatric sepsis tool; fluid boluses of 10 mL/kg

## Major haemorrhage response | 6 | Pressure dressing; Large-bore cannula; Blood products
? {name} is bleeding heavily after surgery.
@noctx
! Apply direct pressure and call for help with the major haemorrhage protocol >> Stopping the bleeding is the priority
- Lie flat, give oxygen and get large-bore access >> Supports circulation
- Send bloods and activate blood products >> Replaces lost blood
- Keep warm and monitor >> Hypothermia worsens bleeding
v Limb bleeding not controlled by pressure >> Apply a tourniquet high on the limb | Tourniquet
v Postpartum haemorrhage >> Rub up the uterus and give uterotonics

## Fainting (vasovagal) | 4 | Observation chart
? {name} faints after a blood test.
@noctx
- Lie flat and raise the legs >> Restores blood flow to the brain
- Check airway, breathing and pulse >> Excludes cardiac arrest
- Check blood pressure and glucose >> Excludes other causes
- Recover slowly and observe >> Prevents a second faint
v Prolonged unconsciousness >> Treat as collapse: ABCDE and call for help

## Stroke recognition (FAST) | 5 | Blood glucose meter; Observation chart
? {name} suddenly cannot lift the right arm.
@noctx
- Check face drooping, arm weakness, speech difficulty >> FAST identifies most strokes
! Note the time last seen well and call the stroke team >> Clot treatment depends on time
- Check glucose >> Hypoglycaemia mimics stroke
- Keep nil by mouth until swallow screened >> Aspiration risk
v Posterior circulation >> Dizziness, double vision, unsteadiness may be the only signs

# Perioperative care
## Pre-operative checklist | 10 | Pre-operative checklist; Identity band; Theatre gown
? Prepare {name} for theatre.
@intro
! Confirm identity, consent form signed and procedure site marked >> Prevents wrong-site surgery
- Check fasting times: 6 hours food, 2 hours clear fluids >> Reduces aspiration under anaesthetic
- Check allergies, removal of jewellery, prostheses and make-up >> Prevents burns and injury
- Check results, blood group and anticoagulant plan >> Theatre needs these
- Apply anti-embolism stockings if indicated >> Prevents thrombosis
@doc
v Child >> Parent present at induction; play specialist
v Diabetic patient >> Glucose monitoring and insulin plan while fasting

## Post-operative recovery observations | 10 | Pulse oximeter; Automated blood pressure monitor; Observation chart
? Receive {name} back from theatre.
@intro
- Take handover: procedure, anaesthetic, analgesia, drains, instructions >> Continuity of care
- Assess airway and breathing first >> Anaesthetic depresses breathing
- Observations every 15 minutes initially >> Detects bleeding and shock
- Check the wound, drains and pain score >> Early detection of complications
- Monitor urine output and nausea >> Shows perfusion and comfort
@doc
v After spinal anaesthetic >> Check the block level and leg movement
v Day surgery discharge >> Responsible adult, written advice, analgesia

## Surgical safety checklist | 6 | Safety checklist
? Lead the safety checklist in theatre.
@noctx
- Sign in: identity, site, consent, allergies, airway risk, blood loss risk >> Before anaesthetic
- Time out: team introductions, procedure confirmed, antibiotics given >> Before incision
- Sign out: counts correct, specimens labelled, equipment problems >> Before leaving theatre
v Count discrepancy >> Stop and search; X-ray if not found

## Epidural monitoring | 6 | Observation chart; Ice for block testing
? Monitor {name}’s epidural infusion.
@intro
- Check sedation, respiratory rate and blood pressure >> Hypotension is common
- Test sensory block level with ice >> A rising block can affect breathing
- Check leg movement (Bromage score) >> New weakness may mean a haematoma
- Check the insertion site >> Detects infection or leakage
@doc
v Labour epidural >> Fetal heart monitoring too
`;
