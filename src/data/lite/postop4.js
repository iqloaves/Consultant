// Further post-operative and post-procedure care plans: heart, chest, vessels, abdomen (format in build.js).
export default `
# Heart and chest surgery — post-operative
@sys cardio
@age m
@los 4-8
@nurse Cardiac monitoring;Chest drain and wound care;Fluid balance;Early mobilisation;Pain assessment
@teach Wound care and activity limits;Signs of infection or heart rhythm problems
@pri Monitor rhythm, bleeding and perfusion and mobilise early
@rx Paracetamol 1 g PO 6-hourly;Enoxaparin 40 mg SC daily
After pulmonary endarterectomy|m @i d10-21|Chronic thromboembolic pulmonary hypertension treated with surgery under deep hypothermic arrest|Sternotomy;Chest drains;Oxygen need|Pulmonary artery pressure: falling;Chest X-ray;ABG|Lifelong anticoagulation;Ventilation weaning;Careful fluids|Reperfusion pulmonary oedema > ventilation and diuresis ~ Pulmonary haemorrhage > bronchoscopy and isolation|Watch oxygen and pressures in the first 48 hours|Anticoagulation is for life; breathlessness should improve over months
After surgical septal myectomy|m @w d5-8|Hypertrophic cardiomyopathy with outflow obstruction|Sternotomy;Murmur softer|Echocardiogram: gradient abolished;ECG: new left bundle branch block|Telemetry;Beta-blocker review|Complete heart block > pacing ~ Ventricular septal defect > echo and repair|Continuous ECG for heart block|Family screening continues; heart block can need a pacemaker
After tricuspid valve repair|m @w d5-8|Severe tricuspid regurgitation with leg swelling|Sternotomy;Reduced oedema|Echocardiogram: competent repair;ECG|Diuretics;Anticoagulation if indicated|Heart block > pacing wires|Daily weights|Fluid tablets and daily weights help spot fluid build-up
After Ross procedure|y @w d6-10|Aortic valve replaced with own pulmonary valve|Sternotomy|Echocardiogram: autograft and homograft function|Blood pressure control;No lifelong warfarin|Autograft dilatation > yearly imaging|Strict blood pressure control|No lifelong warfarin; keep blood pressure low to protect the new valve
After percutaneous atrial septal defect closure|a @w d1|Device closure of a hole in the heart via the groin vein|Groin site|Echocardiogram: device position;ECG|Aspirin for 6 months;Endocarditis prevention advice|Device erosion > urgent echo ~ Arrhythmia > ECG|Groin site and rhythm checks|Report chest pain or fainting; dental hygiene matters
After patent foramen ovale closure|y @w d1|Device closure after a stroke from paradoxical embolism|Groin site|Echocardiogram: device in place;ECG|Antiplatelet therapy|Atrial fibrillation > ECG and anticoagulation|Monitor heart rhythm|Report palpitations; take antiplatelet tablets as prescribed
After ventricular septal defect repair in a child|i @p d5-10|Infant with heart failure from a large VSD repaired on bypass|Sternotomy;Pacing wires|Echocardiogram: no residual shunt;ECG|Diuretics;Feeding support|Heart block > pacing ~ Junctional ectopic tachycardia > cooling and amiodarone|Continuous ECG and feeding charts|Most children thrive after repair; watch feeding and breathing
After tetralogy of Fallot repair|i @p d7-14|Infant with cyanosis who had complete repair|Sternotomy;Pink colour|Echocardiogram: residual obstruction;ECG: right bundle branch block|Diuretics;Inotropes as needed|Junctional ectopic tachycardia > cooling and amiodarone ~ Low cardiac output > inotropes|Monitor perfusion and urine output|Lifelong congenital heart follow-up is needed
After Fontan procedure|c @p d7-21|Child with single ventricle completing staged surgery|Sternotomy;Chest drains|Echocardiogram;Chest X-ray: pleural effusions|Anticoagulation;Diuretics;Low-fat diet if chylous|Prolonged pleural effusions > drains and diet ~ Thrombosis > anticoagulation|Strict chest drain output charts|Fontan circulation needs lifelong specialist follow-up
After pericardiectomy|m @w d7-10|Constrictive pericarditis removed via sternotomy|Sternotomy;Falling JVP|Echocardiogram;Chest X-ray|Diuretics;Inotropes as needed|Low cardiac output > inotropes|Daily weights and fluid balance|Recovery of heart function can take weeks
After wedge resection of the lung|m @w d2-4|Small lung nodule removed by keyhole surgery|Port sites;Chest drain|Chest X-ray: lung expanded;Histology|Chest drain care;Physiotherapy|Air leak > drain on suction|Breathing exercises and drain checks|Deep breathing and walking prevent chest infection
After sternal wound debridement|m @w d10-21|Deep sternal wound infection after bypass surgery|Open or vacuum-dressed sternum|Wound cultures;CRP|Negative pressure dressing;IV antibiotics;Flap closure|Mediastinitis > surgical washout|Wound and fever monitoring|Good blood sugar control helps the wound heal
After pulmonary vein isolation|m @w d1|Atrial fibrillation ablated via the groin veins|Groin sites|ECG;Echocardiogram if chest pain|Anticoagulation for at least 2 months;Groin care|Tamponade > echo and pericardiocentesis ~ Atrio-oesophageal fistula > urgent CT|Groin and blood pressure checks|Report fever, chest pain or vomiting blood in the following weeks
After intercostal chest drain insertion|a @w d2-5|Drain for pneumothorax or effusion|Drain site;Swinging fluid|Chest X-ray: drain position|Secure drain;Analgesia|Re-expansion pulmonary oedema > clamp and oxygen ~ Drain displacement > X-ray|Drain swing, bubble and output each hour|Keep the bottle below the chest and never lift it above
After mediastinoscopy|m @w d1|Lymph node sampling in the chest through the neck|Neck wound|Chest X-ray;Histology|Analgesia|Bleeding > return to theatre ~ Recurrent laryngeal nerve injury > voice review|Watch neck wound and voice|Report hoarse voice or neck swelling
After endobronchial valve insertion|o @w d3-5|Emphysema treated with one-way valves|Reduced breath sounds in target lobe|Chest X-ray: lobar collapse|Oxygen;Analgesia|Pneumothorax > chest drain|Observe for sudden breathlessness|A collapsed lung on X-ray is the intended effect, but sudden breathlessness needs urgent review
After rigid bronchoscopy for a foreign body|k @p d1|Toddler who inhaled a peanut|Wheeze resolving|Chest X-ray: hyperinflation resolved|Steroids if oedema;Nebulisers|Laryngeal oedema > adrenaline nebuliser|Monitor breathing and stridor|Keep nuts and small items away from small children

# Vascular procedures — post-operative
@sys cardio
@age o
@los 2-7
@nurse Limb perfusion checks;Wound and groin care;Blood pressure control;Fluid balance;Mobilisation
@teach Stop smoking and keep taking statin and antiplatelet;Report pain, coldness or swelling
@pri Check distal perfusion and the wound and control risk factors
@rx Aspirin 75 mg PO daily;Atorvastatin 80 mg PO at night;Paracetamol 1 g PO 6-hourly
After thoracic endovascular aortic repair|o @i d3-6|Descending thoracic aneurysm stented|Groin sites|CT angiogram: no endoleak|Spinal drain;Blood pressure control|Spinal cord ischaemia > raise MAP and drain CSF ~ Stroke > neuro observations|Leg strength checks hourly|Report any leg weakness straight away
After open abdominal aortic aneurysm repair|o @i d7-12|Laparotomy and graft for aneurysm|Laparotomy wound;Pulses|Lactate;Creatinine;Haemoglobin|ICU monitoring;Epidural|Colonic ischaemia > sigmoidoscopy ~ Kidney injury > fluids|Bowel and urine output monitoring|Bloody diarrhoea after surgery must be reported
After aortobifemoral bypass|o @w d6-10|Aortoiliac disease with rest pain|Groin wounds;Foot pulses|Doppler;Haemoglobin|Antiplatelet;Wound care|Graft thrombosis > urgent surgery ~ Groin infection > antibiotics|Hourly foot pulses at first|Keep the groin wounds clean; report a cold foot
After femoral embolectomy|o @w d4-7|Acute limb ischaemia from an embolus|Groin wound;Returned pulses|CK;Potassium;ECG: atrial fibrillation|Anticoagulation;Fasciotomy if needed|Reperfusion compartment syndrome > fasciotomy ~ Hyperkalaemia > treatment|Compartment and pulse checks|Long-term anticoagulation prevents another clot
After toe amputation|m @w d3-7|Diabetic foot with gangrenous toe|Foot wound|Wound swab;HbA1c|Antibiotics;Offloading footwear|Wound breakdown > debridement|Daily foot and wound inspection|Check feet daily; well-fitting shoes protect the other foot
After transmetatarsal amputation|m @w d7-14|Forefoot gangrene|Foot wound|X-ray: osteomyelitis cleared;HbA1c|Offloading;Antibiotics|Wound failure > higher amputation|Strict non-weight-bearing|Keep weight off the foot until healed
After carotid stenting|o @w d1-2|Symptomatic carotid stenosis stented|Groin site|Neuro observations;Duplex|Dual antiplatelet;Blood pressure control|Stroke > urgent review ~ Bradycardia and hypotension > fluids and atropine|Neuro observations and heart rate|Report new weakness, speech trouble or headache
After inferior vena cava filter insertion|a @w d1|Clot with bleeding risk preventing anticoagulation|Neck or groin site|Imaging: filter position|Plan retrieval;Restart anticoagulation when safe|Filter thrombosis > imaging|Leg swelling checks|The filter should be removed once anticoagulation is possible
After superficial femoral artery angioplasty and stent|o @w d1|Claudication or rest pain treated with a stent|Groin site;Foot pulses|Duplex|Dual antiplatelet;Exercise|Groin haematoma > pressure ~ Stent occlusion > review|Groin and pulse checks|Keep walking and stop smoking to keep the stent open
After first rib resection|y @w d2-4|Thoracic outlet syndrome surgery|Axillary or neck wound|Chest X-ray: pneumothorax check|Physiotherapy|Pneumothorax > chest drain ~ Brachial plexus injury > neurology review|Arm neurovascular checks|Physiotherapy restores shoulder movement

# Abdominal and endoscopic procedures — post-operative
@sys gi
@age a
@los 2-7
@nurse Wound and drain care;Fluid balance;Bowel function;Pain and nausea control;VTE prevention
@teach Wound care and activity;Signs of leak or infection
@pri Watch for leak, bleeding and infection and restart diet safely
@rx Paracetamol 1 g PO 6-hourly;Enoxaparin 40 mg SC daily
After open appendicectomy for perforation|y @w d4-7|Perforated appendix with peritonitis|Wound;Drain|CRP;WBC|IV antibiotics;Wound care|Pelvic abscess > drainage|Temperature and wound checks|Finish the antibiotic course
After colostomy formation|o @w d5-10|Obstructing rectal cancer with a stoma|Stoma colour|Haemoglobin;Stoma output|Stoma nurse;Bag teaching|Stoma necrosis > surgical review ~ Parastomal hernia > support belt|Stoma colour every shift|A pink moist stoma is healthy; dark colour needs urgent review
After adhesiolysis for small bowel obstruction|m @w d5-8|Laparotomy for adhesive obstruction|Wound|Electrolytes;Lactate|Nasogastric drainage;Gradual diet|Ileus > NG tube ~ Bowel injury > CT|Bowel sounds, flatus and fluid balance|Report vomiting or no wind
After omental patch repair of a perforated ulcer|m @w d5-8|Perforated duodenal ulcer|Laparotomy wound|H. pylori test;Lactate|IV PPI;H. pylori eradication|Leak > CT and drainage|Temperature and abdomen checks|Avoid NSAIDs and smoking; finish H. pylori treatment
After pyloromyotomy|i @p d1-2|Infant with projectile vomiting|Small wound|Electrolytes before surgery|Graded feeds|Mucosal perforation > review|Feeding tolerance charts|Some vomiting in the first day is expected
After Kasai portoenterostomy|i @p d7-14|Infant with biliary atresia|Wound|Bilirubin;LFT|Antibiotics against cholangitis;Fat-soluble vitamins|Cholangitis > IV antibiotics|Stool colour and temperature|Pale stools or fever need urgent review
After lateral internal sphincterotomy|a @w d1|Chronic anal fissure|Perianal wound|None|Stool softeners;Sitz baths|Incontinence of gas > review|Pain and bowel opening|Avoid straining; high-fibre diet
After percutaneous cholecystostomy|e @w d4-8|Frail patient with acute cholecystitis|Drain site|Drain output;LFT|Antibiotics;Drain care|Drain dislodgement > imaging|Drain output each shift|The drain stays until the gallbladder can be dealt with
After splenic artery embolisation|y @w d3-5|Splenic injury managed without surgery|Left upper quadrant tenderness|Haemoglobin;CT|Bed rest;Vaccinations if needed|Rebleeding > surgery|Haemoglobin and observations|Avoid contact sports for several weeks
After colonoscopic polypectomy|o @w d1|Large polyp removed|Soft abdomen|Haemoglobin|Hold anticoagulant as advised|Delayed bleeding > repeat colonoscopy ~ Perforation > CT|Observe for bleeding|Report bleeding or pain over the next two weeks
After implant-based breast reconstruction|m F @w d2-4|Mastectomy with an implant|Drains;Breast|Drain output|Drain care;Antibiotics|Implant infection > antibiotics|Drain output and wound checks|Support bra and avoid heavy lifting
After Sistrunk procedure for thyroglossal cyst|c @w d1-2|Midline neck cyst removed with hyoid|Neck wound|Histology|Analgesia|Haematoma > airway review|Airway and neck checks|Recurrence is rare after full excision
After submandibular gland excision|a @w d1|Stones or tumour in gland|Neck wound;Drain|Histology|Drain care|Marginal mandibular nerve palsy > review|Check smile symmetry|Lower lip weakness usually recovers
# Urology procedures — post-operative
@sys renal
@age o
@los 1-5
@nurse Catheter and urine output care;Wound care;Fluid balance;Pain control;Infection watch
@teach Fluids and catheter care;Report fever, clots or inability to pass urine
@pri Monitor urine output, bleeding and infection
@rx Paracetamol 1 g PO 6-hourly
After transurethral resection of bladder tumour|o @w d1-3|Bladder tumour resected|Catheter|Histology;Urine|Irrigation;Single chemotherapy instillation|Clot retention > bladder washout|Irrigation balance|Report heavy bleeding or retention
After holmium laser enucleation of the prostate|o M @w d1-2|Large prostate with retention|Catheter|Sodium|Catheter care;Trial without catheter|Incontinence > pelvic floor exercises|Urine colour and output|Short-term leakage often improves
After nephroureterectomy|o @w d4-7|Upper tract urothelial cancer|Wounds;Catheter|Creatinine;Histology|Bladder surveillance plan|Kidney injury > fluids|Urine output|Regular bladder checks are needed
After radical orchidectomy|y M @w d1|Testicular cancer removed|Groin wound|Tumour markers;CT|Analgesia;Oncology plan|Scrotal haematoma > support|Wound checks|Sperm banking and checking the other testicle
After penile prosthesis insertion|o M @w d1-2|Erectile dysfunction|Wound;Catheter|None|Antibiotics|Prosthesis infection > removal|Wound inspection|Report fever or swelling
After urethroplasty|a M @w d2-5|Urethral stricture repaired|Catheter|Urethrogram later|Catheter care|Stricture recurrence > follow-up|Catheter care|Keep the catheter until the scan
After artificial urinary sphincter insertion|o M @w d1-2|Incontinence after prostate surgery|Wound;Catheter|None|Device deactivated for 6 weeks|Erosion > device removal|Wound check|Learn to use the pump when activated
After suprapubic catheter insertion|a @w d1-2|Long-term bladder drainage|Catheter site|Urine output|Catheter care|Bowel injury > CT|Abdominal checks|Change catheter on schedule
After nephrostomy insertion|a @w d1-3|Obstructed infected kidney|Nephrostomy|Creatinine;Urine culture|Antibiotics;Tube care|Displacement > imaging|Nephrostomy output|Protect the tube from pulling
After shock wave lithotripsy|a @w d1|Kidney stone fragmented|Back bruising|KUB X-ray|Analgesia;Fluids|Steinstrasse > stenting|Watch for fever and pain|Drink plenty to pass fragments
After bladder augmentation|c @w d7-14|Neurogenic bladder enlarged with bowel|Catheters|Electrolytes;Urine|Bladder washouts|Mucus blockage > washouts ~ Rupture > urgent surgery|Catheter output and washouts|Self-catheterisation and washouts lifelong
After transperineal prostate biopsy|o M @w d1|Raised PSA biopsy|Perineum|Urine|Analgesia|Urinary retention > catheter ~ Sepsis > IV antibiotics|Voiding checks|Blood in urine or semen is expected for a few weeks
After bladder botulinum toxin injection|m @w d1|Overactive bladder|Normal|Post-void residual|Teach self-catheterisation|Retention > catheter|Bladder scan|Self-catheterisation may be needed for a while
After sacral neuromodulation|m F @w d1|Urinary retention or overactive bladder|Buttock wound|X-ray: lead position|Device programming|Lead migration > reprogramming|Wound check|Avoid MRI unless approved
# Gynaecology procedures — post-operative
@sys repro
@age m
@los 1-5
@nurse Vaginal loss and wound care;Pain control;Voiding checks;VTE prevention;Emotional support
@teach Rest and activity limits;Report heavy bleeding, fever or offensive discharge
@pri Monitor bleeding, voiding and pain
@rx Paracetamol 1 g PO 6-hourly
After vaginal hysterectomy|m F @w d1-3|Uterine prolapse|Vaginal pack;Catheter|Haemoglobin|Catheter removal;Analgesia|Vault haematoma > review|Vaginal loss and voiding|No heavy lifting or sex for 6 weeks
After radical hysterectomy|m F @w d4-7|Cervical cancer|Wounds;Catheter|Haemoglobin;Histology|Bladder retraining|Bladder dysfunction > self-catheterisation ~ Lymphoedema > compression|Post-void residuals|Report leg swelling
After laparoscopic ovarian cystectomy|y F @w d1|Dermoid cyst|Port sites|Histology|Analgesia|Bleeding > review|Observations|Shoulder tip pain is common
After laparoscopic salpingectomy for ectopic pregnancy|y F @w d1-2|Ruptured tubal ectopic|Port sites|hCG;Haemoglobin;Rhesus group|Anti-D if rhesus negative;Bereavement support|Persistent trophoblast > hCG follow-up|Emotional support|Offer early scan in future pregnancy
After hysteroscopic polypectomy|m F @w d1|Postmenopausal bleeding|Normal|Histology|Analgesia|Uterine perforation > review|Vaginal loss|Light bleeding is expected
After endometrial ablation|m F @w d1|Heavy periods|Normal|None|Analgesia;Contraception still needed|Haematometra > review|Pain checks|Pregnancy after ablation is dangerous; use contraception
After cervical cerclage|w F @m d1-2|Previous mid-trimester loss|Normal|Ultrasound: cervical length|Progesterone if advised|Preterm labour > review ~ Infection > antibiotics|Contractions and loss|Removal at 36–37 weeks
After vulvectomy|e F @w d5-10|Vulval cancer|Wound;Catheter|Histology|Wound care;Sitz baths|Wound breakdown > dressing|Wound and pain checks|Psychosexual support is available
After surgical termination of pregnancy|w F @w d1|First-trimester surgical termination|Normal|Rhesus group|Anti-D if rhesus negative;Contraception|Retained tissue > review ~ Infection > antibiotics|Bleeding and pain|Report heavy bleeding or fever
After laparoscopic tubal ligation|w F @w d1|Permanent contraception|Port sites|Pregnancy test before surgery|Analgesia|Ectopic in future > urgent review|Wound check|Permanent; ectopic pregnancy risk if it fails
After colposuspension|m F @w d2-3|Stress incontinence|Wound;Catheter|Post-void residual|Bladder retraining|Retention > catheter|Voiding checks|Avoid heavy lifting
`;
