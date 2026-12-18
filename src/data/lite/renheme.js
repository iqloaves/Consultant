// Further kidney, urology, blood and clotting diagnoses (format in build.js).
export default `
# Nephrology and urology — further diagnoses
@sys renal
@age o
@los 1-5
@nurse Fluid balance and daily weight;Urine output and catheter care;Electrolytes and kidney function;Infection watch;Continence and dignity
@teach Fluid and medicine advice for the kidneys;When to seek help with pain, fever or no urine
@pri Relieve obstruction, treat infection and protect kidney function
@rx Paracetamol 1 g PO 6-hourly
Pyonephrosis|m F @i d5-10|Fever and loin pain with obstructed kidney|Septic|Ultrasound: debris in dilated kidney|Nephrostomy;IV antibiotics|Septic shock > urgent drainage
Benign ureteric stricture|m F @w d2-4|Loin ache after ureteroscopy|Normal|CT urogram: stricture|Stent;Reconstruction|Kidney loss > review
Retrocaval ureter|y M @w d2-4|Right loin pain with hydronephrosis|Normal|CT: ureter behind vena cava|Ureteric reconstruction|Infection > review
Bladder diverticulum|o M @w d1-3|Recurrent UTIs and double voiding|Normal|Cystoscopy;CT|Treat outlet obstruction;Diverticulectomy|Tumour in diverticulum > surveillance
Radiation cystitis|o @w d3-5|Haematuria years after pelvic radiotherapy|Pale|Cystoscopy: telangiectasia|Bladder irrigation;Hyperbaric oxygen|Clot retention > catheter
Eosinophilic cystitis|m @w d1-3|Frequency and pain with sterile urine|Normal|Bladder biopsy: eosinophils|Antihistamine;Steroids|Recurrence > review
Non-gonococcal urethritis|y M @w d0-1|Dysuria and discharge with negative gonorrhoea test|Urethral discharge|NAAT: chlamydia negative;Gram stain: pus cells|Doxycycline|Partner notification > advice
Detrusor underactivity|e F @w d2-4|Incomplete emptying with weak stream|Palpable bladder|Urodynamics: weak contraction|Intermittent self-catheterisation|UTIs > review
Nocturnal polyuria|e M @w d0-1|Up 5 times a night passing large volumes|Ankle oedema|Frequency–volume chart|Fluid timing;Afternoon diuretic|Falls at night > review
Urinary catheter blockage with bypassing|e @w d0-1|Leaking around catheter with suprapubic pain|Distended bladder|Bladder scan|Catheter change;Bladder washout|Retention > urgent change
Purple urine bag syndrome|e F @w d0-1|Purple urine in catheter bag|Constipated|Urine culture|Treat UTI and constipation;Change catheter|None > reassure
Vasculogenic erectile dysfunction|m M @w d0-1|Erectile dysfunction with vascular risk factors|Normal|Glucose;Lipids;Testosterone|PDE5 inhibitor;Cardiovascular review|Coronary disease > screen
Retrograde ejaculation|m M @w d0-1|Dry orgasm after prostate surgery|Normal|Post-ejaculation urine: sperm|Reassure;Sympathomimetic for fertility|Infertility > review
Buried penis|m M @w d1-3|Penis hidden by fat with urinary spraying|Buried penis|Clinical|Weight loss;Surgery|Infection > hygiene
Zoon balanitis|o M @w d0-1|Shiny red patch on glans|Moist red plaque|Biopsy|Circumcision|Cancer > biopsy
Recurrent calcium oxalate kidney stones|m M @w d1-2|Third stone in 3 years|Normal|24-hour urine: hypercalciuria, low citrate|Fluids;Thiazide;Citrate|Kidney damage > review
Cardiorenal syndrome|o M @w d5-10|Rising creatinine with worsening heart failure|Oedema;Raised JVP|Creatinine: 220;BNP high|Diuretic optimisation|Dialysis > review
Pre-renal acute kidney injury on ACE inhibitor (sick-day rules)|e @w d2-4|Diarrhoea for 3 days while still taking ramipril|Dry|Creatinine: doubled|Hold ACE inhibitor;Fluids|Sick-day education > leaflet
Metabolic acidosis of chronic kidney disease|o @w d1-2|Low bicarbonate with CKD stage 4|Normal|Bicarbonate: 17|Oral sodium bicarbonate|Bone loss > review
Uraemic bleeding|o M @w d2-4|Oozing after line insertion with kidney failure|Oozing|Platelets normal;Urea very high|Desmopressin;Dialysis|Haemorrhage > review
Peritoneal dialysis hydrothorax|m F @w d3-5|Breathless soon after starting peritoneal dialysis|Right effusion|Pleural glucose: very high|Stop PD;Pleurodesis|Respiratory compromise > drain
Haemodialysis access bleeding|m @w d1-2|Bleeding from fistula after dialysis|Pulsatile bleeding|Clinical|Direct pressure;Surgical review|Exsanguination > urgent
Intradialytic hypotension|o @w d0-1|Cramps and dizziness during dialysis|Hypotension|Pre-dialysis weight|Review dry weight;Cool dialysate|Myocardial stunning > review
Conservative kidney management at end of life|e @w d3-7|Chooses not to have dialysis|Oedema|eGFR: 8|Symptom control;Advance care planning|Uraemic symptoms > palliative care
# Haematology — further diagnoses
@sys heme
@age m
@los 1-5
@nurse Observations and bleeding watch;Blood product checks;Anticoagulant monitoring;Infection watch;Medicine and follow-up teaching
@teach Bleeding and clot warning signs;Anticoagulant safety
@pri Correct the blood problem and prevent bleeding or clotting
@rx Paracetamol 1 g PO 6-hourly
Iron deficiency in heart failure|o @w d1-2|Breathless and tired with heart failure|Pale|Ferritin: 60;Transferrin saturation 12%|IV iron|Hospital admission > correct iron
Autoimmune neutropenia|y F @w d1-3|Recurrent mouth ulcers with low neutrophils|Ulcers|Anti-neutrophil antibodies|G-CSF if infections|Infection > review
Idiopathic CD4 lymphocytopenia|m @w d3-7|Cryptococcal infection with negative HIV test|Normal|CD4: 150;HIV negative|Prophylaxis|Opportunistic infection > review
Leukaemoid reaction|o @w d2-4|White count 60 with severe infection|Septic|Film: left shift;Normal LAP score|Treat infection|Misdiagnosis > review film
Relative polycythaemia (Gaisböck)|m M @w d0-1|High haematocrit in an overweight smoker on diuretics|Plethoric|Red cell mass: normal|Stop smoking;Review diuretic|Thrombosis > risk factors
Type 1 cryoglobulinaemia|o @w d3-7|Purple painful fingertips in the cold|Digital necrosis|Cryoglobulins: monoclonal IgM|Treat clone;Plasma exchange|Gangrene > urgent
Chronic DIC from aortic aneurysm|o M @w d3-5|Bruising and bleeding with a large aneurysm|Bruising|Fibrinogen low;D-dimer very high|Aneurysm repair;Tranexamic acid|Bleeding > review
Acquired factor V inhibitor|o @w d3-5|Bleeding after surgery with bovine thrombin exposure|Bruising|PT and APTT prolonged;Factor V low with inhibitor|Steroids;Platelets|Bleeding > review
Lupus anticoagulant hypoprothrombinaemia syndrome|c @p d3-5|Bleeding after a viral illness|Bruising|Lupus anticoagulant;Prothrombin low|Steroids|Bleeding > review
Bleeding after thrombolysis|o @i d2-4|Gum bleeding and drop in GCS after stroke thrombolysis|Drowsy|CT: haemorrhage;Fibrinogen low|Stop infusion;Cryoprecipitate;Tranexamic acid|Death > urgent
Warfarin resistance|m @w d3-5|INR never reaching range despite high doses|Normal|Warfarin level;Adherence check|Switch anticoagulant|Thrombosis > review
Mesenteric vein thrombosis|m @w d7-14|Vague abdominal pain for days with thrombophilia|Mild tenderness|CT: SMV thrombosis|Anticoagulation|Bowel infarction > review
Postpartum ovarian vein thrombosis|w F @m d5-7|Fever and right-sided pain after caesarean|Tender flank|CT: ovarian vein thrombus|Anticoagulation;Antibiotics|PE > review
Recurrent VTE on anticoagulation|m @w d3-5|New clot despite taking apixaban|Swollen leg|Duplex|Switch to LMWH;Look for cancer|PE > review
Isolated distal (calf) DVT|m @w d0-1|Calf pain after long-haul flight|Tender calf|Duplex: calf vein thrombus|Anticoagulation or repeat scan|Extension > repeat scan
Iliofemoral DVT for catheter-directed thrombolysis|y F @w d3-5|Massively swollen whole leg|Swollen leg|CT venogram|Catheter-directed thrombolysis|Post-thrombotic syndrome > stockings
Allergic transfusion reaction|m F @w d0-1|Hives during a blood transfusion|Urticaria|Clinical|Pause;Antihistamine;Restart slowly|Anaphylaxis > stop transfusion
Exertional rhabdomyolysis with sickle cell trait|y M @w d3-5|Collapse during military training|Muscle pain|CK: 80000|IV fluids|Kidney injury > dialysis
Sickle cell leg ulcer|y M @w d7-14|Painful ulcer above ankle|Malleolar ulcer|Swab|Compression;Wound care;Hydroxycarbamide|Infection > review
Sickle cell pulmonary hypertension|y F @w d5-7|Breathless with sickle cell disease|Loud P2|Echo: TR velocity 3.2|Hydroxycarbamide;Transfusion|Sudden death > review
Microangiopathic haemolysis from a mechanical valve|o @w d3-5|Anaemia and jaundice after valve replacement|Murmur|LDH high;Schistocytes|Iron;Folate;Valve repair|Heart failure > review
Spur cell anaemia in liver disease|m M @w d3-5|Severe haemolysis with advanced cirrhosis|Jaundice|Film: acanthocytes|Liver transplant assessment|Death > review
`;
