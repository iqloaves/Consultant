// Nutrition, rare and inherited disease across systems (format in build.js).
export default `
# Nutrition and deficiency states
@sys gi
@age a
@los 3-7
@nurse Nutrition screening score and weight;Food and fluid chart;Dietitian referral;Refeeding risk checks (phosphate, potassium, magnesium);Skin, mouth and mobility care
@teach Balanced diet and supplements to continue at home;Signs that the deficiency is returning
@pri Replace the deficiency safely and treat the cause
@rx Thiamine 100 mg PO 8-hourly
Wet beriberi|m M @i d5-10|Breathless and swollen;polished-rice diet or alcohol|Raised JVP;Warm peripheries|Echo: high-output failure;Thiamine: low|Thiamine 500 mg IV 8-hourly|Cardiovascular collapse > ICU
Dry beriberi|m M @w d5-10|Numb weak legs;malnourished|Peripheral neuropathy|Thiamine: low|Thiamine replacement|Wernicke > review
Infantile beriberi|i @p d3-7|Hoarse cry and breathless in breastfed baby of thiamine-deficient mother|Tachycardia|Clinical|Thiamine IV|Heart failure > death
Riboflavin deficiency|a @w d1-3|Sore cracked lips and tongue|Angular stomatitis;Glossitis|Riboflavin: low|Riboflavin supplement|Anaemia > review
Pyridoxine deficiency from isoniazid|m @w d1-3|Numb feet on TB treatment|Sensory neuropathy|Clinical|Pyridoxine 50 mg PO daily|Seizures > review
Folate deficiency in alcohol use|m M @w d2-4|Tired with macrocytic anaemia|Pale|Folate: low;MCV: 112|Folic acid 5 mg PO daily after B12 checked|Subacute combined degeneration > check B12 first
Vitamin B12 deficiency with neurological signs|o @w d3-7|Numb unsteady legs|Absent ankle jerks;Up-going plantars|B12: very low;MCV: 115|Hydroxocobalamin 1 mg IM alternate days|Permanent damage > urgent
Vitamin A deficiency with night blindness|c @p d1-3|Cannot see at dusk;malnourished|Bitot spots|Retinol: low|Vitamin A high-dose|Keratomalacia > blindness
Vitamin E deficiency neuropathy|y @w d2-4|Unsteady with fat malabsorption|Ataxia|Vitamin E: low|Vitamin E supplement|Progression > review
Copper deficiency after bariatric surgery|m F @w d5-10|Unsteady legs and anaemia after gastric bypass|Sensory ataxia|Copper: low;Neutrophils: low|Copper replacement|Permanent myelopathy > early treatment
Selenium deficiency cardiomyopathy|m @w d5-10|Heart failure on long-term parenteral nutrition|Raised JVP|Selenium: very low|Selenium replacement|Arrhythmia > monitor
Iodine deficiency goitre|y F @w d0-1|Large neck swelling;inland mountain region|Diffuse goitre|TSH: high-normal|Iodised salt or iodine|Hypothyroidism > review
Severe obesity with immobility|m F @w d7-14|Bed-bound at 250 kg|Pressure areas|BMI: 85|Bariatric equipment;Weight management;Skin care|Pressure ulcers > turns
Obesity hypoventilation exacerbation|m F @i d5-10|Drowsy and swollen|Obese;Oedema|ABG: pH 7.28, CO2 9.5 kPa|NIV|Respiratory arrest > ICU
Parenteral nutrition-associated liver disease|y @w d7-14|Jaundice on long-term PN|Jaundice|Bilirubin: raised|Adjust lipid;Cycle PN|Cirrhosis > review
Hypophosphataemia after starting feed|o @w d3-5|Weak and confused 2 days after NG feeding started|Weak|Phosphate: 0.3|Phosphate IV;Slow feed|Respiratory failure > review
Malnutrition from dysphagia after head and neck radiotherapy|o M @w d7-14|Cannot swallow, losing weight|Cachectic|Albumin: low|Gastrostomy;Dietitian|Aspiration > SALT
Avoidant feeding in a toddler|k @p d1-3|Eats only three foods;losing weight|Thin|Clinical|Feeding team|Nutritional deficiencies > screen

# Rare inherited and acquired disease
@sys immune
@age y
@los 2-7
@nurse Individualised care plan from the specialist service;Observations and fluid balance;Emergency protocol letter checked;Family and genetic support;Nutrition and mobility
@teach Keep the emergency letter and contact details with you;What the genetic diagnosis means for family members
@pri Follow the specialist emergency plan and avoid known triggers
@rx Paracetamol 1 g PO 6-hourly
Hereditary transthyretin amyloidosis|m M @w d3-7|Numb feet, diarrhoea and fainting|Sensory neuropathy;Postural drop|Genetic: TTR variant|Gene-silencing therapy|Cardiomyopathy > echo
AA amyloidosis with nephrotic syndrome|m @w d5-10|Swelling;long-standing rheumatoid arthritis|Oedema|Fat biopsy: AA amyloid;Urine protein: 6 g/day|Control inflammation|Kidney failure > review
Erdheim–Chester disease|m M @w d5-10|Bone pain and excessive thirst|Xanthelasma|CT: hairy kidney;BRAF V600E|Targeted therapy|Cardiac involvement > review
Hereditary haemochromatosis with arthropathy|m M @w d1-3|Painful knuckles and tired|Second and third MCP swelling|Ferritin: 1800;HFE: C282Y homozygous|Venesection|Liver cirrhosis > screen
Acute porphyria attack triggered by a drug|y F @w d5-10|Severe abdominal pain and red urine after new antibiotic|Tachycardia|Urine PBG: very high|Haem arginate IV;Stop trigger;Glucose|Paralysis > review
Variegate porphyria|y F @w d3-5|Blisters on hands and abdominal attacks|Fragile skin|Plasma porphyrin scan: positive|Avoid triggers;Haem arginate in attacks|Neuropathy > review
Hereditary coproporphyria|y @w d3-5|Abdominal attacks|Normal|Faecal coproporphyrin: high|Haem arginate|Paralysis > review
Andersen–Tawil syndrome|y @w d2-4|Periodic weakness and palpitations|Small jaw|ECG: prominent U waves|Potassium management|Arrhythmia > review
Hyperkalaemic periodic paralysis|t M @w d1-2|Weak after resting from exercise|Weakness|Potassium: 5.8 during attack|Glucose;Thiazide prevention|Arrhythmia > ECG
Myotonia congenita|t @w d0-1|Stiff muscles that loosen with repetition|Grip myotonia|EMG: myotonia|Mexiletine|Anaesthetic risk > alert
Malignant hyperthermia susceptibility before surgery|y @w d0-1|Relative died under anaesthetic|Normal|Genetic: RYR1 variant|Volatile-free anaesthetic plan|Reaction > dantrolene ready
Pseudocholinesterase deficiency planning|y @w d0-1|Previous prolonged paralysis after surgery|Normal|Cholinesterase: low|Avoid suxamethonium;Alert card|Apnoea > ventilate
Osteogenesis imperfecta type 1 in an adult|y F @w d2-4|Another fracture;blue sclerae|Blue sclerae|Genetic: COL1A1|Bisphosphonate;Fracture care|Hearing loss > review
Fibrous dysplasia (McCune–Albright)|c F @p d2-4|Early puberty and bone pain|Café-au-lait with jagged edges|X-ray: ground-glass bone|Bisphosphonate;Puberty suppression|Fractures > review
Fibrodysplasia ossificans progressiva|c @p d3-7|Painful lumps that turn to bone|Short big toes|Genetic: ACVR1|Avoid biopsies and injections;Steroids for flares|Immobility > review
Hypermobility spectrum with recurrent dislocations|y F @w d1-2|Shoulder dislocates easily|Beighton 7/9|Clinical|Physiotherapy;Joint protection|Chronic pain > review
Vascular Ehlers–Danlos with arterial rupture|y F @i d7-14|Sudden flank pain and collapse|Thin skin;Shock|CT: renal artery rupture|Embolisation;Avoid invasive tests|Further ruptures > celiprolol
Loeys–Dietz syndrome|y @w d3-5|Aortic aneurysm at 20 with split uvula|Bifid uvula|Genetic: TGFBR|Early aortic surgery|Dissection > review
Alkaptonuria|m M @w d1-3|Dark urine and stiff spine|Blue-black ear cartilage|Urine homogentisic acid: high|Nitisinone|Arthritis > review
Familial dysautonomia|c @p d3-7|Poor feeding, no tears and blood pressure swings|Absent tears|Genetic: ELP1|Supportive|Aspiration > review
Congenital insensitivity to pain|c @p d3-7|Bites tongue and breaks bones without pain|Mutilated fingers|Genetic testing|Protection;Education|Charcot joints > review
Hereditary sensory and autonomic neuropathy with foot ulcers|y M @w d5-10|Painless foot ulcers|Sensory loss|Genetic testing|Foot care;Offloading|Amputation > prevention
Krabbe disease|i @p d7-14|Irritable infant losing milestones|Stiff|Galactocerebrosidase: low|Supportive or early transplant|Death > palliative
Metachromatic leukodystrophy|c @p d7-14|Losing walking skills|Spastic|Arylsulfatase A: low|Gene therapy if early|Progression > palliative
Canavan disease|i @p d5-10|Big head and floppy baby|Macrocephaly|Urine NAA: high|Supportive|Seizures > review
Zellweger spectrum disorder|n @p d14-28|Floppy newborn with seizures|Hypotonia|Very-long-chain fatty acids: high|Supportive|Death > palliative
Smith–Lemli–Opitz syndrome|i @p d5-10|Feeding difficulty with fused toes|Syndactyly 2-3|7-dehydrocholesterol: high|Cholesterol supplement|Behaviour problems > support
Congenital disorder of glycosylation|i @p d7-14|Developmental delay and fat pads|Inverted nipples|Transferrin isoforms: abnormal|Supportive|Thrombosis > review
Primary carnitine deficiency|c @p d3-7|Low sugar and weak heart|Hepatomegaly|Carnitine: very low|Carnitine supplements|Cardiomyopathy > review
Very-long-chain acyl-CoA dehydrogenase deficiency|t @w d3-5|Dark urine after exercise|Muscle pain|CK: 50,000|Glucose infusion;Low-fat diet|Kidney injury > fluids
Carnitine palmitoyltransferase II deficiency|y M @w d3-5|Dark urine after a long run|Tender muscles|CK: 30,000|Fluids;Avoid fasting|Kidney failure > review
Urea cycle disorder in an adult (late-onset)|y F @i d3-7|Confused after childbirth|Encephalopathy|Ammonia: 250|Stop protein;Sodium benzoate;Dialysis|Brain damage > urgent
Methylmalonic acidaemia crisis|c @p d3-7|Vomiting and drowsy with a cold|Kussmaul breathing|Ammonia: high;Acidosis|Glucose infusion;Carnitine;Stop protein|Stroke-like episodes > review
Isovaleric acidaemia|i @p d3-7|Sweaty-feet smell and vomiting|Drowsy|Organic acids: isovalerylglycine|Glycine;Carnitine;Glucose|Coma > ICU
Tyrosinaemia type 1|i @p d7-14|Liver failure in an infant|Hepatomegaly|Succinylacetone: positive|Nitisinone;Diet|Liver cancer > surveillance
Glycogen storage disease type 3|c @p d2-4|Big liver and low sugars|Hepatomegaly|Enzyme analysis|Frequent meals;Cornstarch|Cardiomyopathy > review
Mucopolysaccharidosis type IV (Morquio)|c @p d3-7|Short with knock-knees and neck instability|Short trunk|Urine keratan sulfate|Enzyme therapy;Spinal surgery|Cord compression > review
Mucopolysaccharidosis type III (Sanfilippo)|c @p d3-7|Hyperactive with losing speech|Coarse features|Urine heparan sulfate|Supportive|Behaviour > support
Alpha-mannosidosis|c @p d2-4|Hearing loss and learning difficulty|Coarse face|Enzyme: low|Enzyme therapy|Infections > review
Neuronal ceroid lipofuscinosis|c @p d7-14|Vision loss then seizures in a school child|Retinal changes|Genetic testing|Enzyme therapy in CLN2;Palliative care|Death > family support
Niemann–Pick disease type A/B|i @p d5-10|Huge spleen and lung problems|Hepatosplenomegaly|Acid sphingomyelinase: low|Enzyme therapy (type B)|Lung disease > review
Cystinosis with corneal crystals|c @p d3-7|Photophobia and kidney problems|Photophobia|Slit lamp: crystals|Cysteamine drops and oral|Kidney failure > review
Primary hyperoxaluria in an adult|y M @w d5-10|Recurrent stones and kidney failure|Normal|Oxalate: very high|Hydration;RNA therapy|Systemic oxalosis > transplant
Dent disease|c M @p d2-4|Protein in urine and kidney stones|Normal|Low-molecular-weight proteinuria|Thiazide;Monitor|Kidney failure > review
Nephronophthisis|t @w d5-10|Kidney failure with large urine volumes|Pale|Ultrasound: small cystic kidneys|Dialysis;Transplant|Retinal disease > review
Hereditary fructose intolerance in an adult|y @w d1-3|Avoids sweets;vomiting after IV sorbitol|Normal|Genetic: ALDOB|Avoid fructose and sorbitol|Liver failure > avoid triggers
Wolfram syndrome|t @w d3-5|Diabetes then vision loss|Optic atrophy|Genetic: WFS1|Supportive|Diabetes insipidus > review
Alström syndrome|c @p d3-5|Obesity, poor vision and deafness|Nystagmus|Genetic: ALMS1|Supportive|Cardiomyopathy > review
Bardet–Biedl syndrome|c @p d3-5|Obesity, extra fingers and night blindness|Polydactyly|Genetic testing|Weight management;Kidney checks|Kidney failure > review
Kartagener syndrome in an adult|y @w d3-7|Recurrent sinusitis and bronchiectasis with infertility|Dextrocardia|Ciliary studies: abnormal|Airway clearance|Bronchiectasis > review
Cystic fibrosis liver disease|t @w d5-10|Big spleen and low platelets with CF|Splenomegaly|Ultrasound: cirrhosis|Ursodeoxycholic acid|Variceal bleed > review
Cystic fibrosis distal intestinal obstruction syndrome|y @w d3-7|Right lower mass and vomiting;CF|Palpable mass|X-ray: faecal loading|Osmotic laxative;Fluids|Surgery > rare
Cystic fibrosis with massive haemoptysis|y @i d5-10|Coughing up 300 mL of blood|Pale|CT angiogram: bronchial artery|Bronchial artery embolisation|Asphyxia > airway
Hereditary pancreatitis|t @w d3-7|Recurrent pancreatitis from childhood|Tender|Genetic: PRSS1|Supportive;Enzymes|Pancreatic cancer > surveillance
Peutz–Jeghers syndrome with intussusception|t @w d5-7|Colicky pain;freckles on lips|Lip pigmentation|CT: small bowel intussusception|Surgery;Polypectomy|Cancer > surveillance
Juvenile polyposis|c @p d3-5|Rectal bleeding with many polyps|Pale|Colonoscopy: juvenile polyps|Polypectomy|Cancer > surveillance
MUTYH-associated polyposis|m @w d2-4|Many colon polyps found|Normal|Genetic: MUTYH biallelic|Colectomy or surveillance|Colorectal cancer > review
Hereditary diffuse gastric cancer (CDH1)|y F @w d3-7|Family history of stomach cancer at young ages|Normal|Genetic: CDH1|Prophylactic gastrectomy|Lobular breast cancer > screening
BRCA1 carrier for risk-reducing surgery|y F @w d2-4|BRCA1 carrier choosing surgery|Normal|Genetic: BRCA1|Risk-reducing mastectomy and salpingo-oophorectomy|Menopause symptoms > HRT
Li–Fraumeni syndrome|y @w d2-4|Third cancer by 30|Normal|Genetic: TP53|Whole-body MRI surveillance|New cancers > surveillance
Multiple endocrine neoplasia type 2A|y @w d3-5|Thyroid lump and very high BP|Thyroid nodule|Calcitonin: high;Metanephrines: high|Adrenalectomy first then thyroidectomy|Hypertensive crisis > alpha-blockade
Multiple endocrine neoplasia type 2B|t @w d3-5|Bumpy lips and marfanoid build|Mucosal neuromas|Genetic: RET M918T|Thyroidectomy;Phaeochromocytoma screen|Medullary cancer > urgent
Von Hippel–Lindau with renal cancer|y @w d5-7|Kidney tumour at 30;relative with eye tumour|Normal|CT: renal cancers and cysts|Nephron-sparing surgery|Haemangioblastoma > MRI
Gorlin syndrome|y @w d1-3|Many basal cell carcinomas and jaw cysts|Palmar pits|Genetic: PTCH1|Surgery;Avoid radiotherapy|Medulloblastoma in children > review
Cowden syndrome|m F @w d1-3|Thyroid and breast lumps;large head|Facial papules|Genetic: PTEN|Surveillance|Breast cancer > screening
Birt–Hogg–Dubé syndrome|m @w d2-4|Pneumothorax with skin bumps|Fibrofolliculomas|CT: lung cysts;Genetic: FLCN|Renal surveillance|Kidney cancer > imaging
Hereditary leiomyomatosis and renal cell cancer|m F @w d2-4|Painful skin lumps and fibroids|Cutaneous leiomyomas|Genetic: FH|Renal MRI surveillance|Aggressive kidney cancer > review
Familial hypokalaemic periodic paralysis in pregnancy|w F @m d1-2|Weak legs at 24 weeks|Weak|Potassium: 2.4|Potassium replacement|Arrhythmia > monitor
Spinal muscular atrophy type 3 in an adult|y @w d2-4|Proximal weakness since childhood|Weak legs|Genetic: SMN1|Disease-modifying therapy|Respiratory weakness > review
Pompe disease (late-onset)|m @w d3-5|Weak legs and breathless lying flat|Proximal weakness|Acid alpha-glucosidase: low|Enzyme replacement;NIV|Respiratory failure > review
Kennedy disease|m M @w d2-4|Weak face and gynaecomastia|Tongue fasciculation|Genetic: androgen receptor repeat|Supportive|Aspiration > review
Oculopharyngeal muscular dystrophy|o @w d2-4|Droopy eyelids and swallowing difficulty|Ptosis|Genetic: PABPN1|Ptosis surgery;Swallow care|Aspiration > review
Emery–Dreifuss muscular dystrophy|y M @w d2-4|Elbow contractures and palpitations|Contractures|ECG: heart block|Pacemaker|Sudden death > ICD
Limb-girdle muscular dystrophy|y @w d2-4|Difficulty climbing stairs|Proximal weakness|CK: high;Genetic panel|Physiotherapy|Respiratory weakness > review
Myotonic dystrophy with anaesthetic complication|m @i d3-5|Slow to wake after surgery|Facial weakness|Clinical|Ventilatory support|Pneumonia > review
Spinocerebellar ataxia with swallowing problems|m @w d3-7|Choking and unsteady|Ataxia|Clinical|SALT;Physiotherapy|Aspiration > review
Ataxia with vitamin E deficiency|t @w d2-4|Friedreich-like ataxia|Ataxia|Vitamin E: very low|Vitamin E high-dose|Progression > early treatment
Hereditary angioedema in pregnancy|w F @m d2-3|Swelling attacks in pregnancy|Facial swelling|C1 inhibitor: low|C1 inhibitor concentrate|Laryngeal attack > airway
Sitosterolaemia|t @w d1-2|Xanthomas with normal cholesterol|Tendon xanthomas|Plant sterols: very high|Ezetimibe;Diet|Premature heart disease > review
Abetalipoproteinaemia|c @p d3-5|Fatty diarrhoea and unsteady|Ataxia|Film: acanthocytes;Cholesterol: very low|Fat-soluble vitamins|Retinopathy > review
Lipoprotein lipase deficiency with pancreatitis|y @w d5-7|Recurrent pancreatitis with milky blood|Eruptive xanthomas|Triglycerides: 40|Very low-fat diet|Pancreatitis > review
`;
