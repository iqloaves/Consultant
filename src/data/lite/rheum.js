// Rheumatology, immunology and allergy: distinct conditions (format in build.js).
export default `
# Rheumatology — inflammatory arthritis and connective tissue disease
@sys msk
@age m
@los 3-7
@nurse Joint assessment and pain score;Monitor bloods on DMARDs (FBC, liver, kidney);Infection watch on immunosuppression;Falls and mobility support
@teach Take disease-modifying medicines exactly as prescribed and attend blood monitoring;Report fever, sore throat or mouth ulcers on immunosuppressants
@pri Control inflammation and pain while preventing infection on immunosuppression
Rheumatoid arthritis flare|m F @w|Painful swollen hands and morning stiffness for 2 hours|Synovitis of MCP and PIP joints|Anti-CCP: positive;CRP: 58 mg/L|Methylprednisolone 120 mg IM single dose;Methotrexate 15 mg PO weekly with folic acid;Hydroxychloroquine|Methotrexate toxicity > mouth ulcers, low counts > stop, folinic acid
Rheumatoid cervical myelopathy|o F @w d5-10|Neck pain and tingling hands;long-standing rheumatoid arthritis|Brisk reflexes|Flexion-extension X-ray: atlantoaxial subluxation|Collar;Surgical fixation;Care with intubation|Cord compression > weakness > urgent surgery
Felty syndrome|o F @w d3-6|Recurrent infections;rheumatoid arthritis|Splenomegaly|Neutrophils: 0.8 × 10⁹/L|Treat the rheumatoid arthritis;G-CSF if severe infection|Neutropenic sepsis > fever > antibiotics
Psoriatic arthritis (dactylitis)|y @w d2-4|Sausage-shaped toe and nail pitting|Dactylitis;Nail pitting|X-ray: pencil-in-cup change|Methotrexate;Biologic if persistent|Arthritis mutilans > joint destruction > biologic
Reactive arthritis|y M @w d2-4|Swollen knee and sore eyes after diarrhoea|Conjunctivitis;Asymmetrical oligoarthritis|HLA-B27: positive;Stool: Salmonella earlier|NSAID;Joint injection|Chronic arthritis > persistent symptoms > DMARD
Ankylosing spondylitis|y M @w d1-3|Back pain and stiffness in the morning improving with exercise|Reduced lumbar flexion (Schober test)|MRI sacroiliac joints: active sacroiliitis;HLA-B27: positive|Naproxen 500 mg PO twice daily;Exercise;Anti-TNF if persistent|Anterior uveitis > painful red eye > ophthalmology
Enteropathic arthritis|y @w d2-4|Joint pains with a Crohn flare|Knee effusion|Faecal calprotectin: high|Treat the bowel disease;Avoid NSAIDs|Uveitis > red eye > ophthalmology
Acute gout|m M @w d1-3|Exquisitely painful red big toe overnight|Hot swollen first MTP joint|Joint aspirate: negatively birefringent needle crystals|Colchicine 500 micrograms PO two to four times daily;Rest and ice;Start allopurinol after the flare settles|Diarrhoea from colchicine > reduce dose
Tophaceous gout with kidney stones|m M @w d2-4|Recurrent gout and kidney stones|Tophi on the ears and elbows|Urate: 620 µmol/L|Allopurinol titrated to urate under 300 µmol/L;Colchicine cover|Allopurinol hypersensitivity > rash and fever > stop, urgent review
Calcium pyrophosphate arthritis (pseudogout)|e F @w d2-4|Hot swollen knee after surgery|Knee effusion|Joint aspirate: positively birefringent rhomboid crystals;X-ray: chondrocalcinosis|Joint aspiration and steroid injection;NSAID if safe|Septic arthritis missed > fever > culture
Systemic lupus erythematosus flare|y F @w d4-8|Joint pains, rash and mouth ulcers|Malar rash;Alopecia|Anti-dsDNA: high;C3: low|Hydroxychloroquine 200 mg PO twice daily;Prednisolone;Sun protection|Lupus nephritis > protein in urine > biopsy
Neuropsychiatric lupus|y F @w d7-14|Seizures and psychosis;known lupus|Confused|MRI: white-matter lesions;CSF: excluded infection|Methylprednisolone IV;Cyclophosphamide|Status epilepticus > treatment
Systemic sclerosis with scleroderma renal crisis|m F @i d7-14|Headache and blurred vision;tight skin|BP 210/120;Sclerodactyly|Creatinine: rising;Blood film: schistocytes|Captopril titrated up (ACE inhibitor);Avoid high-dose steroids|Kidney failure > dialysis
Systemic sclerosis with interstitial lung disease|m F @w d3-6|Breathless;tight skin of hands and face|Fine crackles;Sclerodactyly|Anti-Scl-70: positive;HRCT: NSIP pattern|Mycophenolate;Pulmonary rehabilitation|Pulmonary hypertension > right heart failure > specialist review
Limited cutaneous systemic sclerosis (CREST)|m F @w d1-3|Fingers white in cold and heartburn|Calcinosis;Telangiectasia|Anti-centromere antibody: positive|Nifedipine;PPI|Pulmonary hypertension > breathless > echo
Sjögren syndrome|m F @w d1-2|Dry eyes and dry mouth|Parotid swelling|Anti-Ro and anti-La: positive;Schirmer test: reduced|Artificial tears and saliva;Hydroxychloroquine for joint pains|Lymphoma > persistent parotid swelling > biopsy
Mixed connective tissue disease|y F @w d2-4|Swollen hands, Raynaud and muscle aches|Puffy fingers|Anti-U1 RNP: high|Hydroxychloroquine;Steroids for flares|Pulmonary hypertension > breathless > echo
Polymyalgia rheumatica|o F @w d1-2|Aching stiff shoulders and hips each morning|Painful shoulder movement, normal power|ESR: 62 mm/h|Prednisolone 15 mg PO daily, taper over 1–2 years;Bone protection|Giant cell arteritis > headache and jaw pain > urgent high-dose steroid
Takayasu arteritis|y F @w d5-10|Arm pain on use and dizziness|Absent radial pulse;BP differs between arms|MR angiography: subclavian and aortic narrowing|Prednisolone;Steroid-sparing agent|Stroke > weakness > imaging
Polyarteritis nodosa|m M @w d7-14|Testicular pain, foot drop and weight loss;hepatitis B|Livedo;Mononeuritis multiplex|Angiography: renal and mesenteric microaneurysms|Prednisolone with cyclophosphamide;Treat hepatitis B|Bowel infarction > abdominal pain > surgery
Eosinophilic granulomatosis with polyangiitis|m @w d7-14|Asthma, sinusitis and numb feet|Mononeuritis multiplex|Eosinophils: 4.2 × 10⁹/L;p-ANCA: positive|Prednisolone;Mepolizumab|Cardiac involvement > heart failure > echo
IgA vasculitis in an adult|y @w d4-8|Purple rash on the legs, joint pains and blood in urine|Palpable purpura|Skin biopsy: IgA deposits|Supportive care;Steroids for severe disease|Kidney involvement > rising creatinine > nephrology
Behçet disease|y M @w d3-6|Recurrent mouth and genital ulcers with red eyes|Oral and genital ulcers|Pathergy test: positive|Colchicine;Steroids for flares|Uveitis or vascular thrombosis > urgent review
Adult-onset Still disease|y @w d7-14|Daily spiking fevers, salmon rash and sore joints|Evanescent rash|Ferritin: 14,000 µg/L|NSAID or prednisolone;Biologic if refractory|Macrophage activation syndrome > falling counts > intensive care
Relapsing polychondritis|m @w d3-6|Red painful ears sparing the lobes|Auricular chondritis|Clinical;Cartilage biopsy|Prednisolone|Airway collapse > stridor > airway support
Fibromyalgia|m F @w d1-2|Widespread pain and fatigue for years|Tender points, normal joints|Inflammatory markers: normal|Graded exercise;Sleep hygiene;Amitriptyline 10 mg PO at night|Low mood > assessment
Juvenile idiopathic arthritis (oligoarticular)|k F @p d2-4|Limping with a swollen knee for 2 months|Knee effusion|ANA: positive|Joint steroid injection;Regular eye screening|Chronic anterior uveitis > silent eye damage > screening
Systemic juvenile idiopathic arthritis|c @p d7-14|Daily fevers, rash and joint pain|Hepatosplenomegaly|Ferritin: high;Infection screen: negative|Steroids;IL-1 or IL-6 blockade|Macrophage activation syndrome > intensive care
Kawasaki disease|k @p d5-10|Fever for 5 days, red eyes and cracked lips|Strawberry tongue;Swollen hands|Echocardiogram: coronary dilatation;CRP: high|Intravenous immunoglobulin 2 g/kg;Aspirin per paediatric protocol|Coronary aneurysm > echo follow-up
Paget disease of bone|o M @w d1-2|Bone pain and bowed legs;hat no longer fits|Warm bowed tibia|ALP: very high;Bone scan: increased uptake|Zoledronic acid 5 mg IV|Osteosarcoma > new severe pain > imaging
Osteomalacia|o F @w d2-4|Bone pain and proximal weakness;housebound|Waddling gait|Vitamin D: very low;ALP: high;X-ray: Looser zones|Colecalciferol loading dose then maintenance|Hypocalcaemia > tingling > calcium
Hypermobile Ehlers–Danlos syndrome|y F @w d1-2|Joint dislocations and chronic pain|Beighton score 7/9|Clinical diagnosis|Physiotherapy for stability|Postural tachycardia > dizziness > assessment
Marfan syndrome|y M @w d2-4|Tall with long fingers;dislocated lens|Arachnodactyly|Echocardiogram: aortic root 48 mm;FBN1 mutation|Beta-blocker or losartan;Surgery at threshold|Aortic dissection > tearing chest pain > emergency
Erythema nodosum|y F @w d1-2|Tender red lumps on the shins|Painful nodules|Chest X-ray: hilar lymphadenopathy (sarcoid)|NSAID and rest;Treat the cause|Underlying TB or IBD > screen

# Immunology and allergy
@sys immune
@age a
@los 1-4
@nurse Adrenaline auto-injector teaching and supply;Observe for biphasic reaction;Document the allergen clearly in the record and wristband;Airway observation
@teach Carry two adrenaline auto-injectors at all times;Avoid the trigger and read food labels;Wear a medical alert bracelet
@pri Recognise anaphylaxis and give IM adrenaline without delay
Food anaphylaxis (peanut)|c @e d1-2|Lip swelling, wheeze and vomiting after a cereal bar|Stridor;Urticaria|Clinical diagnosis;Mast cell tryptase: raised|Adrenaline 300 micrograms IM (child dose by age) into the thigh;Repeat after 5 minutes if needed;IV fluids;Observe 6–12 hours|Biphasic reaction > symptoms return hours later > repeat adrenaline
Wasp sting anaphylaxis|m @e d1-2|Collapsed after a wasp sting|BP 78/40;Urticaria|Mast cell tryptase: raised|Adrenaline 500 micrograms IM;Fluid bolus;Venom immunotherapy referral|Refractory anaphylaxis > needs repeated doses > adrenaline infusion
Perioperative anaphylaxis (neuromuscular blocker)|m @i d1-3|Severe hypotension and bronchospasm at induction|Hypotension;Wheeze|Tryptase at 1 and 4 hours: raised|Adrenaline 50 micrograms IV boluses by anaesthetist;Fluids;Refer to an allergy clinic|Cardiac arrest > ALS
Hereditary angioedema attack|y F @e d1-3|Swollen lips and tongue with no itch or hives|Facial swelling;Abdominal pain|C4: low;C1 esterase inhibitor: low|C1 esterase inhibitor concentrate IV or icatibant SC (adrenaline and antihistamines do not work)|Laryngeal oedema > stridor > airway, C1 inhibitor
ACE inhibitor angioedema|o @e d1-2|Swollen tongue;on ramipril for years|Tongue swelling, no urticaria|Clinical diagnosis|Stop the ACE inhibitor permanently;Airway monitoring|Airway obstruction > stridor > intubation
Drug reaction with eosinophilia and systemic symptoms|m @w d7-14|Fever, rash and facial swelling 4 weeks after starting carbamazepine|Widespread rash;Lymphadenopathy|Eosinophils: high;ALT: raised|Stop the drug;Prednisolone|Hepatitis > rising enzymes > monitoring
Stevens–Johnson syndrome|y @i d14-28|Painful blistering rash and mouth sores after starting lamotrigine|Mucosal erosions;Skin detachment under 10%|Skin biopsy: full-thickness epidermal necrosis|Stop the drug;Burns-type care;Eye review|Toxic epidermal necrolysis > over 30% detachment > burns unit
Toxic epidermal necrolysis|m @i d21-42|Sheets of skin peeling after allopurinol|Skin detachment over 30%;Nikolsky sign|Skin biopsy: epidermal necrosis|Burns unit;Fluid and temperature management;Ophthalmology|Sepsis > fever, hypotension > cultures, antibiotics
Serum sickness-like reaction|c @p d2-4|Rash and swollen joints a week after amoxicillin|Urticarial rash;Joint swelling|Clinical diagnosis|Stop the drug;Antihistamines;Prednisolone if severe|Recurrence > avoid the drug
Chronic spontaneous urticaria|y F @w d0-1|Itchy hives most days for 3 months|Wheals|Clinical diagnosis|Cetirizine 10 mg PO up to four times daily;Omalizumab if refractory|Angioedema > lip swelling > review
Mastocytosis|m @w d2-4|Flushing and fainting after a hot bath|Urticaria pigmentosa|Tryptase: high;Bone marrow: mast cell aggregates|H1 and H2 antihistamines;Adrenaline auto-injector|Anaphylaxis > collapse > adrenaline
Common variable immunodeficiency|y @w d5-10|Recurrent pneumonias and sinusitis|Bronchiectasis|IgG, IgA, IgM: low;Vaccine responses: poor|Immunoglobulin replacement therapy|Bronchiectasis progression > daily sputum > physiotherapy
X-linked agammaglobulinaemia|k M @p d5-10|Recurrent ear and chest infections after 6 months|Absent tonsils|Immunoglobulins: very low;B cells: absent|Immunoglobulin replacement;Avoid live vaccines|Enteroviral meningoencephalitis > confusion > specialist care
Severe combined immunodeficiency|i @p d14-28|Failure to thrive, thrush and diarrhoea|No lymph tissue|Lymphocytes: very low;T cells: absent|Protective isolation;Stem cell transplant;Irradiated CMV-negative blood|Pneumocystis pneumonia > breathless > co-trimoxazole
Chronic granulomatous disease|c M @p d7-14|Recurrent abscesses and fungal pneumonia|Lymphadenopathy|Dihydrorhodamine test: abnormal|Co-trimoxazole and itraconazole prophylaxis|Aspergillus infection > breathless > antifungal
DiGeorge syndrome|n @p d5-10|Newborn with seizures and a heart murmur|Low-set ears|Calcium: low;22q11 deletion|Calcium replacement;Irradiated blood;Cardiac surgery|Hypocalcaemic seizure > fit > IV calcium
Penicillin allergy delabelling|a @w d0-1|Told of a rash with penicillin as a child|Normal examination|Allergy history: low risk|Supervised oral amoxicillin challenge|True reaction > rash or anaphylaxis > treat, record
Latex allergy in theatre|m F @i d1-2|Hives and wheeze during surgery;healthcare worker|Urticaria|Latex-specific IgE: positive|Latex-free theatre;Treat anaphylaxis|Anaphylaxis > adrenaline
Allergic rhinitis with oral allergy syndrome|y @w d0-1|Itchy mouth eating apples;hay fever|Pale nasal mucosa|Skin prick: birch pollen positive|Cetirizine 10 mg PO daily;Nasal steroid|Anaphylaxis rare > advice
Iodinated contrast hypersensitivity reaction|o @e d1-2|Hives and breathlessness after CT contrast|Urticaria;Wheeze|Clinical diagnosis|Treat as anaphylaxis if severe;Record the reaction|Anaphylaxis > adrenaline
Scombroid fish poisoning|a @e d0-1|Flushing and headache 30 minutes after eating tuna|Flushing|Clinical diagnosis|Cetirizine 10 mg PO;Reassure — not a true allergy|Bronchospasm > wheeze > salbutamol
`;
