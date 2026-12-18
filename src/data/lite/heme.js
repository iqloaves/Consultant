// Haematology and oncology: distinct conditions (format in build.js).
export default `
# Haematology — anaemias and red cells
@sys heme
@age a
@los 2-5
@nurse Two-person check and observations for every transfusion;Fatigue and falls risk;Monitor for bleeding and infection;Nutrition and iron-rich diet advice
@teach Take iron with vitamin C, away from tea and antacids;Report breathlessness, chest pain or black stools
@pri Find the cause of the anaemia and transfuse only when indicated
Severe iron deficiency anaemia from menorrhagia|y F @w d1-3|Tired, breathless and very heavy periods|Pale;Koilonychia|Haemoglobin: 62 g/L;Ferritin: 3 µg/L|Ferric carboxymaltose IV per weight;Treat menorrhagia;Transfuse only if unstable|Heart failure from transfusion > breathless > slow rate, diuretic
Pernicious anaemia|o F @w d2-4|Tired, sore tongue and tingling feet|Lemon-yellow tinge;Glossitis|MCV: 118 fL;B12: 60 ng/L;Intrinsic factor antibodies: positive|Hydroxocobalamin 1 mg IM alternate days for 2 weeks then every 3 months|Hypokalaemia on starting treatment > weakness > check potassium
Folate deficiency anaemia|o @w d1-3|Tired;poor diet and heavy drinking|Pale|MCV: 112 fL;Folate: low;B12: normal|Folic acid 5 mg PO daily (after B12 checked);Alcohol support|Subacute combined degeneration if B12 missed > check B12 first
Autoimmune haemolytic anaemia (warm)|m F @w d5-10|Tired and yellow over a week|Jaundice;Splenomegaly|Direct antiglobulin test: IgG positive;LDH: high;Reticulocytes: high|Prednisolone 1 mg/kg PO daily;Folic acid;Transfuse cautiously with crossmatch difficulty|Thrombosis > swollen leg > anticoagulation
Cold agglutinin disease|o @w d3-6|Fingers go blue in the cold and dark urine|Acrocyanosis|DAT: C3d positive;Cold agglutinin titre: high|Keep warm;Warm all IV fluids and blood;Rituximab|Severe haemolysis in the cold > falling Hb > warm environment
G6PD deficiency haemolysis|y M @w d2-4|Dark urine and jaundice after eating fava beans|Jaundice|Blood film: bite and blister cells;G6PD assay: low (after recovery)|Stop the trigger;Supportive care and transfusion if severe|Acute kidney injury > dark urine, low output > fluids
Hereditary spherocytosis|c @p d2-4|Jaundice and big spleen with a viral illness|Splenomegaly|Blood film: spherocytes;EMA binding test: reduced|Folic acid;Splenectomy if severe (with vaccines)|Aplastic crisis with parvovirus > Hb falls with low reticulocytes > transfusion
Beta thalassaemia major|c @p d1-2|Regular transfusion visit|Frontal bossing;Hepatosplenomegaly|Haemoglobin electrophoresis: absent HbA;Ferritin: 3,000 µg/L|Regular transfusion;Iron chelation with deferasirox|Iron overload cardiomyopathy > breathless > cardiac MRI
Sickle cell acute chest syndrome|y @i d7-14|Chest pain, fever and breathlessness;sickle cell disease|Crackles;SpO2 90%|Chest X-ray: new infiltrate|Oxygen;Incentive spirometry;Antibiotics (ceftriaxone and clarithromycin);Exchange transfusion if severe|Respiratory failure > SpO2 85% > intensive care, exchange
Sickle cell splenic sequestration|k @p d3-6|Pale, floppy and big tummy;sickle cell disease|Massive splenomegaly|Haemoglobin: 38 g/L;Reticulocytes: high|Urgent transfusion (small volumes);Splenectomy after recurrence|Hypovolaemic shock > tachycardia, low BP > resuscitation
Sickle cell stroke|c @p d7-14|Sudden weakness of one side;sickle cell disease|Hemiparesis|MRI: acute infarct|Urgent exchange transfusion|Recurrence > long-term transfusion programme
Aplastic anaemia|y @w d7-14|Bruising, tiredness and infections|Pale;Petechiae|FBC: pancytopenia;Bone marrow: hypocellular|Transfusion support;Immunosuppression or stem cell transplant|Neutropenic sepsis > fever > antibiotics within 1 hour
Paroxysmal nocturnal haemoglobinuria|y @w d5-10|Dark urine in the morning and abdominal pain|Jaundice|Flow cytometry: CD55/CD59-deficient cells|Complement inhibitor therapy;Meningococcal vaccination|Budd–Chiari thrombosis > ascites > anticoagulation
Anaemia of chronic kidney disease|m @w d1-2|Tired;CKD stage 4|Pale|Haemoglobin: 88 g/L;Ferritin: 200 µg/L|IV iron;Erythropoiesis-stimulating agent|Hypertension on ESA > BP rise > adjust dose
Polycythaemia vera|m M @w d2-4|Itching after a bath and headaches|Plethoric;Splenomegaly|Haematocrit: 0.58;JAK2 V617F: positive|Venesection to haematocrit under 0.45;Aspirin 75 mg PO daily;Hydroxycarbamide if high risk|Thrombosis > stroke or DVT > treat
Methaemoglobinaemia from dapsone|a @w d1-3|Blue lips and breathless on dapsone|Cyanosis not improving with oxygen;SpO2 85%|Methaemoglobin: 28%|Methylthioninium chloride 1–2 mg/kg IV over 5 minutes;Stop dapsone|Haemolysis in G6PD deficiency > falling Hb > avoid methylthioninium chloride
Hereditary haemorrhagic telangiectasia with anaemia|m @w d1-3|Recurrent nosebleeds and tiredness|Lip telangiectasia|Haemoglobin: 80 g/L;Genetic test: ENG mutation|Iron replacement;Nasal laser therapy;Screen for AVMs|Brain AVM bleed > headache > imaging

# Haematology — bleeding and clotting
@age a
@los 3-7
@nurse Bleeding observation: gums, urine, stools, puncture sites;Avoid IM injections and rectal routes;Anticoagulation monitoring;Fall prevention
@teach Report any bleeding, black stools or severe headache;Carry your anticoagulant or bleeding disorder card
@pri Stop bleeding or clotting safely while watching for intracranial bleeding
Immune thrombocytopenia|y F @w d2-4|Bruises and nosebleeds after a viral illness|Petechiae|Platelets: 8 × 10⁹/L;Blood film: otherwise normal|Prednisolone 1 mg/kg PO daily;IVIG if bleeding;Avoid NSAIDs|Intracranial haemorrhage > headache, drowsy > platelet transfusion, CT
Heparin-induced thrombocytopenia|o @w d5-10|Platelets halved 7 days into heparin with a new clot|Swollen leg|Platelets: 52 × 10⁹/L;PF4 antibodies: positive|Stop all heparin including flushes;Argatroban infusion|Limb gangrene > cold limb > vascular review
Haemophilia A with joint bleed|y M @w d2-4|Painful swollen knee after a minor twist|Hot swollen knee|Factor VIII: under 1%|Factor VIII concentrate IV immediately;Rest, ice, elevation;No IM injections or NSAIDs|Intracranial bleed after head knock > headache > factor replacement first, then CT
Haemophilia B|c M @p d2-4|Large bruise after immunisation|Haematoma|Factor IX: 2%|Factor IX concentrate|Compartment syndrome > tense limb > surgical review
Von Willebrand disease|y F @w d1-2|Heavy periods and bleeding after tooth extraction|Bruising|VWF antigen and activity: low|Desmopressin 0.3 micrograms/kg IV;Tranexamic acid|Hyponatraemia after desmopressin > restrict fluids
Disseminated intravascular coagulation in sepsis|m @i d7-14|Oozing from lines in septic shock|Petechiae;Bleeding|Platelets: low;Fibrinogen: low;PT: prolonged;D-dimer: high|Treat the cause;Platelets, cryoprecipitate and FFP if bleeding|Major haemorrhage > shock > blood products
Warfarin over-anticoagulation with bleeding|o @w d2-4|Blood in urine and bruising;on warfarin|Bruising|INR: 9.2|Stop warfarin;Vitamin K 5 mg IV;Prothrombin complex concentrate for major bleeding|Intracranial haemorrhage > confusion > immediate reversal
Bleeding on a direct oral anticoagulant|o @w d3-5|Black stools on apixaban|Pale, HR 108|Haemoglobin: 74 g/L|Stop apixaban;Andexanet alfa or prothrombin complex for life-threatening bleed;Endoscopy|Shock > BP 85 > resuscitation
Antiphospholipid syndrome|y F @w d4-8|Second DVT and two miscarriages|Livedo reticularis|Lupus anticoagulant: positive on two tests 12 weeks apart|Warfarin target INR 2–3 (avoid DOACs if triple positive)|Catastrophic APS > multi-organ thrombosis > intensive care
Factor V Leiden with DVT|y F @w d2-4|Swollen calf on the combined pill|Swollen tender calf|Duplex: popliteal DVT;Factor V Leiden: heterozygous|Apixaban 10 mg PO twice daily for 7 days then 5 mg twice daily;Stop oestrogen pill|Pulmonary embolism > breathless > CTPA
Splanchnic vein thrombosis|m @w d5-8|Abdominal pain;myeloproliferative disorder|Tender abdomen|CT: splenic and portal vein thrombosis|Anticoagulation;Treat the underlying disorder|Bowel ischaemia > rising lactate > surgery
Thrombotic microangiopathy of pregnancy|w F @i d7-14|Confusion and bruising at 32 weeks|Petechiae|Platelets: low;Schistocytes;ADAMTS13: low|Plasma exchange;Delivery planning|Seizure > fit > magnesium and imaging
Acquired haemophilia A|o @w d7-14|Huge spontaneous bruises in an older adult|Extensive bruising|APTT: prolonged, not correcting;Factor VIII inhibitor: high|Bypassing agents;Prednisolone with cyclophosphamide|Massive bleed > shock > bypassing therapy
Massive transfusion coagulopathy|a @i d3-7|Bleeding after 10 units of blood in trauma|Oozing|Fibrinogen: 0.9 g/L;Ionised calcium: low|Cryoprecipitate;Calcium chloride IV;Ratio-based transfusion|Hypothermia > T 34 > warm fluids
Transfusion reaction (acute haemolytic)|a @w d2-4|Fever, back pain and dark urine minutes into a transfusion|Hypotension;Rigors|DAT: positive;Bedside check: wrong unit|Stop the transfusion, keep the line;Sodium chloride 0.9% IV;Report and return the unit|DIC and kidney failure > oozing, low urine > intensive care
Transfusion-associated circulatory overload|e @w d2-4|Breathless during the second unit|Crackles;BP 170/90|Chest X-ray: pulmonary oedema|Stop transfusion;Furosemide 40 mg IV;Sit up and oxygen|Respiratory failure > SpO2 85% > CPAP
Transfusion-related acute lung injury|a @i d3-6|Severe breathlessness within 6 hours of plasma|Hypoxic;Fever|Chest X-ray: bilateral infiltrates with normal heart|Stop transfusion;Respiratory support;Report|ARDS > ventilation

# Haematology — malignancy
@sys onc
@age a
@los 7-21
@nurse Neutropenic precautions and temperature monitoring;Mouth care;Central line care;Antiemetics before chemotherapy;Fluid balance for tumour lysis
@teach Phone the cancer hotline for a temperature of 38 or any shivering;Avoid crowds and undercooked food when neutropenic
@pri Treat neutropenic fever within an hour and prevent tumour lysis
Acute myeloid leukaemia|m @w|Tired, bruising and gum swelling|Gum hypertrophy;Petechiae|Blood film: myeloblasts with Auer rods;Bone marrow: 60% blasts|Induction chemotherapy;Allopurinol 300 mg PO daily;Transfusion support|Tumour lysis syndrome > K 6.5, rising creatinine > rasburicase, fluids
Acute promyelocytic leukaemia|y @i|Bleeding gums and bruising over days|Bruising;Bleeding|Blood film: promyelocytes;PML-RARA: positive;Fibrinogen: low|All-trans retinoic acid immediately;Arsenic trioxide;Replace fibrinogen and platelets|Differentiation syndrome > fever, breathless, weight gain > dexamethasone
Acute lymphoblastic leukaemia (child)|c @p|Bone pain, pallor and bruising|Hepatosplenomegaly;Lymphadenopathy|Blood film: lymphoblasts;Bone marrow: B-ALL|Induction chemotherapy per protocol;Allopurinol;Intrathecal chemotherapy|Febrile neutropenia > fever 38.5 > IV antibiotics within 1 hour
Chronic myeloid leukaemia|m @w d2-4|Fullness in the left abdomen and sweats|Massive splenomegaly|FBC: very high white cells with all stages;BCR-ABL: positive|Imatinib 400 mg PO daily|Blast crisis > rising blasts > specialist review
Chronic lymphocytic leukaemia|o M @w d2-4|Enlarged glands and recurrent chest infections|Generalised lymphadenopathy|FBC: lymphocytes 80 × 10⁹/L;Flow cytometry: CD5+ CD23+ B cells|Watch and wait or targeted therapy;Vaccinations|Richter transformation > rapidly enlarging node > biopsy
Hodgkin lymphoma|y @w d3-6|Painless neck lump, night sweats and itch|Rubbery cervical nodes|Biopsy: Reed–Sternberg cells|ABVD chemotherapy per stage;Fertility preservation|Bleomycin lung toxicity > breathless > lung function
Diffuse large B-cell lymphoma|o @w|Rapidly enlarging neck mass and weight loss|Bulky nodes|Biopsy: DLBCL;PET-CT: stage III|R-CHOP chemotherapy;Allopurinol|Tumour lysis > rising potassium > treat
Burkitt lymphoma|c M @p|Rapidly growing abdominal mass|Abdominal mass|Biopsy: starry-sky pattern;MYC translocation|Intensive chemotherapy;Rasburicase;Hyperhydration|Tumour lysis syndrome > anuria > dialysis
Follicular lymphoma|o @w d2-4|Slowly growing lumps over years|Painless nodes|Biopsy: follicular lymphoma|Watch and wait or rituximab-based therapy|Transformation > rapid growth > biopsy
Multiple myeloma|o M @w|Back pain, tiredness and thirst|Bone tenderness|Serum paraprotein: IgG 52 g/L;Bone marrow: 40% plasma cells;Calcium: high|IV fluids for hypercalcaemia;Bortezomib-based therapy;Zoledronic acid;Analgesia|Spinal cord compression > leg weakness > dexamethasone, MRI
Waldenström macroglobulinaemia with hyperviscosity|o M @w d5-10|Headache, blurred vision and nosebleeds|Retinal vein engorgement|IgM paraprotein: very high;Viscosity: raised|Plasmapheresis;Chemotherapy|Stroke > focal weakness > urgent plasmapheresis
Myelodysplastic syndrome|e @w d3-6|Tiredness and needs transfusions|Pale|Bone marrow: dysplasia with 8% blasts|Transfusion support;Azacitidine|Transformation to AML > rising blasts > review
Myelofibrosis|o @w d3-6|Weight loss and huge spleen|Massive splenomegaly|Blood film: tear-drop cells;Bone marrow: fibrosis (dry tap)|JAK inhibitor;Transfusion|Splenic infarct > left upper pain > analgesia
Essential thrombocythaemia|m F @w d1-2|Burning fingers and headaches|Normal examination|Platelets: 980 × 10⁹/L;JAK2: positive|Aspirin 75 mg PO daily;Hydroxycarbamide if high risk|Thrombosis > stroke > treat
Hairy cell leukaemia|m M @w d3-6|Infections and big spleen|Splenomegaly|Blood film: hairy cells;BRAF V600E: positive|Cladribine|Neutropenic infection > fever > antibiotics
Hemophagocytic lymphohistiocytosis|a @i d14-28|Persistent fever with falling counts|Hepatosplenomegaly|Ferritin: 25,000 µg/L;Triglycerides: high;Bone marrow: haemophagocytosis|Dexamethasone and etoposide per protocol|Multi-organ failure > intensive care
Tumour lysis syndrome|a @i d4-8|Reduced urine and cramps 2 days into chemotherapy|Muscle twitching|Potassium: 6.6 mmol/L;Urate: high;Phosphate: high;Calcium: low|Rasburicase 0.2 mg/kg IV;Hyperhydration 3 L/m²/day;Treat hyperkalaemia;Dialysis if needed|Arrhythmia > peaked T waves > calcium gluconate
Febrile neutropenia after lymphoma chemotherapy|a @w d5-10|Shivers and fever 10 days after chemotherapy|T 38.6;Line site clean|Neutrophils: 0.2 × 10⁹/L;Blood cultures: pending|Piperacillin with tazobactam 4.5 g IV within 1 hour;Cultures from line and periphery|Septic shock > hypotension > fluids, vasopressors
Graft-versus-host disease (acute)|a @w d14-28|Rash, diarrhoea and jaundice after a stem cell transplant|Rash on palms and soles|Skin biopsy: acute GVHD;Bilirubin: high|Methylprednisolone 2 mg/kg IV daily;Continue immunosuppression|Infection on high-dose steroids > fever > cultures
Hepatic veno-occlusive disease after transplant|a @i d14-28|Weight gain, painful liver and jaundice after transplant|Tender hepatomegaly;Ascites|Bilirubin: high;Doppler: reversed portal flow|Defibrotide;Fluid restriction|Multi-organ failure > rising creatinine > intensive care
CAR-T cell cytokine release syndrome|a @i d7-14|Fever and low BP 3 days after CAR-T therapy|Hypotension|CRP and ferritin: very high|Tocilizumab 8 mg/kg IV;Supportive care|Neurotoxicity (ICANS) > confusion, writing change > dexamethasone

# Oncology — solid tumours and emergencies
@sys onc
@age o
@los 4-10
@nurse Symptom control: pain, nausea, breathlessness;Psychological support and information;Monitor for oncological emergencies;Liaise with specialist nurse
@teach Report fever, new back pain, leg weakness or confusion immediately;Keep a symptom diary
@pri Control symptoms and recognise oncological emergencies early
Metastatic breast cancer with bone pain|m F @w|Back pain;breast cancer treated 4 years ago|Spinal tenderness|Bone scan: multiple metastases;Calcium: normal|Analgesia ladder;Denosumab or zoledronic acid;Endocrine therapy|Spinal cord compression > leg weakness > dexamethasone, MRI
Inflammatory breast cancer|m F @w d3-6|Red swollen breast not responding to antibiotics|Peau d'orange|Biopsy: invasive carcinoma with dermal lymphatic invasion|Neoadjuvant chemotherapy then surgery and radiotherapy|Lymphoedema > arm swelling > lymphoedema service
Ovarian cancer with malignant ascites|o F @w d4-8|Bloated abdomen and early fullness|Ascites;Pelvic mass|CA-125: 1,200 U/mL;CT: omental cake|Paracentesis;Cytoreductive surgery and chemotherapy|Bowel obstruction > vomiting > NG tube, surgical review
Malignant bowel obstruction (palliative)|o F @w d5-10|Vomiting and colicky pain;advanced ovarian cancer|Distended abdomen|CT: multiple levels of obstruction|Hyoscine butylbromide SC;Octreotide SC;Dexamethasone;Venting gastrostomy|Perforation > peritonism > discuss goals of care
Metastatic colorectal cancer to liver|o @w|Weight loss and right upper pain|Hepatomegaly|CT: multiple liver metastases;CEA: high|Systemic chemotherapy;Liver resection if suitable|Biliary obstruction > jaundice > stent
Pancreatic cancer with cachexia|o @w d5-10|Weight loss and back pain|Cachexia|CT: pancreatic body mass with liver metastases|Pancreatic enzyme replacement;Coeliac plexus block;Palliative chemotherapy|Venous thromboembolism > swollen leg > anticoagulation
Melanoma with brain metastases|m @w d5-10|Headache and a seizure;melanoma removed 2 years ago|Hemiparesis|MRI: multiple haemorrhagic lesions|Dexamethasone;Immunotherapy;Stereotactic radiosurgery|Immune-related colitis > diarrhoea > steroids
Immune checkpoint inhibitor colitis|m @w d5-10|Diarrhoea 8 times a day on immunotherapy|Abdominal tenderness|Stool culture: negative;Sigmoidoscopy: colitis|Methylprednisolone 1 mg/kg IV daily;Hold immunotherapy|Perforation > peritonism > surgery
Immune checkpoint inhibitor hypophysitis|m M @w d3-6|Headache and exhaustion on immunotherapy|Hypotension|Cortisol: low;ACTH: low;MRI: enlarged pituitary|Hydrocortisone replacement|Adrenal crisis > collapse > IV hydrocortisone
Immune checkpoint inhibitor myocarditis|m @i d7-14|Breathless and palpitations 3 weeks into immunotherapy|Arrhythmia|Troponin: high;Cardiac MRI: myocarditis|High-dose methylprednisolone;Stop immunotherapy|Complete heart block > HR 30 > pacing
Neutropenic enterocolitis|a @i d7-14|Right lower abdominal pain and fever after chemotherapy|Tender right iliac fossa|CT: thickened caecum|Bowel rest;Piperacillin with tazobactam 4.5 g IV 8-hourly|Perforation > peritonism > surgery
Malignant spinal cord compression|o M @w d7-14|Back pain worse lying down and weak legs;prostate cancer|Sensory level;Weak legs|MRI whole spine: compression at T10|Dexamethasone 16 mg PO daily;Flat bed rest until assessed;Radiotherapy within 24 hours|Urinary retention > catheter
Hypercalcaemia from myeloma|o @w d3-6|Confused and constipated|Dehydrated|Calcium (corrected): 3.3 mmol/L|Sodium chloride 0.9% IV;Zoledronic acid 4 mg IV|Kidney injury > rising creatinine > fluids, adjust bisphosphonate
Superior vena cava obstruction from lymphoma|y @w d5-10|Swollen face and breathless|Distended neck veins|CT: mediastinal mass|Urgent biopsy before steroids;Chemotherapy;Stent if severe|Airway compromise > stridor > urgent treatment
Carcinoma of unknown primary|o @w d5-10|Weight loss and liver lumps|Hepatomegaly|CT: multiple liver lesions;Biopsy: adenocarcinoma|MDT-guided investigation and treatment|Rapid decline > goals of care discussion
Head and neck squamous cell cancer|o M @w d5-10|Persistent sore throat and ear pain;smoker|Neck lymph node|Biopsy: squamous cell carcinoma of the tonsil;HPV: positive|Chemoradiotherapy;Feeding support|Mucositis > painful mouth, unable to eat > analgesia, feeding
Oesophageal stent complication|o @w d3-6|Food sticking again after stent;oesophageal cancer|Thin|Endoscopy: food bolus in the stent|Endoscopic clearance;Soft moist diet|Perforation > chest pain > CT
Bone sarcoma (osteosarcoma)|t M @p d7-14|Knee pain at night and swelling|Firm mass above the knee|X-ray: sunburst periosteal reaction;Biopsy: osteosarcoma|Neoadjuvant chemotherapy then limb-sparing surgery|Pathological fracture > sudden pain > immobilise
Ewing sarcoma|c @p d7-14|Thigh pain and fever|Tender mass|MRI: onion-skin periosteal reaction;Biopsy: EWSR1 translocation|Chemotherapy, surgery and radiotherapy|Lung metastases > breathless > imaging
Neuroblastoma|k @p d7-14|Big tummy, bruised eyes and unwell|Abdominal mass crossing midline;Periorbital bruising|Urine catecholamines: high;MIBG scan: avid|Chemotherapy per risk group|Opsoclonus-myoclonus > dancing eyes > specialist care
Retinoblastoma|k @p d3-6|White reflex in a photograph|Leukocoria|Eye examination under anaesthesia: retinal tumour;RB1 gene|Chemotherapy, laser or enucleation|Second cancers > sarcoma later > surveillance
Medulloblastoma|c @p d10-21|Morning vomiting and unsteady walking|Truncal ataxia;Papilloedema|MRI: posterior fossa mass with hydrocephalus|Surgery, craniospinal radiotherapy and chemotherapy|Posterior fossa syndrome > mutism after surgery > rehabilitation
Hepatoblastoma|i @p d7-14|Growing abdomen in a toddler|Large liver mass|AFP: very high;CT: liver mass|Chemotherapy and resection|Tumour rupture > shock > resuscitation
Thyroid cancer with radioiodine treatment|m F @w d2-4|Admitted for radioiodine after thyroidectomy|Healed scar|Thyroglobulin: detectable|Radioiodine ablation with radiation isolation precautions|Sialadenitis > swollen salivary glands > hydration, sour sweets
Advanced cancer in the last days of life|o @w d2-7|Sleeping most of the day and not eating;metastatic cancer|Mottled peripheries|Clinical recognition of dying|Anticipatory medicines (opioid, midazolam, haloperidol, hyoscine) SC as needed;Mouth care;Stop non-essential medicines;Family support|Terminal agitation > restless, distressed > midazolam SC, review causes
`;
