// Further post-operative care plans (spine, brain, limbs) and rare rheumatology, eye, metabolic and kidney conditions (format in build.js).
export default `
# Spine and brain — post-operative
@sys neuro
@age a
@los 2-6
@nurse Neurological observations;Limb power and sensation checks;Wound care;Pain control;Bladder function
@teach Safe movement and lifting;Report new weakness, numbness or bladder change
@pri Detect new neurological deficit early
@rx Paracetamol 1 g PO 6-hourly
After cervical spine fixation for fracture|a @w d5-10|Unstable neck fracture fixed|Neck wound;Collar|CT;Neuro chart|Collar care;Physiotherapy|Dysphagia > swallow review ~ Neurological decline > urgent MRI|Limb power checks|Wear the collar as advised
After thoracolumbar fracture fixation|y @w d4-7|Burst fracture fixed with screws|Back wound|X-ray|Mobilise with brace|Wound infection > review|Leg power checks|Avoid heavy lifting for months
After odontoid peg fixation|e @w d4-7|Elderly fall with C2 fracture|Neck wound|CT|Collar;Swallow assessment|Aspiration > modified diet|Swallow screening|Falls prevention at home
After halo vest application|a @w d3-7|Neck fracture in a halo|Pin sites|X-ray|Pin site care;Vest checks|Pin loosening > review|Pin sites and skin checks|Keep spanner taped to the vest for emergencies
After craniotomy for acute subdural haematoma|m @i d7-14|Head injury with acute subdural removed|Wound|CT;Sodium|ICP monitoring;Seizure prophylaxis|Raised ICP > ICU care|Hourly GCS|Rehabilitation and driving restrictions apply
After intracranial pressure monitor insertion|a @i d3-7|Severe head injury|Bolt site|ICP readings|Head up 30°;Sedation|Infection > CSF sample|ICP and CPP charts|The monitor guides treatment
After biopsy of a brain tumour|m @w d1-3|Deep brain lesion sampled|Small wound|CT|Steroids|Bleeding > CT|Neuro observations|Results guide treatment
After endoscopic endonasal skull base surgery|m @w d4-7|Skull base tumour through the nose|Nasal packs|Sodium;Cortisol|No nose blowing;Steroid cover|CSF leak > lumbar drain ~ Diabetes insipidus > fluids|Urine output and nasal drip checks|Report clear nasal drip
After embolisation of a dural arteriovenous fistula|m @w d1-3|Pulsatile tinnitus or bleed|Groin site|Angiography|Blood pressure control|Venous infarct > review|Neuro observations|Follow-up angiography
After extracranial–intracranial bypass|m @w d4-7|Bypass for ischaemia|Scalp wound|Angiography|Blood pressure control;Avoid pressure on graft|Graft occlusion > review|Neuro observations|Avoid tight glasses or hats over the graft
After spinal cord stimulator trial|m @w d1|Chronic neuropathic pain|Leads|None|Device programming|Lead migration > X-ray|Pain diary|Record pain relief during the trial
After vertebroplasty|e @w d1|Painful osteoporotic fracture|Small wound|X-ray|Osteoporosis treatment|Cement leak > CT|Leg neuro checks|Bone protection medicines reduce new fractures
After sacroiliac joint fusion|m @w d2-3|Sacroiliac joint pain|Buttock wound|X-ray|Protected weight-bearing|Nerve irritation > review|Pain checks|Use crutches as advised
After cervical disc replacement|a @w d1-2|Neck disc prolapse|Neck wound|X-ray|Early movement|Dysphagia > review|Swallow and breathing checks|Movement is encouraged
After revision lumbar fusion|m @w d4-7|Failed previous fusion|Back wound|X-ray|Physiotherapy|Dural tear > bed rest|Leg power checks|Recovery may be slower
After anterior lumbar interbody fusion|m @w d3-5|Disc degeneration fused from the front|Abdominal wound|X-ray|Mobilise|Ileus > NG ~ Retrograde ejaculation > counselling|Bowel checks|Report bowel or groin symptoms
After posterior cervical decompression and fusion|o @w d4-7|Cervical myelopathy|Neck wound|X-ray|Physiotherapy|C5 palsy > review|Arm power checks|Hand function improves slowly
After spinal deformity correction in an adult|o @w d7-14|Adult scoliosis|Long back wound|X-ray|Rehabilitation|Blood loss > transfusion|Leg power checks|Rehabilitation takes months
After shunt revision|c @p d2-4|Blocked shunt|Wounds|CT|Observation|Infection > removal|Neuro observations|Headache and vomiting suggest blockage
After lumboperitoneal shunt insertion|y F @w d2-4|Idiopathic intracranial hypertension|Back and abdominal wounds|None|Analgesia|Over-drainage headache > review|Headache checks|Lying-down relief suggests over-drainage

# Limb surgery — post-operative
@sys msk
@age a
@los 1-4
@nurse Neurovascular observations;Elevation and swelling control;Pain control;Physiotherapy;Wound care
@teach Exercises and splint care;Report increasing pain, numbness or colour change
@pri Check circulation and nerves and protect the repair
@rx Paracetamol 1 g PO 6-hourly
After carpal bone fusion|m @w d1|Wrist arthritis fused|Splint|X-ray|Splint;Elevation|Non-union > review|Finger checks|Some wrist motion is lost
After thumb base joint replacement|m F @w d1|Thumb base arthritis|Splint|X-ray|Hand therapy|Dislocation > review|Thumb checks|Hand therapy restores grip
After flexor tendon repair zone two|y @w d1|Cut finger tendon|Dorsal splint|None|Early protected motion programme|Rupture > urgent review|Splint checks|Follow the hand therapy regime exactly
After extensor tendon repair|y @w d1|Cut back of hand tendon|Splint|None|Protected motion|Adhesions > therapy|Splint checks|Wear the splint as told
After nerve repair at the wrist|y @w d1|Cut median or ulnar nerve|Splint|None|Hand therapy;Sensory re-education|Neuroma > review|Sensation checks|Nerves regrow about 1 mm a day
After hand infection washout|a @w d2-4|Flexor sheath or deep space infection|Wound|Culture|IV antibiotics;Hand therapy|Stiffness > therapy|Elevation and wound checks|Early movement prevents stiffness
After nail bed repair|c @w d1|Crushed fingertip|Dressing|X-ray|Antibiotics if fracture|Nail deformity > review|Dressing checks|New nail takes months to grow
After wrist arthroscopy|a @w d1|Wrist ligament or cartilage tear|Small wounds|None|Splint;Hand therapy|Stiffness > therapy|Wound check|Gradual return to activity
After distal biceps tendon repair|m M @w d1|Ruptured biceps at the elbow|Splint|None|Protected motion|Nerve irritation > review|Forearm sensation checks|No heavy lifting for 3 months
After elbow arthrolysis|a @w d1-2|Stiff elbow released|Wound|X-ray|Continuous passive motion|Stiffness recurrence > therapy|Neurovascular checks|Exercise is key to keep movement
After shoulder arthroscopic subacromial decompression|m @w d1|Impingement pain|Small wounds|None|Sling briefly;Physiotherapy|Stiffness > therapy|Wound check|Exercises restore movement
After pectoralis major repair|y M @w d1|Weightlifter with torn chest muscle|Sling|None|Protected motion|Rerupture > review|Wound check|No bench pressing for months
After hip resurfacing|m M @w d2-3|Young active man with hip arthritis|Hip wound|X-ray;Metal ions later|Physiotherapy|Neck fracture > review|Mobility checks|Metal ion blood tests are monitored
After femoral osteotomy|y @w d3-5|Hip deformity corrected|Wound|X-ray|Protected weight-bearing|Non-union > review|Neurovascular checks|Use crutches as advised
After posterior cruciate ligament reconstruction|y @w d1-2|Knee instability|Brace|None|Brace;Physiotherapy|Stiffness > therapy|Neurovascular checks|Rehab programme lasts months
After multiligament knee reconstruction|y @w d3-5|Knee dislocation|Brace|Angiography if needed|Brace;Physiotherapy|Popliteal artery injury > urgent review|Foot pulse checks|Long recovery
After knee fusion|o @w d4-7|Failed infected knee replacement|Wound|X-ray|Mobility aids|Non-union > review|Mobility checks|Walking with a stiff leg needs practice
After tibial nailing|y @w d2-4|Tibial shaft fracture|Wounds|X-ray|Weight-bearing as allowed|Compartment syndrome > fasciotomy|Compartment checks|Report pain on moving toes
After ankle arthroscopy|a @w d1|Ankle impingement|Small wounds|None|Physiotherapy|Nerve irritation > review|Wound check|Gradual return to sport
After lateral ankle ligament reconstruction|y @w d1|Recurrent ankle sprains|Cast or boot|None|Boot;Physiotherapy|Re-injury > review|Toe checks|Balance training prevents re-injury
After lesser toe correction|m F @w d1|Hammer toes|Wire|None|Wire care;Post-op shoe|Wire infection > review|Toe colour checks|Keep the wire dry
After plantar fascia release|m @w d1|Chronic heel pain|Small wound|None|Boot;Stretching|Arch pain > orthotics|Wound check|Stretching prevents recurrence
After Lisfranc fixation|y @w d2-3|Midfoot injury|Cast|CT|Non-weight-bearing|Arthritis > later fusion|Toe circulation checks|No weight until allowed
After hindfoot amputation (Syme)|m @w d5-10|Diabetic foot infection|Stump|X-ray|Stump care;Prosthesis plan|Wound breakdown > review|Stump checks|Prosthesis allows walking
After through-knee amputation|o @w d7-14|Non-salvageable leg|Stump|None|Stump care;Rehabilitation|Phantom pain > treatment|Stump checks|Prosthetic rehabilitation follows healing
After hip disarticulation|a @w d10-21|Tumour or severe infection|Large wound|Histology|Rehabilitation;Wheelchair assessment|Wound infection > review|Wound and pain checks|Psychological support is available
After targeted muscle reinnervation|a @w d2-4|Amputee with neuroma pain|Wounds|None|Rehabilitation|Phantom pain > therapy|Pain checks|Improves prosthetic control

# Rare inflammatory, bone and eye conditions
@sys immune
@age a
@los 3-7
@nurse Pain and function assessment;Infection watch on immunosuppression;Medication monitoring;Eye checks where relevant;Psychological support
@teach Medicines and side effects;Report fever, vision change or new symptoms
@pri Confirm the diagnosis and start disease-specific treatment
@rx Paracetamol 1 g PO 6-hourly
Multicentric reticulohistiocytosis|m F @w d3-5|Destructive arthritis with skin nodules|Papules around nails;Joint swelling|Skin biopsy: histiocytes;Cancer screen|Methotrexate;Steroids|Arthritis mutilans > early treatment|Joint function checks|Cancer screening is important
Deficiency of adenosine deaminase 2|c @w d5-10|Early strokes and rash|Livedo|ADA2 activity: low|TNF inhibitor|Stroke > neuro review|Neuro observations|Treatment prevents strokes
VEXAS syndrome|o M @w d5-10|Older man with fevers, ear inflammation and low blood counts|Chondritis;Rash|Genetic test: UBA1 variant;Bone marrow: vacuoles|Steroids;JAK inhibitor|Thrombosis > anticoagulation|Temperature and count checks|Steroids control symptoms; bone marrow transplant is an option
Blau syndrome|c @w d3-5|Rash, arthritis and eye inflammation|Boggy joints;Uveitis|Genetic test: NOD2 variant|Steroids;Methotrexate|Blindness > eye review|Eye checks|Regular eye checks are essential
Scleroedema of Buschke|m @w d2-4|Hard thick skin on the upper back in a diabetic|Woody upper back|Skin biopsy|Glucose control;Phototherapy|Restricted breathing > review|Skin checks|Good diabetes control helps
Immune-mediated necrotising myopathy|m @w d5-10|Rapid proximal weakness|Proximal weakness|CK: very high;SRP or HMGCR antibodies|Steroids;IVIG|Dysphagia > swallow review|Strength checks|Early treatment improves outcome
Remitting seronegative symmetrical synovitis with pitting oedema|e M @w d2-4|Sudden swollen hands in an older man|Pitting hand oedema|RF negative;Cancer screen|Low-dose steroids|Cancer association > screening|Hand function checks|Usually responds quickly to steroids
Ochronosis|m @w d2-4|Dark ears and back pain|Blue-grey ear cartilage|Urine homogentisic acid|Nitisinone;Physiotherapy|Aortic stenosis > echo|Joint checks|Urine darkens on standing
Osteitis condensans ilii|w F @w d1|Low back pain after childbirth|Sacroiliac tenderness|X-ray: iliac sclerosis|Physiotherapy|Chronic pain > review|Pain checks|Benign and usually settles
Pyknodysostosis|c @w d2-4|Short stature and frequent fractures|Short fingers;Open fontanelle|X-ray: dense bones|Fracture care;Dental care|Jaw osteomyelitis > dental review|Fracture prevention|Dental hygiene is important
Single-organ vasculitis of the breast|m F @w d1-2|Breast lump found to be vasculitis|Breast mass|Biopsy: vasculitis|Excision;Steroids if systemic|Systemic spread > review|Follow-up|Often cured by excision
Aortitis (isolated)|o @w d3-5|Aortic inflammation found at surgery|Normal|Histology;PET-CT|Steroids|Aneurysm > surveillance|BP checks|Regular imaging of the aorta
Dominant optic atrophy|c @w d1|Slow vision loss in childhood|Temporal disc pallor|Genetic test: OPA1|Low vision aids|Hearing loss > review|Vision checks|Low vision services help
Optic nerve glioma|c @w d3-5|Child with neurofibromatosis and vision loss|Proptosis|MRI|Chemotherapy|Vision loss > monitoring|Vision checks|Regular eye checks for children with NF1
Panuveitis|a @w d3-5|Floaters and blurred vision in both eyes|Vitreous cells|Infection and sarcoid screen|Steroids;Immunosuppression|Vision loss > specialist review|Vision checks|Report sudden vision change
Peripheral ulcerative keratitis|m @w d3-5|Painful eye in rheumatoid arthritis|Peripheral corneal thinning|ANCA;RF|Systemic immunosuppression|Perforation > urgent surgery|Eye checks|Underlying disease needs control
Ocular surface squamous neoplasia|o @w d1|Growth on the eye surface|Gelatinous lesion|Biopsy|Excision;Topical chemotherapy|Recurrence > follow-up|Eye checks|Sun protection helps
Conjunctival melanoma|o @w d1-2|Pigmented eye lesion that grew|Raised pigmented lesion|Biopsy|Excision;Cryotherapy|Metastasis > staging|Eye checks|Follow-up is long term

# Rare metabolic disease
@sys endo
@age c
@los 3-7
@nurse Glucose and ammonia monitoring;Feeding regimen;Neurological observations;Fluid balance;Family education
@teach Emergency regimen during illness;Diet plan
@pri Prevent metabolic decompensation and follow specialist protocol
@rx Glucose 10% 5 mL/kg/h IV
Arginase deficiency|c @p d3-7|Progressive leg stiffness in a child|Spastic diplegia|Plasma arginine: high|Protein restriction;Sodium benzoate|Hyperammonaemia > emergency regimen|Neuro checks|Diet control slows progression
Long-chain hydroxyacyl-CoA dehydrogenase deficiency|i @p d3-7|Low sugar and floppy infant after fasting|Hepatomegaly|Acylcarnitines|Avoid fasting;MCT oil|Retinopathy > eye checks|Glucose checks|Never let the child fast
Holocarboxylase synthetase deficiency|n @p d3-7|Newborn with acidosis and rash|Rash|Organic acids|Biotin|Acidosis > emergency regimen|Neuro checks|Lifelong biotin
Vanishing white matter disease|c @p d5-10|Deterioration after a minor fever or head bump|Ataxia;Spasticity|MRI: white matter vanishing|Avoid fever and head injury|Coma > supportive|Neuro checks|Fever control helps
Sandhoff disease|i @p d5-10|Infant losing skills with startles|Cherry-red spot|Hexosaminidase A and B: low|Supportive|Seizures > drugs|Seizure checks|Palliative care support
GM1 gangliosidosis|i @p d5-10|Infant with coarse features and regression|Cherry-red spot|Beta-galactosidase: low|Supportive|Seizures > drugs|Seizure checks|Genetic counselling
Aspartylglucosaminuria|c @p d3-5|Slowly declining learning ability|Coarse features|Urine oligosaccharides|Supportive|Infections > antibiotics|Development checks|Genetic counselling
Alpers–Huttenlocher syndrome|c @p d7-14|Seizures and liver failure|Seizures;Jaundice|Genetic test: POLG|Avoid valproate|Liver failure > supportive|Seizure checks|Never give valproate
Mitochondrial neurogastrointestinal encephalomyopathy|y @w d5-10|Thin young adult with diarrhoea and ptosis|Cachexia;Ptosis|Thymidine: high|Nutrition support;Stem cell transplant|Bowel perforation > review|Nutrition checks|Nutrition support is vital
Pyruvate carboxylase deficiency|i @p d5-10|Infant with lactic acidosis|Hypotonia|Lactate: high|Citrate;Biotin|Acidosis > bicarbonate|Neuro checks|Avoid fasting
Congenital erythropoietic porphyria|c @w d3-5|Blistering in sun with red urine|Scarring|Urine porphyrins|Sun protection;Transfusion|Anaemia > transfusion|Skin checks|Strict sun protection
WAGR syndrome|c @p d3-5|Absent irises and kidney tumour|Aniridia|Microarray: 11p13 deletion|Wilms tumour surveillance|Tumour > surgery|Eye and kidney checks|Kidney scans every 3 months until age 8

# Rare kidney disease
@sys renal
@age a
@los 3-6
@nurse Fluid balance and daily weight;Blood pressure monitoring;Medication review for nephrotoxins;Diet advice;Dialysis preparation
@teach Kidney-friendly medicines;Report reduced urine or swelling
@pri Find the cause and protect remaining kidney function
@rx Furosemide 40 mg PO daily
Megaureter|c @p d2-4|Child with urine infections and a dilated ureter|Normal|Ultrasound;MAG3|Antibiotic prophylaxis;Reimplantation if obstructed|Infection > antibiotics|Urine checks|Many improve without surgery
Immunotactoid glomerulopathy|m @w d3-5|Protein in urine and swelling|Oedema|Kidney biopsy: microtubules|Treat underlying lymphoproliferative disorder|Kidney failure > dialysis|Weight checks|Blood cancer screening is done
Lithium nephropathy|m @w d3-5|Kidney decline after decades of lithium|Normal|eGFR;Urine|Review lithium with psychiatry|Kidney failure > dialysis|Kidney function checks|Never stop lithium suddenly without the psychiatric team
Aristolochic acid nephropathy|m @w d3-5|Kidney failure after herbal slimming remedy|Normal|Biopsy: interstitial fibrosis|Stop the herb;Urothelial cancer screen|Urothelial cancer > cystoscopy|Kidney checks|Avoid unregulated herbal remedies
Balkan endemic nephropathy|o @w d3-5|Slow kidney decline in a farming region|Pallor|Biopsy|Supportive;Cancer screen|Urothelial cancer > screening|Kidney checks|Cancer surveillance is needed
Mesoamerican nephropathy|y M @w d3-5|Young farm worker with kidney failure|Normal|eGFR;Urine|Hydration;Heat breaks|Kidney failure > dialysis|Fluid checks|Rest and fluids during heat work
HIV-associated nephropathy|a @w d3-5|Heavy proteinuria in untreated HIV|Oedema|Biopsy: collapsing FSGS;Viral load|Antiretrovirals;ACE inhibitor|Kidney failure > dialysis|Weight checks|HIV treatment protects the kidney
Shunt nephritis|a @w d3-5|Blood in urine with an infected shunt|Fever|Complement: low;Blood culture|Antibiotics;Shunt removal|Kidney failure > dialysis|Temperature checks|Treating the infection cures the nephritis
`;
