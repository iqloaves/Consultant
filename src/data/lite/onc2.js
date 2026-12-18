// Cancers by site and type, and cancer-treatment complications (format in build.js).
export default `
# Oncology — cancers by site
@sys onc
@age o
@los 3-8
@nurse Holistic needs assessment;Pain, nausea and fatigue control;Nutrition and weight;Psychological support and information;Neutropenic and VTE precautions during treatment
@teach Call the cancer helpline for fever, bleeding, new pain or breathlessness;Keep a symptom diary during treatment
@pri Diagnose and stage promptly, control symptoms and watch for oncological emergencies
@rx Paracetamol 1 g PO 6-hourly;Ondansetron 8 mg PO 8-hourly as needed
Ductal carcinoma in situ|m F @w d1-2|Microcalcifications on screening mammogram|Normal examination|Core biopsy: high-grade DCIS|Wide local excision with radiotherapy|Invasive recurrence > surveillance
Triple-negative breast cancer|y F @w|Fast-growing breast lump at 38|Hard irregular lump|Biopsy: ER, PR and HER2 negative|Neoadjuvant chemotherapy then surgery|Early relapse > new symptoms > imaging
HER2-positive breast cancer|m F @w|Breast lump with an axillary node|Hard lump;Axillary node|Biopsy: HER2 amplified|Chemotherapy with trastuzumab;Surgery|Trastuzumab cardiotoxicity > breathless > echo
Male breast cancer|o M @w|Painless lump behind the nipple|Hard subareolar lump|Biopsy: invasive ductal carcinoma|Mastectomy;Endocrine therapy|Lymph node spread > review
Phyllodes tumour|m F @w d1-3|Rapidly enlarging breast lump|Large mobile lump|Core biopsy: phyllodes tumour|Wide excision|Local recurrence > re-excision
Paget disease of the nipple|o F @w d1-2|Itchy scaly nipple not settling with cream|Eczematous nipple|Punch biopsy: Paget cells|Surgery;Imaging for underlying cancer|Invasive cancer > review
Oesophageal squamous cell carcinoma|o M @w|Difficulty swallowing and weight loss;smoker and drinker|Thin|Endoscopy: mid-oesophageal tumour|Chemoradiotherapy;Nutrition support|Tracheo-oesophageal fistula > coughing on drinking > stent
Gastric MALT lymphoma|o @w d1-2|Indigestion|Normal examination|Biopsy: MALT lymphoma;Helicobacter: positive|Helicobacter eradication|Persistence > radiotherapy
Small bowel adenocarcinoma|o @w|Anaemia and colicky pain|Pale|Capsule endoscopy: jejunal tumour|Surgical resection|Obstruction > vomiting
Neuroendocrine tumour of the pancreas|m @w|Incidental pancreatic lesion|Normal examination|CT: enhancing pancreatic mass;Chromogranin A: raised|Surgical resection or somatostatin analogue|Liver metastases > surveillance
Gallbladder cancer|o F @w|Jaundice and weight loss;gallstones|Palpable mass|CT: gallbladder mass invading liver|Surgery if possible;Biliary stent|Cholangitis > fever
Ampullary carcinoma|o @w|Intermittent painless jaundice|Jaundice|Endoscopy: ampullary tumour|Whipple resection|Pancreatic leak > drain output
Hepatic metastases from neuroendocrine tumour|m @w|Flushing and diarrhoea|Hepatomegaly|Gallium PET: avid liver lesions|Somatostatin analogue;Liver-directed therapy|Carcinoid crisis > hypotension > octreotide
Anal intraepithelial neoplasia|y M @w d0-1|Anal itching;HIV positive|Anal lesions|High-resolution anoscopy: high-grade AIN|Ablation and surveillance|Anal cancer > biopsy
Appendiceal mucinous neoplasm (pseudomyxoma peritonei)|m F @w d10-21|Swollen abdomen|Jelly belly|CT: mucinous ascites|Cytoreductive surgery with heated intraperitoneal chemotherapy|Bowel obstruction > vomiting
Renal pelvis transitional cell carcinoma|o M @w|Visible haematuria|Normal|CT urogram: filling defect|Nephroureterectomy|Bladder recurrence > cystoscopy
Penile cancer|o M @w|Non-healing ulcer on the penis|Ulcerated lesion|Biopsy: squamous cell carcinoma|Surgery;Inguinal node assessment|Groin node spread > lump
Prostate cancer (localised)|o M @w d1-3|Raised PSA on testing|Firm nodule on rectal examination|MRI prostate: PI-RADS 5;Biopsy: Gleason 4+3|Radical prostatectomy or radiotherapy with hormones|Urinary incontinence after surgery > pelvic floor training
Castration-resistant prostate cancer|o M @w|Bone pain despite hormone therapy|Tender spine|PSA: rising;Bone scan: new metastases|Next-line hormonal agent or chemotherapy|Spinal cord compression > weakness
Bladder cancer (muscle-invasive)|o M @w d7-14|Blood in urine and frequency|Normal|TURBT: muscle-invasive urothelial carcinoma|Neoadjuvant chemotherapy then cystectomy with urinary diversion|Stoma or conduit complications > review
Uterine sarcoma|m F @w|Rapidly growing fibroid|Enlarged uterus|MRI: heterogeneous mass;Histology: leiomyosarcoma|Hysterectomy|Metastasis > imaging
Vaginal cancer|o F @w|Bleeding after menopause|Vaginal mass|Biopsy: squamous cell carcinoma|Radiotherapy|Fistula > discharge
Gestational choriocarcinoma|y F @w d7-14|Persistent bleeding after pregnancy and coughing blood|Enlarged uterus|hCG: very high;CT: lung metastases|Chemotherapy (highly curable)|Haemorrhage from metastases > review
Germ cell tumour of the ovary (dysgerminoma)|t F @w|Abdominal swelling at 16|Pelvic mass|LDH: high;Biopsy: dysgerminoma|Fertility-sparing surgery;Chemotherapy|Torsion > acute pain
Mediastinal germ cell tumour|y M @w|Chest pain and breathlessness|Mediastinal mass|AFP and hCG: high|Chemotherapy|Airway compression > stridor
Thymic carcinoma|m @w|Chest pain and cough|Mediastinal mass|Biopsy: thymic carcinoma|Surgery and chemoradiotherapy|SVC obstruction > swelling
Pleural mesothelioma (peritoneal)|o M @w|Abdominal swelling;asbestos exposure|Ascites|Peritoneal biopsy: mesothelioma|Cytoreduction or chemotherapy|Obstruction > vomiting
Large cell neuroendocrine lung cancer|o M @w|Cough and weight loss|Clubbing|Biopsy: large cell neuroendocrine carcinoma|Chemotherapy|Brain metastases > headache
EGFR-mutant lung cancer progression|m F @w|Breathless on targeted therapy|Pleural effusion|CT: progression;Biopsy: resistance mutation|Switch targeted therapy|Pneumonitis > breathless
ALK-positive lung cancer|y @w|Cough at 35, never smoked|Normal|Biopsy: ALK rearrangement|ALK inhibitor|Brain metastases > review
Uveal melanoma|m @w d1-3|Shadow in the vision|Pigmented choroidal mass|Ultrasound: choroidal melanoma|Plaque brachytherapy|Liver metastases > surveillance
Conjunctival squamous cell carcinoma|m @w|Growth on the eye;HIV|Gelatinous limbal lesion|Biopsy: SCC|Excision with cryotherapy|Recurrence > review
Osteosarcoma lung metastases|t @w|Breathless after leg sarcoma|Reduced breath sounds|CT: pulmonary nodules with pneumothorax|Metastasectomy;Chemotherapy|Pneumothorax > chest drain
Chondrosarcoma of the pelvis|m @w|Deep pelvic pain for months|Pelvic mass|MRI: chondroid lesion|Wide surgical resection|Local recurrence > review
Soft tissue sarcoma of the thigh|m @w|Painless enlarging thigh lump over 5 cm|Deep firm mass|MRI: deep mass;Biopsy: undifferentiated sarcoma|Radiotherapy and wide excision|Lung metastases > CT
Rhabdomyosarcoma|k @p|Swelling around the eye in a child|Proptosis|Biopsy: embryonal rhabdomyosarcoma|Chemotherapy and radiotherapy|Relapse > review
Desmoid tumour|y F @w|Firm abdominal wall lump after pregnancy|Firm mass|Biopsy: desmoid fibromatosis|Watchful waiting or systemic therapy|Bowel involvement > obstruction
Gastrointestinal lymphoma (Burkitt in an adult with HIV)|y M @w|Abdominal mass and fevers;HIV|Abdominal mass|Biopsy: Burkitt lymphoma|Intensive chemotherapy;Tumour lysis prophylaxis|Tumour lysis > rising potassium
Primary CNS lymphoma|o @w|Confusion and personality change|Cognitive decline|MRI: periventricular enhancing lesion;Biopsy before steroids|High-dose methotrexate-based chemotherapy|Steroids before biopsy > non-diagnostic biopsy
Low-grade glioma|y @w d3-6|Seizures at 30|Normal neurology|MRI: non-enhancing lesion|Surgery;Antiseizure medicine|Transformation > enhancement
Pituitary carcinoma|m @w|Rising hormone levels with spine deposits|Visual field defect|MRI: metastases|Temozolomide|Cord compression
Ependymoma in a child|c @p|Vomiting and unsteady|Ataxia|MRI: fourth ventricle tumour|Surgery and radiotherapy|Hydrocephalus > shunt
Diffuse midline glioma|c @p|Double vision and unsteady walking|Cranial nerve palsies|MRI: diffuse pontine lesion|Radiotherapy;Palliative care|Progression > palliative care
Langerhans cell histiocytosis in a child|k @p|Scalp lump and ear discharge|Lytic skull lesion|Biopsy: CD1a positive cells|Chemotherapy if multisystem|Diabetes insipidus > polyuria
Juvenile myelomonocytic leukaemia|k @p|Big spleen and skin rash|Splenomegaly|Monocytes: high;Genetic: PTPN11|Stem cell transplant|Respiratory failure > infiltration
Adult T-cell leukaemia/lymphoma|m @w|Rash, high calcium and enlarged nodes|Lymphadenopathy|HTLV-1 serology: positive|Chemotherapy|Hypercalcaemia > confusion
Mantle cell lymphoma|o M @w|Enlarged nodes and bowel polyps|Lymphadenopathy|Biopsy: cyclin D1 positive|Chemoimmunotherapy;BTK inhibitor|Relapse > review
Primary mediastinal B-cell lymphoma|y F @w|Facial swelling and cough|Distended neck veins|CT: bulky mediastinal mass|Chemoimmunotherapy|SVC obstruction > urgent treatment
T-cell lymphoblastic lymphoma|t M @w|Breathless and swollen face|Stridor|CT: mediastinal mass|Urgent chemotherapy;Airway care (avoid general anaesthetic)|Airway collapse > anaesthetic risk
Amyloid light-chain amyloidosis|o @w|Breathless, swollen legs and big tongue|Macroglossia;Periorbital bruising|Free light chains: high;Fat pad biopsy: amyloid|Chemotherapy targeting plasma cells|Heart failure > review
POEMS syndrome|m M @w|Numb feet and skin darkening|Polyneuropathy;Organomegaly|M-protein: lambda;VEGF: very high|Radiotherapy or chemotherapy|Progressive neuropathy > review
Plasmacytoma of bone|m @w|Localised bone pain|Tender rib|Biopsy: plasmacytoma;Marrow: no myeloma|Radiotherapy|Progression to myeloma > surveillance
Chronic myelomonocytic leukaemia|e @w|Tired with a big spleen|Splenomegaly|Monocytes: 2.5 × 10⁹/L sustained|Hydroxycarbamide or azacitidine|Transformation > review

# Oncology — treatment complications
@sys onc
@age m
@los 3-8
@nurse Neutropenic precautions;Mucositis and mouth care;Antiemetic schedule;Central line care;Skin care during radiotherapy
@teach Report fever over 38, bleeding or inability to eat or drink;Follow mouth-care routine
@pri Recognise and treat treatment toxicity early
@rx Paracetamol 1 g PO 6-hourly;Ondansetron 8 mg PO 8-hourly as needed
Chemotherapy-induced nausea and vomiting|m F @w d1-3|Vomiting 10 times since chemotherapy|Dehydrated|Potassium: 3.1 mmol/L|Ondansetron 8 mg IV 8-hourly;Aprepitant;Dexamethasone;IV fluids|Oesophageal tear > blood in vomit
Oral mucositis (grade 3)|m @w d5-10|Painful mouth, cannot swallow|Ulcerated mucosa|Clinical grading|Mouth care;Morphine mouthwash or PCA;Nutrition support|Secondary candida > white plaques
Chemotherapy-induced diarrhoea|m @w d3-7|Watery diarrhoea after irinotecan|Dehydrated|Stool cultures: negative|Loperamide 4 mg PO then 2 mg after each loose stool;IV fluids|Neutropenic enterocolitis > pain, fever
Anthracycline cardiotoxicity|m F @w d5-10|Breathless months after doxorubicin|Raised JVP|Echo: ejection fraction 35%|Heart-failure therapy|Arrhythmia > review
Cisplatin nephrotoxicity|m @w d3-6|Rising creatinine after chemotherapy|Normal|Creatinine: doubled;Magnesium: low|IV fluids;Replace magnesium;Dose adjust|Hearing loss > audiology
Bleomycin pulmonary toxicity|y M @w d5-10|Breathless after testicular cancer chemotherapy|Crackles|Lung function: low gas transfer|Stop bleomycin;Prednisolone|Fibrosis > avoid high oxygen
Oxaliplatin peripheral neuropathy|m @w d1-3|Numb tingling fingers worse with cold|Sensory loss|Clinical|Dose reduction or stop;Avoid cold|Falls > safety
Vincristine extravasation|m @w d2-4|Pain and swelling at the cannula during chemotherapy|Swelling at site|Clinical|Stop infusion, aspirate, warm compress and hyaluronidase per protocol|Tissue necrosis > plastic surgery
Anthracycline extravasation|m @w d3-6|Burning at the drip site during doxorubicin|Red swollen site|Clinical|Stop infusion, cold compress;Dexrazoxane IV within 6 hours|Ulceration > surgery
Hand–foot syndrome from capecitabine|m @w d1-3|Red painful palms and soles|Erythema and peeling|Clinical|Dose interruption;Emollients|Infection > review
Radiation dermatitis|m F @w d1-3|Sore broken skin under the breast during radiotherapy|Moist desquamation|Clinical|Non-adherent dressings;Hydrogel|Infection > antibiotics
Radiation oesophagitis|m @w d3-6|Painful swallowing during chest radiotherapy|Thin|Clinical|Analgesic mouthwash;Nutrition support|Stricture later > dilatation
Hypothyroidism after immunotherapy|m @w d1-2|Tired and cold on immunotherapy|Dry skin|TSH: high|Levothyroxine|Myxoedema rarely > review
Immunotherapy pneumonitis|m @w d5-10|Breathless and dry cough on immunotherapy|Crackles|CT: ground-glass change|Prednisolone 1 mg/kg;Hold immunotherapy|Respiratory failure > high-dose steroids
Immunotherapy hepatitis|m @w d5-10|Raised liver enzymes on immunotherapy|Normal|ALT: 8 times normal|Prednisolone;Hold immunotherapy|Liver failure > specialist care
Immunotherapy-induced type 1 diabetes|m @i d3-6|Thirst and vomiting on immunotherapy|Dehydrated|Glucose: 30 mmol/L;Ketones: 5 mmol/L|DKA protocol;Lifelong insulin|Recurrent DKA > education
Central line-associated bloodstream infection|m @w d10-14|Rigors when the line is flushed|Line site clean|Blood cultures from line: positive first|Line removal or lock therapy;IV antibiotics per culture|Endocarditis > echo
PICC line thrombosis|m @w d3-6|Swollen arm with a PICC|Arm swelling|Duplex: brachial vein thrombosis|Anticoagulation;Keep the line if working|PE > breathless
Tumour flare with hormone therapy|o M @w d2-4|Bone pain worse after starting hormone therapy|Tender spine|Clinical|Analgesia;Anti-androgen cover|Cord compression > weakness
Avascular necrosis from steroids in leukaemia|t @w d2-4|Hip pain during leukaemia treatment|Painful hip movement|MRI: femoral head necrosis|Analgesia;Protected weight-bearing|Collapse > surgery
Posterior reversible encephalopathy after chemotherapy|m @w d4-8|Seizure and visual loss on chemotherapy|BP high|MRI: posterior oedema|BP control;Antiseizure medicine|Status > review
Hyperleukocytosis with leukostasis|m @i d5-10|Confused and breathless;new leukaemia|Hypoxic|White cell count: 280 × 10⁹/L|Hydroxycarbamide;Leukapheresis;Avoid transfusion before cytoreduction|Intracranial haemorrhage > review
`;
