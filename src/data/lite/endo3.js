// Further endocrine, electrolyte and metabolic diagnoses (format in build.js).
export default `
# Endocrinology and electrolytes — further diagnoses
@sys endo
@age m
@los 1-5
@nurse Observations and glucose;Fluid balance and daily weight;Electrolyte monitoring as prescribed;Medicines and sick-day rules;Education and follow-up plan
@teach What the hormone problem is and how the treatment works;When to seek urgent help
@pri Confirm the hormone or salt problem and correct it safely
@rx Paracetamol 1 g PO 6-hourly
Macroprolactinaemia|y F @w d0-1|Raised prolactin with no symptoms|Normal|PEG precipitation: macroprolactin|Reassure;No pituitary imaging needed|Unneeded treatment > recognise
Pituitary metastasis|o F @w d3-7|Thirst and double vision with breast cancer|Ophthalmoplegia|MRI: sellar mass|Radiotherapy;Hormone replacement|Diabetes insipidus > fluid balance
Rathke cleft cyst|y F @w d1-2|Headaches with a sellar cyst|Normal|MRI: non-enhancing cyst|Observe;Surgery if compressive|Visual loss > fields
Isolated ACTH deficiency|m @w d3-5|Tired with low sodium and hypoglycaemia|Pale|Cortisol and ACTH: both low;Other pituitary hormones normal|Hydrocortisone|Adrenal crisis > education
Hypopituitarism after traumatic brain injury|y M @w d3-5|Fatigue and low libido months after head injury|Normal|Pituitary hormone panel low|Hormone replacement|Adrenal crisis > check cortisol first
Adipsic diabetes insipidus|m @w d5-10|High sodium with no thirst after aneurysm surgery|Dry|Sodium: 158;Urine dilute|Fixed fluid intake;Desmopressin|Severe hypernatraemia > daily weights
Cerebral salt wasting|m @w d5-7|Low sodium with dehydration after brain injury|Dry;Postural drop|Sodium: 126;Urine sodium high|Sodium chloride;Fludrocortisone|Fluid restriction harm > distinguish from SIADH
Reset osmostat|o @w d1-2|Stable mild low sodium that never corrects|Euvolaemic|Sodium: 129 stable;Urine dilutes normally|Treat cause;Do not chase sodium|Overtreatment > recognise
Beer potomania|m M @w d3-5|Confused after drinking only beer for weeks|Euvolaemic|Sodium: 112;Urine osmolality very low|Cautious correction;Feed|Osmotic demyelination > slow correction
Pseudohyponatraemia from hypertriglyceridaemia|m @w d0-1|Low sodium on lab analyser with milky blood|Normal|Direct ISE sodium: normal;Triglycerides 40|Treat triglycerides|Wrong treatment > check lipids
Pseudohyperkalaemia from haemolysed sample|m @w d0-1|High potassium in a well patient|Normal|Repeat potassium: normal;Sample haemolysed|Repeat sample|Unneeded treatment > repeat first
Hypercalcaemia of immobilisation|t M @w d5-10|High calcium weeks after spinal injury|Immobile|Calcium: 3.0;PTH low|Fluids;Bisphosphonate;Mobilise|Kidney stones > fluids
Hypomagnesaemia-induced hypocalcaemia|m @w d2-3|Tetany not responding to calcium|Chvostek sign|Magnesium: 0.3;Calcium low|Magnesium IV first|Seizures > monitor
Normocalcaemic primary hyperparathyroidism|m F @w d0-1|High PTH with normal calcium and kidney stones|Normal|PTH: high;Vitamin D replete|Monitor;Surgery if complications|Osteoporosis > DEXA
Ectopic mediastinal parathyroid adenoma|m F @w d3-5|Persistent high calcium after neck exploration|Normal|Sestamibi: mediastinal uptake|Thoracoscopic removal|Hypercalcaemia > fluids
Indeterminate thyroid nodule|m F @w d0-1|Thyroid nodule with indeterminate cytology|Nodule|FNA: Thy3f;Molecular testing|Diagnostic hemithyroidectomy|Cancer > histology
Mild autonomous cortisol secretion|o F @w d0-1|Adrenal nodule with high blood pressure and diabetes|Normal|Dexamethasone suppression: cortisol 90|Treat risk factors;Adrenalectomy in selected|Cardiovascular disease > review
Alcohol-induced pseudo-Cushing syndrome|m M @w d3-7|Cushingoid look in heavy drinker|Moon face|Cortisol normalises after abstinence|Alcohol cessation|Misdiagnosis > retest when sober
Cyclical Cushing syndrome|m F @w d3-7|Episodes of Cushing features that come and go|Intermittent features|Repeated salivary cortisol|Find and remove source|Missed diagnosis > serial testing
Adrenal myelolipoma|m @w d1-2|Fatty adrenal mass on CT|Normal|CT: macroscopic fat|Observe;Surgery if large|Haemorrhage > review
Sertoli–Leydig cell tumour of the ovary|y F @w d3-5|Rapid hirsutism and deep voice|Clitoromegaly|Testosterone: very high;Ultrasound: solid ovarian mass|Surgery|Recurrence > follow-up
Androgen-secreting adrenal tumour|m F @w d3-7|Rapid virilisation|Hirsutism|DHEAS: very high;CT: adrenal mass|Adrenalectomy|Carcinoma > histology
Constitutional tall stature|t @w d0-1|Tall teenager with tall parents|Proportionate|Bone age;Karyotype normal|Reassure|None > reassure
Autoimmune insulin syndrome|m @w d3-5|Hypoglycaemia after a meal following a new drug|Sweaty|Insulin very high;Insulin antibodies positive|Stop trigger drug;Small meals|Severe hypoglycaemia > monitor
Ketosis-prone type 2 diabetes|m M @w d3-5|DKA in an obese man without antibodies|Obese|Ketones high;Antibodies negative|Insulin then trial off|Recurrence > follow-up
Diabetes after total pancreatectomy|m @w d5-10|Brittle glucose after pancreatectomy|Thin|No C-peptide;No glucagon|Insulin;Pancreatic enzymes|Severe hypoglycaemia > glucagon not effective
Fulminant type 1 diabetes|y @i d3-5|DKA days after flu-like illness with normal HbA1c|Dehydrated|HbA1c: 6%;C-peptide absent;Amylase high|DKA protocol;Insulin|Death > urgent
Diabetic cheiroarthropathy|m @w d0-1|Stiff hands in long-standing type 1 diabetes|Prayer sign|Clinical|Glycaemic control;Hand therapy|Contractures > review
Diabetic muscle infarction|m F @w d3-5|Sudden painful swollen thigh in poorly controlled diabetes|Tender thigh|MRI: muscle oedema;CK normal|Rest;Analgesia;Antiplatelet|Recurrence > control glucose
Treatment-induced neuropathy of diabetes|y F @w d3-7|Severe burning pain after rapid HbA1c improvement|Allodynia|HbA1c fell from 120 to 55 in 3 months|Neuropathic analgesia;Slow glucose lowering|Autonomic symptoms > review
Severe hypertriglyceridaemia|m M @w d1-3|Milky blood found at routine test|Eruptive xanthomas|Triglycerides: 25|Fibrate;Diet;Alcohol cessation|Pancreatitis > urgent if pain
Raised lipoprotein(a)|m @w d0-1|Premature heart disease with normal cholesterol|Normal|Lp(a): very high|Treat other risk factors|Aortic stenosis > review
Hypothalamic obesity after craniopharyngioma|t @p d3-5|Rapid weight gain after brain tumour surgery|Obese|MRI: hypothalamic damage|Dietitian;Structured meals|Sleep apnoea > review
Monogenic obesity (MC4R)|c @p d1-3|Severe early-onset obesity and constant hunger|Obese;Tall|Genetic: MC4R|Specialist weight management|Diabetes > screening
Pregnancy- and lactation-associated osteoporosis|w F @m d3-5|Back pain after birth while breastfeeding|Height loss|DEXA: low;X-ray: vertebral fractures|Stop breastfeeding;Calcium and vitamin D|Further fractures > review
`;
