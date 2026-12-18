// Medicines administration stations (format in build.js).
export default `
# Medicines administration
## Oral medicine administration | 10 | Medicine chart; Medicine pots; Glass of water; Patient’s medicines
? Give {name} their prescribed morning oral medicines.
@hh
- Check the prescription is legible, signed and dated, with the correct patient details >> An invalid prescription cannot legally be given
! Check allergies on the chart and wristband and ask the patient >> Allergic reactions can be fatal
! Check the rights: right patient, drug, dose, route, time, and that it has not already been given >> Most medication errors are caught by systematic checking
- Check the expiry date and calculate the dose if needed >> Expired drugs may be ineffective or harmful
- Confirm identity against the wristband and explain each medicine >> Prevents wrong-patient errors and supports informed choice
- Check observations or results the medicine depends on (e.g. pulse before digoxin) >> Some drugs must be withheld if parameters are outside range
- Stay until the medicine is swallowed >> Medicines left at the bedside may be missed, hoarded or taken by another person
@doc
v Liquid medicine >> Shake, measure with an oral syringe at eye level, never an IV syringe | Oral syringe
v Patient with swallowing difficulty >> Ask the pharmacist about a liquid form; crushing can change how a drug works | Thickener
v Controlled drug >> Two nurses check and sign the controlled drug register, count the remaining stock | Controlled drug register
v Patient refuses >> Explore why, document refusal, inform the prescriber; never hide medicines in food without a covert administration plan
v Buccal or sublingual tablet >> Place in the cheek or under the tongue to dissolve; do not swallow, no food or drink until dissolved

## Intramuscular injection | 8 | 2 mL syringe; Drawing-up needle; 21–23G needle; Alcohol wipe; Gauze; Sharps bin; Non-sterile gloves; Medicine chart
? Give {name} a prescribed intramuscular injection.
@hh
! Check prescription, allergies and the rights of administration >> Prevents medication errors
- Prepare the drug with aseptic non-touch technique and change to a new needle >> A clean sharp needle reduces pain and contamination
@intro @priv
- Select the site: ventrogluteal preferred, or deltoid for small volumes up to 1 mL >> The ventrogluteal site avoids major nerves and vessels
@ppe
- Clean skin if policy requires and allow to dry >> Wet alcohol stings and is carried into the tissue
- Stretch the skin (Z-track) and insert the needle at 90° with a dart-like action >> Z-track seals the track and prevents leakage of irritant drugs
- Inject slowly about 1 mL per 10 seconds >> Slow injection reduces pain and tissue damage
@sharps
- Apply gentle pressure with gauze; do not massage >> Massage can push the drug into surrounding tissue
@close @doc
v Deltoid site >> Locate 2–3 fingerbreadths below the acromion; maximum about 1 mL to avoid the radial nerve
v Vastus lateralis in an infant >> Middle third of the outer thigh; 25 mm needle | 25G 25 mm needle
v Patient on anticoagulants >> Check whether the IM route is safe; use a fine needle and longer pressure
v Thin older adult >> Shorter needle and bunch the muscle to avoid hitting bone

## Subcutaneous injection | 6 | 1 mL syringe; 25G needle; Alcohol wipe; Sharps bin; Non-sterile gloves; Medicine chart
? Give {name} a subcutaneous injection of low-molecular-weight heparin.
@hh
! Check prescription, allergies, weight and kidney function if needed >> Doses of heparins depend on weight and kidney function
@intro @priv @ppe
- Select the abdomen at least 5 cm from the umbilicus, rotating sites >> Rotation prevents lipohypertrophy and bruising
- Pinch a fold of skin and insert at 90° (45° if very thin) >> Ensures the drug is in fatty tissue, not muscle
- Do not expel the air bubble in a prefilled heparin syringe >> The bubble ensures the full dose and seals the track
- Inject slowly and do not aspirate or rub >> Aspirating or rubbing causes bruising
@sharps @close @doc
v Insulin pen >> Prime 2 units, dial the dose, hold for 10 seconds after injecting | Insulin pen; Pen needle
v Child >> Smaller needle and play or distraction techniques
v Self-injection teaching >> Teach the patient with a practice device and check technique

## Insulin administration | 8 | Insulin pen; Pen needle; Blood glucose meter; Sharps bin; Medicine chart
? Give {name} their prescribed insulin before breakfast.
@hh
! Check the prescription states the insulin name, device and dose in units written in full >> Abbreviating ‘units’ has caused ten-fold overdoses
- Check the capillary blood glucose and that a meal is coming >> Prevents hypoglycaemia
@intro
- Roll cloudy insulin 10 times and invert 10 times >> Resuspends intermediate-acting insulin
- Attach a new pen needle and prime 2 units >> Removes air and confirms flow
- Inject into rotated sites at 90° and hold for 10 seconds >> Ensures the full dose is delivered
@sharps @doc
v Variable-rate insulin infusion >> Intravenous insulin via syringe pump with hourly glucose and the prescribed fluid | Syringe pump
v Insulin syringe instead of pen >> Use only an insulin syringe marked in units | Insulin syringe
v Patient nil by mouth >> Do not omit basal insulin in type 1 diabetes; seek a plan from the diabetes team

## Intravenous bolus injection | 10 | 10 mL syringes; Saline flush; Alcohol wipe; Non-sterile gloves; Sharps bin; Medicine chart
? Give {name} a prescribed intravenous antibiotic bolus through their cannula.
@hh
! Check prescription, allergies, compatibility and reconstitution instructions >> Wrong dilution or rate can cause harm
- Prepare the drug aseptically and label the syringe >> Unlabelled syringes cause errors
@intro @ppe
- Check the cannula site for phlebitis (VIP score) >> A phlebitic cannula must be removed
- Clean the needle-free connector for 15 seconds and let it dry >> Scrubbing the hub prevents bloodstream infection
- Flush with saline to check patency >> Confirms the cannula is in the vein
! Inject slowly over the recommended time, watching the patient >> Fast injection of some drugs causes toxicity or arrhythmias
- Flush again with saline at the same rate >> Delivers the drug in the line and prevents mixing
@sharps @close @doc
v First dose of an antibiotic >> Watch closely for anaphylaxis for 30 minutes; adrenaline ready
v Central line >> Use the correct lumen and scrub the hub; aseptic non-touch technique
v Child >> Calculate a weight-based dose and double-check with a second nurse

## Intermittent intravenous infusion | 12 | Infusion bag; Giving set; Infusion pump; Saline flush; Alcohol wipe; Medicine chart
? Set up a prescribed intravenous antibiotic infusion for {name}.
@hh
! Check prescription, allergies and the diluent and volume >> Some drugs are incompatible with some fluids
- Add the drug to the bag aseptically and label it >> Labels show what is infusing and when it started
- Prime the giving set, removing air >> Air in the line can cause air embolism
@intro
- Check the cannula and connect to the patient >> Confirms patency
! Program the pump with the rate and volume and check it with a second nurse where required >> Pump programming errors are a common cause of harm
- Observe the patient and site during the infusion >> Detects reactions and extravasation early
@doc
v Gravity infusion >> Calculate drops per minute: volume × drop factor ÷ minutes
v Vancomycin >> Slow infusion avoids flushing (red man syndrome) and levels guide dosing
v Potassium infusion >> Pre-mixed bags only; no more than 10 mmol per hour peripherally on a pump

## Syringe driver set-up | 12 | Syringe driver; 20 mL Luer-lock syringe; Extension set; Medicine chart
? Set up a 24-hour syringe driver for {name}, who is receiving end-of-life care.
@hh
! Check prescription, compatibility and diluent of each drug >> Incompatible drugs precipitate in the syringe
- Draw up to the volume stated and label with the drugs, doses and time >> Labels allow checking at every visit
@intro
- Insert a subcutaneous cannula in the chest wall or abdomen >> Good absorption and easy to see
- Prime and fit the syringe, check the rate calculation and start >> Accurate delivery over 24 hours
- Check the site, pump and volume left every 4 hours >> Detects inflammation and faults
@doc
v Community setting >> Lock box fitted and documented for each home visit
v Site reaction >> Change the site; dilute the drug if irritant

## Patient-controlled analgesia | 8 | PCA pump; Observation chart; Naloxone
? Set up patient-controlled analgesia for {name} after surgery.
@hh
! Check the prescription and that naloxone is prescribed and available >> Opioid overdose needs rapid reversal
- Teach the patient to press the button only themselves >> Others pressing causes overdose
- Check the pump programme with a second nurse >> Prevents programming errors
- Monitor sedation score, respiratory rate and pain hourly at first >> Sedation is the earliest sign of opioid toxicity
@doc
v Child >> Nurse-controlled analgesia may be used instead with tighter monitoring
v Epidural infusion >> Check sensory block level and leg movement; motor block may mean a haematoma

## Blood transfusion | 20 | Blood component; Giving set with filter; Observation chart; Transfusion prescription
? Administer a prescribed unit of red cells to {name}.
@hh
- Confirm consent and the reason for transfusion >> Patients have the right to know and to refuse
! Take baseline observations within 60 minutes before starting >> Needed to recognise a reaction
! At the bedside, check the patient’s identity verbally and with the wristband against the blood unit and prescription >> Wrong blood in the wrong patient can be fatal
- Check the unit’s expiry, appearance and special requirements (irradiated, CMV-negative) >> Special requirements prevent graft-versus-host disease or infection
- Start the unit within 30 minutes of collection and finish within 4 hours >> Limits bacterial growth
- Observe at 15 minutes and at the end >> Most severe reactions happen early
! If a reaction occurs, stop the transfusion, keep the line open with saline and call for help >> Stopping limits further harm
@doc
v Platelets >> Do not refrigerate; use a fresh giving set; give over 30 minutes
v Fresh frozen plasma >> Group-compatible; thawed product given within the time stated
v Jehovah’s Witness patient >> Respect refusal; discuss alternatives and document the advance decision

## Eye drops and ointment | 5 | Eye drops; Gauze; Medicine chart
? Instil prescribed eye drops for {name}.
@hh
- Check prescription, eye (left, right or both) and allergies >> Wrong-eye errors happen
@intro
- Ask the patient to look up; pull down the lower lid >> Creates a pocket for the drop
- Instil one drop into the lower fornix without touching the eye with the nozzle >> Touching contaminates the bottle
- Press gently on the inner corner for 1–2 minutes >> Reduces systemic absorption through the tear duct
- Wait 5 minutes between different drops; ointment last >> Allows each drop to absorb
@doc
v Eye ointment >> Apply a thin line along the lower lid from inner to outer corner | Eye ointment
v Ear drops >> Warm to body temperature, pull the ear up and back (adult), lie on the side for a few minutes | Ear drops

## Inhaler with spacer | 6 | Metered-dose inhaler; Spacer device; Medicine chart
? Teach {name} to use their reliever inhaler with a spacer.
@intro @hh
- Shake the inhaler and fit it into the spacer >> Mixes the drug and propellant
- Breathe out fully away from the spacer >> Allows a full breath in
- Seal lips, press once and take slow deep breaths or 5 tidal breaths >> The spacer slows particles so more reach the lungs
- Hold breath for 10 seconds if able >> Allows the drug to settle in the airways
- Wait 30–60 seconds before a second puff >> Each puff needs to be inhaled separately
- Rinse mouth after steroid inhalers >> Prevents oral thrush
@doc
v Dry powder inhaler >> Do not shake; breathe in quickly and deeply | Dry powder inhaler
v Child under 3 >> Spacer with face mask; 5–10 tidal breaths per puff | Spacer with mask

## Nebuliser administration | 8 | Nebuliser mask; Nebuliser chamber; Oxygen or air supply; Medicine chart
? Give {name} a prescribed salbutamol nebuliser.
@hh
- Check prescription, driving gas and target saturations >> COPD patients may need air-driven nebulisers to avoid hypercapnia
@intro
- Sit the patient upright >> Improves lung expansion
- Add the drug to the chamber and attach to the gas at 6–8 L/min >> This flow creates the right particle size
- Monitor pulse, respiratory rate and SpO2 >> Salbutamol causes tachycardia and tremor
- Clean and dry the chamber after use >> Prevents contamination
@doc
v Mouthpiece instead of mask >> Mouthpiece for steroids or antibiotics to protect the eyes and face | Nebuliser mouthpiece
v Hypercapnic COPD >> Air-driven with supplemental nasal oxygen to keep saturations 88–92%

## Rectal suppository | 5 | Suppository; Lubricating gel; Non-sterile gloves; Disposable apron
? Give {name} a prescribed suppository.
@hh
- Check prescription and allergies >> Prevents errors
@intro @priv @ppe
- Position in left lateral with knees flexed >> Follows the natural curve of the rectum and colon
- Lubricate and insert past the internal sphincter about 2–4 cm >> Ensures retention
- Ask the patient to retain it for the time needed >> Allows absorption or effect
@close @doc
v Enema >> Warm to body temperature and run in slowly | Enema
v Child >> Use the little finger and a smaller dose

## Transdermal patch | 4 | Transdermal patch; Medicine chart; Non-sterile gloves
? Apply a prescribed opioid patch for {name}.
@hh
- Check prescription, time of the last patch and remove the old patch >> Two patches together cause overdose
@intro
- Apply to clean, dry, hairless skin on the upper arm or chest, rotating sites >> Even absorption and less skin irritation
- Do not cut patches or apply heat >> Heat and cutting increase absorption and cause overdose
- Fold the old patch sticky sides together and dispose safely >> Used patches still contain drug
@doc
v Nicotine patch >> Remove at night if it disturbs sleep
v Fever >> Report: high temperature increases absorption

## Calculating a drug dose | 6 | Calculator; Medicine chart
? Calculate and prepare a dose for {name}.
@noctx
- Write down what you want, what you have and the volume it comes in >> Structured method avoids errors
- Use dose required ÷ stock strength × volume >> The standard formula
- Check whether the answer is reasonable and recheck with a colleague >> An unusual number of tablets or ampoules suggests a decimal error
@doc
v Weight-based dose >> Multiply mg/kg by the current weight in kg, checking the maximum dose
v Infusion rate >> mL/h = dose per hour ÷ concentration per mL
v Paediatric liquid >> Use an oral syringe and the child’s current weight

## Reconstituting an injection | 6 | Vial of powder; Water for injection; Syringe; Drawing-up needle; Alcohol wipe; Sharps bin
? Reconstitute a powder antibiotic for {name}.
@noctx
@hh
- Check diluent and volume in the product information >> Wrong diluent can make the drug unsafe
- Clean the vial top and let it dry >> Prevents contamination
- Add the diluent slowly down the side of the vial >> Reduces frothing
- Swirl gently to dissolve, do not shake >> Shaking denatures some drugs and froths
- Draw up the correct volume, label and give promptly >> Reconstituted drugs degrade
@sharps
v Glass ampoule >> Use a filter needle to draw up from a broken glass ampoule | Filter needle
v Displacement value >> Account for the powder’s volume when giving part of a vial

## Anaphylaxis treatment | 6 | Adrenaline 1 mg/mL ampoule; 1 mL syringe; Needle; Oxygen mask
? {name} develops stridor and low blood pressure after an antibiotic.
@noctx
! Stop the drug and call for help >> Removes the trigger and gets the team
- Lie flat and raise the legs (sit up if breathing is difficult) >> Improves venous return
! Give intramuscular adrenaline 0.5 mg (0.5 mL of 1 mg/mL) into the anterolateral thigh >> Adrenaline reverses airway swelling and hypotension
- Give high-flow oxygen and IV fluid bolus >> Treats hypoxia and distributive shock
- Repeat adrenaline after 5 minutes if not improving >> Refractory anaphylaxis needs repeated doses
@doc
v Child aged 6–12 >> 300 micrograms IM adrenaline
v Child under 6 >> 150 micrograms IM adrenaline
v Auto-injector >> Remove the safety cap and press into the outer thigh for the time stated | Adrenaline auto-injector
`;
