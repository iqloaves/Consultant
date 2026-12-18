// Post-operative ward patients after specific operations (format in build.js).
export default `
# Surgery — post-operative general and upper GI
@sys gi
@age m
@los 2-6
@nurse Post-operative observations to the early-warning schedule;Pain score and analgesia plan;Wound and drain care;Fluid balance and early oral intake;Early mobilisation and VTE prophylaxis
@teach Wound care and when stitches or clips come out;Signs of infection, leak or clot to report
@pri Safe recovery: pain control, early warning of bleeding, leak, infection and clot
@rx Paracetamol 1 g IV 6-hourly;Enoxaparin 40 mg SC daily
Day 1 after laparoscopic cholecystectomy|m F @w d1-2|Shoulder-tip pain after keyhole gallbladder removal|Port sites clean|Bilirubin: normal|Paracetamol 1 g PO 6-hourly;Mobilise;Diet as tolerated|Bile leak > rising pain > ultrasound ~ Retained stone > jaundice > MRCP
Day 2 after open right hemicolectomy|o @w d5-8|Recovering after bowel cancer surgery|Midline wound clean;Bowel sounds quiet|Haemoglobin: 108|Enhanced recovery: early diet, mobilise;Epidural or PCA|Anastomotic leak > day 5 fever, tachycardia > CT ~ Ileus > vomiting > NG tube
Day 3 after anterior resection with defunctioning ileostomy|o M @w d5-8|New ileostomy after rectal cancer surgery|Stoma pink and spouted|Stoma output: 1.6 L/day|Stoma nurse teaching;Loperamide;Oral rehydration solution|High-output stoma > dehydration > fluids ~ Pelvic collection > fever > CT
Day 1 after Hartmann procedure|e @w d7-12|Emergency colostomy for perforated diverticulitis|Colostomy healthy;Wound packed|Lactate: falling|IV antibiotics;Stoma care;Wound care|Stoma necrosis > dusky stoma > surgeon ~ Wound dehiscence > review
After abdominoperineal resection|o M @w d7-12|Permanent colostomy and perineal wound|Perineal wound|Clinical|Perineal wound care;Stoma education;Catheter care|Perineal wound breakdown > dressings
After total colectomy for ulcerative colitis|y @w d7-10|Emergency colectomy for steroid-resistant colitis|Ileostomy|Clinical|Stoma care;Steroid taper|Rectal stump leak > pelvic pain
After Whipple pancreaticoduodenectomy|m @w d10-14|Surgery for pancreatic head cancer|Drains in place|Drain amylase: day 3 checked|Nutrition (jejunal feeding);Drain care;Glucose monitoring|Pancreatic fistula > high drain amylase ~ Delayed gastric emptying > vomiting ~ Post-pancreatectomy haemorrhage > blood in drain > IR
After distal pancreatectomy with splenectomy|m @w d5-8|Surgery for pancreatic tail tumour|Drain|Platelets: rising|Post-splenectomy vaccines;Antibiotic prophylaxis|Pancreatic leak ~ Overwhelming post-splenectomy infection > education
After oesophagectomy (Ivor Lewis)|o M @i d10-14|Surgery for oesophageal cancer|Chest drain;Jejunostomy|CXR: expanded lung|Nil by mouth;Jejunal feeding;Physiotherapy;Sit upright|Anastomotic leak > fever, chest drain fluid > CT with contrast ~ Chylothorax > milky drain
After total gastrectomy|o @w d7-10|Surgery for stomach cancer|Wound clean|Clinical|Small frequent meals;Vitamin B12 injections lifelong|Duodenal stump leak > pain ~ Dumping syndrome > food advice
After laparoscopic Roux-en-Y gastric bypass|y F @w d2-3|Weight-loss surgery|Port sites|Clinical|Liquid diet stages;Lifelong vitamins;VTE prophylaxis extended|Leak > tachycardia > CT ~ Internal hernia later > pain
After sleeve gastrectomy|y F @w d2-3|Weight-loss surgery|Port sites|Clinical|Liquid diet stages;PPI|Staple line leak > tachycardia > CT
After laparoscopic Nissen fundoplication|m @w d1-2|Reflux surgery|Port sites|Clinical|Soft diet for weeks|Dysphagia > diet ~ Gas bloat > advice
After Heller myotomy|y @w d1-2|Surgery for achalasia|Port sites|Contrast swallow: no leak|Soft diet|Perforation > chest pain
After liver resection|m @w d5-8|Surgery for colorectal liver metastases|Drain|Bilirubin and INR: watched|Fluid restriction early;LFTs daily|Post-hepatectomy liver failure > rising INR ~ Bile leak > drain bile
After laparoscopic appendicectomy for perforated appendix|t @w d3-5|Perforated appendix removed|Port sites|CRP: falling|IV antibiotics then oral|Pelvic abscess > fever day 5 > CT
After inguinal hernia repair (day case)|o M @w d0-1|Elective mesh repair|Wound clean|Clinical|Analgesia;Avoid heavy lifting 6 weeks|Urinary retention > bladder scan ~ Haematoma > review
After emergency laparotomy for small bowel resection|e @i d7-12|Strangulated hernia with bowel removed|Midline wound|Lactate: normalised|Fluids;NG decompression;Early nutrition|Short bowel > review ~ Anastomotic leak > CT
After repair of perforated duodenal ulcer|m M @w d5-8|Omental patch repair|Wound|Helicobacter: positive|PPI IV;Helicobacter eradication|Leak > peritonitis
After splenectomy for trauma|y M @w d5-7|Ruptured spleen removed|Wound|Platelets: 800|Vaccinations;Penicillin prophylaxis;Aspirin if very high platelets|OPSI > education
After open abdominal wall reconstruction|m @w d5-8|Large incisional hernia repair|Binder;Drains|Clinical|Binder;Drain care|Seroma > aspiration
After adrenalectomy for phaeochromocytoma|m @i d2-4|Laparoscopic adrenal removal|Port sites|Glucose: watch for low;BP: watch for low|Fluids;Glucose monitoring|Hypotension > fluids ~ Hypoglycaemia > glucose
After parathyroidectomy|m F @w d1-2|Surgery for primary hyperparathyroidism|Neck wound|Calcium: day-1 check|Calcium monitoring|Hungry bone syndrome > tingling > calcium IV
After total thyroidectomy|m F @w d1-3|Thyroid removed for goitre|Neck wound|Calcium: 1.9 mmol/L|Calcium supplements;Levothyroxine;Voice check|Neck haematoma > stridor > open wound at bedside ~ Hypocalcaemia > tingling > calcium gluconate IV
After hemithyroidectomy|m F @w d1-2|Thyroid lobe removed for nodule|Neck wound|Clinical|Analgesia;Voice check|Recurrent laryngeal nerve palsy > hoarse voice > ENT
After mastectomy with axillary clearance|m F @w d1-3|Breast cancer surgery|Drains|Clinical|Drain care;Arm exercises|Seroma ~ Lymphoedema > arm care
After breast reconstruction with free flap|m F @w d4-6|Flap reconstruction after mastectomy|Warm pink flap|Hourly flap observations|Keep warm;Avoid pressure;Fluids|Flap failure > pale or congested flap > theatre

# Surgery — post-operative vascular, urology and thoracic
@sys cardio
@age o
@los 3-7
@nurse Post-operative observations;Limb or flap perfusion checks;Wound and drain care;Fluid balance and catheter care;VTE prophylaxis and mobility
@teach Wound care;Signs of bleeding, clot or infection
@pri Protect perfusion, spot bleeding early and get the patient moving
@rx Paracetamol 1 g IV 6-hourly;Enoxaparin 40 mg SC daily
After open abdominal aortic aneurysm repair|o M @i d7-10|Elective open AAA repair|Laparotomy wound;Foot pulses present|Creatinine: watched|ICU care;Fluids;Epidural|Mesenteric ischaemia > bloody stool ~ Kidney injury > urine output
After endovascular aneurysm repair|o M @w d1-3|EVAR through groin|Groin wounds|CT at 1 month|Mobilise;Groin checks|Endoleak > surveillance ~ Groin haematoma > pressure
After femoral–popliteal bypass|o M @w d5-7|Bypass for critical limb ischaemia|Warm foot;Graft pulse palpable|Doppler: graft patent|Hourly foot checks;Antiplatelet and statin|Graft occlusion > cold foot > theatre
After below-knee amputation|o M @w d10-21|Amputation for diabetic gangrene|Stump wound|Clinical|Stump care;Phantom pain management;Physiotherapy|Stump infection > review ~ Contracture > positioning
After carotid endarterectomy|o @w d1-2|Surgery for symptomatic carotid stenosis|Neck wound|Neuro checks hourly|BP control;Neuro observations|Stroke > urgent review ~ Neck haematoma > airway
After varicose vein ablation|m F @w d0-1|Day-case endovenous ablation|Bruising|Clinical|Compression stocking;Walk daily|DVT > swelling
After arteriovenous fistula formation|m @w d0-1|Fistula for dialysis|Thrill present|Clinical|Check thrill daily;No BP on that arm|Steal syndrome > cold hand
After transurethral resection of the prostate|o M @w d2-3|TURP for enlarged prostate|Three-way catheter|Haemoglobin: stable;Sodium: checked|Bladder irrigation;Catheter care|Clot retention > bladder washout ~ TURP syndrome > confusion, low sodium
After radical prostatectomy|o M @w d1-3|Robotic prostatectomy for cancer|Port sites;Catheter|Clinical|Catheter for 7-10 days;Pelvic floor exercises|Anastomotic leak ~ Incontinence > pelvic floor
After radical cystectomy with ileal conduit|o M @w d10-14|Bladder removed for cancer|Urostomy with stents|Clinical|Urostomy care;Nutrition|Urine leak ~ Ileus > NG
After nephrectomy|o @w d3-5|Kidney removed for cancer|Wound|Creatinine: watched|Fluids;Mobilise|Bleeding > drop in Hb
After percutaneous nephrolithotomy|m @w d2-3|Large kidney stone removed through the back|Nephrostomy|Clinical|Nephrostomy care|Bleeding > haematuria ~ Sepsis > fever
After ureteroscopy with stent|m @w d0-1|Stone removed;stent left in|Normal|Clinical|Stent removal date;Analgesia|Stent symptoms > reassure ~ Urosepsis > fever
After kidney transplant|m @w d7-10|New kidney from deceased donor|Graft site;Urine output|Creatinine: falling;Tacrolimus level|Immunosuppression;Fluid balance hourly|Delayed graft function > dialysis ~ Rejection > rising creatinine
After circumcision in an adult|a M @w d0-1|Circumcision for phimosis|Dressing|Clinical|Analgesia;Hygiene|Bleeding > pressure
After orchidopexy|c M @p d0-1|Undescended testis repair|Scrotal wound|Clinical|Analgesia|Retraction > follow-up
After video-assisted lobectomy|o @w d3-5|Keyhole lung cancer surgery|Chest drain swinging|CXR: lung expanded|Physiotherapy;Drain care;Analgesia|Air leak > drain bubbling ~ Atrial fibrillation > ECG
After pneumonectomy|o M @i d7-10|Whole lung removed for cancer|Wound|CXR: fluid filling space|Fluid restriction;Positioning;Physiotherapy|Bronchopleural fistula > coughing fluid ~ Post-pneumonectomy oedema > hypoxia
After pleurodesis for recurrent pneumothorax|y M @w d3-5|VATS pleurectomy|Chest drains|CXR: expanded|Analgesia;Drain care|Recurrence > review
After coronary artery bypass grafting|o M @w d5-7|Triple bypass|Sternal wound;Leg vein wound|ECG: sinus rhythm|Cardiac rehab;Sternal precautions|Post-op AF > rate control ~ Sternal wound infection > review
After aortic valve replacement|o @w d5-7|Mechanical valve for aortic stenosis|Click of valve|INR: rising|Warfarin with target INR;Endocarditis prevention|Heart block > pacing
After mitral valve repair|m @w d5-7|Repair of prolapsing mitral valve|Wound|Echo: good repair|Anticoagulation for 3 months|Pericardial effusion > echo
After transcatheter aortic valve implantation|e @w d1-3|Valve placed through the groin|Groin site|ECG: new LBBB|Mobilise;Antiplatelet|Complete heart block > pacing
After pacemaker insertion|e @w d0-1|Dual-chamber pacemaker for heart block|Wound dry|CXR: no pneumothorax|Arm movement limits;Device card|Pocket haematoma ~ Lead displacement > pacing check
After ICD implantation|m @w d0-1|Defibrillator for ventricular tachycardia|Wound|Device check|Driving advice;Shock plan|Inappropriate shocks > clinic
After coronary angioplasty via radial artery|m @w d0-1|Stent for stable angina|Radial band|Radial pulse|Dual antiplatelet therapy;Band removal schedule|Radial artery occlusion > check pulse

# Surgery — post-operative gynaecology, orthopaedics and neurosurgery
@sys msk
@age m
@los 2-5
@nurse Post-operative observations;Pain and nausea control;Neurovascular or neurological checks;Wound care;Early mobilisation and VTE prophylaxis
@teach Activity limits and return to work;Signs of complications to report
@pri Recovery with safe pain control and early detection of complications
@rx Paracetamol 1 g PO 6-hourly;Enoxaparin 40 mg SC daily
After total abdominal hysterectomy|m F @w d2-4|Hysterectomy for fibroids|Wound|Haemoglobin: 105|Catheter out day 1;Mobilise|Ureteric injury > flank pain ~ Vault haematoma > fever
After laparoscopic hysterectomy|m F @w d1-2|Keyhole hysterectomy|Port sites|Clinical|Mobilise;No heavy lifting|Bowel injury > worsening pain day 2
After vaginal prolapse repair|o F @w d1-3|Pelvic floor repair|Vaginal pack|Bladder scan after catheter removal|Remove pack;Voiding trial|Urinary retention > catheter
After ovarian cancer debulking surgery|o F @i d7-10|Radical surgery for ovarian cancer|Long midline wound|Albumin: low|Nutrition;Drain care|Bowel leak ~ Lymphocyst > review
After evacuation of retained products|w F @w d0-1|Surgical management of miscarriage|Light bleeding|Clinical|Anti-D if rhesus negative;Support|Infection > fever ~ Perforation > pain
After caesarean section with wound infection|w F @m d3-5|Red discharging wound day 6 after caesarean|Wound erythema|Wound swab: Staphylococcus aureus|Flucloxacillin;Wound care|Wound dehiscence > review
After total hip replacement|o @w d2-4|Elective hip replacement for arthritis|Wound clean;Leg lengths equal|Haemoglobin: 102|Physiotherapy;Hip precautions;Extended VTE prophylaxis|Dislocation > shortened leg ~ Periprosthetic infection > review
After total knee replacement|o @w d2-4|Elective knee replacement|Wound|Clinical|Knee bending exercises;Cryotherapy|Stiffness > manipulation ~ DVT > calf swelling
After shoulder replacement|o @w d1-3|Shoulder arthroplasty|Sling|Clinical|Sling;Physiotherapy|Nerve injury > check
After anterior cruciate ligament reconstruction|y M @w d0-1|Day-case ACL reconstruction|Brace|Clinical|Brace;Rehabilitation programme|Graft failure > review
After lumbar discectomy|m @w d1-2|Surgery for sciatica|Wound|Neuro checks|Mobilise;Avoid bending early|CSF leak > headache ~ Cauda equina > urgent
After lumbar spinal fusion|m @w d3-5|Fusion for spondylolisthesis|Wound|Neuro checks|Log-roll early;Mobilise with brace|Screw misplacement > new weakness
After anterior cervical discectomy and fusion|m @w d1-2|Neck surgery for myelopathy|Neck wound|Swallow check|Collar as advised|Neck haematoma > airway ~ Dysphagia > SALT
After craniotomy for meningioma|m F @w d4-6|Elective tumour removal|Wound|Neuro observations hourly|Dexamethasone taper;Antiseizure medicine|Post-op haematoma > drop in GCS > CT ~ Seizure > treat
After burr hole drainage of chronic subdural|e M @w d3-5|Drainage of chronic subdural haematoma|Drain|Neuro observations|Lie flat with drain;Restart antithrombotics per plan|Recurrence > CT
After ventriculoperitoneal shunt insertion|e @w d2-4|Shunt for normal pressure hydrocephalus|Wounds|Neuro observations|Gait review|Shunt blockage > headache ~ Infection > fever
After external ventricular drain insertion|m @i d7-14|EVD for hydrocephalus after bleed|Drain level set|Hourly CSF output|Keep drain at prescribed height;Clamp before moving|Infection > CSF cloudy ~ Over-drainage > headache
After carpal tunnel release|m F @w d0-1|Day-case release|Bandage|Clinical|Elevate;Finger exercises|Wound infection > review
After Dupuytren fasciectomy|o M @w d0-1|Finger contracture release|Splint|Clinical|Night splint;Hand therapy|Digital nerve injury > numbness
After bunion correction|m F @w d0-1|Hallux valgus surgery|Heel-weight-bearing shoe|Clinical|Elevation;Special shoe|Infection > review
After amputation of toe for osteomyelitis|o M @w d5-7|Diabetic toe amputation|Open wound|Bone margin culture|Antibiotics;Offloading;Diabetes control|Wound breakdown > review
After open reduction and internal fixation of ankle|y @w d1-3|Ankle fracture fixed with plate|Backslab|X-ray: good position|Elevation;Non-weight-bearing as advised|Compartment syndrome > severe pain
After intramedullary nail of tibia|y M @w d2-4|Tibial shaft fracture nailed|Wounds|X-ray: aligned|Weight-bear as tolerated|Compartment syndrome > severe pain > fasciotomy
After external fixator for open fracture|y M @w d7-14|Open tibial fracture stabilised|Pin sites|Clinical|Pin-site care;IV antibiotics|Pin-site infection > review
After spinal fixation for thoracolumbar fracture|y @w d5-10|Fall from height with spinal fracture|Wound|Neuro checks|Log-roll;Brace;Mobilise|Neurological deterioration > urgent MRI

# Surgery — post-operative ENT, eye, plastics and dental
@sys skin
@age a
@los 1-3
@nurse Post-operative observations;Airway and bleeding watch;Pain control;Wound or flap care;Oral intake
@teach Signs of bleeding or infection;Activity and wound care advice
@pri Safe recovery with an eye on airway and bleeding
@rx Paracetamol 1 g PO 6-hourly
After adult tonsillectomy|y @w d1-2|Tonsils removed for recurrent tonsillitis|Tonsil beds with slough|Clinical|Regular analgesia;Normal diet|Secondary haemorrhage day 5-10 > bleeding > return
After septorhinoplasty|y @w d0-1|Nasal surgery|Splint|Clinical|Avoid blowing nose|Septal haematoma > blocked nose
After functional endoscopic sinus surgery|m @w d0-1|Sinus surgery for polyps|Nasal packs|Clinical|Saline rinses;Steroid spray|Orbital injury > eye swelling ~ CSF leak > clear drip
After tracheostomy formation|o @i d7-14|Tracheostomy for prolonged ventilation|Stoma|Clinical|Humidification;Suction;Spare tubes at bedside|Tube displacement > airway emergency ~ Blocked tube > change inner tube
After total laryngectomy|o M @w d10-14|Voice box removed for cancer|Neck stoma|Clinical|Stoma care;Communication aids;Speech valve later|Pharyngocutaneous fistula > leak
After parotidectomy|m @w d1-2|Parotid tumour removed|Drain|Facial nerve check|Drain care|Facial weakness ~ Frey syndrome later > sweating
After neck dissection|o M @w d5-7|Neck nodes removed for cancer|Drains|Clinical|Shoulder exercises|Chyle leak > milky drain ~ Haematoma > airway
After mastoidectomy|m @w d1-2|Surgery for cholesteatoma|Head bandage|Facial nerve check|Keep ear dry|Vertigo ~ Facial palsy > review
After cochlear implant|c @p d1|Implant for profound deafness|Wound|Facial nerve check|Activation in weeks|Meningitis > vaccinate
After cataract surgery|e @w d0-1|Phacoemulsification with lens implant|Clear cornea|Visual acuity|Steroid and antibiotic drops 4 weeks|Endophthalmitis > painful red eye > urgent
After trabeculectomy|o @w d0-1|Glaucoma drainage surgery|Bleb|Pressure: low|Steroid drops|Bleb leak ~ Hypotony > review
After vitrectomy for retinal detachment|m @w d0-1|Retinal surgery with gas|Posturing|Clinical|Face-down posturing;No flying with gas|Raised pressure > pain
After corneal transplant|m @w d0-1|Keratoplasty|Sutures|Clinical|Steroid drops long term|Graft rejection > red eye
After squint surgery|c @p d0-1|Strabismus surgery|Red eye|Clinical|Drops|Over-correction > review
After skin graft for burn|a @w d5-7|Split-skin graft to arm|Graft dressing|Graft inspection day 5|Immobilise;Donor site care|Graft loss > haematoma or infection
After excision of melanoma with wide margins|m @w d0-1|Wide local excision with graft|Graft|Histology|Wound care;Follow-up plan|Graft failure > review
After cleft lip repair|i @p d1-3|Cleft lip repair in a baby|Lip sutures|Clinical|Arm splints;Feeding plan|Wound breakdown > review
After cleft palate repair|i @p d2-4|Palate repair|Palate sutures|Airway observation|Soft diet;Speech follow-up|Airway obstruction > monitoring ~ Fistula > review
After surgical removal of wisdom teeth|y @w d0-1|Lower third molars removed|Swelling|Clinical|Salt-water mouthwash;Analgesia|Dry socket > pain day 3 ~ Lingual nerve injury > numb tongue
After mandibular fracture fixation|y M @w d1-3|Jaw fracture plated|Occlusion checked|X-ray: aligned|Soft diet;Chlorhexidine mouthwash|Infection > review
After orbital floor repair|y M @w d1-2|Blowout fracture repaired|Eye movements checked|Visual acuity hourly|No nose-blowing|Retrobulbar haemorrhage > painful proptosis > urgent decompression
`;
