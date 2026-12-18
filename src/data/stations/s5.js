// Respiratory care and elimination and nutrition stations (format in build.js).
export default `
# Respiratory care
## Oxygen therapy via nasal cannula | 5 | Nasal cannula; Oxygen supply and flowmeter; Pulse oximeter; Prescription chart
? Start prescribed oxygen for {name}.
@hh
! Check the prescription and target saturation range >> Oxygen is a drug; too much harms patients at risk of hypercapnia
@intro
- Warn about smoking and naked flames >> Oxygen supports combustion
- Fit the cannula prongs into the nostrils and loop the tubing over the ears >> Secure, comfortable delivery
- Set flow 1–4 L/min >> Higher flows dry the nose without raising oxygen much
- Recheck saturations and titrate to target >> Treats hypoxia without overdosing
@doc
v Venturi mask for COPD >> Fixed percentage (24–28%) with the colour-coded valve and correct flow | Venturi mask
v Non-rebreather mask in an emergency >> 15 L/min, fill the reservoir bag before fitting | Non-rebreather mask
v Humidified high-flow >> Heated humidified circuit; set flow and FiO2 | Humidifier
v Home oxygen concentrator >> Teach fire safety and tubing trip hazards

## Oropharyngeal suctioning | 6 | Yankauer suction; Suction unit; Non-sterile gloves; Apron; Eye protection; Water for flushing
? {name} has gurgling secretions. Perform oral suctioning.
@intro @hh
- Check suction works and set pressure (usually up to 20 kPa) >> Too much pressure damages tissue
@ppe
- Position semi-upright or on the side >> Reduces aspiration
- Insert the Yankauer along the side of the mouth without going beyond what you can see >> Avoids triggering gag reflex and vomiting
- Suction for no more than 10–15 seconds >> Longer causes hypoxia
- Flush the tubing with water >> Keeps the tubing clear
@close @doc
v Nasopharyngeal suctioning >> Measure catheter from nose to earlobe, lubricate and suction only on withdrawal | Suction catheter
v Child >> Lower suction pressure and smaller catheter

## Tracheostomy suctioning | 8 | Sterile suction catheter; Suction unit; Sterile gloves; Pulse oximeter; Oxygen supply; Saline for flushing
? {name} has a tracheostomy and is coughing up secretions. Perform suctioning.
@intro @hh
- Pre-oxygenate if prescribed and monitor SpO2 >> Suction removes oxygen as well as secretions
- Choose a catheter no more than half the internal diameter of the tube >> Allows air to flow around the catheter
@ppe
- Insert the catheter without suction to the end of the tube only >> Deep suction damages the trachea
! Apply suction only while withdrawing, for no more than 10 seconds >> Minimises hypoxia and mucosal trauma
- Discard the catheter and glove after each pass >> Prevents infection
@close @doc
v Closed suction system >> Inline catheter for ventilated patients keeps the circuit closed | Closed suction catheter
v Inner cannula blocked >> Change or clean the inner cannula first

## Tracheostomy stoma care | 10 | Sterile dressing pack; Tracheostomy dressing; Sterile saline; Clean tracheostomy tapes
? Clean the stoma and change the dressing for {name}.
@intro @hh @tray
- Two people: one holds the tube while the other changes ties >> Prevents accidental decannulation
- Clean around the stoma with saline >> Removes secretions that cause skin breakdown
- Apply a keyhole tracheostomy dressing >> Protects skin from pressure and secretions
- Fit tapes so one finger fits underneath >> Too tight injures skin; too loose risks displacement
@doc
v Emergency equipment check >> Spare tubes (same size and one smaller), dilators and suction at the bedside | Spare tracheostomy tube
v Laryngectomy stoma >> Cannot be oxygenated via the mouth; oxygen goes to the neck

## Chest drain care | 8 | Chest drain bottle; Clamps; Sterile water; Observation chart
? Care for {name}’s underwater seal chest drain.
@intro @hh
- Keep the bottle below chest level and upright >> Prevents backflow into the chest
- Check for swinging and bubbling >> Swing shows patency; bubbling shows air leak
- Measure and record drainage >> Over 100 mL per hour of blood needs urgent review
- Check the insertion site and dressing >> Detects infection or displacement
! Never clamp a bubbling drain >> Clamping can cause tension pneumothorax
@doc
v Drain on suction >> Check suction pressure as prescribed
v Drain falls out >> Cover the site and call for help; watch for pneumothorax

## Incentive spirometry and breathing exercises | 5 | Incentive spirometer
? Teach {name} breathing exercises after abdominal surgery.
@intro @hh
- Sit upright and support the wound with a pillow >> Reduces pain when coughing
- Breathe in slowly and deeply, hold 3 seconds >> Re-expands collapsed alveoli
- Repeat 10 times an hour while awake >> Prevents pneumonia and atelectasis
@doc
v Active cycle of breathing >> Breathing control, deep breaths and huffing to clear secretions
v Without a device >> Deep breathing with holds and supported coughing

## Non-invasive ventilation set-up | 12 | NIV machine; Full face mask; Pulse oximeter; Observation chart
? Set up prescribed non-invasive ventilation for {name}.
@hh
- Check the prescription settings and escalation plan >> NIV is a ceiling or a bridge; plan is needed
@intro
- Size and fit the mask with minimal leak, using pressure-area protection >> Leaks reduce effectiveness; masks cause nasal bridge sores
- Start and observe SpO2, respiratory rate and comfort >> Response should be seen within 1–2 hours
- Arrange arterial blood gases at 1–2 hours >> Shows whether CO2 is falling
@doc
v CPAP for type 1 failure >> Continuous pressure improves oxygenation
v Nasal mask >> For patients who can keep their mouth closed

# Elimination and nutrition
## Female urinary catheterisation | 15 | Catheter pack; Female-length catheter; Sterile gloves; Lidocaine gel; Sterile water; Drainage bag; Sterile saline
? Insert a urinary catheter for {name}, who has urinary retention.
@intro @hh @priv @tray
- Position supine with knees bent and apart >> Exposes the urethra
@hh
- Put on sterile gloves and drape >> Creates a sterile field
- Clean the labia and meatus with saline from front to back >> Reduces introduced bacteria
- Insert anaesthetic gel and wait for it to work >> Reduces pain and trauma
! Insert the catheter until urine flows, then 5 cm more before inflating the balloon >> Inflating in the urethra causes serious injury
- Inflate the balloon with sterile water to the stated volume >> Holds the catheter in place
- Attach the drainage bag below bladder level >> Allows drainage and prevents backflow
@close @doc
v Male catheterisation >> Hold the penis upright, more gel, advance to the bifurcation; replace the foreskin | Standard-length catheter
v Intermittent self-catheterisation teaching >> Clean technique at home, hydrophilic catheter | Intermittent catheter
v Residual volume needed >> Bladder scan first | Bladder scanner

## Removing a urinary catheter | 5 | Syringe; Non-sterile gloves; Gauze; Disposable apron
? Remove {name}’s catheter (trial without catheter).
@intro @hh @ppe @priv
- Empty the bag and record volume >> Accurate fluid balance
- Deflate the balloon fully with a syringe; do not cut the valve >> A partly deflated balloon damages the urethra
- Ask the patient to breathe out and gently withdraw >> Relaxes the pelvic floor
- Monitor voiding times and volumes, bladder scan if needed >> Detects retention
@close @doc
v Removal at midnight >> Midnight removal may lead to earlier discharge
v Suprapubic catheter change >> Insert the new catheter quickly as the tract closes

## Nasogastric tube insertion | 15 | Nasogastric tube; pH indicator strips; Enteral syringe; Glass of water; Tape; Non-sterile gloves
? Insert a fine-bore nasogastric tube for {name}, who needs feeding.
@intro @hh
- Sit the patient upright with the head neutral >> Helps the tube pass into the oesophagus
- Measure nose to earlobe to xiphisternum (NEX) and mark >> Estimates the length to the stomach
@ppe
- Insert along the floor of the nose, asking the patient to swallow sips of water >> Swallowing closes the airway
- Stop if the patient coughs, becomes breathless or distressed >> Signs of airway placement
! Aspirate and test pH; pH 5.5 or below confirms gastric placement >> Feeding into the lung can be fatal
- If pH is above 5.5, request a chest X-ray >> X-ray confirms position
- Secure and document the external length >> Detects migration
@close @doc
v Wide-bore for drainage >> For decompression in bowel obstruction | Ryle’s tube
v Patient on acid-suppressing drugs >> pH may be higher; X-ray may be needed
v Child >> Measure nose-ear-mid-umbilicus

## Nasogastric tube feeding | 8 | Enteral feed; Feeding pump; Giving set; Enteral syringe; pH indicator strips
? Start {name}’s prescribed enteral feed.
@hh
! Check tube position before every feed (pH and external length) >> Tubes can move
@intro
- Sit the patient at least 30–45° during and for 30 minutes after >> Reduces aspiration
- Flush with 30 mL water before and after >> Keeps the tube patent
- Set the pump rate as prescribed >> Prevents intolerance
- Check bowel function, glucose and refeeding bloods >> Refeeding syndrome causes low phosphate
@doc
v Bolus feeding >> Gravity with a syringe over 15–20 minutes
v Gastrostomy >> Rotate the tube daily (unless jejunal) and check the site | Gastrostomy tube
v Medicines via tube >> Liquid forms, flush between each

## Stoma bag change | 8 | Stoma bag; Stoma measuring guide; Scissors; Wipes; Disposal bag; Non-sterile gloves
? Change {name}’s colostomy bag.
@intro @hh @ppe @priv
- Remove the old bag from top to bottom supporting the skin >> Prevents skin stripping
- Clean with warm water and dry >> Soap leaves residue that affects adhesion
- Inspect the stoma: pink and moist is healthy >> Dark or black colour suggests ischaemia
- Measure and cut the flange 2–3 mm larger than the stoma >> Too tight cuts the stoma; too loose burns the skin
- Apply and hold for 30 seconds >> Body warmth improves adhesion
@close @doc
v Ileostomy >> Drainable bag; watch for high output and dehydration | Drainable bag
v Urostomy >> Bag with a tap and night drainage | Urostomy bag

## Bladder scanning | 4 | Bladder scanner; Ultrasound gel; Paper towel
? Measure {name}’s post-void residual volume.
@intro @hh
- Ask the patient to void first >> Measures what remains after voiding
- Select male or female mode >> Female mode allows for the uterus
- Apply gel above the symphysis pubis aiming at the coccyx >> Correct angle captures the bladder
- Repeat and take the most reliable reading >> Improves accuracy
@doc
v After catheter removal >> Scan if not voided in 6 hours or if voiding small amounts
v Obese patient >> Readings may under-estimate

## Assessing and managing constipation | 6 | Stool chart; Medicine chart
? Assess {name}, who has not opened bowels for 4 days.
@intro
- Take a history: usual habit, stool form, pain, diet, fluids, medicines >> Opioids and immobility cause constipation
- Check the stool chart >> Objective record
- Encourage fluids, fibre and mobility >> First-line measures
- Offer prescribed laxatives >> Treats constipation
@doc
v Opioid-induced >> Stimulant and softener laxatives together
v Faecal impaction with overflow >> Rectal treatment may be needed

## Fluid intake support for dehydration | 5 | Drinks; Fluid chart
? {name} is mildly dehydrated. Plan oral fluids.
@intro
- Offer drinks the patient likes, within reach >> Increases intake
- Encourage regular small amounts >> Easier for frail people
- Record intake on the fluid chart >> Measures progress
@doc
v Patient with dementia >> Prompt regularly and use coloured cups
v Fluid restriction >> Explain and spread the allowance across the day
`;
