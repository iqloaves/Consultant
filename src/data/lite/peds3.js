// Further general paediatric conditions (format in build.js).
export default `
# Paediatrics — respiratory and ENT
@sys resp
@age c
@unit peds
@los 1-4
@nurse Observations with paediatric early warning score;Oxygen saturation and work of breathing;Hydration and feeding;Parent involvement and reassurance;Safeguarding awareness
@teach How to spot breathing difficulty;Fever and fluid advice
@pri Support breathing and hydration and treat the cause
@rx Paracetamol 15 mg/kg PO 6-hourly
Croup (laryngotracheobronchitis)|k @p d0-1|Barking cough and stridor at night|Stridor at rest|Clinical|Dexamethasone 0.15 mg/kg PO;Nebulised adrenaline if severe|Respiratory failure > airway team
Spasmodic croup|k @p d0-1|Recurrent sudden night-time croup without fever|Stridor|Clinical|Dexamethasone|Recurrence > review
Recurrent croup with subglottic stenosis|k @p d2-4|Repeated croup after neonatal intubation|Biphasic stridor|Airway endoscopy|Laser or reconstruction|Airway obstruction > review
Bronchiolitis in an ex-preterm infant|i @p d3-7|Coughing and poor feeding at 2 months;born at 30 weeks|Recession;Crackles|NPA: RSV|Oxygen;Nasogastric feeds|Apnoea > monitor
Pneumonia with parapneumonic effusion in a child|c @p d5-10|Fever and chest pain for 5 days|Dull base|Ultrasound: effusion|IV antibiotics;Chest drain if large|Empyema > review
Chronic suppurative lung disease in a child|c @p d7-14|Wet cough for months|Clubbing|CT: bronchiectasis|Airway clearance;Antibiotics|Lung damage > review
Protracted bacterial bronchitis|k @p d0-1|Wet cough for 6 weeks|Normal|CXR: normal|Amoxicillin–clavulanate 2 weeks|Bronchiectasis > review
Congenital lobar emphysema|i @p d3-5|Increasing breathlessness in first weeks|Hyperresonant side|CXR: hyperinflated lobe|Lobectomy|Respiratory failure > review
Tracheomalacia|i @p d2-4|Barking cough and noisy breathing on crying|Expiratory wheeze|Bronchoscopy|Supportive;Aortopexy if severe|Apnoea > review
Subglottic haemangioma|i @p d3-5|Worsening stridor at 3 months with skin strawberry mark|Biphasic stridor|Airway endoscopy|Propranolol|Airway obstruction > urgent
Vocal cord palsy in an infant|i @p d3-7|Stridor and weak cry after heart surgery|Stridor|Laryngoscopy|Feeding support|Aspiration > review
Acute sinusitis with periorbital spread|c @p d3-5|Swollen eye after cold|Swollen lids|CT if proptosis|IV antibiotics|Orbital abscess > review
Neck abscess in a toddler|k @p d3-5|Swollen hot neck lump|Fluctuant node|Ultrasound: abscess|IV antibiotics;Drainage|Airway compromise > review
Atypical mycobacterial lymphadenitis|k @p d2-4|Painless purple neck node|Violaceous node|Biopsy: atypical mycobacteria|Excision|Fistula > review
Recurrent tonsillitis for tonsillectomy|c @p d1-2|Seven episodes in a year|Normal|Clinical|Tonsillectomy|Haemorrhage > review
Nasal foreign body (bead)|k @p d0-1|Smelly one-sided nasal discharge|Bead seen|Clinical|Removal|Aspiration > careful removal
# Paediatrics — gut, kidney and general
@sys gi
@age c
@unit peds
@los 1-4
@nurse Observations with paediatric early warning score;Hydration and fluid balance;Weight and growth chart;Parent involvement and reassurance;Safeguarding awareness
@teach Feeding and hydration advice;When to return
@pri Restore hydration and nutrition and treat the cause
@rx Paracetamol 15 mg/kg PO 6-hourly
Gastroenteritis with moderate dehydration|k @p d1-2|Diarrhoea and vomiting for 2 days|Dry mouth|Clinical|Oral rehydration solution via NG tube|Hypernatraemia > bloods
Hypernatraemic dehydration from gastroenteritis|i @p d3-5|Doughy skin and irritability|Doughy skin|Sodium: 162|Slow correction over 48 hours|Cerebral oedema > slow rehydration
Threadworm infestation|c @p d0-1|Itchy bottom at night|Normal|Sellotape test|Mebendazole for household|Recurrence > hygiene
Infant regurgitation (posseting)|i @p d0-1|Small vomits after feeds in thriving baby|Normal|Clinical|Reassure|None > reassure
Paediatric Crohn disease|t @p d7-14|Weight loss and delayed puberty with diarrhoea|Perianal tags|Calprotectin: high;Colonoscopy|Exclusive enteral nutrition|Growth failure > review
Paediatric ulcerative colitis|t @p d7-14|Bloody diarrhoea in a teenager|Tender|Colonoscopy|IV steroids|Toxic megacolon > review
Acute pancreatitis in a child|c @p d3-7|Abdominal pain after bike handlebar injury|Epigastric bruise|Lipase: high|Fluids;Analgesia|Pseudocyst > review
Gallstones in a child with sickle cell disease|t @p d2-4|Right upper pain|Tender|Ultrasound: pigment stones|Cholecystectomy|Cholangitis > review
Incarcerated inguinal hernia in an infant|i M @p d1-2|Irritable infant with tender groin lump|Irreducible lump|Clinical|Reduction;Early repair|Testicular ischaemia > urgent
Urinary tract infection with renal scarring|c F @p d3-5|Recurrent febrile UTIs|Normal|DMSA: scarring|Prophylaxis|Hypertension > monitor
Henoch–Schönlein purpura nephritis|c @p d3-7|Blood in urine 4 weeks after HSP|Normal|Urine protein: high|ACE inhibitor;Steroids|Kidney failure > review
Post-infectious glomerulonephritis in a child|c M @p d3-7|Cola urine and puffy eyes after impetigo|Hypertension|C3: low;ASO high|Fluid restriction;Furosemide|Hypertensive encephalopathy > BP
Idiopathic hypercalciuria|c @p d0-1|Recurrent haematuria|Normal|Urine calcium: high|Fluids;Thiazide|Stones > review
Childhood hypertension (renal cause)|c @p d3-5|High BP found at check|Bruit|Ultrasound;Renin|Antihypertensive|End-organ damage > review
# Paediatrics — neurology, blood and development
@sys neuro
@age c
@unit peds
@los 1-4
@nurse Observations with paediatric early warning score;Neurological observations;Seizure and safety plan;Parent involvement and reassurance;Safeguarding awareness
@teach Seizure first aid and safety;When to call an ambulance
@pri Keep the child safe and treat the cause
@rx Paracetamol 15 mg/kg PO 6-hourly
Simple febrile seizure|k @p d0-1|Short generalised seizure with fever|Normal after|Clinical;Find fever source|Treat fever source;Reassure|Recurrence > education
Reflex anoxic seizures|k @p d0-1|Goes pale and stiff after a bump|Normal|ECG|Reassure|None > reassure
Benign paroxysmal vertigo of childhood|k @p d0-1|Sudden brief unsteadiness episodes|Normal|Clinical|Reassure|Migraine later > review
PANDAS-like tics after strep|c M @p d1-3|Sudden tics and OCD after sore throat|Tics|ASO|Penicillin;Behavioural therapy|Persistence > review
Acute cerebellar ataxia after varicella|k @p d2-4|Unsteady walk a week after chickenpox|Ataxia|MRI: normal|Supportive|Persistence > review
Head injury in a toddler with scalp haematoma|k @p d0-1|Fell from a table|Large boggy haematoma|CT if criteria met|Observation|Skull fracture > review
Concussion in a teenager|t M @p d0-1|Head knock in rugby|Headache|Clinical|Graded return to learn and play|Second impact > avoid sport
Global developmental delay|k @p d1-3|Not walking or talking at 2|Hypotonia|Genetic and metabolic tests|Child development team|Diagnosis > genetics
Developmental coordination disorder|c M @p d0-1|Clumsy with poor handwriting|Clumsy|Clinical|Occupational therapy|School difficulty > support
Speech and language delay|k M @p d0-1|Few words at 2½|Normal hearing|Hearing test|Speech therapy|Learning difficulty > review
Haemophilia A in a toddler with haemarthrosis|k M @p d1-3|Swollen knee after a fall|Haemarthrosis|Factor VIII: <1%|Factor VIII concentrate|Joint damage > prophylaxis
Severe chronic neutropenia|i @p d5-10|Recurrent deep infections and gum disease|Ulcers|Neutrophils: 0.1|G-CSF|Sepsis > review
Febrile neutropenia in a child with leukaemia|c @p d3-7|Fever during chemotherapy|Febrile|Neutrophils: 0.1|IV antibiotics within 1 hour|Sepsis > urgent
# Paediatrics — skin, bones and joints
@sys msk
@age c
@unit peds
@los 0-3
@nurse Observations with paediatric early warning score;Pain score with age-appropriate tool;Skin and limb checks;Parent involvement and reassurance;Safeguarding awareness
@teach Pain relief and activity advice;When to return
@pri Relieve pain and protect growth and function
@rx Ibuprofen 10 mg/kg PO 8-hourly
Sever disease|c M @p d0-1|Heel pain in a footballer|Tender heel|Clinical|Heel pads;Rest|Persistence > reassure
Flat feet in a child|k @p d0-1|Parents worried about flat feet|Flexible flat feet|Clinical|Reassure|None > reassure
Growing pains|c @p d0-1|Night leg pain with normal days|Normal|Bloods: normal|Reassure;Massage|Missed tumour > red flags
Juvenile osteochondritis dissecans|t M @p d1-2|Knee pain and locking|Effusion|MRI: lesion|Rest;Surgery if loose|Arthritis > review
Molluscum contagiosum in a child|c @p d0-1|Pearly spots in a child with eczema|Umbilicated papules|Clinical|Reassure|Eczema > emollients
Napkin dermatitis with candida|i @p d0-1|Red nappy area with satellite spots|Satellite lesions|Clinical|Topical antifungal;Barrier cream|Persistence > review
Infantile seborrhoeic dermatitis (cradle cap)|i @p d0-1|Greasy scales on scalp|Scales|Clinical|Emollient|None > reassure
Urticaria in a child after viral infection|k @p d0-1|Widespread hives with a cold|Wheals|Clinical|Antihistamine|Anaphylaxis > rare
`;
