// Intravenous therapy and specimen collection stations (format in build.js).
export default `
# Intravenous therapy and specimens
## Venepuncture | 10 | Tourniquet; Vacuum holder and needle; Blood bottles; 2% chlorhexidine in 70% alcohol wipe; Gauze; Tape; Sharps bin; Non-sterile gloves; Request form
? Take blood from {name} for a full blood count and kidney function.
@intro @hh @tray
- Position the arm supported and extended >> Makes the vein easier to see and feel
- Apply the tourniquet 7–10 cm above the site for no longer than 1 minute >> Prolonged tourniquet time falsely raises potassium
- Select a straight, bouncy vein in the antecubital fossa >> Large, palpable veins reduce failed attempts
@ppe
- Clean the site with chlorhexidine-alcohol for 30 seconds and allow to dry; do not re-palpate >> Kills skin organisms; touching recontaminates
- Anchor the vein and insert the needle bevel up at 15–30° >> Anchoring stops the vein rolling
! Fill bottles in the correct order of draw and invert gently >> Wrong order carries additives between tubes and gives false results
- Release the tourniquet before removing the needle >> Prevents a haematoma
@sharps
- Apply pressure with gauze; elbow straight >> Bending the elbow causes bruising
! Label bottles at the bedside with the patient present >> Mislabelled samples lead to wrong-blood events
@close @doc
v Butterfly needle for small fragile veins >> Use a winged set; discard the first tube if the first is a coagulation tube | Butterfly needle
v Blood cultures with other bloods >> Take culture bottles first to avoid contamination | Blood culture bottles
v Patient with a fistula arm or lymphoedema >> Never use that arm
v Child >> Topical anaesthetic cream 45–60 minutes before, play specialist support

## Blood cultures | 10 | Blood culture bottles; Butterfly needle and holder; 2% chlorhexidine in 70% alcohol wipe; Tourniquet; Sharps bin; Non-sterile gloves
? {name} has a fever of 38.9 °C. Take blood cultures.
@intro @hh
! Remove the bottle caps and clean the tops with alcohol, allow to dry >> Bottle tops are not sterile under the cap
@ppe
- Clean the skin with chlorhexidine-alcohol for 30 seconds and allow to dry >> Contaminated cultures lead to wrong antibiotics
! Use a non-touch technique and do not re-palpate the cleaned site >> Skin organisms are the commonest contaminant
- Inoculate the aerobic bottle first, then anaerobic, 8–10 mL each >> Air in the butterfly tubing goes into the aerobic bottle; correct volume detects bacteria
- Do not change needles between bottles >> Changing increases needlestick risk without reducing contamination
@sharps
- Label and send promptly, noting antibiotics and time >> Delays reduce culture yield
@close @doc
v Taking from a central line >> Take one set from the line and one peripherally to diagnose line infection
v Child >> Smaller paediatric bottle with 1–3 mL | Paediatric culture bottle

## Peripheral cannulation | 15 | Cannula; Tourniquet; 2% chlorhexidine in 70% alcohol wipe; Saline flush; Transparent dressing; Sharps bin; Non-sterile gloves
? Insert a peripheral cannula for {name}, who needs intravenous antibiotics.
@intro @hh @tray
- Choose the smallest gauge suitable, in the forearm, away from joints >> Smaller cannulas cause less phlebitis; joints cause kinking
- Apply tourniquet and select the vein >> Engorges the vein
@ppe
- Clean the site for 30 seconds and let it dry >> Reduces bloodstream infection
- Anchor the vein and insert bevel up at 10–30° until flashback >> Flashback confirms the tip is in the vein
- Advance the cannula off the needle while holding the needle still >> Prevents the needle piercing the back wall
- Release tourniquet, occlude the vein and remove the needle >> Prevents blood spillage
@sharps
- Attach the connector and flush with saline watching for swelling >> Confirms the cannula is in the vein
- Secure with a sterile transparent dressing dated >> Allows daily inspection
@close @doc
v Ultrasound-guided >> For difficult veins; sterile probe cover and gel | Ultrasound probe cover
v Major haemorrhage >> Two large-bore (14–16G) cannulas | 14G cannula
v Child >> Smaller cannula, distraction and a second person to hold

## Cannula care and removal | 6 | Gauze; Tape; Non-sterile gloves; Phlebitis score chart
? Review {name}’s cannula and remove it as it is no longer needed.
@intro @hh
- Score the site with a visual infusion phlebitis score >> A score of 2 or more means remove
- Check the dressing is intact and the date of insertion >> Loose dressings let organisms in
@ppe
- Stop any infusion and remove the dressing >> Prepares for removal
- Withdraw the cannula smoothly and apply pressure with gauze for 1–2 minutes >> Prevents bleeding and haematoma
- Check the cannula tip is intact >> A missing tip is an embolism risk
@close @doc
v Signs of infection >> Send the tip for culture if policy, and take blood cultures if febrile | Specimen pot
v Extravasation >> Stop, aspirate if possible, elevate and follow the extravasation policy

## Flushing a peripheral cannula | 4 | Saline flush; Alcohol wipe; Non-sterile gloves
? Flush {name}’s cannula before giving a drug.
@intro @hh @ppe
- Scrub the needle-free connector for 15 seconds >> Prevents bloodstream infection
- Flush using a push-pause technique >> Creates turbulence that clears the line
- Clamp while still pushing (positive pressure) >> Prevents blood reflux and blocking
@close @doc
v Resistance felt >> Do not force; check for kinks or remove the cannula
v Central line >> Use a 10 mL syringe or larger to avoid excess pressure

## Central venous catheter dressing | 10 | Sterile dressing pack; 2% chlorhexidine in 70% alcohol; Transparent dressing; Sterile gloves
? Change the dressing of {name}’s central line.
@intro @hh @tray
- Remove the old dressing towards the insertion site >> Avoids dislodging the line
- Inspect for redness, discharge and line length marking >> Detects infection or migration
@hh
- Put on sterile gloves and clean with chlorhexidine-alcohol for 30 seconds, allow to dry >> Prevents line infection
- Apply a sterile semi-permeable dressing and date it >> Allows inspection
@doc
v PICC line >> Measure the external length and arm circumference
v Tunnelled line >> Check the exit site and cuff

## Mid-stream urine specimen | 4 | Sterile specimen container; Wipes; Request form
? Obtain a mid-stream urine sample from {name}.
@intro @hh
- Teach the patient to clean the genital area front to back >> Reduces contamination
- Void the first part into the toilet, collect the middle part >> The first urine flushes urethral bacteria
- Seal, label and send within 2 hours or refrigerate >> Bacteria multiply at room temperature
@doc
v Catheter specimen >> Clamp below the port, clean and use the sampling port, never the bag | Syringe
v Infant >> Clean catch or urine collection pad

## Stool specimen | 4 | Stool specimen pot; Bedpan; Non-sterile gloves
? Collect a stool sample from {name} with diarrhoea.
@intro @hh @ppe
- Collect into a clean bedpan without urine >> Urine affects test results
- Fill a third of the pot with the scoop, with any blood or mucus >> Correct volume for testing
- Label and send, stating if diarrhoea >> Labs test for specific organisms in diarrhoea
@close @doc
v Suspected spore-forming infection >> Isolate immediately and use soap and water for hands
v Faecal occult blood test >> Follow the kit instructions for the number of samples

## Sputum specimen | 4 | Sputum pot; Tissues
? Obtain a sputum sample from {name}.
@intro @hh
- Collect in the morning before mouthwash >> Morning sputum is more concentrated
- Ask the patient to rinse mouth with water then cough deeply >> Reduces saliva contamination
- Label and send promptly >> Organisms may overgrow
@doc
v Suspected tuberculosis >> Three samples, one early morning; collect in a side room with a respirator
v Physiotherapy-assisted >> Positioning and breathing techniques help clear sputum

## Wound swab | 4 | Culture swab; Sterile saline; Non-sterile gloves; Request form
? Take a wound swab from {name}’s infected leg wound.
@intro @hh @ppe
- Clean the wound with saline first >> Removes surface debris and contaminants
- Rotate the swab in a zig-zag across the wound bed while pressing gently >> Samples tissue fluid where organisms live
- Label and send with clinical details >> Guides antibiotic choice
@close @doc
v Deep wound >> Tissue sample or aspirate is better than a swab
v Viral lesion >> Use a viral swab in transport medium | Viral swab
`;
