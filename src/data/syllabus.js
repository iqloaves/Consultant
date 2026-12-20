// Syllabus tables spanning the nursing degree and the medical curriculum:
// anatomy, physiology, biochemistry, genetics, microbiology, pathology,
// pharmacokinetics, nutrition, community health/epidemiology, research,
// surgery and specialty eponyms. Original educational content.

// ---------------------------------------------------------------- anatomy
// [number, name, type, main function, how tested, lesion sign]
export const CRANIAL = [
  ['I', 'Olfactory', 'Sensory', 'Smell', 'Identify familiar odours with each nostril', 'Anosmia (e.g., after head injury)'],
  ['II', 'Optic', 'Sensory', 'Vision', 'Visual acuity, fields and pupillary light reflex (afferent)', 'Visual field defect or relative afferent pupillary defect'],
  ['III', 'Oculomotor', 'Motor (and parasympathetic)', 'Most eye movements, eyelid elevation and pupil constriction', 'Eye movements, ptosis and pupil size', 'Eye "down and out", ptosis and a dilated pupil'],
  ['IV', 'Trochlear', 'Motor', 'Superior oblique — moves the eye down and in', 'Ask the patient to look down and in', 'Vertical diplopia worse on going downstairs'],
  ['V', 'Trigeminal', 'Mixed', 'Facial sensation and muscles of mastication', 'Facial light touch, corneal reflex (afferent), clench jaw', 'Loss of facial sensation; jaw deviates to the weak side'],
  ['VI', 'Abducens', 'Motor', 'Lateral rectus — abducts the eye', 'Ask the patient to look laterally', 'Inability to abduct the eye; horizontal diplopia'],
  ['VII', 'Facial', 'Mixed', 'Muscles of facial expression and taste (anterior two-thirds of tongue)', 'Raise eyebrows, close eyes tightly, smile', 'Facial weakness (forehead involved in lower motor neurone lesion)'],
  ['VIII', 'Vestibulocochlear', 'Sensory', 'Hearing and balance', 'Whisper test, Rinne and Weber tests', 'Sensorineural deafness, tinnitus, vertigo'],
  ['IX', 'Glossopharyngeal', 'Mixed', 'Taste (posterior third of tongue) and gag reflex sensation', 'Gag reflex (afferent)', 'Loss of gag reflex sensation'],
  ['X', 'Vagus', 'Mixed', 'Palate, pharynx, larynx and parasympathetic supply to thoracic/abdominal viscera', 'Say "ah" — watch the uvula; gag reflex (efferent)', 'Uvula deviates away from the lesion; hoarse voice'],
  ['XI', 'Accessory', 'Motor', 'Sternocleidomastoid and trapezius', 'Shrug shoulders and turn head against resistance', 'Weak shoulder shrug'],
  ['XII', 'Hypoglossal', 'Motor', 'Tongue movement', 'Protrude the tongue', 'Tongue deviates towards the side of the lesion'],
];
// [nerve, root, key muscles/action, injury cause, sign]
export const NERVES = [
  ['Radial nerve', 'C5–T1', 'Extension of wrist and fingers', 'Midshaft humerus fracture, "Saturday night palsy"', 'Wrist drop'],
  ['Ulnar nerve', 'C8–T1', 'Most intrinsic hand muscles', 'Medial epicondyle fracture, elbow pressure', 'Claw hand (ring and little finger)'],
  ['Median nerve', 'C6–T1', 'Thenar muscles and forearm flexors', 'Carpal tunnel syndrome, supracondylar fracture', 'Thenar wasting and loss of sensation over the lateral 3½ fingers'],
  ['Axillary nerve', 'C5–C6', 'Deltoid and teres minor', 'Shoulder dislocation, surgical neck of humerus fracture', 'Loss of shoulder abduction and "regimental badge" numbness'],
  ['Long thoracic nerve', 'C5–C7', 'Serratus anterior', 'Mastectomy/axillary surgery', 'Winged scapula'],
  ['Musculocutaneous nerve', 'C5–C7', 'Biceps and brachialis (elbow flexion)', 'Penetrating injury (rare)', 'Weak elbow flexion and supination'],
  ['Common peroneal (fibular) nerve', 'L4–S2', 'Ankle dorsiflexion and eversion', 'Fibular neck fracture, tight plaster cast', 'Foot drop'],
  ['Tibial nerve', 'L4–S3', 'Plantar flexion of the foot', 'Posterior knee trauma', 'Inability to stand on tiptoes'],
  ['Femoral nerve', 'L2–L4', 'Knee extension (quadriceps)', 'Pelvic surgery, femoral catheterisation', 'Weak knee extension and absent knee reflex'],
  ['Sciatic nerve', 'L4–S3', 'Hamstrings and all muscles below the knee', 'Posterior hip dislocation, misplaced IM injection', 'Weak knee flexion and foot drop'],
  ['Phrenic nerve', 'C3–C5', 'Diaphragm', 'Neck/thoracic surgery or tumour', 'Paralysed hemidiaphragm (raised on X-ray)'],
  ['Recurrent laryngeal nerve', 'Vagus (X)', 'Intrinsic laryngeal muscles', 'Thyroid surgery, lung cancer', 'Hoarse voice'],
];
// [artery, territory/structure supplied, occlusion effect]
export const ARTERIES = [
  ['Left anterior descending artery', 'Anterior wall of left ventricle and anterior two-thirds of the septum', 'Anterior MI: ST elevation V1–V4'],
  ['Right coronary artery', 'Right ventricle, inferior wall and (usually) the SA and AV nodes', 'Inferior MI (II, III, aVF) with bradycardia/heart block'],
  ['Left circumflex artery', 'Lateral and posterior walls of the left ventricle', 'Lateral MI: ST elevation I, aVL, V5–V6'],
  ['Middle cerebral artery', 'Lateral cerebral hemisphere (face and arm motor/sensory cortex, language)', 'Contralateral face/arm weakness, aphasia if dominant hemisphere'],
  ['Anterior cerebral artery', 'Medial frontal and parietal lobes (leg area)', 'Contralateral leg weakness greater than arm'],
  ['Posterior cerebral artery', 'Occipital lobe', 'Contralateral homonymous hemianopia with macular sparing'],
  ['Basilar artery', 'Brainstem and cerebellum', '"Locked-in" syndrome or coma'],
  ['Superior mesenteric artery', 'Midgut (distal duodenum to two-thirds of transverse colon)', 'Acute mesenteric ischaemia: pain out of proportion to signs'],
  ['Coeliac trunk', 'Foregut: stomach, liver, spleen, pancreas, proximal duodenum', 'Upper abdominal ischaemia'],
  ['Inferior mesenteric artery', 'Hindgut: distal transverse colon to upper rectum', 'Ischaemic colitis'],
  ['Middle meningeal artery', 'Dura mater (beneath the pterion)', 'Extradural haematoma with a lucid interval'],
  ['Bridging veins', 'Drain cerebral cortex to dural sinuses', 'Subdural haematoma (elderly, alcohol, anticoagulants)'],
];
// [dermatome, landmark]
export const DERMATOMES = [
  ['C6', 'Thumb'], ['C7', 'Middle finger'], ['C8', 'Little finger'], ['T4', 'Nipple line'], ['T10', 'Umbilicus'], ['L1', 'Inguinal ligament'],
  ['L4', 'Medial leg and medial malleolus'], ['L5', 'Dorsum of foot and big toe'], ['S1', 'Lateral foot and little toe'], ['C5', 'Lateral arm over the deltoid'], ['T1', 'Medial forearm'], ['S3–S5', 'Perianal (saddle) area'],
];
// [reflex, root]
export const REFLEXES = [['Biceps reflex', 'C5–C6'], ['Brachioradialis reflex', 'C6'], ['Triceps reflex', 'C7'], ['Knee (patellar) reflex', 'L3–L4'], ['Ankle (Achilles) reflex', 'S1'], ['Anal reflex', 'S2–S4']];

// ------------------------------------------------------------- physiology
// [hormone, source, main action, deficiency, excess]
export const HORMONES = [
  ['Insulin', 'Beta cells of the pancreatic islets', 'Promotes glucose uptake into cells and glycogen/fat storage', 'Type 1 diabetes mellitus', 'Hypoglycaemia (e.g., insulinoma)'],
  ['Glucagon', 'Alpha cells of the pancreatic islets', 'Raises blood glucose by glycogenolysis and gluconeogenesis', 'Hypoglycaemia tendency', 'Glucagonoma (hyperglycaemia, necrolytic migratory erythema)'],
  ['Thyroxine (T4)', 'Thyroid follicular cells', 'Increases basal metabolic rate', 'Hypothyroidism (fatigue, weight gain, cold intolerance)', 'Hyperthyroidism (weight loss, tremor, heat intolerance)'],
  ['Calcitonin', 'Parafollicular (C) cells of the thyroid', 'Lowers serum calcium (minor role)', 'No significant clinical syndrome', 'Medullary thyroid carcinoma marker'],
  ['Parathyroid hormone', 'Parathyroid chief cells', 'Raises serum calcium and lowers phosphate', 'Hypocalcaemia, tetany (Chvostek, Trousseau)', 'Hypercalcaemia: "stones, bones, groans, moans"'],
  ['Cortisol', 'Zona fasciculata of the adrenal cortex', 'Stress response: raises glucose, anti-inflammatory', 'Addison disease (fatigue, hypotension, hyperpigmentation)', 'Cushing syndrome (central obesity, striae, hyperglycaemia)'],
  ['Aldosterone', 'Zona glomerulosa of the adrenal cortex', 'Sodium retention and potassium excretion in the distal nephron', 'Hyperkalaemia, hyponatraemia, hypotension', 'Conn syndrome (hypertension, hypokalaemia)'],
  ['Adrenaline', 'Adrenal medulla', 'Fight-or-flight: raises heart rate, BP and glucose', 'Rarely clinically significant', 'Phaeochromocytoma (episodic headache, sweating, palpitations, hypertension)'],
  ['Antidiuretic hormone (vasopressin)', 'Hypothalamus (released from posterior pituitary)', 'Water reabsorption in collecting ducts', 'Diabetes insipidus (polyuria, dilute urine)', 'SIADH (hyponatraemia, concentrated urine)'],
  ['Oxytocin', 'Hypothalamus (released from posterior pituitary)', 'Uterine contraction and milk ejection (let-down)', 'Impaired let-down reflex', 'Uterine hyperstimulation'],
  ['Growth hormone', 'Anterior pituitary', 'Stimulates growth via IGF-1', 'Short stature in children', 'Gigantism (children) / acromegaly (adults)'],
  ['Prolactin', 'Anterior pituitary', 'Stimulates milk production', 'Failure of lactation (e.g., Sheehan syndrome)', 'Galactorrhoea, amenorrhoea, infertility'],
  ['TSH', 'Anterior pituitary', 'Stimulates thyroid hormone release', 'Secondary hypothyroidism', 'Secondary hyperthyroidism (rare)'],
  ['ACTH', 'Anterior pituitary', 'Stimulates cortisol release', 'Secondary adrenal insufficiency (no hyperpigmentation)', 'Cushing disease (pituitary adenoma)'],
  ['FSH', 'Anterior pituitary', 'Follicle development / spermatogenesis', 'Infertility', 'Raised after menopause'],
  ['LH', 'Anterior pituitary', 'Triggers ovulation; testosterone production', 'Infertility, hypogonadism', 'Raised in PCOS (LH:FSH ratio) and menopause'],
  ['Erythropoietin', 'Peritubular cells of the kidney', 'Stimulates red cell production', 'Anaemia of chronic kidney disease', 'Polycythaemia (e.g., renal tumours)'],
  ['Renin', 'Juxtaglomerular cells of the kidney', 'Converts angiotensinogen to angiotensin I', 'Hyporeninaemic hypoaldosteronism', 'Secondary hyperaldosteronism (renal artery stenosis)'],
  ['Atrial natriuretic peptide', 'Atrial myocytes', 'Promotes sodium and water excretion', '—', 'Raised in heart failure (BNP used diagnostically)'],
  ['Gastrin', 'G cells of the gastric antrum', 'Stimulates gastric acid secretion', '—', 'Zollinger–Ellison syndrome (multiple peptic ulcers)'],
  ['Cholecystokinin', 'I cells of the duodenum', 'Gallbladder contraction and pancreatic enzyme release', '—', '—'],
  ['Secretin', 'S cells of the duodenum', 'Stimulates pancreatic bicarbonate secretion', '—', '—'],
  ['Melatonin', 'Pineal gland', 'Regulates the sleep–wake cycle', 'Sleep disturbance', 'Drowsiness'],
  ['Human chorionic gonadotrophin', 'Syncytiotrophoblast of the placenta', 'Maintains the corpus luteum in early pregnancy', 'Failing pregnancy', 'Very high in molar pregnancy and multiple pregnancy'],
];
// [parameter, normal adult value]
export const NORMALS = [
  ['Resting adult heart rate', '60–100 beats/min'], ['Adult respiratory rate', '12–20 breaths/min'], ['Normal arterial pH', '7.35–7.45'],
  ['PaCO2', '4.7–6.0 kPa (35–45 mmHg)'], ['PaO2 on room air', '10–13 kPa (75–100 mmHg)'], ['Serum bicarbonate', '22–26 mmol/L'],
  ['Serum sodium', '135–145 mmol/L'], ['Serum potassium', '3.5–5.0 mmol/L'], ['Fasting plasma glucose', '3.9–5.5 mmol/L (70–100 mg/dL)'],
  ['Haemoglobin (adult female)', '120–155 g/L'], ['Platelet count', '150–400 × 10⁹/L'], ['White cell count', '4–11 × 10⁹/L'],
  ['Mean arterial pressure', '70–100 mmHg'], ['Cardiac output (resting adult)', '4–8 L/min'], ['Normal urine output (adult)', '≥ 0.5 mL/kg/h'],
  ['Normal intracranial pressure', '5–15 mmHg'], ['Normal central venous pressure', '2–8 mmHg (3–10 cmH2O)'], ['Total body water (adult male)', 'About 60% of body weight'],
  ['Normal INR (not anticoagulated)', '0.8–1.2'], ['Serum albumin', '35–50 g/L'], ['Serum corrected calcium', '2.2–2.6 mmol/L'], ['Serum magnesium', '0.7–1.0 mmol/L'],
  ['Normal anion gap', '8–16 mmol/L'], ['Normal serum osmolality', '275–295 mOsm/kg'], ['HbA1c diagnostic of diabetes', '≥ 48 mmol/mol (6.5%)'], ['Normal neonatal heart rate', '110–160 beats/min'],
];
// [fact stem, answer, distractors[], rationale, level]
export const PHYSIO = [
  ['Which part of the nephron is impermeable to water?', 'Thick ascending limb of the loop of Henle', ['Proximal convoluted tubule', 'Descending limb of the loop of Henle', 'Collecting duct in the presence of ADH'], 'The thick ascending limb actively pumps out Na+/K+/2Cl− (site of loop diuretics) without water, diluting the filtrate.', 3],
  ['Where is most filtered sodium reabsorbed?', 'Proximal convoluted tubule', ['Distal convoluted tubule', 'Collecting duct', 'Glomerulus'], 'About 65% of filtered sodium is reabsorbed in the PCT.', 2],
  ['What is the pacemaker of the normal heart?', 'Sinoatrial node', ['Atrioventricular node', 'Bundle of His', 'Purkinje fibres'], 'SA node fires at 60–100/min; AV node 40–60; ventricles 20–40.', 1],
  ['Which equation describes cardiac output?', 'Heart rate × stroke volume', ['Mean arterial pressure × heart rate', 'Stroke volume ÷ heart rate', 'Preload × afterload'], 'CO = HR × SV. MAP = CO × SVR.', 1],
  ['What does the Frank–Starling law state?', 'Increased ventricular filling (preload) increases the force of contraction up to a limit', ['Heart rate falls as BP rises', 'Afterload increases stroke volume', 'Contractility is independent of fibre length'], 'Greater stretch → stronger contraction, until overstretched (failure).', 2],
  ['Which is the main stimulus for breathing in a healthy person?', 'Rising arterial carbon dioxide (via central chemoreceptors)', ['Falling oxygen', 'Rising pH', 'Low haemoglobin'], 'In chronic CO2 retainers hypoxic drive becomes more important.', 2],
  ['A shift of the oxygen–haemoglobin dissociation curve to the right means:', 'Haemoglobin releases oxygen more readily to tissues', ['Haemoglobin binds oxygen more tightly', 'Oxygen saturation increases at all PaO2 values', 'Fetal haemoglobin is present'], 'Right shift: raised CO2, acid, temperature, 2,3-DPG ("CADET face right").', 3],
  ['Surfactant is produced by which cells?', 'Type II pneumocytes', ['Type I pneumocytes', 'Alveolar macrophages', 'Goblet cells'], 'Surfactant reduces surface tension; deficient in premature infants (RDS).', 2],
  ['Which clotting pathway is measured by the prothrombin time (PT/INR)?', 'Extrinsic and common pathways', ['Intrinsic pathway only', 'Platelet function', 'Fibrinolysis'], 'PT/INR monitors warfarin; aPTT monitors unfractionated heparin (intrinsic).', 3],
  ['Vitamin K is required for synthesis of which clotting factors?', 'II, VII, IX and X', ['I, V, VIII and XIII', 'Factor VIII only', 'Von Willebrand factor'], 'Warfarin antagonises vitamin K-dependent factors (and proteins C and S).', 2],
  ['What is the resting membrane potential of a typical neurone?', 'About −70 mV', ['About +30 mV', 'About 0 mV', 'About −120 mV'], 'Maintained by the Na+/K+ ATPase and potassium leak channels.', 2],
  ['Which neurotransmitter is deficient in Parkinson disease?', 'Dopamine (nigrostriatal pathway)', ['Acetylcholine', 'Serotonin', 'GABA'], 'Loss of substantia nigra neurones.', 1],
  ['Which neurotransmitter is released at the neuromuscular junction?', 'Acetylcholine', ['Noradrenaline', 'Dopamine', 'Glutamate'], 'Myasthenia gravis: antibodies against acetylcholine receptors.', 1],
  ['Bile salts are mainly reabsorbed in which part of the gut?', 'Terminal ileum', ['Duodenum', 'Jejunum', 'Colon'], 'Enterohepatic circulation; also site of vitamin B12 absorption.', 2],
  ['Where is iron mainly absorbed?', 'Duodenum', ['Terminal ileum', 'Stomach', 'Colon'], 'Absorbed as ferrous (Fe2+); vitamin C enhances absorption.', 2],
  ['Which cells of the stomach secrete hydrochloric acid and intrinsic factor?', 'Parietal cells', ['Chief cells', 'G cells', 'Mucous neck cells'], 'Chief cells secrete pepsinogen; G cells secrete gastrin.', 2],
  ['Which blood group is the universal red cell donor?', 'O RhD negative', ['AB RhD positive', 'A RhD negative', 'B RhD positive'], 'Group O has no A or B antigens; AB is the universal plasma donor.', 1],
  ['What is the normal lifespan of a red blood cell?', 'About 120 days', ['About 7 days', 'About 30 days', 'About 1 year'], 'Removed by the spleen; platelets live 7–10 days.', 1],
  ['Which immunoglobulin crosses the placenta?', 'IgG', ['IgM', 'IgA', 'IgE'], 'Provides passive immunity to the newborn.', 1],
  ['Which immunoglobulin is found in breast milk and mucosal secretions?', 'IgA', ['IgG', 'IgM', 'IgD'], 'Secretory IgA protects mucosal surfaces.', 1],
  ['Which immunoglobulin is first produced in an acute infection?', 'IgM', ['IgG', 'IgA', 'IgE'], 'IgM rises first; IgG indicates later or past infection.', 2],
  ['Which immunoglobulin mediates type I hypersensitivity (anaphylaxis)?', 'IgE', ['IgG', 'IgM', 'IgA'], 'IgE on mast cells triggers histamine release.', 2],
  ['Which type of hypersensitivity is a positive tuberculin skin test?', 'Type IV (delayed, T-cell mediated)', ['Type I', 'Type II', 'Type III'], 'Type IV: contact dermatitis, Mantoux, transplant rejection (cellular).', 3],
  ['A transfusion reaction due to ABO incompatibility is which type of hypersensitivity?', 'Type II (antibody-mediated cytotoxic)', ['Type I', 'Type III', 'Type IV'], 'Type II also includes haemolytic disease of the newborn and Goodpasture syndrome.', 3],
  ['Post-streptococcal glomerulonephritis is an example of which hypersensitivity?', 'Type III (immune complex)', ['Type I', 'Type II', 'Type IV'], 'Type III: SLE, serum sickness, post-streptococcal GN.', 4],
  ['Which cells are the main target of HIV?', 'CD4+ T-helper lymphocytes', ['CD8+ cytotoxic T cells', 'B lymphocytes', 'Neutrophils'], 'CD4 < 200 cells/mm³ defines AIDS.', 1],
  ['During pregnancy, which change in maternal physiology is normal?', 'Increased plasma volume causing physiological anaemia', ['Decreased cardiac output', 'Increased systemic vascular resistance', 'Decreased glomerular filtration rate'], 'Plasma volume rises ~50%, red cell mass ~25%; GFR rises ~50%.', 2],
  ['What is the function of the foramen ovale in the fetus?', 'Shunts blood from the right atrium to the left atrium, bypassing the lungs', ['Connects the pulmonary artery to the aorta', 'Carries oxygenated blood from the placenta to the liver', 'Drains the fetal kidneys'], 'Closes functionally at birth as left atrial pressure rises.', 2],
  ['Which fetal structure connects the pulmonary artery to the aorta?', 'Ductus arteriosus', ['Ductus venosus', 'Foramen ovale', 'Umbilical vein'], 'Prostaglandins keep it open; indometacin can close it.', 2],
  ['What is the main buffer system in the blood?', 'The bicarbonate–carbonic acid system', ['The phosphate buffer only', 'Plasma albumin only', 'The ammonia buffer'], 'Lungs control CO2; kidneys control bicarbonate.', 2],
];

// ------------------------------------------------------------- biochemistry
// [vitamin/mineral, deficiency disease/feature, function or source]
export const VITAMINS = [
  ['Vitamin A (retinol)', 'Night blindness and xerophthalmia', 'Vision (rhodopsin) and epithelial integrity'],
  ['Vitamin B1 (thiamine)', 'Beriberi and Wernicke–Korsakoff syndrome', 'Coenzyme in carbohydrate metabolism'],
  ['Vitamin B2 (riboflavin)', 'Angular cheilitis and glossitis', 'Component of FAD/FMN'],
  ['Vitamin B3 (niacin)', 'Pellagra: dermatitis, diarrhoea, dementia', 'Component of NAD/NADP'],
  ['Vitamin B6 (pyridoxine)', 'Peripheral neuropathy (e.g., with isoniazid) and sideroblastic anaemia', 'Amino acid metabolism'],
  ['Vitamin B9 (folate)', 'Megaloblastic anaemia and neural tube defects', 'DNA synthesis'],
  ['Vitamin B12 (cobalamin)', 'Megaloblastic anaemia and subacute combined degeneration of the cord', 'Myelin and DNA synthesis; absorbed in terminal ileum with intrinsic factor'],
  ['Vitamin C (ascorbic acid)', 'Scurvy: bleeding gums, perifollicular haemorrhages, poor wound healing', 'Collagen synthesis and iron absorption'],
  ['Vitamin D', 'Rickets (children) and osteomalacia (adults)', 'Calcium and phosphate absorption'],
  ['Vitamin E', 'Haemolytic anaemia and neuropathy', 'Antioxidant'],
  ['Vitamin K', 'Bleeding (haemorrhagic disease of the newborn)', 'Gamma-carboxylation of clotting factors II, VII, IX, X'],
  ['Iron', 'Microcytic hypochromic anaemia, koilonychia', 'Haemoglobin synthesis'],
  ['Iodine', 'Goitre and cretinism (congenital hypothyroidism)', 'Thyroid hormone synthesis'],
  ['Zinc', 'Acrodermatitis enteropathica, poor wound healing, growth failure', 'Enzyme cofactor; used in diarrhoea management in children'],
  ['Calcium', 'Tetany, osteoporosis', 'Bone mineralisation and neuromuscular excitability'],
  ['Copper', 'Anaemia and neutropenia (excess: Wilson disease)', 'Enzyme cofactor (e.g., cytochrome oxidase)'],
  ['Fluoride', 'Dental caries (excess: fluorosis)', 'Strengthens tooth enamel'],
  ['Selenium', 'Cardiomyopathy (Keshan disease)', 'Antioxidant (glutathione peroxidase)'],
];
// [disorder, inheritance]
export const INHERIT = [
  ['Cystic fibrosis', 'Autosomal recessive'], ['Sickle cell disease', 'Autosomal recessive'], ['Beta-thalassaemia', 'Autosomal recessive'], ['Phenylketonuria', 'Autosomal recessive'],
  ['Huntington disease', 'Autosomal dominant'], ['Achondroplasia', 'Autosomal dominant'], ['Marfan syndrome', 'Autosomal dominant'], ['Familial hypercholesterolaemia', 'Autosomal dominant'],
  ['Neurofibromatosis type 1', 'Autosomal dominant'], ['Adult polycystic kidney disease', 'Autosomal dominant'], ['Haemophilia A', 'X-linked recessive'], ['Duchenne muscular dystrophy', 'X-linked recessive'],
  ['G6PD deficiency', 'X-linked recessive'], ['Red–green colour blindness', 'X-linked recessive'], ['Fragile X syndrome', 'X-linked dominant (trinucleotide repeat)'], ['Down syndrome', 'Chromosomal: trisomy 21'],
  ['Edwards syndrome', 'Chromosomal: trisomy 18'], ['Patau syndrome', 'Chromosomal: trisomy 13'], ['Turner syndrome', 'Chromosomal: 45,XO'], ['Klinefelter syndrome', 'Chromosomal: 47,XXY'],
  ['Hereditary haemochromatosis', 'Autosomal recessive'], ['Wilson disease', 'Autosomal recessive'], ['Tay–Sachs disease', 'Autosomal recessive'], ['Leber hereditary optic neuropathy', 'Mitochondrial (maternal)'],
];
export const BIOCHEM = [
  ['Which enzyme is deficient in phenylketonuria?', 'Phenylalanine hydroxylase', ['Hexosaminidase A', 'Galactose-1-phosphate uridyltransferase', 'Glucose-6-phosphate dehydrogenase'], 'Screened by the newborn heel-prick test; treated with a low-phenylalanine diet.', 2],
  ['What is the main energy currency of the cell?', 'ATP (adenosine triphosphate)', ['Glucose', 'NADH', 'Creatine'], 'Generated mainly by oxidative phosphorylation in mitochondria.', 1],
  ['Where in the cell does the Krebs (citric acid) cycle occur?', 'Mitochondrial matrix', ['Cytoplasm', 'Nucleus', 'Endoplasmic reticulum'], 'Glycolysis occurs in the cytoplasm.', 2],
  ['What is the end product of anaerobic glycolysis in humans?', 'Lactate', ['Ethanol', 'Pyruvate only', 'Acetyl-CoA'], 'Raised lactate indicates tissue hypoperfusion in sepsis/shock.', 2],
  ['Ketone bodies are produced by which organ during starvation or insulin deficiency?', 'Liver', ['Kidney', 'Muscle', 'Pancreas'], 'Beta-hydroxybutyrate, acetoacetate and acetone (fruity breath).', 2],
  ['Which lipoprotein is described as "good cholesterol"?', 'HDL', ['LDL', 'VLDL', 'Chylomicrons'], 'HDL transports cholesterol from tissues to the liver.', 1],
  ['Bilirubin is produced from the breakdown of which molecule?', 'Haem', ['Albumin', 'Glycogen', 'Urea'], 'Unconjugated bilirubin is conjugated in the liver.', 1],
  ['Urea is synthesised in which organ?', 'Liver', ['Kidney', 'Bladder', 'Spleen'], 'Urea cycle detoxifies ammonia.', 1],
  ['What is the genetic code carried by mRNA translated into?', 'A sequence of amino acids (protein)', ['DNA', 'Lipids', 'Carbohydrates'], 'Translation occurs at ribosomes.', 1],
  ['Which of these is an essential amino acid?', 'Lysine', ['Alanine', 'Glutamate', 'Serine'], 'Essential amino acids cannot be synthesised and must come from diet.', 3],
  ['Which enzyme is deficient in Tay–Sachs disease?', 'Hexosaminidase A', ['Glucocerebrosidase', 'Phenylalanine hydroxylase', 'Alpha-galactosidase'], 'Cherry-red spot on macula, neurodegeneration.', 4],
  ['Which enzyme deficiency causes classic galactosaemia?', 'Galactose-1-phosphate uridyltransferase', ['Lactase', 'Aldolase B', 'Hexokinase'], 'Infant with jaundice, vomiting, cataracts after milk feeds.', 4],
];

// ------------------------------------------------------------- microbiology
// [organism, type, classic disease, first-line treatment, transmission]
export const MICROBES = [
  ['Staphylococcus aureus', 'Gram-positive cocci in clusters', 'Skin abscesses, cellulitis, osteomyelitis', 'Flucloxacillin (vancomycin for MRSA)', 'Contact'],
  ['Streptococcus pyogenes (group A)', 'Gram-positive cocci in chains', 'Tonsillitis, cellulitis, scarlet fever, necrotising fasciitis', 'Penicillin', 'Respiratory droplets, contact'],
  ['Streptococcus pneumoniae', 'Gram-positive diplococci', 'Community-acquired pneumonia, meningitis, otitis media', 'Amoxicillin/penicillin', 'Respiratory droplets'],
  ['Neisseria meningitidis', 'Gram-negative diplococci', 'Meningococcal meningitis and septicaemia (non-blanching rash)', 'Ceftriaxone/benzylpenicillin', 'Respiratory droplets'],
  ['Neisseria gonorrhoeae', 'Gram-negative diplococci', 'Gonorrhoea, septic arthritis, ophthalmia neonatorum', 'Ceftriaxone', 'Sexual, vertical'],
  ['Escherichia coli', 'Gram-negative rod', 'Urinary tract infection, neonatal meningitis, gastroenteritis', 'Per sensitivity (e.g., nitrofurantoin for UTI)', 'Faecal–oral, ascending'],
  ['Pseudomonas aeruginosa', 'Gram-negative rod', 'Hospital-acquired infections, infections in cystic fibrosis and burns', 'Piperacillin/tazobactam, ceftazidime, ciprofloxacin', 'Contact, water sources'],
  ['Klebsiella pneumoniae', 'Gram-negative rod', 'Aspiration pneumonia in alcohol misuse ("redcurrant jelly" sputum)', 'Cephalosporin per sensitivity', 'Aspiration, nosocomial'],
  ['Salmonella Typhi', 'Gram-negative rod', 'Typhoid fever (rose spots, relative bradycardia)', 'Azithromycin or ceftriaxone', 'Faecal–oral'],
  ['Vibrio cholerae', 'Gram-negative comma-shaped rod', 'Cholera ("rice-water" diarrhoea)', 'Rehydration ± doxycycline', 'Contaminated water'],
  ['Clostridioides difficile', 'Gram-positive spore-forming anaerobic rod', 'Antibiotic-associated colitis', 'Oral vancomycin or fidaxomicin', 'Faecal–oral (spores)'],
  ['Clostridium tetani', 'Gram-positive spore-forming rod', 'Tetanus (trismus, risus sardonicus, spasms)', 'Tetanus immunoglobulin, metronidazole, wound debridement', 'Contaminated wounds'],
  ['Mycobacterium tuberculosis', 'Acid-fast bacillus (Ziehl–Neelsen stain)', 'Tuberculosis', 'RIPE regimen for 6 months', 'Airborne'],
  ['Mycobacterium leprae', 'Acid-fast bacillus', 'Leprosy (anaesthetic skin patches, nerve thickening)', 'Multidrug therapy (rifampicin, dapsone, clofazimine)', 'Prolonged close contact (respiratory)'],
  ['Treponema pallidum', 'Spirochaete', 'Syphilis (painless chancre)', 'Benzathine penicillin', 'Sexual, vertical'],
  ['Chlamydia trachomatis', 'Obligate intracellular bacterium', 'Urethritis, pelvic inflammatory disease, trachoma', 'Doxycycline', 'Sexual, vertical, flies (trachoma)'],
  ['Helicobacter pylori', 'Gram-negative curved rod (urease positive)', 'Peptic ulcer disease and gastric cancer', 'PPI + two antibiotics (triple therapy)', 'Faecal–oral/oral–oral'],
  ['Corynebacterium diphtheriae', 'Gram-positive rod', 'Diphtheria (grey pseudomembrane)', 'Antitoxin + penicillin/erythromycin', 'Respiratory droplets'],
  ['Bordetella pertussis', 'Gram-negative coccobacillus', 'Whooping cough (paroxysmal cough with inspiratory whoop)', 'Macrolide (azithromycin/clarithromycin)', 'Respiratory droplets'],
  ['Legionella pneumophila', 'Gram-negative rod', 'Atypical pneumonia with hyponatraemia (air-conditioning)', 'Macrolide or fluoroquinolone', 'Inhaled contaminated water aerosols'],
  ['Listeria monocytogenes', 'Gram-positive rod', 'Meningitis in neonates/elderly, miscarriage', 'Amoxicillin (± gentamicin)', 'Unpasteurised dairy, soft cheese'],
  ['Plasmodium falciparum', 'Protozoan parasite', 'Severe malaria', 'Artemisinin-based therapy (IV artesunate if severe)', 'Female Anopheles mosquito'],
  ['Entamoeba histolytica', 'Protozoan', 'Amoebic dysentery and liver abscess', 'Metronidazole then a luminal agent', 'Faecal–oral'],
  ['Giardia lamblia', 'Flagellated protozoan', 'Giardiasis (greasy, foul diarrhoea, malabsorption)', 'Metronidazole', 'Contaminated water'],
  ['Trichomonas vaginalis', 'Flagellated protozoan', 'Frothy green-yellow vaginal discharge, strawberry cervix', 'Metronidazole', 'Sexual'],
  ['Candida albicans', 'Yeast (fungus)', 'Oral and vaginal thrush, candidaemia', 'Topical/oral azole (fluconazole)', 'Endogenous overgrowth'],
  ['Schistosoma haematobium', 'Trematode (fluke)', 'Urinary schistosomiasis (terminal haematuria, bladder cancer risk)', 'Praziquantel', 'Skin penetration in fresh water (snail host)'],
  ['Ascaris lumbricoides', 'Nematode (roundworm)', 'Intestinal obstruction, Loeffler syndrome', 'Albendazole/mebendazole', 'Faecal–oral (eggs)'],
  ['Hookworm (Necator/Ancylostoma)', 'Nematode', 'Iron-deficiency anaemia', 'Albendazole/mebendazole', 'Skin penetration (barefoot walking)'],
  ['Hepatitis B virus', 'DNA virus', 'Acute and chronic hepatitis, cirrhosis, hepatocellular carcinoma', 'Tenofovir/entecavir for chronic infection', 'Blood, sexual, vertical'],
  ['Hepatitis A virus', 'RNA virus', 'Acute self-limiting hepatitis', 'Supportive', 'Faecal–oral'],
  ['Hepatitis C virus', 'RNA virus', 'Chronic hepatitis and cirrhosis', 'Direct-acting antivirals (e.g., sofosbuvir-based)', 'Blood (injecting drug use)'],
  ['Varicella-zoster virus', 'DNA herpesvirus', 'Chickenpox and shingles', 'Aciclovir (when indicated)', 'Airborne and contact'],
  ['Measles virus', 'RNA paramyxovirus', 'Measles (Koplik spots, cough, coryza, conjunctivitis, rash)', 'Supportive + vitamin A', 'Airborne'],
  ['Rotavirus', 'RNA virus', 'Severe infant gastroenteritis', 'Oral rehydration', 'Faecal–oral (vaccine available)'],
  ['Human papillomavirus (types 16/18)', 'DNA virus', 'Cervical cancer and anogenital cancers', 'Prevention by vaccination; screening', 'Sexual/skin contact'],
  ['Epstein–Barr virus', 'DNA herpesvirus', 'Infectious mononucleosis, Burkitt lymphoma, nasopharyngeal carcinoma', 'Supportive', 'Saliva ("kissing disease")'],
  ['Rabies virus', 'RNA rhabdovirus', 'Rabies (hydrophobia, encephalitis)', 'Post-exposure prophylaxis (vaccine ± immunoglobulin) — almost always fatal once symptomatic', 'Bite of infected animal (mostly dogs)'],
  ['Influenza A virus', 'RNA orthomyxovirus', 'Influenza and pandemics', 'Oseltamivir in high-risk patients', 'Respiratory droplets'],
  ['SARS-CoV-2', 'RNA coronavirus', 'COVID-19', 'Supportive; dexamethasone if requiring oxygen; antivirals in high risk', 'Respiratory droplets/aerosols'],
];
// [vaccine, type, typical route]
export const VACCINES = [
  ['BCG', 'Live attenuated bacterial', 'Intradermal (left upper arm)'], ['Measles–mumps–rubella (MMR)', 'Live attenuated viral', 'Subcutaneous/IM'],
  ['Oral polio vaccine (OPV)', 'Live attenuated viral', 'Oral'], ['Inactivated polio vaccine (IPV)', 'Inactivated viral', 'IM'],
  ['Tetanus toxoid', 'Toxoid', 'IM'], ['Diphtheria toxoid', 'Toxoid', 'IM'], ['Hepatitis B vaccine', 'Recombinant subunit', 'IM (anterolateral thigh in infants)'],
  ['Rotavirus vaccine', 'Live attenuated viral', 'Oral'], ['Yellow fever vaccine', 'Live attenuated viral', 'Subcutaneous'], ['Varicella vaccine', 'Live attenuated viral', 'Subcutaneous'],
  ['Pneumococcal conjugate vaccine', 'Conjugate polysaccharide', 'IM'], ['Haemophilus influenzae type b (Hib)', 'Conjugate polysaccharide', 'IM'],
  ['HPV vaccine', 'Recombinant virus-like particle', 'IM'], ['Inactivated influenza vaccine', 'Inactivated viral', 'IM'], ['Rabies vaccine', 'Inactivated viral', 'IM/intradermal'], ['Typhoid conjugate vaccine', 'Conjugate polysaccharide', 'IM'],
];
// [tumour marker, associated cancer]
export const MARKERS = [
  ['Prostate-specific antigen (PSA)', 'Prostate cancer'], ['CA-125', 'Ovarian cancer'], ['Carcinoembryonic antigen (CEA)', 'Colorectal cancer (monitoring)'],
  ['Alpha-fetoprotein (AFP)', 'Hepatocellular carcinoma and non-seminomatous germ cell tumours'], ['CA 19-9', 'Pancreatic cancer'], ['Beta-hCG', 'Choriocarcinoma and germ cell tumours'],
  ['CA 15-3', 'Breast cancer'], ['Calcitonin', 'Medullary thyroid carcinoma'], ['Thyroglobulin', 'Differentiated thyroid cancer (follow-up)'], ['S-100', 'Melanoma'],
  ['Urinary catecholamines/metanephrines', 'Phaeochromocytoma'], ['Urinary 5-HIAA', 'Carcinoid tumour'],
];

// ---------------------------------------------------------------- pathology
// [classic finding, condition]
export const PATH = [
  ['Reed–Sternberg cells', "Hodgkin lymphoma"], ['Auer rods', 'Acute myeloid leukaemia'], ['Philadelphia chromosome t(9;22)', 'Chronic myeloid leukaemia'],
  ['Smudge cells on blood film', 'Chronic lymphocytic leukaemia'], ['Starry-sky appearance', 'Burkitt lymphoma'], ['Caseating granulomas', 'Tuberculosis'],
  ['Non-caseating granulomas with bilateral hilar lymphadenopathy', 'Sarcoidosis'], ['Mallory bodies (alcoholic hyaline)', 'Alcoholic hepatitis'], ['Lewy bodies', 'Parkinson disease / Lewy body dementia'],
  ['Neurofibrillary tangles and beta-amyloid plaques', 'Alzheimer disease'], ['Aschoff bodies', 'Rheumatic heart disease'], ['Psammoma bodies', 'Papillary thyroid carcinoma (also serous ovarian)'],
  ['Crypt abscesses with continuous mucosal inflammation from the rectum', 'Ulcerative colitis'], ['Transmural inflammation, skip lesions and non-caseating granulomas', 'Crohn disease'], ['Koilocytes', 'HPV infection'],
  ['Owl’s eye intranuclear inclusions', 'Cytomegalovirus infection'], ['Negri bodies', 'Rabies'], ['Target cells', 'Thalassaemia or liver disease'],
  ['Sickle-shaped red cells', 'Sickle cell disease'], ['Schistocytes (fragmented red cells)', 'Microangiopathic haemolytic anaemia (DIC, TTP, HUS)'], ['Heinz bodies and bite cells', 'G6PD deficiency'],
  ['Hypersegmented neutrophils', 'Vitamin B12 or folate deficiency'], ['Spherocytes with negative direct Coombs test', 'Hereditary spherocytosis'], ['Apple-green birefringence with Congo red stain', 'Amyloidosis'],
  ['Barrett oesophagus: intestinal metaplasia of the lower oesophagus', 'Chronic gastro-oesophageal reflux'], ['Signet-ring cells', 'Diffuse gastric adenocarcinoma'], ['Keratin pearls', 'Squamous cell carcinoma'],
  ['Wire-loop lesions in glomeruli', 'Lupus nephritis'], ['Crescents in Bowman space', 'Rapidly progressive glomerulonephritis'], ['Kimmelstiel–Wilson nodules', 'Diabetic nephropathy'],
];
export const PATHGEN = [
  ['Which type of necrosis is typical of a myocardial infarction?', 'Coagulative necrosis', ['Liquefactive necrosis', 'Caseous necrosis', 'Fat necrosis'], 'Liquefactive is typical of brain infarcts; caseous of TB; fat necrosis of pancreatitis.', 3],
  ['Which type of necrosis occurs in brain infarction?', 'Liquefactive necrosis', ['Coagulative necrosis', 'Caseous necrosis', 'Fibrinoid necrosis'], 'Brain tissue is rich in lipids and enzymes.', 3],
  ['Change of one mature cell type into another (e.g., Barrett oesophagus) is called:', 'Metaplasia', ['Dysplasia', 'Hyperplasia', 'Anaplasia'], 'Metaplasia is reversible; dysplasia is pre-malignant.', 2],
  ['An increase in the number of cells in a tissue is called:', 'Hyperplasia', ['Hypertrophy', 'Metaplasia', 'Atrophy'], 'Hypertrophy is an increase in cell size.', 1],
  ['What are the components of Virchow triad?', 'Stasis, endothelial injury and hypercoagulability', ['Fever, rash and arthralgia', 'Hypertension, proteinuria and oedema', 'Pain, pallor and pulselessness'], 'Explains risk factors for venous thrombosis.', 2],
  ['Which cell is predominant in acute inflammation?', 'Neutrophil', ['Lymphocyte', 'Plasma cell', 'Eosinophil'], 'Chronic inflammation: lymphocytes, macrophages, plasma cells.', 1],
  ['What are the cardinal signs of acute inflammation?', 'Redness, heat, swelling, pain and loss of function', ['Pallor, coldness and numbness', 'Fever, weight loss and night sweats', 'Itch, scaling and lichenification'], 'Rubor, calor, tumor, dolor, functio laesa.', 1],
  ['What is the TNM system used for?', 'Staging cancers by tumour size, nodal spread and distant metastasis', ['Grading tumour differentiation only', 'Classifying anaemia', 'Assessing coma'], 'Grade = differentiation; stage = spread.', 2],
  ['A benign tumour of glandular epithelium is called:', 'Adenoma', ['Adenocarcinoma', 'Sarcoma', 'Lipoma'], 'Malignant glandular = adenocarcinoma; malignant connective tissue = sarcoma.', 2],
  ['Which type of shock is associated with warm peripheries and a low systemic vascular resistance?', 'Distributive (e.g., septic) shock', ['Cardiogenic shock', 'Hypovolaemic shock', 'Obstructive shock'], 'Early septic shock causes vasodilation.', 2],
  ['What is the main mechanism of oedema in nephrotic syndrome?', 'Reduced plasma oncotic pressure from hypoalbuminaemia', ['Increased capillary hydrostatic pressure from heart failure', 'Lymphatic obstruction', 'Increased capillary permeability from burns'], 'Proteinuria > 3.5 g/day, hypoalbuminaemia, oedema, hyperlipidaemia.', 3],
  ['Which wound-healing phase involves granulation tissue formation?', 'Proliferative phase', ['Haemostasis phase', 'Inflammatory phase', 'Maturation (remodelling) phase'], 'Phases: haemostasis → inflammation → proliferation → remodelling.', 2],
];

// ------------------------------------------- pharmacokinetics & dynamics
export const PK = [
  ['What does the half-life of a drug represent?', 'The time taken for the plasma concentration to fall by half', ['The time to reach peak concentration', 'The duration of drug action', 'Half the dose required'], 'Steady state is reached after about 4–5 half-lives.', 1],
  ['After how many half-lives is steady state reached with regular dosing?', 'About 4–5', ['1', '2', '10–12'], 'Loading doses are used when a rapid effect is needed (e.g., amiodarone, digoxin).', 2],
  ['What is the "first-pass effect"?', 'Metabolism of an oral drug by the gut wall and liver before it reaches systemic circulation', ['Excretion by the kidneys', 'Drug binding to albumin', 'Distribution into fat'], 'Explains why oral GTN is ineffective (sublingual bypasses it).', 2],
  ['What is bioavailability?', 'The fraction of an administered dose that reaches the systemic circulation unchanged', ['The proportion of drug bound to protein', 'The rate of renal clearance', 'The volume of distribution'], 'IV bioavailability is 100%.', 2],
  ['A drug with a narrow therapeutic index:', 'Has a small difference between effective and toxic doses — requires monitoring', ['Is always safe at double dose', 'Has no side effects', 'Is only given IV'], 'Examples: digoxin, lithium, phenytoin, gentamicin, warfarin, theophylline.', 1],
  ['What is an agonist?', 'A drug that binds to a receptor and activates it', ['A drug that blocks a receptor without activating it', 'A drug that is metabolised in the liver', 'An enzyme inhibitor'], 'Antagonists block; partial agonists produce submaximal effect.', 1],
  ['Enzyme inducers (e.g., rifampicin, carbamazepine, phenytoin) cause which effect?', 'Increased metabolism and reduced levels of other drugs', ['Increased levels of other drugs', 'No change in other drugs', 'Reduced renal clearance only'], 'E.g., contraceptive failure; warfarin less effective.', 2],
  ['Enzyme inhibitors (e.g., clarithromycin, fluconazole, grapefruit) cause which effect?', 'Reduced metabolism and increased levels/toxicity of other drugs', ['Reduced levels of other drugs', 'Faster onset of all drugs', 'No clinically relevant effect'], 'E.g., statin myopathy, raised INR on warfarin.', 2],
  ['Why are many drugs dose-reduced in elderly patients?', 'Reduced renal and hepatic clearance and altered body composition', ['Increased absorption from the gut', 'Higher muscle mass', 'Faster gastric emptying'], 'Start low, go slow.', 1],
  ['Which pregnancy feature most changes drug handling?', 'Increased plasma volume and glomerular filtration (lower levels of renally cleared drugs)', ['Reduced cardiac output', 'Reduced body water', 'Reduced renal blood flow'], 'Antiepileptic levels often fall during pregnancy.', 3],
  ['Which route avoids the first-pass effect?', 'Sublingual', ['Oral tablet', 'Enteric-coated capsule', 'Oral suspension'], 'Also IV, IM, SC, transdermal, rectal (partly), inhaled.', 1],
  ['What is tolerance?', 'A reduced response to a drug after repeated use, requiring higher doses', ['An allergic reaction', 'A withdrawal syndrome', 'A drug interaction'], 'E.g., nitrates, opioids.', 1],
  ['What is a "loading dose"?', 'A larger initial dose to rapidly achieve a therapeutic concentration', ['The dose given at the end of a course', 'The maximum safe dose per day', 'A test dose for allergy'], 'Used for drugs with long half-lives.', 2],
  ['Volume of distribution is high for a drug that is:', 'Highly lipid-soluble and widely distributed into tissues', ['Highly protein-bound in plasma', 'Large and water-soluble', 'Confined to the blood'], 'E.g., amiodarone has a very high Vd.', 4],
  ['Zero-order kinetics means:', 'A constant amount of drug is eliminated per unit time regardless of concentration', ['A constant proportion is eliminated per unit time', 'The drug is not eliminated', 'Elimination increases with dose linearly'], 'Examples: alcohol, phenytoin and aspirin at high doses.', 4],
];

// ------------------------------------------------------------- nutrition
export const NUTRITION = [
  ['Which diet is recommended for a patient with chronic kidney disease (not on dialysis) and hyperkalaemia?', 'Low-potassium diet with controlled protein', ['High-potassium, high-protein diet', 'Unrestricted diet', 'High-salt diet'], 'Avoid bananas, oranges, potatoes, tomatoes; dietitian review.', 2],
  ['Which diet is recommended for a patient with coeliac disease?', 'Strict lifelong gluten-free diet', ['Low-fat diet', 'Lactose-free only', 'High-fibre wheat diet'], 'Avoid wheat, barley and rye.', 1],
  ['Which food should a patient on MAOIs avoid?', 'Aged cheese', ['Fresh chicken', 'White rice', 'Fresh apples'], 'Tyramine-rich foods cause hypertensive crisis.', 2],
  ['Which diet is appropriate for a patient with hepatic encephalopathy?', 'Normal protein intake with frequent small meals and a late-evening snack', ['Complete protein restriction', 'High-alcohol diet', 'Fasting for 48 hours'], 'Protein restriction is no longer recommended (worsens muscle wasting).', 3],
  ['What is the main nutritional risk when starting feeding in a severely malnourished patient?', 'Refeeding syndrome (hypophosphataemia)', ['Hypercalcaemia', 'Hyperkalaemia', 'Hypernatraemia'], 'Start slowly with thiamine and electrolyte monitoring.', 2],
  ['Which body mass index range indicates a healthy weight in adults?', '18.5–24.9 kg/m²', ['25–29.9 kg/m²', '30–34.9 kg/m²', '< 16 kg/m²'], 'BMI = weight (kg) ÷ height (m)².', 1],
  ['Which nutrient should be increased in pregnancy to reduce neural tube defects?', 'Folic acid', ['Vitamin A', 'Iron alone', 'Vitamin K'], '400 micrograms daily (5 mg if high risk) preconception to 12 weeks.', 1],
  ['Which supplement should a woman avoid in high doses during pregnancy?', 'Vitamin A (retinol), including liver products', ['Folic acid', 'Vitamin D', 'Iodine (at recommended dose)'], 'Retinol is teratogenic.', 2],
  ['For how long does the WHO recommend exclusive breastfeeding?', 'The first 6 months of life', ['The first 6 weeks', 'The first 12 months', 'Until teeth erupt'], 'Then continued breastfeeding with complementary foods to 2 years and beyond.', 1],
  ['Which diet is advised for a patient with heart failure?', 'Sodium-restricted diet with individualised fluid guidance', ['High-salt diet', 'Unlimited fluids', 'High-potassium diet with spironolactone'], 'Daily weights guide fluid management.', 1],
  ['Which nutritional screening tool is widely used in adults?', 'Malnutrition Universal Screening Tool (MUST)', ['Glasgow Coma Scale', 'Braden scale', 'APGAR score'], 'Uses BMI, weight loss and acute disease effect.', 1],
  ['Which diet is advised for a patient with acute gout?', 'Reduce purine-rich foods (red meat, offal, shellfish) and alcohol, especially beer', ['High-purine diet', 'High-fructose drinks', 'Increase beer intake'], 'Stay hydrated.', 1],
  ['Which feeding route is preferred when the gut works but the patient cannot swallow?', 'Enteral (nasogastric) feeding', ['Total parenteral nutrition', 'Nil by mouth indefinitely', 'IV dextrose only'], '"If the gut works, use it."', 1],
  ['Kwashiorkor differs from marasmus by the presence of:', 'Oedema', ['Severe wasting without oedema', 'Normal albumin', 'Increased fat stores'], 'Kwashiorkor: oedema, skin and hair changes, enlarged fatty liver.', 2],
  ['What is the WHO definition of severe acute malnutrition in children 6–59 months?', 'MUAC < 115 mm, weight-for-height < −3 SD, or bilateral pitting oedema', ['BMI < 18.5', 'Weight below the 50th centile', 'Haemoglobin < 110 g/L'], 'Mid-upper arm circumference is used for screening.', 3],
];

// -------------------------------------------- community & public health
export const COMMUNITY = [
  ['Immunisation of a healthy child is an example of:', 'Primary prevention', ['Secondary prevention', 'Tertiary prevention', 'Quaternary prevention'], 'Primary prevents disease occurring.', 1],
  ['Cervical screening of asymptomatic women is an example of:', 'Secondary prevention', ['Primary prevention', 'Tertiary prevention', 'Health promotion only'], 'Secondary = early detection.', 1],
  ['Cardiac rehabilitation after a heart attack is an example of:', 'Tertiary prevention', ['Primary prevention', 'Secondary prevention', 'Primordial prevention'], 'Tertiary reduces complications of established disease.', 1],
  ['What is incidence?', 'The number of new cases of a disease in a population over a specified period', ['The total number of existing cases at one time', 'The number of deaths from a disease', 'The proportion of people with risk factors'], 'Prevalence = existing cases at a point in time.', 2],
  ['What is prevalence?', 'The proportion of a population with a disease at a given time', ['New cases per year', 'Deaths per 1000 births', 'The rate of spread'], 'Prevalence ≈ incidence × duration.', 2],
  ['Sensitivity of a screening test is the ability to:', 'Correctly identify those who have the disease (true positives)', ['Correctly identify those without the disease', 'Predict the disease in the future', 'Be cheap and acceptable'], 'High sensitivity → few false negatives (good for ruling out).', 2],
  ['Specificity of a test is the ability to:', 'Correctly identify those without the disease (true negatives)', ['Detect all cases of disease', 'Measure disease severity', 'Reduce cost'], 'High specificity → few false positives (good for ruling in).', 2],
  ['What is the infant mortality rate?', 'Deaths of infants under 1 year per 1000 live births', ['Deaths under 5 years per 1000 population', 'Stillbirths per 1000 births', 'Maternal deaths per 100,000 live births'], 'A key indicator of population health.', 2],
  ['How is the maternal mortality ratio expressed?', 'Maternal deaths per 100,000 live births', ['Maternal deaths per 1000 women', 'Infant deaths per 1000 live births', 'Births per 1000 women'], 'Includes deaths during pregnancy or within 42 days of its end.', 2],
  ['What is herd immunity?', 'Indirect protection of non-immune people when a high proportion of the population is immune', ['Immunity acquired from breastfeeding', 'Immunity of farm workers to animal diseases', 'Natural immunity after infection only'], 'Threshold for measles is about 95%.', 1],
  ['Which of the following is a notifiable disease in most countries?', 'Tuberculosis', ['Common cold', 'Acne', 'Tension headache'], 'Others include measles, cholera, meningococcal disease.', 1],
  ['Which water treatment step kills most pathogens in public supplies?', 'Chlorination', ['Sedimentation alone', 'Filtration through cloth only', 'Aeration'], 'Boiling is effective at household level.', 1],
  ['What does "WASH" stand for in public health?', 'Water, sanitation and hygiene', ['Weight, activity, sleep, health', 'Women and safe health', 'Wellness and school health'], 'WASH interventions prevent diarrhoeal disease.', 1],
  ['What is the purpose of the cold chain?', 'Keeping vaccines at the recommended temperature (usually 2–8 °C) from manufacture to use', ['Refrigerating patient meals', 'Cooling fevers', 'Storing blood at room temperature'], 'Vaccine vial monitors show heat exposure.', 1],
  ['Which mosquito-control measure most reduces malaria transmission at household level?', 'Sleeping under long-lasting insecticide-treated nets', ['Wearing dark clothing at night', 'Drinking boiled water', 'Keeping windows open'], 'Plus indoor residual spraying and environmental management.', 1],
  ['Directly observed therapy (DOT) is used in tuberculosis to:', 'Improve adherence and reduce drug resistance', ['Make treatment cheaper', 'Shorten treatment to 1 month', 'Replace sputum testing'], 'A health worker or trained person observes doses.', 1],
  ['Which approach describes "primary health care" (Alma-Ata principles)?', 'Essential, accessible, community-based care with participation and intersectoral collaboration', ['Hospital-only specialist care', 'Private care for those who can pay', 'Emergency care only'], 'Health for all.', 2],
  ['Which number is the basic reproduction number (R0)?', 'Average number of secondary cases from one case in a fully susceptible population', ['Number of deaths per case', 'Number of days of infectiousness', 'Percentage immunised'], 'R < 1 means an outbreak will decline.', 3],
  ['An outbreak curve showing a sharp single peak suggests:', 'A point-source outbreak (common exposure)', ['Propagated person-to-person spread', 'Endemic disease', 'Seasonal variation'], 'E.g., food poisoning at a wedding.', 3],
  ['Which is a social determinant of health?', 'Housing and income', ['Blood group', 'Eye colour', 'Genetic sex alone'], 'Education, employment, environment and access to services also matter.', 1],
  ['What is the leading cause of death in children under 5 globally (after the neonatal period)?', 'Pneumonia (with diarrhoea and malaria also major causes)', ['Cancer', 'Road traffic accidents', 'Heart disease'], 'Many are preventable by vaccines, WASH and nutrition.', 2],
  ['Which measure best reduces neonatal tetanus?', 'Tetanus immunisation of women and clean delivery and cord care', ['Antibiotics for all newborns', 'Bathing the newborn immediately', 'Applying traditional substances to the cord'], 'Five "cleans" of delivery.', 2],
  ['What is the "number needed to treat" (NNT)?', 'The number of patients who must receive a treatment for one to benefit', ['The number of trials needed', 'The number of side effects per patient', 'The number of doses per day'], 'NNT = 1 ÷ absolute risk reduction.', 3],
  ['Which is an example of a vector-borne disease?', 'Dengue fever', ['Cholera', 'Tuberculosis', 'Measles'], 'Aedes mosquitoes transmit dengue, Zika, chikungunya, yellow fever.', 1],
  ['What does a population pyramid with a wide base indicate?', 'High birth rate and a young population', ['Ageing population', 'Low fertility', 'High life expectancy only'], 'Typical of many low-income countries.', 2],
];
export const RESEARCH = [
  ['Which study design provides the strongest evidence for a treatment effect?', 'Systematic review and meta-analysis of randomised controlled trials', ['Case report', 'Expert opinion', 'Cross-sectional survey'], 'In the hierarchy of evidence, a systematic review that pools well-conducted randomised controlled trials sits at the top: randomisation controls confounding and pooling increases precision. Case reports and expert opinion sit at the bottom.', 1],
  ['Which study design follows a group exposed to a risk factor forward in time?', 'Prospective cohort study', ['Case–control study', 'Cross-sectional study', 'Case series'], 'A prospective cohort follows exposed and unexposed people forward in time, so it can measure incidence and relative risk. A case–control study looks backwards from the outcome; a cross-sectional study is a single snapshot.', 2],
  ['Which study compares people with a disease to people without it, looking back at exposures?', 'Case–control study', ['Cohort study', 'Randomised controlled trial', 'Ecological study'], 'A case–control study starts from the outcome (cases vs controls) and looks back at exposures. It is efficient for rare diseases and gives an odds ratio, but it is prone to recall bias.', 2],
  ['What is the purpose of randomisation in a trial?', 'To distribute known and unknown confounders equally between groups', ['To ensure participants know their treatment', 'To increase sample size', 'To make the study cheaper'], 'Randomisation makes the groups comparable for both known and unknown confounders, so a difference in outcome can be attributed to the treatment. (Blinding is a different safeguard: it reduces performance and detection bias.)', 2],
  ['A p-value of 0.03 means:', 'If there were truly no effect, a result at least this extreme would occur 3% of the time', ['There is a 97% chance the treatment works', 'The effect is clinically important', 'The study has no bias'], 'A p-value is the probability of a result at least this extreme if the null hypothesis were true. It is not the probability that the treatment works, and statistical significance does not mean clinical importance.', 3],
  ['What is a type I error?', 'Rejecting the null hypothesis when it is true (false positive)', ['Accepting the null hypothesis when it is false', 'Measurement error', 'Selection bias'], 'A type I error (alpha) is a false positive: concluding there is an effect when there is none. A type II error (beta) is a false negative, failing to detect a real effect, usually because the study has too little power.', 3],
  ['Which measure of central tendency is best for skewed data?', 'Median', ['Mean', 'Mode only', 'Range'], 'The median is the middle value, so extreme values hardly move it; the mean is pulled towards the long tail of skewed data. Report the median with the interquartile range.', 2],
  ['Which test compares means of two independent groups with normally distributed data?', 'Unpaired (independent) t-test', ['Chi-squared test', 'Mann–Whitney U test', 'Pearson correlation'], 'The unpaired t-test compares the means of two independent groups when the data are normally distributed. Mann–Whitney U is its non-parametric alternative, chi-squared compares categorical proportions and Pearson measures correlation.', 3],
  ['Which test compares proportions in categorical data?', 'Chi-squared test', ['t-test', 'ANOVA', 'Spearman correlation'], 'Chi-squared tests whether proportions in categories differ (e.g. infection rates on two wards). t-tests and ANOVA compare means of continuous data; Spearman measures rank correlation.', 3],
  ['What is qualitative research best suited to?', 'Exploring experiences, meanings and perceptions', ['Measuring drug dose response', 'Calculating incidence', 'Testing a hypothesis with statistics'], 'Qualitative research explores experiences, meanings and perceptions through interviews, focus groups and observation, analysed thematically. Dose response, incidence and hypothesis testing are quantitative questions.', 1],
  ['What does informed consent in research require?', 'Information, capacity, voluntariness and the right to withdraw without penalty', ['Only a signature', 'Agreement from the hospital', 'Payment to participants'], 'Valid research consent needs adequate information, capacity, voluntariness and a right to withdraw at any time without penalty to care. A signature alone is not consent, and research ethics committee approval is also required.', 1],
  ['What is a confounding variable?', 'A factor associated with both the exposure and the outcome that distorts the true relationship', ['The outcome being measured', 'A random error', 'The treatment being tested'], 'A confounder is linked to both the exposure and the outcome and distorts the apparent relationship, e.g. smoking makes coffee drinking look linked to lung cancer. Control it by randomisation, matching, stratification or adjustment.', 3],
  ['Evidence-based practice integrates which three elements?', 'Best research evidence, clinical expertise and patient values', ['Cost, speed and tradition', 'Policy, protocol and habit', 'Opinion, anecdote and authority'], 'Sackett defined evidence-based practice as integrating the best research evidence with clinical expertise and the patient’s values and preferences. Tradition, habit and authority alone are not evidence.', 1],
  ['A 95% confidence interval for a relative risk that includes 1.0 means:', 'The result is not statistically significant at the 5% level', ['The treatment definitely works', 'The study is biased', 'The sample is too large'], 'For a ratio measure (relative risk, odds ratio) the line of no effect is 1, so a 95% CI that crosses 1 means p > 0.05: not statistically significant. For a difference in means the line of no effect is 0 instead.', 4],
];

// ------------------------------------------- surgery & specialty signs
// [sign, condition]
export const SIGNS = [
  ["Murphy's sign", 'Acute cholecystitis'], ["McBurney's point tenderness", 'Acute appendicitis'], ["Rovsing's sign", 'Acute appendicitis'],
  ["Cullen's sign (periumbilical bruising)", 'Acute haemorrhagic pancreatitis or ruptured ectopic pregnancy'], ["Grey Turner's sign (flank bruising)", 'Haemorrhagic pancreatitis/retroperitoneal haemorrhage'],
  ["Trousseau's sign (carpal spasm with BP cuff)", 'Hypocalcaemia'], ["Chvostek's sign (facial twitch on tapping)", 'Hypocalcaemia'], ["Kernig's sign", 'Meningitis'],
  ["Brudzinski's sign", 'Meningitis'], ["Kehr's sign (left shoulder-tip pain)", 'Splenic rupture'], ["Courvoisier's law (painless palpable gallbladder with jaundice)", 'Carcinoma of the head of the pancreas'],
  ["Battle's sign (mastoid bruising)", 'Basal skull fracture'], ['Raccoon eyes (periorbital bruising)', 'Basal skull fracture (anterior fossa)'], ["Homans' sign (unreliable)", 'Deep vein thrombosis (historic sign)'],
  ["Beck's triad (hypotension, muffled heart sounds, raised JVP)", 'Cardiac tamponade'], ["Cushing's triad (hypertension, bradycardia, irregular breathing)", 'Raised intracranial pressure'],
  ["Virchow's node (left supraclavicular)", 'Gastric (abdominal) malignancy'], ['Sister Mary Joseph nodule', 'Metastatic intra-abdominal malignancy (umbilical)'], ["Psoas sign", 'Retrocaecal appendicitis'],
  ["Charcot's triad (fever, jaundice, RUQ pain)", 'Ascending cholangitis'], ["Kussmaul breathing", 'Metabolic acidosis (e.g., DKA)'], ['Pulsus paradoxus', 'Cardiac tamponade or severe asthma'],
  ["Tinel's sign (tapping the wrist causes tingling)", 'Carpal tunnel syndrome'], ["Phalen's test", 'Carpal tunnel syndrome'], ["Lachman test", 'Anterior cruciate ligament tear'],
  ["McMurray test", 'Meniscal tear'], ["Trendelenburg sign (pelvis drops on the unsupported side)", 'Hip abductor weakness'], ["Babinski sign (extensor plantar)", 'Upper motor neurone lesion'],
  ["Romberg's sign", 'Sensory (proprioceptive) ataxia'], ["Hutchinson's sign (vesicles on the nose tip)", 'Ophthalmic zoster with eye involvement risk'], ['Koplik spots', 'Measles'],
  ['Strawberry tongue', 'Scarlet fever or Kawasaki disease'], ['Nikolsky sign', 'Pemphigus vulgaris / toxic epidermal necrolysis'], ["Auspitz sign", 'Psoriasis'], ["Darier's sign", 'Mastocytosis (urticaria pigmentosa)'],
  ["Kayser–Fleischer rings", 'Wilson disease'], ['Janeway lesions and Osler nodes', 'Infective endocarditis'], ['Café-au-lait spots (≥ 6)', 'Neurofibromatosis type 1'], ["Chadwick's sign (bluish cervix)", 'Early pregnancy'], ["Goodell's sign (softened cervix)", 'Pregnancy'],
];
// [fracture, description]
export const FRACTURES = [
  ["Colles' fracture", 'Distal radius fracture with dorsal displacement ("dinner fork" deformity) after a fall on an outstretched hand'],
  ["Smith's fracture", 'Distal radius fracture with volar (palmar) displacement'], ["Scaphoid fracture", 'Anatomical snuffbox tenderness; risk of avascular necrosis'],
  ["Pott's fracture", 'Bimalleolar ankle fracture'], ["Boxer's fracture", 'Fracture of the neck of the fifth metacarpal'], ['Greenstick fracture', 'Incomplete fracture of a bowing bone in a child'],
  ['Supracondylar humerus fracture', 'Common childhood elbow fracture with brachial artery and median nerve risk'], ['Intracapsular neck of femur fracture', 'Shortened, externally rotated leg in an older adult; risk of avascular necrosis'],
  ["Monteggia fracture", 'Ulnar shaft fracture with radial head dislocation'], ["Galeazzi fracture", 'Radial shaft fracture with distal radioulnar joint dislocation'], ["Jefferson fracture", 'Burst fracture of the C1 (atlas) vertebra'], ["Hangman's fracture", 'Fracture of the pars of C2 (axis)'],
];
// [condition, gold-standard/first investigation]
export const INVESTIGATIONS = [
  ['Suspected pulmonary embolism (likely)', 'CT pulmonary angiography'], ['Suspected DVT', 'Compression duplex ultrasound'], ['Suspected subarachnoid haemorrhage', 'Non-contrast CT head (lumbar puncture for xanthochromia if negative after 6–12 h)'],
  ['Suspected gallstones', 'Abdominal ultrasound'], ['Suspected ectopic pregnancy', 'Serum hCG and transvaginal ultrasound'], ['Suspected acute stroke', 'Non-contrast CT head'],
  ['Suspected renal colic', 'Non-contrast CT kidneys, ureters, bladder (CT KUB)'], ['Suspected heart failure', 'NT-proBNP then echocardiography'], ['Suspected pulmonary tuberculosis', 'Sputum microscopy, culture and nucleic acid amplification (e.g., GeneXpert)'],
  ['Suspected malaria', 'Thick and thin blood films or rapid diagnostic test'], ['Suspected coeliac disease', 'Anti-tTG IgA (with total IgA) then duodenal biopsy'], ['Suspected bowel perforation', 'Erect chest X-ray (or CT) for free air'],
  ['Suspected cauda equina syndrome', 'Urgent MRI lumbosacral spine'], ['Suspected osteomyelitis', 'MRI'], ['Suspected aortic dissection (stable)', 'CT angiography of the aorta'],
  ['Suspected appendicitis in a child', 'Ultrasound'], ['Suspected myocardial infarction', '12-lead ECG and high-sensitivity troponin'], ['Suspected sickle cell disease', 'Haemoglobin electrophoresis/HPLC'],
  ['Suspected cystic fibrosis', 'Sweat chloride test'], ['Suspected diabetes', 'HbA1c or fasting plasma glucose'], ['Suspected bacterial meningitis', 'Lumbar puncture (CSF analysis) if no contraindication'],
  ['Suspected Cushing syndrome', 'Overnight dexamethasone suppression test'], ['Suspected Addison disease', 'Short Synacthen (ACTH stimulation) test'], ['Suspected myasthenia gravis', 'Acetylcholine receptor antibodies'],
  ['Suspected HIV infection', 'Fourth-generation antigen/antibody test'], ['Suspected urinary tract infection (symptomatic)', 'Urine dipstick and midstream urine culture'], ['Suspected testicular torsion', 'Urgent surgical exploration (do not delay for imaging)'],
];
// [milestone, typical age]
export const MILESTONES = [
  ['Social smile', '6 weeks'], ['Holds head steady when supported sitting', '3–4 months'], ['Rolls over', '4–6 months'], ['Sits without support', '6–8 months'],
  ['Pincer grip', '9–12 months'], ['Walks independently', '12–15 months (refer if not walking by 18 months)'], ['First meaningful words', '12 months'], ['Two-word phrases', '2 years'],
  ['Builds a tower of 3–4 cubes', '18 months'], ['Rides a tricycle', '3 years'], ['Copies a circle', '3 years'], ['Hops on one foot', '4 years'], ['Stranger anxiety', '6–9 months'],
];
// [condition, key surgical/specialty fact]
export const SPECIALTY = [
  ['What is the most common cause of small bowel obstruction in adults in high-income countries?', 'Adhesions from previous surgery', ['Hernias', 'Tumours', 'Gallstone ileus'], 'Hernias are the most common cause where surgery is less common.', 2],
  ['Which hernia is most likely to strangulate?', 'Femoral hernia', ['Direct inguinal hernia', 'Umbilical hernia in infants', 'Incisional hernia with a wide neck'], 'Narrow femoral canal; more common in women.', 3],
  ['A painless, transilluminable scrotal swelling above which you can get is most likely:', 'Hydrocele', ['Inguinal hernia', 'Testicular tumour', 'Varicocele'], 'Cannot "get above" an inguinal hernia.', 3],
  ['Sudden severe testicular pain in a 14-year-old with a high-riding testis is:', 'Testicular torsion — a surgical emergency', ['Epididymitis', 'Varicocele', 'Hydrocele'], 'Salvage best within 6 hours.', 2],
  ['What is the commonest site of colorectal cancer?', 'Rectum and sigmoid colon', ['Caecum', 'Transverse colon', 'Appendix'], 'Left-sided cancers present with change in bowel habit/bleeding.', 3],
  ['Which is the earliest symptom of oesophageal cancer?', 'Progressive dysphagia (solids then liquids)', ['Haematemesis', 'Hoarseness', 'Chest pain at rest'], 'Red-flag symptom needing urgent endoscopy.', 2],
  ['Which test is used to assess the arterial supply of the hand before radial arterial puncture?', 'Modified Allen test', ['Trendelenburg test', 'Buerger test', 'Phalen test'], 'Checks ulnar collateral flow.', 2],
  ['What does an ankle–brachial pressure index of 0.5 indicate?', 'Moderate–severe peripheral arterial disease', ['Normal arteries', 'Calcified incompressible vessels', 'Venous insufficiency'], 'Normal 0.9–1.3; < 0.9 PAD; > 1.3 calcified.', 3],
  ['Which skin cancer is the most common and rarely metastasises?', 'Basal cell carcinoma', ['Melanoma', 'Squamous cell carcinoma', 'Kaposi sarcoma'], 'Pearly nodule with rolled edges and telangiectasia.', 2],
  ['Which feature of a mole is most worrying for melanoma?', 'Change in size, shape or colour', ['Symmetry', 'Uniform brown colour', 'Diameter under 2 mm'], 'ABCDE: asymmetry, border, colour, diameter > 6 mm, evolution.', 1],
  ['Sudden painless loss of vision with a "cherry-red spot" at the macula suggests:', 'Central retinal artery occlusion', ['Retinal detachment', 'Acute glaucoma', 'Cataract'], 'Ophthalmic emergency; check for giant cell arteritis.', 3],
  ['Flashes, floaters and a "curtain" over the vision suggest:', 'Retinal detachment', ['Cataract', 'Conjunctivitis', 'Migraine without aura'], 'Urgent same-day ophthalmology.', 2],
  ['A red, painful eye with a fixed mid-dilated pupil and halos around lights suggests:', 'Acute angle-closure glaucoma', ['Conjunctivitis', 'Subconjunctival haemorrhage', 'Episcleritis'], 'Raised intraocular pressure; emergency.', 2],
  ['Which is the most common cause of preventable blindness worldwide?', 'Cataract (with trachoma and refractive error also major causes)', ['Glaucoma', 'Retinal detachment', 'Diabetic retinopathy'], 'Cataract surgery restores vision.', 2],
  ['Conductive hearing loss in the right ear: Weber test lateralises to:', 'The right (affected) ear', ['The left ear', 'The midline', 'Neither ear'], 'In sensorineural loss, Weber lateralises to the good ear.', 3],
  ['A child with a foreign body in the nose has which classic sign?', 'Unilateral foul-smelling nasal discharge', ['Bilateral clear discharge', 'Epistaxis from both nostrils', 'Fever and rash'], 'Remove under direct vision.', 2],
  ['Quinsy (peritonsillar abscess) presents with:', 'Trismus, "hot potato" voice and uvula deviation away from the affected side', ['Bilateral tonsillar exudate only', 'Painless neck lump', 'Stridor in a toddler with barking cough'], 'Needs drainage and IV antibiotics.', 3],
  ['Which is the commonest type of thyroid cancer?', 'Papillary carcinoma', ['Follicular carcinoma', 'Medullary carcinoma', 'Anaplastic carcinoma'], 'Excellent prognosis; spreads to lymph nodes.', 3],
  ['After thyroidectomy, a patient has perioral tingling and carpopedal spasm. The likely cause is:', 'Hypocalcaemia from parathyroid damage', ['Hypercalcaemia', 'Thyroid storm', 'Recurrent laryngeal nerve injury'], 'Check calcium urgently; IV calcium gluconate if severe.', 2],
  ['Stridor and respiratory distress shortly after thyroidectomy with neck swelling require:', 'Immediate removal of skin clips/sutures to release a haematoma and call for help', ['Nebulised salbutamol and observation', 'Lie the patient flat', 'Oral analgesia'], 'A clip remover is kept at the bedside.', 3],
  ['What does a "boggy" uterus soon after delivery indicate?', 'Uterine atony — risk of postpartum haemorrhage', ['Normal involution', 'Retained products only', 'Endometritis'], 'Fundal massage and uterotonics.', 1],
  ['Which is the commonest cause of post-menopausal bleeding requiring exclusion of cancer?', 'Endometrial carcinoma must be excluded (atrophy is the commonest cause)', ['Ovarian cyst', 'Cervical ectropion', 'Fibroids'], 'Transvaginal ultrasound for endometrial thickness.', 3],
  ['Painless bright red vaginal bleeding in the third trimester suggests:', 'Placenta praevia', ['Placental abruption', 'Uterine rupture', 'Vasa praevia only'], 'Never perform a digital vaginal examination.', 2],
  ['Painful vaginal bleeding with a hard, tender uterus in the third trimester suggests:', 'Placental abruption', ['Placenta praevia', 'Cervical ectropion', 'Bloody show'], 'Bleeding may be concealed.', 2],
  ['A woman 6 weeks pregnant with unilateral pelvic pain and shoulder-tip pain is most likely to have:', 'Ruptured ectopic pregnancy', ['Threatened miscarriage', 'Ovarian torsion of corpus luteum', 'Urinary tract infection'], 'Resuscitate and arrange urgent surgery.', 2],
  ['Which is the most common cause of secondary amenorrhoea in a woman of reproductive age?', 'Pregnancy', ['Polycystic ovary syndrome', 'Premature ovarian insufficiency', 'Hyperprolactinaemia'], 'Always do a pregnancy test first.', 1],
  ['The APGAR score is assessed at which times?', '1 and 5 minutes after birth (repeat at 10 if low)', ['At birth and 24 hours', 'Only at 10 minutes', 'At 1 hour'], 'Appearance, pulse, grimace, activity, respiration.', 1],
  ['Projectile non-bilious vomiting in a 5-week-old boy with an "olive" mass suggests:', 'Pyloric stenosis', ['Intussusception', 'Malrotation with volvulus', 'Gastro-oesophageal reflux'], 'Hypochloraemic hypokalaemic metabolic alkalosis; pyloromyotomy.', 2],
  ['Bilious vomiting in a neonate should be treated as:', 'Malrotation with volvulus until proven otherwise — surgical emergency', ['Simple reflux', 'Overfeeding', 'Cow’s milk allergy'], 'Urgent contrast study and surgery.', 3],
  ['A 9-month-old with episodic inconsolable crying, drawing up the legs and "redcurrant jelly" stool most likely has:', 'Intussusception', ['Pyloric stenosis', 'Gastroenteritis', 'Hirschsprung disease'], 'Air enema reduction if no peritonitis.', 2],
  ['Delayed passage of meconium beyond 48 hours in a term neonate suggests:', 'Hirschsprung disease (or cystic fibrosis/meconium ileus)', ['Pyloric stenosis', 'Normal variation', 'Breast milk jaundice'], 'Rectal suction biopsy shows absent ganglion cells.', 3],
];
