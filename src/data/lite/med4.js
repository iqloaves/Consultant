// Further internal medicine: kidney, hormones, nerves, blood and joints (format in build.js).
export default `
# Nephrology — further diagnoses
@sys renal
@age m
@los 2-6
@nurse Fluid balance and daily weight;Urine output;Electrolyte and drug-level monitoring;BP control;Renal diet advice
@teach Medicines to avoid with kidney disease;When to seek help
@pri Protect kidney function, correct electrolytes and treat the cause
@rx Paracetamol 1 g PO 6-hourly
C3 glomerulopathy|y @w d5-10|Blood and protein in urine with low complement|Oedema|C3: very low;Biopsy: C3 dominant|Immunosuppression;Specialist therapy|Kidney failure > review
Fibrillary glomerulonephritis|m @w d5-7|Nephrotic syndrome with haematuria|Oedema|Biopsy: DNAJB9-positive fibrils|Rituximab|Kidney failure > review
Staphylococcus-associated glomerulonephritis|o M @w d7-14|Kidney injury during MRSA bacteraemia|Rash|Biopsy: IgA-dominant GN|Treat infection|Dialysis > review
Thin basement membrane disease|y F @w d0-1|Persistent microscopic haematuria|Normal|Biopsy: thin GBM|Monitor BP and protein|Progression > rare
Light chain deposition disease|o @w d5-10|Proteinuria and kidney decline|Oedema|Biopsy: kappa deposits|Plasma-cell directed therapy|Kidney failure > review
Hepatitis B-associated membranous nephropathy|y M @w d5-7|Nephrotic syndrome with hepatitis B|Oedema|HBsAg: positive;Biopsy: membranous|Antiviral therapy|Thrombosis > review
Proximal renal tubular acidosis (type 2)|c @p d3-5|Poor growth and low bicarbonate|Small|Bicarbonate: 14;Urine pH appropriately low|High-dose bicarbonate|Rickets > review
Hypokalaemic nephropathy|m F @w d3-5|Long-term laxative misuse with kidney impairment|Thin|Potassium: 2.4;Creatinine: raised|Potassium;Psychological support|Arrhythmia > ECG
Acquired cystic kidney disease on dialysis|m M @w d2-4|Flank pain and haematuria on dialysis|Normal|CT: multiple cysts with tumour|Surveillance;Nephrectomy if tumour|Renal cancer > review
Complex renal cyst (Bosniak III)|m @w d1-3|Cyst with thick septa on CT|Normal|CT: Bosniak III|Partial nephrectomy|Malignancy > review
Malignant hypertensive nephrosclerosis|m M @i d5-10|Very high BP with kidney failure|BP 240/140;Retinal haemorrhages|Creatinine: 600;Haemolysis|Controlled BP lowering;Dialysis|Permanent kidney failure > review
Retroperitoneal fibrosis|m M @w d5-7|Back pain and kidney failure|Normal|CT: periaortic mass;IgG4: high|Ureteric stents;Prednisolone|Recurrence > review
Renal osteodystrophy (CKD–mineral bone disorder)|m @w d2-4|Bone pain on dialysis|Normal|Phosphate: 2.4;PTH: very high|Phosphate binder;Calcitriol;Cinacalcet|Fractures > review
Dialysis-related amyloidosis|o @w d2-4|Carpal tunnel and shoulder pain after decades of dialysis|Wasting|X-ray: bone cysts|Transplant;Surgery|Fractures > review
Haemodialysis catheter-related bacteraemia|m @w d7-14|Rigors during dialysis|Line exit clean|Blood cultures: Staphylococcus aureus|Remove line;IV antibiotics|Endocarditis > echo
Transplant renal artery stenosis|m @w d3-5|Rising BP and creatinine after transplant|Graft bruit|Doppler: high velocities|Angioplasty|Graft loss > review
Lymphocele after kidney transplant|m @w d3-5|Swelling over graft with leg oedema|Swelling|Ultrasound: lymphocele|Drainage;Fenestration|Graft obstruction > review
Urine leak after kidney transplant|m @w d5-7|Wound leaking fluid after transplant|Wet wound|Drain creatinine: high|Catheter;Stent;Repair|Infection > review
Metabolic alkalosis from vomiting|y F @w d2-3|Vomiting for days|Dry|Bicarbonate: 38;Chloride: low|Sodium chloride 0.9% with potassium|Arrhythmia > ECG
D-lactic acidosis|m @w d2-3|Confused after carbohydrate meal;short bowel|Ataxia|Anion gap: high;L-lactate: normal|Reduce carbohydrate;Antibiotics|Recurrence > diet
Pyroglutamic acidosis|e F @w d3-5|Confused and acidotic on regular paracetamol;malnourished|Kussmaul breathing|Anion gap: high;Urine 5-oxoproline: high|Stop paracetamol;Acetylcysteine|Recurrence > avoid
Toluene-induced renal tubular acidosis|y @w d3-5|Weak after glue sniffing|Weak|Potassium: 2.0;Normal anion gap acidosis|Potassium;Bicarbonate|Arrhythmia > monitor
Urethral caruncle|o F @w d0-1|Bleeding from urethral opening|Red fleshy lesion|Clinical|Topical oestrogen|Cancer > biopsy if atypical
Meatal stenosis|c M @p d0-1|Thin deflected stream after circumcision|Narrow meatus|Clinical|Meatotomy|Retention > review
Neurogenic bladder in multiple sclerosis|m F @w d1-3|Urgency and incomplete emptying|Spastic legs|Bladder scan: residual 300 mL|Intermittent self-catheterisation;Anticholinergic|UTI > review
Chronic prostatitis/chronic pelvic pain syndrome|y M @w d0-1|Pelvic and perineal pain for months|Tender prostate|Urine: sterile|Alpha-blocker;Pelvic physiotherapy|Distress > support
Haematospermia|y M @w d0-1|Blood in semen|Normal|Urine and STI tests: negative|Reassure|Persistence over 40 > review
# Endocrinology and neurology — further diagnoses
@sys endo
@age m
@los 2-6
@nurse Observations and glucose;Neurological observations;Medicines and sick-day teaching;Falls and safety;Family support
@teach What the diagnosis means and the medicines;When to seek help
@pri Confirm the diagnosis and treat safely
@rx Paracetamol 1 g PO 6-hourly
Riedel thyroiditis|m F @w d3-7|Rock-hard goitre with difficulty swallowing|Woody thyroid|Biopsy: fibrosis;IgG4: raised|Tamoxifen or steroids;Surgery for compression|Hypoparathyroidism > review
Painless (silent) thyroiditis|m F @w d0-1|Short-lived thyrotoxicosis|Small non-tender goitre|Uptake scan: low|Beta-blocker|Hypothyroid phase > recheck
Acute suppurative thyroiditis|c @p d5-7|Fever and very tender neck lump|Tender thyroid|Ultrasound: abscess|Antibiotics;Drainage;Look for piriform fistula|Airway > review
Toxic adenoma|o F @w d1-2|Palpitations with a single nodule|Nodule|Scan: hot nodule|Radioiodine or surgery|AF > review
Iodine-induced hyperthyroidism|o @w d2-4|Thyrotoxic after CT contrast;multinodular goitre|Goitre|Free T4: high|Beta-blocker;Antithyroid drug|AF > monitor
TSH-secreting pituitary adenoma|m @w d3-5|Thyrotoxic with normal TSH|Goitre|TSH: inappropriately normal;MRI: adenoma|Surgery|Visual loss > review
Central hypothyroidism|m @w d2-4|Tired with low T4 and low TSH|Pale|TSH: low;Free T4: low|Check cortisol first;Levothyroxine|Adrenal crisis if order wrong > hydrocortisone first
Adrenal haemorrhage (Waterhouse–Friderichsen)|c @i d5-10|Meningococcal sepsis with collapse|Purpura;Shock|Cortisol: low|Hydrocortisone IV;Antibiotics|Death > urgent
Empty sella syndrome|m F @w d0-1|Incidental finding on MRI|Normal|Pituitary bloods: normal|Reassure|Hypopituitarism > recheck
Pituitary gigantism|t M @w d3-5|Very tall and still growing fast|Tall|IGF-1: very high;MRI: adenoma|Surgery|Heart disease > review
Familial combined hyperlipidaemia|m @w d0-1|High cholesterol and triglycerides;family heart disease|Normal|Lipids: both raised|Statin;Lifestyle|Heart disease > risk control
Dysbetalipoproteinaemia|m M @w d0-1|Yellow palm creases|Palmar xanthomas|ApoE2/E2|Fibrate and statin|Vascular disease > review
Primary progressive multiple sclerosis|m @w d5-7|Slowly worsening walking over 2 years|Spastic paraparesis|MRI: spinal and brain lesions;CSF: oligoclonal bands|Ocrelizumab;Rehab|Disability > support
MOG antibody-associated disease|y @w d5-10|Bilateral optic neuritis|Swollen discs|MOG antibodies: positive|Steroids;Plasma exchange|Relapse > review
Hereditary neuropathy with liability to pressure palsies|y @w d0-1|Recurrent foot drop after sitting cross-legged|Foot drop|Genetic: PMP22 deletion|Avoid pressure|Recurrence > advice
Mononeuritis multiplex from vasculitis|m @w d5-10|Wrist drop then foot drop over weeks|Multiple nerve palsies|Nerve biopsy: vasculitis|Steroids;Cyclophosphamide|Disability > review
Femoral neuropathy after hip surgery|o @w d2-4|Weak knee after hip replacement|Weak quadriceps|Nerve conduction|Physiotherapy;Knee brace|Falls > review
Sciatic nerve injection injury|y @w d1-3|Foot drop after buttock injection|Foot drop|Nerve conduction|Physiotherapy;Ankle–foot orthosis|Permanent > review
Piriformis syndrome|y F @w d0-1|Buttock pain and sciatica when sitting|Tender piriformis|MRI spine: normal|Stretching;Injection|Persistence > review
Neurogenic thoracic outlet syndrome|y F @w d1-3|Hand wasting with tingling|Wasted thenar|Nerve conduction;X-ray: cervical rib|Surgery|Weakness > review
Hypothyroid myopathy|m F @w d2-4|Muscle aches and slow movements|Slow reflexes|CK: high;TSH: high|Levothyroxine|Rhabdomyolysis > rare
Steroid myopathy|m @w d2-4|Weak thighs on long-term prednisolone|Proximal weakness|CK: normal|Reduce steroid;Exercise|Falls > review
Hemiballismus after subthalamic stroke|o @w d3-7|Violent flinging movements of one arm|Hemiballismus|MRI: subthalamic infarct|Antipsychotic or tetrabenazine|Injury > padding
Vascular parkinsonism|e M @w d3-5|Shuffling gait with lower-body parkinsonism|Broad-based shuffle|MRI: small vessel disease|Physiotherapy;Levodopa trial|Falls > review
Post-hypoxic myoclonus (Lance–Adams)|m @w d7-14|Jerks on movement after cardiac arrest|Action myoclonus|EEG|Levetiracetam;Clonazepam|Falls > safety
Frontal lobe epilepsy|y @w d2-4|Brief bizarre nocturnal seizures|Normal|Video EEG|Antiseizure medicine|Misdiagnosis > review
Lennox–Gastaut syndrome|c @p d5-10|Many drop attacks with learning difficulty|Injuries|EEG: slow spike-wave|Antiseizure medicines;Helmet|Injury > protection
Dravet syndrome|i @p d5-10|Prolonged fever-triggered seizures from 6 months|Normal|Genetic: SCN1A|Avoid sodium-channel blockers;Specialist therapy|SUDEP > counselling
Catamenial epilepsy|y F @w d1-2|Seizures around periods|Normal|Seizure diary|Clobazam around menses|Status > plan
Non-convulsive status epilepticus|o @i d5-7|Confused and staring after a seizure|Subtle twitching|EEG: continuous seizure activity|Benzodiazepine;Second-line antiseizure medicine|Brain injury > urgent
Paroxysmal hemicrania|m F @w d1-2|Brief severe one-sided headaches many times a day|Tearing eye|Clinical|Indometacin|Stomach upset > PPI
SUNCT syndrome|m M @w d1-3|Seconds-long stabbing eye pain with red eye|Conjunctival injection|MRI: normal|Lamotrigine|Persistence > review
Hypnic headache|o @w d0-1|Wakes with headache same time each night|Normal|MRI: normal|Caffeine at bedtime;Lithium|None > reassure
New daily persistent headache|y F @w d1-2|Headache every day since a specific day|Normal|MRI and LP: normal|Preventive treatment|Persistence > support
Cervicogenic headache|m @w d0-1|Neck-triggered headache|Reduced neck movement|Clinical|Physiotherapy;Nerve block|Persistence > review
Glossopharyngeal neuralgia|o @w d1-2|Electric pain in throat on swallowing|Normal|MRI: vascular loop|Carbamazepine|Syncope > review
Tolosa–Hunt syndrome|m @w d3-5|Painful eye with double vision|Ophthalmoplegia|MRI: cavernous sinus inflammation|Prednisolone|Recurrence > review
Osmotic demyelination syndrome|m F @i d14-28|Quadriparesis days after rapid sodium correction|Locked-in features|MRI: pontine lesion|Supportive;Re-lowering sodium early|Death > prevention
Uraemic encephalopathy|o @w d3-5|Confused and twitching with kidney failure|Asterixis|Urea: 55|Dialysis|Seizures > review
Septic encephalopathy|o @i d5-10|Confused with sepsis|Delirium|Exclude other causes|Treat sepsis|Long-term cognitive impairment > follow-up
Hashimoto encephalopathy|m F @w d7-14|Confusion and seizures with thyroid antibodies|Myoclonus|Anti-TPO: very high;MRI: normal|High-dose steroids|Relapse > review
Primary angiitis of the central nervous system|m @w d14-21|Headaches, strokes and confusion|Multifocal signs|Brain biopsy: vasculitis|Steroids with cyclophosphamide|Relapse > review
Neuro-Behçet disease|y M @w d7-14|Brainstem symptoms with mouth ulcers|Ataxia|MRI: brainstem lesions|Steroids;Biologic|Disability > review
Early-onset Alzheimer disease|m @w d3-7|Memory loss at 55|Memory impairment|MRI: hippocampal atrophy;CSF: amyloid|Cholinesterase inhibitor;Support|Work and driving > advice
Posterior cortical atrophy|m F @w d3-7|Trouble reading and judging distances|Visual agnosia|MRI: parieto-occipital atrophy|Support;Cholinesterase inhibitor|Falls > review
Primary progressive aphasia|m @w d3-5|Progressive word-finding difficulty|Non-fluent speech|MRI: left frontal atrophy|Speech therapy|Communication > aids
HIV-associated neurocognitive disorder|m M @w d3-7|Slowed thinking with poorly controlled HIV|Psychomotor slowing|MRI: white matter change|Optimise ART|Dementia > support
# Haematology and rheumatology — further diagnoses
@sys heme
@age m
@los 2-5
@nurse Observations;Bleeding and infection watch;Joint and pain assessment;Medicines and monitoring bloods;Mobility support
@teach What the diagnosis means and the medicines;When to seek help
@pri Confirm the diagnosis and treat safely
@rx Paracetamol 1 g PO 6-hourly
Hereditary elliptocytosis|y @w d0-1|Mild anaemia with oval cells|Normal|Film: elliptocytes|Folic acid|Gallstones > review
Pyruvate kinase deficiency|c @p d2-4|Chronic haemolysis since birth|Jaundice|PK enzyme: low|Transfusion;Mitapivat|Iron overload > review
HbSC disease with retinopathy and splenic infarct|y @w d3-5|Left upper pain at altitude|Tender spleen|Haemoglobin electrophoresis: SC|Analgesia;Fluids;Oxygen|Splenic sequestration > review
HbE beta-thalassaemia|c @p d2-4|Anaemia needing transfusion|Splenomegaly|Haemoglobin electrophoresis: HbE + F|Transfusion;Chelation|Iron overload > review
Evans syndrome|y F @w d5-10|Anaemia and low platelets together|Jaundice;Petechiae|DAT: positive;Platelets: 15|Steroids;Rituximab|Bleeding > review
Paroxysmal cold haemoglobinuria|c @p d2-4|Red urine after a cold|Pale|Donath–Landsteiner antibody: positive|Keep warm;Transfusion|Kidney injury > review
Drug-induced immune haemolytic anaemia|o @w d3-5|Jaundice after ceftriaxone|Jaundice|DAT: positive|Stop drug|Kidney injury > review
Hypersplenism from portal hypertension|m @w d1-3|Low counts with big spleen and cirrhosis|Splenomegaly|Platelets: 45;WCC: 2.5|Treat portal hypertension|Bleeding > review
Splenic infarction|m @w d2-4|Left upper pain with AF|Tender spleen|CT: wedge infarct|Analgesia;Anticoagulation|Abscess > review
Hyperreactive malarial splenomegaly|y @w d3-5|Massive spleen in a malaria-endemic area|Massive spleen|IgM: very high|Long-term antimalarial|Rupture > review
Glanzmann thrombasthenia|c @p d2-4|Severe nosebleeds with normal platelet count|Petechiae|Aggregation: absent to all except ristocetin|Tranexamic acid;Platelet transfusion|Alloimmunisation > review
Factor VII deficiency|y @w d1-3|Prolonged PT with bleeding after surgery|Bruising|Factor VII: 5%|Recombinant factor VIIa|Bleeding > review
Dysfibrinogenaemia|y F @w d1-2|Abnormal clotting on routine test|Normal|Fibrinogen activity low, antigen normal|Plan for surgery|Thrombosis or bleeding > review
Antithrombin deficiency|y F @w d3-5|DVT in pregnancy;family history|Swollen leg|Antithrombin: 45%|Anticoagulation;Antithrombin concentrate peripartum|Recurrence > review
Protein S deficiency|y @w d3-5|Unprovoked clot at 28|Swollen leg|Free protein S: low|Anticoagulation|Recurrence > review
Coagulopathy of liver disease before procedure|m M @w d1-2|Needs drain with high INR from cirrhosis|Ascites|INR: 2.1;Viscoelastic test: normal|Avoid unnecessary plasma|Bleeding > review
Chronic neutrophilic leukaemia|o @w d3-5|High neutrophil count with big spleen|Splenomegaly|CSF3R mutation|Hydroxycarbamide|Transformation > review
Nodal osteoarthritis of the hands|m F @w d0-1|Knobbly painful finger joints|Heberden nodes|X-ray: osteophytes|Topical NSAID;Hand therapy|Function > aids
Erosive osteoarthritis|o F @w d0-1|Inflamed finger joints with gull-wing X-ray|Swollen DIPs|X-ray: central erosions|Analgesia|Deformity > review
Hypertrophic pulmonary osteoarthropathy|o M @w d1-3|Painful swollen wrists with clubbing|Clubbing|X-ray: periosteal reaction;CT: lung cancer|Treat cause;NSAID|Cancer > oncology
Löfgren syndrome|y F @w d1-3|Swollen ankles, rash and fever|Erythema nodosum;Ankle periarthritis|CXR: bilateral hilar nodes|NSAID|Chronic sarcoid > review
Post-streptococcal reactive arthritis|y @w d2-4|Joint pain 10 days after sore throat|Swollen knee|ASO: high|NSAID;Penicillin|Carditis > echo
IgG4-related disease|m M @w d3-7|Swollen salivary glands and pancreatic mass|Parotid swelling|IgG4: very high;Biopsy: storiform fibrosis|Prednisolone|Relapse > review
Schnitzler syndrome|m M @w d1-3|Chronic hives with fever and bone pain|Urticaria|IgM paraprotein|IL-1 blocker|Lymphoma > review
Eosinophilic fasciitis|m @w d3-5|Tight woody arms after exertion|Groove sign|MRI: fascial thickening;Eosinophils: high|Prednisolone|Contractures > physio
Transient osteoporosis of the hip in pregnancy|w F @m d2-4|Hip pain in late pregnancy|Painful hip|MRI: marrow oedema|Protected weight-bearing|Fracture > review
Polyarticular juvenile idiopathic arthritis|c F @p d3-5|Many swollen joints|Synovitis|RF: negative|Methotrexate|Uveitis > eye screening
Enthesitis-related arthritis|t M @p d2-4|Heel pain and back stiffness|Tender entheses|HLA-B27: positive|NSAID;Biologic|Uveitis > review
JIA-associated uveitis|c F @p d1-3|Painless eye inflammation found on screening|Flare in anterior chamber|Slit lamp|Steroid drops;Methotrexate|Cataract and glaucoma > review
`;
