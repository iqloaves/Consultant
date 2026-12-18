// Endocrinology, diabetes and inherited metabolic disease (format in build.js).
export default `
# Endocrinology — diabetes
@sys endo
@age a
@los 2-5
@nurse Capillary glucose as prescribed (at least before meals and bedtime);Ketone checks if glucose over 14 mmol/L;Foot check;Insulin safety: correct device, dose written in full as units;Hypoglycaemia box at the bedside
@teach Never stop insulin when ill — follow sick-day rules;Carry glucose and know the signs of a hypo;Annual eye, foot and kidney checks
@pri Restore safe glucose levels without causing hypoglycaemia
Hyperosmolar hyperglycaemic state|e @i d5-10|Very thirsty and drowsy for a week;type 2 diabetes|Profoundly dehydrated|Glucose: 52 mmol/L;Serum osmolality: 360 mOsm/kg;Ketones: 0.8 mmol/L|Sodium chloride 0.9% IV 1 L over 1 hour then guided by osmolality;Insulin 0.05 units/kg/h IV only once glucose stops falling with fluids;Prophylactic enoxaparin|Cerebral oedema or osmotic demyelination > falling GCS > slow correction, review
New type 1 diabetes in an adult|y @w d2-4|Thirst, weight loss and passing lots of urine|Thin, dry|Glucose: 24 mmol/L;Ketones: 1.8 mmol/L;GAD antibodies: positive|Basal-bolus insulin;Structured education with the diabetes team|DKA > vomiting with ketones over 3 > DKA protocol
Latent autoimmune diabetes in adults|m @w d1-2|Diabetes failing tablets within a year|Slim|GAD antibodies: positive;C-peptide: low|Start insulin|Ketoacidosis > ketones rising > insulin, fluids
Maturity-onset diabetes of the young (HNF1A)|y @w d1-2|Diabetes at 22 with a strong family history|Slim|Genetic test: HNF1A mutation|Gliclazide 40 mg PO daily (very sulfonylurea-sensitive);Screen relatives|Hypoglycaemia > sweaty and shaky > reduce dose
Diabetic foot with Charcot neuroarthropathy|m @w d3-6|Hot swollen painless foot;neuropathy|Warm swollen foot, intact skin|MRI: bone oedema and fragmentation;X-ray: midfoot collapse|Total-contact cast and off-loading for months|Rocker-bottom deformity with ulcer > ulcer forms > specialist foot team
Painful diabetic neuropathy|m @w d1-2|Burning feet worse at night|Stocking sensory loss|Monofilament: loss of protective sensation|Duloxetine 60 mg PO daily or amitriptyline;Foot care|Foot ulcer > unnoticed wound > daily foot checks
Diabetic gastroparesis with ketoacidosis|y F @w d3-5|Repeated vomiting;type 1 diabetes|Dry|Ketones: 3.4 mmol/L;Gastric emptying: delayed|DKA protocol;Metoclopramide 10 mg IV;Small meals|Hypokalaemia > weakness > replace potassium
Steroid-induced hyperglycaemia|o @w d2-4|High glucose after starting prednisolone for COPD|Normal examination|Glucose: 18 mmol/L in the afternoon|Morning gliclazide or isophane insulin matched to steroid dose|Hypoglycaemia as steroid is weaned > reduce therapy
Hypoglycaemia unawareness|y @w d1-2|Collapses without warning symptoms;type 1 diabetes for 25 years|Normal examination|Continuous glucose monitor: frequent lows|Relax targets for weeks to restore awareness;Continuous glucose monitoring|Severe hypo while driving > collapse > no driving until awareness restored
Post-transplant diabetes|m @w d1-3|High glucose after kidney transplant;on tacrolimus|Normal examination|HbA1c: 58 mmol/mol|Insulin or oral agents adjusted to kidney function|Hypoglycaemia > reduce therapy
Cystic fibrosis-related diabetes|y @w d2-4|Weight loss despite eating;cystic fibrosis|Thin|Oral glucose tolerance test: diabetic|Insulin (not dietary restriction)|Pulmonary decline > worsening lung function > optimise glucose
Insulin overdose (deliberate)|y @i d2-4|Found drowsy with empty insulin pens|Sweaty, GCS 9|Glucose: 1.4 mmol/L|Glucose 20% IV 100 mL then glucose 10% infusion;Monitor glucose hourly for 24 hours or more;Potassium monitoring;Psychiatric assessment|Recurrent hypoglycaemia > glucose falls again > increase infusion
Diabetic ketoacidosis in pregnancy|w F @i d3-6|Vomiting and breathless at 30 weeks;type 1 diabetes|Dehydrated;Kussmaul breathing|Ketones: 4.5 mmol/L;pH 7.18;Glucose: 13 mmol/L|DKA protocol with fixed-rate insulin;Continuous fetal monitoring;Senior obstetric input|Fetal distress > CTG decelerations > correct maternal acidosis
Mild hypoglycaemia on the ward|o @w d1-2|Sweaty and confused before lunch;on insulin|Sweaty, tremulous|Capillary glucose: 3.1 mmol/L|15–20 g fast-acting glucose by mouth, recheck in 15 minutes, then a starchy snack|Recurrent hypo > glucose below 4 again > review insulin dose

# Endocrinology — thyroid and parathyroid
@age m
@los 2-5
@nurse Pulse and temperature monitoring;Weight;Eye protection in thyroid eye disease;Check calcium after neck surgery
@teach Take thyroid tablets on an empty stomach;Attend blood tests to adjust the dose
@pri Control the hormone excess or replace the deficiency at a safe pace
Graves disease|y F @w d1-3|Weight loss, tremor and heat intolerance|Diffuse goitre;Exophthalmos|TSH: undetectable;Free T4: 48 pmol/L;TSH receptor antibodies: positive|Carbimazole 20 mg PO twice daily;Propranolol 40 mg PO three times daily|Agranulocytosis > sore throat with fever > stop carbimazole, urgent FBC
Toxic multinodular goitre|o F @w d1-3|Palpitations and weight loss|Nodular goitre;AF|Thyroid scan: patchy uptake|Carbimazole;Radioiodine|Atrial fibrillation > irregular fast pulse > rate control, anticoagulation
Subacute (de Quervain) thyroiditis|m F @w d1-2|Painful neck and palpitations after a cold|Tender thyroid|ESR: high;Thyroid uptake scan: low|Ibuprofen 400 mg PO 8-hourly;Propranolol for symptoms|Transient hypothyroidism > tired weeks later > monitor TFTs
Myxoedema coma|e F @i d7-14|Cold, drowsy and slow;stopped thyroxine|Hypothermia;Bradycardia;Non-pitting oedema|TSH: 98 mU/L;Free T4: undetectable;Sodium: low|Hydrocortisone 100 mg IV 6-hourly before thyroxine;Levothyroxine IV or PO cautiously;Passive rewarming|Respiratory failure > rising PaCO2 > ventilation
Hashimoto hypothyroidism|m F @w d1-2|Tired, weight gain, constipation|Dry skin;Slow reflexes|TSH: 24 mU/L;Anti-TPO: positive|Levothyroxine 50 micrograms PO daily, titrate|Angina on starting thyroxine > chest pain > start low in heart disease
Amiodarone-induced thyrotoxicosis|o M @w d3-6|Worsening heart failure and weight loss on amiodarone|Tremor|TSH: suppressed;Free T4: high|Prednisolone for type 2;Carbimazole for type 1|Arrhythmia > fast AF > rate control
Postpartum thyroiditis|y F @w d1-2|Palpitations 3 months after giving birth|Small painless goitre|TSH: low;Anti-TPO: positive|Propranolol for symptoms|Hypothyroid phase > tired, low mood > thyroxine if needed
Papillary thyroid cancer|y F @w d2-4|Painless neck lump|Firm thyroid nodule;Cervical lymph node|Ultrasound-guided FNA: papillary carcinoma|Total thyroidectomy;Radioiodine ablation;Lifelong thyroxine|Recurrent laryngeal nerve injury > hoarse voice > ENT review
Medullary thyroid cancer|m @w d3-5|Neck lump and diarrhoea|Thyroid nodule|Calcitonin: high;RET mutation: positive|Total thyroidectomy;Screen for phaeochromocytoma first|Phaeochromocytoma crisis at surgery > BP surge > alpha-blockade first
Anaplastic thyroid cancer|e @w d5-10|Rapidly enlarging neck mass and difficulty breathing|Hard fixed neck mass;Stridor|Biopsy: anaplastic carcinoma|Airway assessment;Palliative care or targeted therapy|Airway obstruction > worsening stridor > tracheostomy decision
Post-thyroidectomy neck haematoma|m F @w d1-2|Neck swelling and breathing difficulty hours after thyroid surgery|Tense neck swelling;Stridor|Clinical diagnosis|Open the skin and muscle sutures at the bedside (SCOOP);Call the surgeon and anaesthetist|Airway obstruction > stridor > immediate evacuation
Hypoparathyroidism|m F @w d2-4|Tingling and cramps after neck surgery|Chvostek sign|Calcium: 1.8 mmol/L;PTH: low|Calcium carbonate PO;Alfacalcidol 1 microgram PO daily|Tetany > carpopedal spasm > IV calcium gluconate
Parathyroid carcinoma|m @w d3-6|Very high calcium with a neck lump|Neck mass|Calcium: 3.8 mmol/L;PTH: very high|IV fluids;Bisphosphonate;Surgical resection|Hypercalcaemic crisis > confusion > fluids, calcitonin
Familial hypocalciuric hypercalcaemia|y @w d0-1|Mild high calcium found by chance|Normal examination|Urine calcium:creatinine clearance ratio: under 0.01|Reassure;Avoid unnecessary surgery|Misdiagnosis > failed parathyroidectomy > check family

# Endocrinology — adrenal, pituitary and gonads
@age m
@los 3-6
@nurse Glucose and electrolyte monitoring;BP lying and standing;Steroid card and emergency injection teaching;Visual field checks in pituitary disease
@teach Double steroid doses when ill with fever (sick-day rules);Carry a steroid emergency card
@pri Identify hormone crises and replace steroids without delay
Cushing disease (pituitary)|m F @w d3-6|Weight gain, easy bruising and purple stretch marks|Moon face;Proximal weakness|Late-night salivary cortisol: high;ACTH: high-normal;MRI: pituitary microadenoma|Transsphenoidal surgery|Adrenal insufficiency after surgery > hypotension > hydrocortisone
Adrenal Cushing syndrome|m F @w d3-6|Weight gain, diabetes and high BP|Central obesity;Thin skin|Overnight dexamethasone suppression: cortisol not suppressed;ACTH: suppressed;CT: adrenal adenoma|Adrenalectomy with steroid cover|Hypoadrenalism after surgery > fatigue, hypotension > hydrocortisone
Ectopic ACTH syndrome|o M @w d5-10|Rapid weakness, oedema and low potassium;smoker|Pigmented skin|ACTH: very high;Potassium: 2.4 mmol/L;CT: lung mass|Metyrapone to block cortisol;Treat the tumour|Severe hypokalaemia > arrhythmia > IV potassium
Primary hyperaldosteronism (Conn)|m @w d2-4|Resistant high BP with cramps|BP 170/100|Aldosterone:renin ratio: high;Potassium: 3.0 mmol/L;CT: adrenal adenoma|Spironolactone 50 mg PO daily;Adrenalectomy if unilateral|Hypokalaemic paralysis > weakness > IV potassium
Primary adrenal insufficiency (Addison) at diagnosis|y F @w d3-5|Tired, dizzy and darker skin|Pigmented palmar creases;Postural drop|Short Synacthen test: no rise in cortisol;ACTH: high|Hydrocortisone 10 mg morning, 5 mg midday, 5 mg evening PO;Fludrocortisone 100 micrograms PO daily|Adrenal crisis with illness > vomiting, BP 80/50 > IM hydrocortisone, fluids
Secondary adrenal insufficiency after steroid withdrawal|m @w d2-4|Collapsed after stopping long-term prednisolone|Hypotensive|Cortisol (9 am): 40 nmol/L;ACTH: low|Hydrocortisone 100 mg IV then oral replacement;Slow steroid taper|Hypoglycaemia > glucose 2.8 > IV glucose
Congenital adrenal hyperplasia (salt-wasting) in a newborn|n @p d5-10|Vomiting and poor feeding at 10 days|Ambiguous genitalia in a girl;Dehydrated|17-hydroxyprogesterone: very high;Sodium: low;Potassium: high|Hydrocortisone IV then oral;Fludrocortisone;Salt supplements|Adrenal crisis > shock > fluids, hydrocortisone
Pituitary apoplexy|m @i d5-10|Sudden severe headache with double vision|Ophthalmoplegia;Visual field loss|MRI: haemorrhage into a pituitary adenoma|Hydrocortisone 100 mg IV immediately;Neurosurgical review|Panhypopituitarism > low sodium and BP > hormone replacement
Prolactinoma|y F @w d1-2|Missed periods and milky nipple discharge|Normal fields|Prolactin: 4,500 mU/L;MRI: pituitary microadenoma|Cabergoline 250 micrograms PO twice weekly|Visual loss > bitemporal hemianopia > urgent review
Acromegaly|m M @w d2-4|Larger hands and feet, headaches and sweating|Coarse features;Large tongue|IGF-1: high;Glucose tolerance test: GH not suppressed|Transsphenoidal surgery;Somatostatin analogue|Cardiomyopathy > breathlessness > echo
Non-functioning pituitary macroadenoma|o M @w d3-6|Bumping into doorframes and tiredness|Bitemporal hemianopia|MRI: 3 cm pituitary mass;Pituitary bloods: hypopituitarism|Hydrocortisone replacement first;Transsphenoidal surgery|Diabetes insipidus after surgery > polyuria > desmopressin
Craniopharyngioma|c @p d7-14|Headaches, poor growth and visual problems|Visual field loss|MRI: calcified suprasellar cystic mass|Surgery and radiotherapy;Hormone replacement|Hypothalamic obesity > weight gain > dietitian
SIADH from carbamazepine|o @w d3-5|Confusion after starting carbamazepine|Euvolaemic|Sodium: 122 mmol/L;Urine osmolality: high|Fluid restriction 1 L/day;Review the drug|Seizure > fit > hypertonic saline
Kallmann syndrome|t M @w d1-2|No puberty at 17 and no sense of smell|Prepubertal|LH and FSH: low;MRI: absent olfactory bulbs|Testosterone replacement;Fertility treatment later|Low bone density > fracture risk > DEXA
Klinefelter syndrome|y M @w d1-2|Small testes and infertility|Tall;Gynaecomastia|Karyotype: 47,XXY;FSH: high|Testosterone replacement|Osteoporosis > fracture > bone protection
Turner syndrome in adolescence|t F @w d1-2|Short stature and no periods at 15|Webbed neck;Wide-spaced nipples|Karyotype: 45,X|Growth hormone and oestrogen replacement;Cardiac imaging|Aortic dissection > chest pain > urgent imaging
Polycystic ovary syndrome|y F @w d0-1|Irregular periods, acne and excess hair|Hirsutism;Acanthosis nigricans|Ultrasound: polycystic ovaries;Testosterone: mildly raised|Weight loss;Combined oral contraceptive;Metformin|Endometrial hyperplasia > irregular bleeding > progestogen, biopsy
Male hypogonadism|m M @w d0-1|Low libido, tiredness and erectile problems|Small testes|Testosterone (9 am): low on two occasions|Testosterone replacement with haematocrit monitoring|Polycythaemia > haematocrit 0.54 > reduce dose
Multiple endocrine neoplasia type 1|m @w d3-6|Kidney stones and stomach ulcers;family history|Normal examination|Calcium: high;Gastrin: high;MEN1 gene: positive|Parathyroidectomy;PPI;Surveillance|Pancreatic tumour > hypoglycaemia > imaging
Adrenocortical carcinoma|m @w d5-10|Rapid onset Cushing features and abdominal fullness|Virilisation|CT: 10 cm adrenal mass|Adrenalectomy;Mitotane|Metastatic disease > liver lesions > oncology
Hypothermia from hypopituitarism|e @i d5-10|Found cold and drowsy|Hypothermic;Pale|Cortisol: low;TSH and free T4: low|Hydrocortisone IV first;Then thyroxine;Rewarming|Hypoglycaemia > glucose 2.5 > IV glucose

# Inherited metabolic disease
@sys endo
@age c
@los 3-8
@nurse Strict glucose monitoring;Specialist emergency regimen followed exactly;Accurate weight and feeding chart;Neurological observations
@teach Follow the emergency regimen at the first sign of illness;Carry the emergency letter;Follow the special diet strictly
@pri Stop catabolism quickly with glucose and follow the specialist emergency protocol
Phenylketonuria (poorly controlled)|t @p d2-4|Falling school performance and eczema|Fair skin|Phenylalanine: 1,400 µmol/L|Strict low-phenylalanine diet with protein substitute|Maternal PKU risk > pregnancy planning > strict control before conception
Maple syrup urine disease crisis|n @p d7-14|Poor feeding and sweet-smelling urine at 7 days|Lethargic, abnormal tone|Plasma leucine: very high;Urine: ketones|Stop protein;High-energy glucose infusion;Haemofiltration if severe|Cerebral oedema > bulging fontanelle > intensive care
Ornithine transcarbamylase deficiency|n M @i d7-14|Vomiting and drowsiness on day 3 of life|Encephalopathic|Ammonia: 600 µmol/L;Urine orotic acid: high|Stop protein;Sodium benzoate IV;Arginine IV;Haemofiltration|Coma > falling GCS > intensive care, dialysis
Medium-chain acyl-CoA dehydrogenase deficiency|k @p d2-4|Drowsy and vomiting after missing meals with a cold|Hepatomegaly|Glucose: 1.8 mmol/L with low ketones;Acylcarnitines: raised C8|Glucose 10% IV;Avoid fasting|Sudden death risk > hypoglycaemia > emergency regimen
Glycogen storage disease type 1 (von Gierke)|i @p d3-6|Sweaty and floppy between feeds|Large liver;Doll face|Glucose: low;Lactate and urate: high|Frequent feeds;Uncooked cornstarch at night|Severe hypoglycaemia > seizure > IV glucose
Pompe disease (infantile)|i @p d7-14|Floppy baby with poor feeding|Hypotonia;Large tongue;Cardiomegaly|Acid alpha-glucosidase: absent;Echo: hypertrophic cardiomyopathy|Enzyme replacement therapy|Cardiorespiratory failure > breathless > supportive care
McArdle disease|y @w d2-4|Muscle cramps and dark urine with exercise|Normal at rest|CK: raised;Forearm exercise test: no lactate rise|Avoid intense exercise;Glucose before exercise|Rhabdomyolysis > dark urine > IV fluids
Galactosaemia|n @p d5-10|Jaundice and vomiting after milk feeds|Hepatomegaly;Cataracts|Galactose-1-phosphate uridyltransferase: absent|Stop galactose — switch to soy formula|E. coli sepsis > fever, shock > antibiotics
Hereditary fructose intolerance|k @p d2-4|Vomiting and sweating after fruit|Hepatomegaly|Genetic test: aldolase B mutation|Strictly avoid fructose, sucrose and sorbitol|Liver failure > jaundice > specialist care
Homocystinuria|c @p d2-4|Tall, short-sighted with a dislocated lens|Marfan-like habitus|Plasma homocysteine: very high|Pyridoxine trial;Methionine-restricted diet;Betaine|Thrombosis > stroke or DVT > anticoagulation
Tay–Sachs disease|i @p d5-10|Losing skills and startle to sound at 6 months|Cherry-red spot on the macula|Hexosaminidase A: absent|Supportive and palliative care;Genetic counselling|Seizures > fits > anticonvulsants
Gaucher disease type 1|y @w d2-4|Bone pain and big spleen|Splenomegaly|Glucocerebrosidase: low|Enzyme replacement therapy|Bone crisis > severe pain > analgesia
Fabry disease|y M @w d2-4|Burning pain in hands and feet;skin spots|Angiokeratomas|Alpha-galactosidase A: low|Enzyme replacement or chaperone therapy|Kidney failure > rising creatinine > nephrology
Niemann–Pick disease type C|c @p d3-6|Clumsiness and losing school skills|Vertical gaze palsy;Splenomegaly|Oxysterols: raised;Genetic test: NPC1|Miglustat;Supportive care|Seizures > fits > anticonvulsants
Mucopolysaccharidosis type I (Hurler)|k @p d3-6|Coarse features and developmental delay|Corneal clouding;Hepatosplenomegaly|Urine glycosaminoglycans: high;Enzyme: absent|Haematopoietic stem cell transplant;Enzyme replacement|Airway obstruction at anaesthesia > difficult intubation > specialist anaesthetic
Mucopolysaccharidosis type II (Hunter)|k M @p d3-6|Coarse features and behaviour problems|No corneal clouding;Hepatosplenomegaly|Iduronate-2-sulfatase: absent|Enzyme replacement therapy|Cardiac valve disease > murmur > echo
X-linked adrenoleukodystrophy|c M @p d5-10|Worsening school performance and behaviour|Visual and hearing problems|Very long-chain fatty acids: raised;MRI: posterior white-matter change|Stem cell transplant if early;Adrenal replacement|Adrenal crisis > vomiting, low BP > hydrocortisone
Acute intermittent porphyria attack|y F @w d5-10|Severe abdominal pain and dark urine;started a new pill|Tachycardia;Weak legs|Urine porphobilinogen: very high|Haem arginate IV;Glucose IV;Stop precipitating drugs;Opioid analgesia|Respiratory muscle weakness > falling FVC > intensive care
Familial hypophosphataemic rickets|c @p d2-4|Bowed legs and short stature|Genu varum|Phosphate: low;FGF23: high|Burosumab or phosphate with calcitriol|Nephrocalcinosis > kidney ultrasound > adjust treatment
Nutritional rickets|k @p d2-4|Bowed legs and late walking;dark skin, little sun|Wrist widening;Rachitic rosary|Vitamin D: very low;ALP: high;X-ray: cupped metaphyses|Colecalciferol high-dose PO;Calcium supplements|Hypocalcaemic seizure > fit > IV calcium
Lesch–Nyhan syndrome|c M @p d3-6|Self-biting and developmental delay|Dystonia|Urate: very high;HGPRT: absent|Allopurinol;Protective measures|Kidney stones > haematuria > fluids
Cystinosis|c @p d3-6|Thirst, poor growth and rickets|Photophobia|Leucocyte cystine: raised;Cornea: crystals|Cysteamine;Replace losses|Kidney failure > dialysis
Mitochondrial encephalopathy (MELAS)|y @w d5-10|Stroke-like episode with headache at 25|Short stature;Hearing loss|Lactate: raised;Genetic test: m.3243A>G|Supportive care;Arginine in acute episodes;Avoid valproate|Seizures > status epilepticus > emergency treatment
Wolman disease (lysosomal acid lipase deficiency)|i @p d7-14|Vomiting, diarrhoea and big liver in a baby|Hepatosplenomegaly|X-ray: adrenal calcification;Enzyme: absent|Enzyme replacement therapy|Liver failure > jaundice > supportive care
Propionic acidaemia crisis|n @i d7-14|Vomiting and floppy at 5 days|Encephalopathic|Ammonia: high;Anion gap: high;Urine organic acids: diagnostic|Stop protein;Glucose infusion;Carnitine IV;Dialysis if severe|Pancreatitis > abdominal pain > supportive care
Biotinidase deficiency|i @p d3-6|Seizures, rash and hair loss|Alopecia;Eczematous rash|Biotinidase: absent|Biotin PO daily lifelong|Hearing loss > untreated > audiology
Familial chylomicronaemia syndrome|c @p d3-6|Recurrent pancreatitis|Lipaemia retinalis|Triglycerides: 40 mmol/L|Very low-fat diet;Medium-chain triglyceride oil|Acute pancreatitis > abdominal pain > supportive care
`;
