// Paediatrics and neonatology: distinct conditions (format in build.js).
// Doses are weight-based; check a paediatric formulary.
export default `
# Paediatrics — respiratory and ENT
@sys resp
@age c
@unit p
@los 1-4
@nurse Paediatric early warning score;Work of breathing (recession, nasal flaring, grunting);SpO2 target and oxygen;Feeding and hydration with fluid balance (wet nappies);Family-centred care with parents present
@teach Return if breathing becomes hard, lips turn blue or feeding drops below half;Keep away from smoke
@pri Assess work of breathing and oxygenation and escalate early in children
Viral-induced wheeze|k|Wheezy and breathless with a cold|Widespread wheeze;Recession|SpO2: 93% in air|Salbutamol 100 micrograms per puff INH 6–10 puffs via spacer;Prednisolone 1 mg/kg PO for 3 days if severe|Exhaustion > silent chest > escalate, IV bronchodilator
Acute asthma in a child|c|Breathless, cannot finish sentences|Wheeze;Recession|Peak flow: 45% predicted|Salbutamol 100 micrograms per puff INH 10 puffs via spacer;Prednisolone 1 mg/kg PO daily for 3 days;Ipratropium if poor response|Life-threatening asthma > silent chest, drowsy > IV magnesium, PICU
Bacterial tracheitis|k|Barking cough and high fever, worsening despite steroids|Toxic, stridor|Laryngoscopy: purulent tracheal secretions|Secure airway in theatre;Ceftriaxone and flucloxacillin IV|Airway obstruction > intubation
Epiglottitis|k|Drooling, sitting forward and soft stridor;unvaccinated|Toxic, tripod position|Clinical — do not examine the throat|Keep calm with parent;Senior anaesthetist and ENT for airway in theatre;Ceftriaxone 80 mg/kg IV|Complete obstruction > airway emergency
Inhaled foreign body (child)|k|Sudden coughing while eating peanuts|Unilateral wheeze|Chest X-ray: hyperinflated right lung|Rigid bronchoscopy|Pneumonia > fever > antibiotics
Community-acquired pneumonia in a child|k|Fever and fast breathing|Crackles at the left base|Chest X-ray: left lower lobe consolidation|Amoxicillin 40 mg/kg/day PO in 2 doses for 5 days|Empyema > ongoing fever > ultrasound, drain
Pleural empyema in a child|c|Fever for 10 days despite antibiotics|Dull to percussion|Ultrasound: loculated effusion|Chest drain with urokinase;IV antibiotics|Lung abscess > persistent fever > CT
Pertussis in an infant|i|Coughing fits with whoop and pauses in breathing|Apnoea|Nasal PCR: Bordetella pertussis|Clarithromycin by weight;Monitor apnoea|Apnoea > cyanosis > respiratory support
Cystic fibrosis presentation (meconium ileus)|n|Newborn not passing meconium with distension|Distended abdomen|Contrast enema: microcolon;Sweat test later: positive|Gastrografin enema;Surgery if fails|Perforation > peritonitis > surgery
Primary ciliary dyskinesia|c|Constant wet cough and runny nose since birth|Situs inversus|Nasal nitric oxide: low;Cilia testing: abnormal|Airway clearance physiotherapy;Antibiotics for exacerbations|Bronchiectasis > chronic sputum > physiotherapy
Tonsillitis with dehydration|c|Sore throat, fever and refusing to drink|Exudative tonsils|Throat swab: Group A Streptococcus|Phenoxymethylpenicillin by age PO for 10 days;IV fluids if unable to drink|Quinsy > trismus > ENT drainage
Peritonsillar abscess (quinsy) in a teenager|t|Severe one-sided sore throat and muffled voice|Trismus;Uvula deviated|Clinical diagnosis|Needle aspiration;Benzylpenicillin IV|Airway compromise > stridor > ENT
Retropharyngeal abscess|k|Fever, neck stiffness and refusal to eat|Neck held extended|Lateral neck X-ray: widened prevertebral space|IV antibiotics;Surgical drainage|Airway obstruction > stridor > airway team
Acute otitis media with mastoiditis|k|Ear pain and swelling behind the ear|Protruding ear;Mastoid tenderness|CT: mastoid opacification|Ceftriaxone IV;ENT review|Intracranial abscess > headache > imaging
Periorbital cellulitis|c|Swollen red eyelid after a cold|Eyelid swelling, normal eye movements|Clinical;CT if signs of orbital spread|Co-amoxiclav by weight|Orbital cellulitis > painful eye movements > IV antibiotics, CT
Orbital cellulitis|c|Swollen eye with painful movements and fever|Proptosis;Ophthalmoplegia|CT orbit: subperiosteal abscess|Ceftriaxone with metronidazole IV;Urgent ophthalmology and ENT|Vision loss > reduced acuity > emergency drainage
Laryngomalacia|i|Noisy breathing since birth, worse feeding|Inspiratory stridor|Flexible laryngoscopy: omega-shaped epiglottis|Reassurance;Supraglottoplasty if severe|Failure to thrive > poor weight gain > surgery
Obstructive sleep apnoea from adenotonsillar hypertrophy|c|Snoring with pauses and daytime tiredness|Large tonsils|Sleep study: obstructive apnoea|Adenotonsillectomy|Post-tonsillectomy bleed > fresh bleeding > ENT emergency

# Paediatrics — infection and fever
@sys infect
@age c
@unit p
@los 2-6
@nurse Temperature, heart rate, capillary refill and paediatric early warning score;Sepsis screen;Hydration and wet nappies;Isolation if infectious
@teach Return for a non-blanching rash, drowsiness, fast breathing or poor feeding;Keep up with immunisations
@pri Recognise sepsis in children and give antibiotics within an hour
Fever in an infant under 3 months|i|Fever of 38.2 in a 6-week-old|Irritable|Blood, urine and CSF cultures;CRP: 64 mg/L|Ceftriaxone 80 mg/kg IV (add amoxicillin under 1 month);Full septic screen|Bacterial meningitis > bulging fontanelle > LP, treat
Bacterial meningitis in a child|k|Fever, vomiting and drowsiness|Neck stiffness;Petechiae|CSF: neutrophils, low glucose;Gram stain: diplococci|Ceftriaxone 80 mg/kg IV;Dexamethasone 0.15 mg/kg IV 6-hourly if over 3 months|Raised ICP > bradycardia, high BP > neuro-protection
Urinary tract infection in an infant|i|Fever and vomiting|No focus|Catheter urine: E. coli|Ceftriaxone IV then oral;Renal ultrasound|Urosepsis > shock > fluids
Hand, foot and mouth disease|k|Mouth ulcers and spots on hands and feet|Vesicles|Clinical diagnosis|Paracetamol;Fluids|Dehydration > poor drinking > fluids
Chickenpox with secondary bacterial infection|k|Spots now red and spreading with fever|Cellulitis around lesions|Swab: Group A Streptococcus|Flucloxacillin plus phenoxymethylpenicillin;Avoid ibuprofen in chickenpox|Necrotising fasciitis > severe pain > surgery
Measles in a child|k|Fever, cough, red eyes and rash from the face down|Koplik spots|Measles IgM: positive|Vitamin A 200,000 IU PO for 2 days (over 1 year);Airborne isolation|Pneumonia > breathless > oxygen
Roseola infantum|i|High fever for 3 days then a rash as fever falls|Rose-pink rash|Clinical diagnosis|Paracetamol;Reassure|Febrile convulsion > fit > recovery position
Slapped cheek syndrome (parvovirus B19)|c|Red cheeks then lacy rash|Lacy limb rash|Clinical diagnosis|Supportive care|Aplastic crisis in haemolytic disease > pale > FBC
Scarlet fever with toxin|c|Fever and sandpaper rash|Strawberry tongue|Throat swab: Group A Streptococcus|Phenoxymethylpenicillin for 10 days|Invasive Group A strep > rapidly unwell > IV antibiotics
Septic arthritis of the knee (child)|c|Hot swollen knee and fever|Refuses to bend the knee|Joint aspirate: Staphylococcus aureus|Washout;Flucloxacillin IV|Growth plate damage > follow-up
Mycoplasma encephalitis|c|Confusion after a chest infection|Drowsy|CSF PCR: Mycoplasma|Macrolide;Supportive care|Seizures > fit > anticonvulsants
Malaria in a returning child traveller|c|Fever after visiting relatives in Nigeria|Splenomegaly|Blood film: P. falciparum 3%|Artesunate IV by weight|Hypoglycaemia > glucose 2.5 > IV dextrose
Typhoid fever in a child|c|Fever for 10 days and abdominal pain after travel|Rose spots|Blood culture: Salmonella Typhi|Ceftriaxone by weight IV|Perforation > peritonism > surgery
Tuberculosis in a child (primary)|c|Weight loss and cough;household contact with TB|Lymphadenopathy|Chest X-ray: hilar nodes;Gastric aspirate: Mycobacterium tuberculosis|Four-drug treatment by weight|TB meningitis > irritability > LP
Toxic shock in a burnt child|k|Fever, rash and diarrhoea 2 days after a small scald|Erythroderma;Hypotension|Clinical diagnosis|Fluid resuscitation;Flucloxacillin with clindamycin IV|Multi-organ failure > PICU
Paediatric inflammatory multisystem syndrome|c|Fever, abdominal pain and rash after COVID|Hypotension;Red eyes|Ferritin and troponin: high;Echo: coronary dilatation|Intravenous immunoglobulin;Methylprednisolone|Shock > PICU
Eczema herpeticum|k|Worsening eczema with punched-out sores and fever|Monomorphic punched-out erosions|Swab PCR: HSV-1|Aciclovir IV by weight;Eye review if near eyes|Herpes keratitis > red eye > ophthalmology
Impetigo|k|Golden crusted sores around the nose|Honey-coloured crusts|Clinical diagnosis|Hydrogen peroxide 1% cream or fusidic acid TOP;Exclude from nursery until crusted|Post-streptococcal glomerulonephritis > dark urine > urine check
Head lice with secondary infection|c|Itchy scalp with sores|Lice and nits|Clinical diagnosis|Wet combing or dimeticone lotion|Impetigo > crusted sores > treat

# Paediatrics — gastro, surgery and nutrition
@sys gi
@age c
@unit p
@los 2-5
@nurse Hydration assessment and fluid balance;Daily weight;Stool and vomit chart;Nil by mouth if surgical;Paediatric early warning score
@teach Give small frequent drinks of oral rehydration solution;Return for green vomit, blood in stool or a very sleepy child
@pri Assess dehydration and recognise surgical emergencies in children
Intussusception|k M|Episodes of screaming with legs drawn up and redcurrant-jelly stool|Sausage-shaped abdominal mass|Ultrasound: target sign|Air enema reduction;Surgery if fails|Perforation > peritonism > surgery
Pyloric stenosis|i M|Projectile non-bilious vomiting at 5 weeks, hungry after|Olive mass in the epigastrium|Ultrasound: thickened pylorus;Gas: hypochloraemic alkalosis|Correct fluids and electrolytes first;Pyloromyotomy|Hypokalaemia > weakness > replacement
Malrotation with midgut volvulus|n|Green (bilious) vomiting in a newborn|Distension later|Upper GI contrast: corkscrew duodenum|Emergency Ladd procedure|Bowel necrosis > shock > surgery
Hirschsprung disease|n M|No meconium in 48 hours and distension|Explosive stool after rectal examination|Rectal suction biopsy: absent ganglion cells|Rectal washouts;Pull-through surgery|Enterocolitis > fever, diarrhoea > IV antibiotics
Acute appendicitis in a child|c|Pain moving to the right lower abdomen|Tender right iliac fossa|Ultrasound: inflamed appendix|Laparoscopic appendicectomy;Antibiotics|Perforation > generalised peritonitis > surgery
Gastro-oesophageal reflux disease in an infant|i|Frequent vomiting and arching with feeds|Thriving|Clinical diagnosis|Smaller frequent feeds;Feed thickener;Omeprazole if oesophagitis|Failure to thrive > poor weight gain > review
Cow's milk protein allergy|i|Vomiting, eczema and blood in stool|Eczema|Clinical diagnosis with elimination trial|Extensively hydrolysed formula;Maternal dairy exclusion if breastfed|Faltering growth > poor weight > dietitian
Coeliac disease in a child|c|Poor growth, bloated tummy and diarrhoea|Wasted buttocks|tTG IgA: very high|Gluten-free diet|Iron deficiency > pale > iron
Constipation with faecal impaction|c|No stool for 10 days with overflow soiling|Palpable faecal mass|Clinical diagnosis|Macrogol disimpaction regimen;Maintenance and toileting routine|Urinary retention > painful bladder > disimpaction
Biliary atresia|i|Jaundice beyond 2 weeks with pale stools|Hepatomegaly|Conjugated bilirubin: high;Ultrasound: absent gallbladder|Kasai portoenterostomy before 60 days|Cholangitis > fever > IV antibiotics
Choledochal cyst|c|Jaundice and abdominal pain|Right upper quadrant mass|MRCP: dilated bile duct cyst|Surgical excision|Cholangitis > fever > antibiotics
Gastroschisis|n|Bowel outside the abdomen at birth beside the umbilicus|Exposed bowel, no sac|Clinical diagnosis|Wrap bowel in cling film, lie on the side;IV fluids;Surgical closure|Bowel ischaemia > dusky bowel > urgent surgery
Exomphalos|n|Abdominal contents in a sac at the umbilicus|Covered sac|Echocardiogram: check for heart defects;Genetic testing|Protect the sac;Staged closure|Sac rupture > emergency surgery
Oesophageal atresia with tracheo-oesophageal fistula|n|Frothy saliva and choking on first feed|Cannot pass NG tube|X-ray: tube coiled in the upper pouch|Replogle tube on continuous suction;Nurse head-up;Surgical repair|Aspiration pneumonia > breathless > antibiotics
Congenital diaphragmatic hernia|n|Severe breathing difficulty at birth|Scaphoid abdomen;Heart sounds on the right|Chest X-ray: bowel loops in the chest|Intubate immediately — no bag-mask ventilation;NG decompression;Surgery when stable|Pulmonary hypertension > hypoxia > specialist ventilation
Duodenal atresia|n|Bilious vomiting on day 1;Down syndrome|Not distended|X-ray: double-bubble sign|NG decompression;Duodenoduodenostomy|Dehydration > fluids
Anorectal malformation|n|No anal opening at birth|Absent anus|Clinical examination|Colostomy then reconstruction|Obstruction > distension > surgery
Inguinal hernia in an infant|i M|Groin lump when crying|Reducible inguinal swelling|Clinical diagnosis|Surgical repair soon (incarceration risk)|Incarcerated hernia > irreducible tender lump > reduction, surgery
Undescended testis|i M|Empty scrotum on one side|Testis palpable in the groin|Clinical examination|Orchidopexy at 6–12 months|Torsion > pain > surgery
Hypospadias|n M|Urethral opening on the underside of the penis|Ventral meatus;Hooded foreskin|Clinical examination|Avoid circumcision;Surgical repair at 6–18 months|Fistula after repair > leak > review
Severe dehydration from rotavirus|k|Watery diarrhoea and vomiting for 3 days|Sunken eyes;Lethargic|Sodium: 132 mmol/L;Bicarbonate: low|Sodium chloride 0.9% 10 mL/kg IV bolus then replacement over 24 hours|Hypernatraemia > Na rising > slow correction
Moderate acute malnutrition|k|Poor weight gain and frequent infections|Thin, no oedema|MUAC: 12.0 cm|Ready-to-use supplementary food;Treat infections|Severe malnutrition > oedema > admission
Kwashiorkor|k|Swollen feet and face with skin peeling|Bilateral pitting oedema;Flaky paint dermatosis|Albumin: low|Admit to a therapeutic feeding programme;F-75 then F-100 feeds;Antibiotics|Refeeding syndrome > heart failure > slow feeding
Iron deficiency anaemia in a toddler|k|Pale and drinking lots of cow's milk|Pale|Haemoglobin: 74 g/L;Ferritin: 4 µg/L|Sodium feredetate or ferrous sulfate by weight;Limit cow's milk to 500 mL|Heart failure if severe > breathless > careful transfusion
Lead poisoning in a child|k|Abdominal pain and irritability;eats paint chips|Pale|Blood lead: high;Film: basophilic stippling|Remove the source;Chelation if high|Encephalopathy > seizures > emergency chelation
Button battery ingestion|k|Swallowed a coin battery|Drooling|X-ray: double-ring sign in the oesophagus|Emergency endoscopic removal;Honey every 10 minutes if under 12 hours and no contraindication|Oesophageal perforation or fistula > bleeding > surgery
Magnet ingestion (multiple)|k|Swallowed several magnets|Abdominal pain|X-ray: multiple magnets|Urgent endoscopic or surgical removal|Bowel perforation > peritonitis > surgery
Henoch–Schönlein purpura|c|Purple rash on legs and bottom with tummy and joint pain|Palpable purpura|Urinalysis: blood and protein|Supportive care;Monitor BP and urine for 6 months|Intussusception > colicky pain > ultrasound

# Paediatrics — neurology, endocrine and other
@sys neuro
@age c
@unit p
@los 2-5
@nurse Neurological observations and seizure chart;Glucose monitoring;Safety and supervision;Parent education
@teach Follow the rescue plan for seizures and record events;Return if the child is drowsy or unusual
@pri Keep the airway safe, stop seizures and check glucose
Complex febrile seizure|k|Seizure lasting 18 minutes with fever|Postictal|Glucose: normal;Exclude meningitis|Buccal midazolam by age;Treat the fever cause|Status epilepticus > ongoing seizure > IV lorazepam
Status epilepticus in a child|c|Continuous seizure for 10 minutes|Generalised convulsion|Glucose: normal|Buccal midazolam then IV lorazepam 0.1 mg/kg;Levetiracetam 40 mg/kg IV|Respiratory depression > airway support
Infantile spasms (West syndrome)|i|Clusters of jerks on waking with loss of skills|Developmental regression|EEG: hypsarrhythmia|Prednisolone or vigabatrin per specialist|Developmental delay > early therapy
Absence epilepsy|c F|Staring spells many times a day|Hyperventilation triggers absence|EEG: 3 Hz spike-and-wave|Ethosuximide by weight|School difficulties > support
Cerebral palsy with aspiration|c|Cough with feeds and chest infections|Spastic quadriplegia|Videofluoroscopy: aspiration|Gastrostomy;Chest physiotherapy|Pneumonia > fever > antibiotics
Hydrocephalus in an infant|i|Head growing fast and vomiting|Bulging fontanelle;Sun-setting eyes|Cranial ultrasound: dilated ventricles|Ventriculoperitoneal shunt|Shunt blockage > vomiting > neurosurgery
Brain abscess from cyanotic heart disease|c|Headache, fever and vomiting;tetralogy of Fallot|Focal weakness|MRI: ring-enhancing lesion|Drainage;IV antibiotics|Rupture > deterioration > surgery
Spinal muscular atrophy|i|Floppy baby with weak cry|Tongue fasciculations;Areflexia|Genetic test: SMN1 deletion|Disease-modifying therapy;Respiratory support|Respiratory failure > ventilation
Guillain–Barré in a child|c|Leg pain then weakness walking|Areflexia|Nerve conduction: demyelination;CSF: high protein|IV immunoglobulin|Respiratory failure > falling vital capacity > PICU
Diabetic ketoacidosis in a child|c|Vomiting, tummy pain and fast breathing|Kussmaul breathing;Dehydrated|pH 7.08;Glucose: 28 mmol/L;Ketones: 6 mmol/L|Paediatric DKA protocol: cautious fluid replacement over 48 hours;Insulin 0.05–0.1 units/kg/h IV after 1 hour of fluids|Cerebral oedema > headache, slowing heart rate > mannitol or hypertonic saline
New type 1 diabetes in a child|c|Thirst, bedwetting and weight loss|Thin|Glucose: 22 mmol/L;Ketones: 1.2 mmol/L|Subcutaneous insulin;Diabetes education for the family|Hypoglycaemia > shaky, sweaty > glucose
Congenital hypothyroidism|n|Prolonged jaundice and sleepy feeding;newborn screen positive|Large tongue;Umbilical hernia|TSH: very high;Free T4: low|Levothyroxine 10–15 micrograms/kg PO daily|Developmental delay if late > early treatment
Precocious puberty|c F|Breast development at 6|Tanner stage 3|LH: pubertal;MRI: normal|GnRH analogue|Short adult height > treatment
Growth hormone deficiency|c|Short and slow growing|Height below the 0.4th centile|IGF-1: low;Stimulation test: low GH|Growth hormone injections|Slipped epiphysis > limp > review
Nephrotic syndrome in a child|k|Puffy eyes in the morning|Generalised oedema|Urine protein:creatinine ratio: very high;Albumin: 14 g/L|Prednisolone 60 mg/m² PO daily|Spontaneous peritonitis > fever, abdominal pain > antibiotics
Nocturnal enuresis|c|Wets the bed most nights at 8|Normal examination|Urinalysis: normal|Enuresis alarm;Desmopressin for short-term use|Hyponatraemia with desmopressin and fluids > restrict evening fluids
Vesicoureteric reflux with recurrent UTI|k F|Repeated urinary infections with fever|Normal examination|MCUG: grade IV reflux|Antibiotic prophylaxis;Surgical correction if breakthrough infections|Kidney scarring > DMSA scan
Sudden infant collapse (brief resolved unexplained event)|i|Went limp and pale for 30 seconds|Normal now|ECG, glucose and observation|Admit for observation if higher risk;Basic life support training for parents|Recurrence > further investigation
Acute lymphadenitis of the neck|k|Swollen tender neck lump and fever|Tender node|Ultrasound: abscess|Co-amoxiclav;Drainage if abscess|Deep neck spread > stridor > imaging
Atopic eczema flare|k|Itchy red weeping skin|Eczema in flexures|Clinical diagnosis|Emollients liberally;Hydrocortisone 1% cream TOP twice daily to flares|Eczema herpeticum > punched-out sores > aciclovir
Accidental ingestion of iron tablets|k|Swallowed mother's iron tablets|Vomiting|Serum iron at 4 hours: high;X-ray: tablets|Desferrioxamine IV if severe|Liver failure > jaundice > specialist care
Safeguarding concern with burns|k|Cigarette-sized burns on the arms|Circular burns of different ages|Skeletal survey|Safeguarding referral;Wound care|Further harm > protection plan
Sickle cell dactylitis|i|Swollen painful hands and feet in a baby|Dactylitis|Haemoglobin electrophoresis: HbSS|Analgesia;Fluids;Penicillin prophylaxis|Sepsis > fever > IV antibiotics

# Neonatology
@sys repro
@age n
@unit p
@los 3-10
@nurse Thermoregulation (incubator or skin-to-skin);Feeding support and weights;Glucose monitoring for at-risk babies;Neonatal early warning observations;Infection prevention and hand hygiene
@teach Keep the baby warm and feed on demand;Return for yellow skin, poor feeding, fever or floppiness
@pri Keep the newborn warm, fed and glucose-safe while watching for sepsis
Respiratory distress syndrome of prematurity|n|Grunting and recession soon after birth at 29 weeks|Recession;Grunting|Chest X-ray: ground-glass with air bronchograms|Surfactant via the endotracheal tube or less-invasive method;CPAP|Pneumothorax > sudden deterioration > drain
Transient tachypnoea of the newborn|n|Fast breathing after elective caesarean at 38 weeks|Tachypnoea, no distress|Chest X-ray: fluid in the fissures|Supportive oxygen|Persistent distress > reassess
Meconium aspiration syndrome|n|Breathing difficulty after thick meconium at birth|Barrel chest|Chest X-ray: patchy infiltrates|Respiratory support;Antibiotics if infection suspected|Persistent pulmonary hypertension > hypoxia > specialist ventilation
Persistent pulmonary hypertension of the newborn|n|Cyanosis not improving with oxygen|Pre- and post-ductal SpO2 difference|Echo: right-to-left shunt|Ventilation;Inhaled nitric oxide|Hypoxic damage > ECMO
Early-onset neonatal sepsis (Group B strep)|n|Grunting and poor feeding at 12 hours|Mottled;Unstable temperature|Blood cultures: Group B Streptococcus|Benzylpenicillin 25 mg/kg IV 12-hourly with gentamicin|Meningitis > seizures > LP
Late-onset neonatal sepsis|n|Poor feeding and apnoeas at 3 weeks;premature|Mottled|Blood cultures: coagulase-negative staphylococcus|Flucloxacillin with gentamicin IV|Shock > fluids
Neonatal herpes simplex infection|n|Vesicles and seizures at 10 days|Vesicular rash|Swab and CSF PCR: HSV|Aciclovir 20 mg/kg IV 8-hourly|Encephalitis > seizures
Necrotising enterocolitis|n|Distended abdomen and bloody stools;premature|Distended tender abdomen|X-ray: pneumatosis intestinalis|Stop feeds, NG decompression;IV antibiotics;Surgery if perforation|Perforation > free air > surgery
Neonatal hypoglycaemia|n|Jittery baby;mother has diabetes|Jittery|Glucose: 1.6 mmol/L|Feed and buccal dextrose gel 40%;IV glucose 10% if persistent|Seizure > fit > IV glucose
Hypoxic-ischaemic encephalopathy|n|Floppy and not breathing well after a difficult birth|Hypotonia;Seizures|Cord gas: pH 6.9|Therapeutic hypothermia to 33.5 °C for 72 hours within 6 hours|Seizures > anticonvulsants
Neonatal abstinence syndrome|n|High-pitched cry and tremors;mother on methadone|Tremor;Poor feeding|Withdrawal score|Supportive care, swaddling;Oral morphine if severe|Seizures > fit > review
Neonatal jaundice from ABO incompatibility|n|Jaundice in the first 24 hours|Jaundice|Bilirubin: above treatment line;DAT: positive|Intensive phototherapy;Exchange transfusion if very high|Kernicterus > lethargy, arching > emergency exchange
Breast milk jaundice|n|Jaundice at 3 weeks in a thriving baby|Thriving|Conjugated bilirubin: normal|Reassure and continue breastfeeding|Missed biliary atresia > pale stools > check conjugated bilirubin
Haemolytic disease of the newborn (rhesus)|n|Pale and swollen at birth|Hydrops|DAT: positive;Haemoglobin: low|Exchange transfusion;Phototherapy|Heart failure > ventilation
Congenital cyanotic heart disease (transposition)|n|Blue baby within hours of birth|Cyanosis, no murmur|Echocardiogram: transposition of the great arteries|Alprostadil infusion to keep the duct open;Balloon septostomy|Apnoea on alprostadil > ventilation
Duct-dependent coarctation in a newborn|n|Grey, breathless and cold at 5 days|Absent femoral pulses|Echocardiogram: severe coarctation|Alprostadil infusion|Shock > inotropes
Hypoplastic left heart syndrome|n|Collapse as the duct closes|Grey, poor pulses|Echocardiogram: small left ventricle|Alprostadil;Staged surgery|Cardiac arrest > resuscitation
Patent ductus arteriosus in a preterm baby|n|Bounding pulses and breathing worse;premature|Continuous murmur|Echocardiogram: large PDA|Fluid restriction;Ibuprofen or paracetamol for closure|Heart failure > review
Bronchopulmonary dysplasia|n|Still needing oxygen at 36 weeks corrected|Crackles|Chest X-ray: chronic changes|Home oxygen;Nutrition|Viral infection > deterioration > admission
Retinopathy of prematurity|n|Screening finding in a 26-week baby|Abnormal retinal vessels|Eye screen: stage 3 plus disease|Laser or anti-VEGF injection|Retinal detachment > blindness
Intraventricular haemorrhage|n|Sudden drop in haemoglobin and seizures;27 weeks|Bulging fontanelle|Cranial ultrasound: grade 3 haemorrhage|Supportive care;Monitor head growth|Post-haemorrhagic hydrocephalus > shunt
Neonatal polycythaemia|n|Plethoric jittery baby|Ruddy|Haematocrit: 0.72|Fluids;Partial exchange if symptomatic|Hypoglycaemia > check glucose
Vitamin K deficiency bleeding|n|Bleeding from the umbilicus at 3 days;no vitamin K|Oozing|PT: very prolonged|Vitamin K 1 mg IV;FFP if severe|Intracranial bleed > seizures > imaging
Neonatal alloimmune thrombocytopenia|n|Petechiae at birth|Petechiae|Platelets: 15 × 10⁹/L|Antigen-negative platelets;IVIG|Intracranial haemorrhage > scan
Congenital CMV infection|n|Small baby with petechiae|Microcephaly;Hepatosplenomegaly|Urine CMV PCR within 3 weeks: positive|Valganciclovir|Hearing loss > audiology follow-up
Congenital syphilis|n|Snuffles and rash on palms|Hepatosplenomegaly|Treponemal tests: positive|Benzylpenicillin IV for 10 days|Bone involvement > pseudoparalysis
Congenital toxoplasmosis|n|Seizures with calcifications|Chorioretinitis|Toxoplasma IgM: positive|Pyrimethamine with sulfadiazine|Vision loss > follow-up
Neonatal conjunctivitis (gonococcal)|n|Swollen eyes with pus at 3 days|Purulent discharge|Swab: Neisseria gonorrhoeae|Ceftriaxone IV;Eye irrigation|Corneal perforation > blindness
Neonatal tetanus|n|Unable to suck at 7 days;home birth|Spasms|Clinical diagnosis|Tetanus immunoglobulin;Metronidazole;Quiet dark room|Death > high mortality
Erb palsy|n|Floppy arm after shoulder dystocia|Waiter's tip position|Clinical diagnosis|Physiotherapy|Persistent weakness > nerve surgery
Cephalohaematoma|n|Swelling on the head not crossing suture lines|Fluctuant swelling|Clinical diagnosis|Observation|Jaundice > bilirubin check
Subgaleal haemorrhage|n|Boggy swelling across the head after ventouse|Fluctuant scalp;Pale|Haemoglobin: falling|Resuscitation with blood|Shock > transfusion
Neonatal hypothermia|n|Cold baby born at home in winter|Temperature 34.8|Glucose: low|Skin-to-skin or incubator rewarming;Check glucose|Hypoglycaemia > glucose
Down syndrome newborn assessment|n|Baby with features of Down syndrome|Hypotonia;Single palmar crease|Karyotype: trisomy 21;Echo: AVSD|Feeding support;Cardiac review|Duodenal atresia > vomiting > X-ray
Cleft lip and palate|n|Feeding difficulty with a cleft|Unilateral cleft|Clinical diagnosis|Special bottles;Surgical repair at 3 and 9 months|Aspiration > feeding difficulty > specialist team
Tongue-tie|n|Painful breastfeeding|Short frenulum|Clinical diagnosis|Frenotomy if feeding problems|Bleeding > pressure
`;
