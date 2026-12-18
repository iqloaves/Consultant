// Further procedure care plans: pregnancy, gynaecology, breast, endocrine, urology, ENT and eye (format in build.js).
export default `
# Pregnancy and birth procedures — after care
@sys repro
@age w
@los 1-4
@nurse Maternal observations;Fetal heart or baby wellbeing checks;Vaginal loss and uterine tone;Pain control;Emotional support
@teach Warning signs: bleeding, pain, fluid loss or reduced movements;Contraception and recovery
@pri Monitor mother and baby for bleeding, infection and distress
@rx Paracetamol 1 g PO 6-hourly
After amniocentesis|w F @m d1|Needle sample of amniotic fluid for genetic testing|Puncture site|Fetal heart check;Rhesus group|Anti-D if rhesus negative;Rest|Miscarriage > review ~ Amniotic fluid leak > review|Fetal heart and loss checks|Report fluid leak, bleeding or fever
After chorionic villus sampling|w F @m d1|Placental sample for genetic testing at 11–14 weeks|Puncture site|Fetal heart;Rhesus group|Anti-D if rhesus negative|Miscarriage > review|Bleeding checks|Light spotting can happen; heavy bleeding needs review
After fetal blood transfusion in utero|w F @m d1-2|Fetal anaemia from red cell antibodies|Puncture site|Fetal middle cerebral artery Doppler|Steroids if preterm risk;Monitoring|Fetal bradycardia > emergency delivery|CTG monitoring|Repeat transfusions may be needed
After fetoscopic laser for twin-to-twin transfusion|w F @m d2-3|Twins with unequal blood sharing|Port site|Ultrasound: fluid levels|Tocolysis as advised|Preterm labour > steroids ~ Membrane rupture > review|Contractions and loss checks|Weekly scans follow
After forceps delivery|w F @m d2-3|Assisted birth with forceps|Perineal repair|Haemoglobin|Analgesia;Bladder care|Urinary retention > catheter ~ Perineal haematoma > review|Voiding and perineal checks|Pelvic floor exercises aid recovery
After caesarean hysterectomy|w F @i d5-10|Uncontrolled bleeding at caesarean|Laparotomy;Drains|Haemoglobin;Clotting|Blood products;Thromboprophylaxis|Ureteric injury > imaging|Urine output and bleeding checks|Bereavement-style support for loss of fertility
After uterine compression suture for haemorrhage|w F @m d3-5|Postpartum haemorrhage controlled with a brace suture|Laparotomy|Haemoglobin|Uterotonics;Iron|Rebleeding > review|Uterine tone and loss checks|Future pregnancies are possible
After internal iliac artery ligation|w F @i d3-6|Severe pelvic bleeding at delivery|Laparotomy|Haemoglobin|Blood products|Buttock claudication > review|Leg and buttock checks|Most recover fully
After evacuation of a vulval haematoma|w F @m d2-3|Painful swelling after birth|Vulval wound|Haemoglobin|Analgesia;Catheter|Recollection > review|Swelling checks|Report increasing pain
After repair of a fourth-degree tear|w F @m d2-3|Tear involving the rectal lining|Perineal repair|None|Laxatives;Antibiotics;Physiotherapy|Anal incontinence > specialist clinic|Wound and continence checks|Pelvic floor physiotherapy and follow-up clinic
After surgical management of miscarriage|w F @w d1|Incomplete miscarriage|Normal|Rhesus group;Histology|Anti-D if indicated|Infection > antibiotics ~ Uterine perforation > review|Bleeding checks|Bereavement support is available
After medical management of ectopic with methotrexate|w F @w d1|Unruptured tubal ectopic|Mild tenderness|hCG days 4 and 7|Methotrexate 50 mg/m2 IM;Avoid folic acid and alcohol|Rupture > surgery|Pain checks|Avoid pregnancy for 3 months; report severe pain
After hysteroscopic septum resection|w F @w d1|Uterine septum with recurrent miscarriage|Normal|None|Analgesia|Perforation > review|Bleeding checks|Fertility often improves
After large loop excision with positive margins|w F @w d1|Precancerous cervix not fully removed|Normal|Histology|Follow-up colposcopy|Recurrence > repeat excision|Bleeding checks|Attend follow-up smear tests
After cone biopsy of the cervix|w F @w d1|Larger cervical excision|Pack|Histology|Analgesia|Secondary bleeding > review ~ Cervical stenosis > review|Bleeding checks|Preterm birth risk in future pregnancy is discussed
After radical trachelectomy|w F @w d4-6|Early cervical cancer with fertility sparing|Wounds;Catheter|Histology|Cerclage in pregnancy|Stenosis > dilatation|Voiding checks|Future pregnancies need specialist care
After ovarian drilling|w F @w d1|Polycystic ovary syndrome with anovulation|Port sites|None|Analgesia|Adhesions > review|Wound checks|Ovulation may restart
After oophorectomy for torsion|w F @w d1-2|Twisted ovary not salvageable|Port sites|Histology|Analgesia|Infection > antibiotics|Pain checks|One ovary keeps fertility
After detorsion of an ovary|t F @w d1-2|Twisted ovary untwisted and saved|Port sites|Ultrasound|Analgesia|Retorsion > review|Pain checks|Sudden pain again needs urgent review
After pelvic floor repair with mesh removal|m F @w d2-4|Mesh complications removed|Vaginal pack|None|Analgesia|Incontinence > review|Voiding checks|Specialist follow-up continues
After sacrospinous fixation|o F @w d2-3|Vault prolapse|Pack;Catheter|None|Catheter removal|Buttock pain > analgesia|Voiding checks|Avoid heavy lifting
After vaginoplasty|y F @w d5-10|Vaginal agenesis|Mould|None|Dilator programme|Stenosis > dilators|Wound checks|Regular dilator use keeps it open

# Breast and endocrine procedures — after care
@sys endo
@age m
@los 1-3
@nurse Wound and drain care;Pain control;Calcium or hormone checks where relevant;Arm movement;Emotional support
@teach Wound care and exercises;Report swelling, fever or tingling
@pri Watch for bleeding, infection and hormone problems
@rx Paracetamol 1 g PO 6-hourly
After microdochectomy|m F @w d1|Single-duct nipple discharge|Wound|Histology|Analgesia|Haematoma > review|Wound checks|Report persistent discharge
After fibroadenoma excision|y F @w d1|Enlarging breast lump|Wound|Histology|Support bra|Haematoma > review|Wound checks|Benign; no further treatment usually needed
After gynaecomastia surgery|t M @w d1|Persistent male breast tissue|Wound;Compression|Histology|Compression vest|Haematoma > drainage|Wound checks|Wear the compression vest as advised
After axillary node sampling|m F @w d1|Breast cancer staging|Axillary wound|Histology|Arm exercises|Seroma > aspiration ~ Lymphoedema > clinic|Wound and arm checks|Avoid cuts and injections in that arm
After thyroid fine-needle aspiration|m @w d1|Thyroid nodule sampled|Neck site|Cytology|Pressure|Haematoma > review|Neck checks|Report swelling or breathing difficulty
After completion thyroidectomy|m @w d1-2|Thyroid cancer after lobectomy|Neck wound|Calcium;PTH|Levothyroxine;Calcium if low|Hypocalcaemia > calcium|Calcium and voice checks|Tingling lips or fingers means low calcium
After pituitary radiosurgery|m @w d1|Residual pituitary tumour treated|Normal|Pituitary hormones yearly|Hormone replacement as needed|Hypopituitarism > replacement|Vision checks|Hormone checks are lifelong
After inferior petrosal sinus sampling|m @w d1|Cushing source testing|Groin sites|ACTH gradient|Bed rest|Brainstem injury > neuro review|Neuro and groin checks|Report numbness or weakness
After adrenal vein sampling|m @w d1|Primary aldosteronism lateralisation|Groin site|Aldosterone ratio|Bed rest|Adrenal haemorrhage > imaging|Pain and BP checks|Results guide surgery
After parathyroid autotransplant|m @w d1-2|Parathyroid tissue placed in forearm|Arm wound|Calcium;PTH|Calcium supplements|Hypocalcaemia > calcium|Calcium checks|Avoid BP cuffs on that arm

# Urology procedures — after care
@sys renal
@age o
@los 1-4
@nurse Catheter and urine output care;Wound care;Fluid balance;Pain control;Infection watch
@teach Fluids and catheter care;Report fever, clots or inability to pass urine
@pri Monitor urine output, bleeding and infection
@rx Paracetamol 1 g PO 6-hourly
After testicular sperm extraction|y M @w d1|Azoospermia|Scrotal wound|Histology|Scrotal support|Haematoma > review|Wound checks|Sperm may be frozen for IVF
After frenuloplasty|y M @w d1|Short frenulum with tearing|Wound|None|Analgesia|Bleeding > pressure|Wound checks|Avoid sex for 4 weeks
After scrotal exploration|t M @w d1|Suspected torsion explored|Scrotal wound|None|Analgesia|Infection > antibiotics|Wound checks|Both testes fixed to prevent future torsion
After urethral meatotomy|c M @w d1|Narrow urethral opening|Normal|None|Ointment|Restenosis > review|Voiding checks|Apply ointment to prevent narrowing
After cystolitholapaxy|o M @w d1|Bladder stones crushed|Catheter|Stone analysis|Fluids|Bleeding > washout|Urine checks|Treat the cause of retention
After bladder neck incision|m M @w d1|Bladder neck obstruction|Catheter|None|Catheter removal|Retrograde ejaculation > counselling|Voiding checks|Dry ejaculation is common
After prostatic urethral lift|o M @w d1|Enlarged prostate|Normal|None|Analgesia|Retention > catheter|Voiding checks|Sexual function is preserved
After prostate artery embolisation|o M @w d1|Enlarged prostate|Groin site|None|Analgesia|Non-target embolisation > review|Voiding checks|Symptoms improve over weeks
After brachytherapy for prostate cancer|o M @w d1|Seed implants|Perineum|None|Alpha-blocker|Retention > catheter|Voiding checks|Avoid close contact with pregnant women and children for 2 months
After cryotherapy of the kidney|o @w d1|Small kidney tumour frozen|Puncture site|Haemoglobin|Analgesia|Bleeding > embolisation|Urine checks|Follow-up scans check success
After renal angioembolisation|a @w d1-2|Bleeding kidney embolised|Groin site|Haemoglobin;Creatinine|Bed rest|Post-embolisation syndrome > analgesia|Urine and BP checks|Fever and pain for a few days is common
After nephrolithotomy (open)|m @w d4-7|Staghorn stone removed by open surgery|Flank wound;Drain|Stone analysis|Analgesia;Fluids|Urine leak > drain|Drain checks|Prevent stones with fluids and diet
After ureteric stent removal|a @w d1|Stent removed after stone treatment|Normal|None|Analgesia|Renal colic > review|Pain checks|Pain can occur for a day
After retrograde pyelogram|a @w d1|Imaging of the upper tract via cystoscopy|Normal|None|Fluids|Sepsis > antibiotics|Temperature checks|Report fever
After ileal conduit stoma revision|o @w d4-6|Stoma stenosis or hernia|Stoma|Creatinine|Stoma care|Leak > review|Stoma checks|Stoma nurse support
After neobladder formation|o M @w d10-14|Bladder cancer with new bladder from bowel|Catheters|Electrolytes|Washouts;Bladder training|Acidosis > bicarbonate ~ Mucus retention > washouts|Catheter output checks|Timed voiding and night alarms
After continent urinary diversion (Mitrofanoff)|c @w d7-14|Neurogenic bladder with abdominal channel|Catheters|Electrolytes|Catheterisation teaching|Stomal stenosis > dilatation|Channel checks|Catheterise on schedule
After live kidney donation|a @w d3-5|Healthy donor nephrectomy|Port sites|Creatinine|Analgesia|Hernia > review|Urine output|Yearly kidney checks for life

# Ear, nose, throat, mouth and eye — after care
@sys neuro
@age a
@los 1-3
@nurse Airway and bleeding watch;Pain control;Wound and pack care;Swallow and voice checks;Discharge teaching
@teach Activity limits after the procedure;Report bleeding, fever or vision change
@pri Protect the airway and detect bleeding or infection
@rx Paracetamol 1 g PO 6-hourly
After bone-anchored hearing aid|c @w d1|Conductive hearing loss|Abutment site|None|Site care|Skin overgrowth > review|Site checks|Clean the abutment daily
After stapes revision|a @w d1|Failed stapedectomy|Ear pack|Hearing test later|No nose blowing|Dead ear > urgent review|Vertigo checks|Report sudden hearing loss
After ossiculoplasty|a @w d1|Hearing bones reconstructed|Ear pack|Hearing test|Keep ear dry|Prosthesis extrusion > review|Ear checks|Avoid flying until cleared
After myringoplasty|c @w d1|Eardrum hole repaired|Ear pack|Hearing test|Keep ear dry|Graft failure > review|Ear checks|No swimming until healed
After ear canal exostosis removal|a M @w d1|Surfer's ear|Ear pack|None|Keep ear dry|Canal stenosis > review|Ear checks|Use earplugs when surfing
After pinnaplasty|c @w d1|Prominent ears|Head bandage|None|Headband at night|Haematoma > urgent drainage|Pain checks|Severe pain needs review
After excision of a branchial fistula|c @w d1|Draining neck opening|Neck wound|Histology|Analgesia|Infection > antibiotics|Wound checks|Recurrence is rare
After laryngeal framework surgery|a @w d1-2|Vocal cord palsy|Neck wound|Laryngoscopy|Voice rest|Airway swelling > steroids|Breathing checks|Voice improves over weeks
After laryngectomy voice prosthesis change|o @w d1|Leaking voice valve|Stoma|None|Valve care|Aspiration of valve > bronchoscopy|Stoma checks|Clean the valve daily
After pharyngolaryngectomy with free jejunal flap|o @i d10-21|Hypopharyngeal cancer|Neck wound;Flap|Flap monitoring|Feeding tube;Stoma care|Flap failure > theatre|Hourly flap checks|Speech and swallowing therapy
After hemiglossectomy|o @w d5-10|Tongue cancer|Mouth wound|Histology|Feeding tube;Mouth care|Airway swelling > tracheostomy care|Airway checks|Speech therapy helps
After maxillectomy|o @w d5-10|Upper jaw tumour|Obturator|Histology|Obturator care|Nasal regurgitation > adjust|Wound checks|The obturator helps eating and speech
After mandibulectomy with fibula flap|o @i d7-14|Jaw cancer reconstructed with leg bone|Flap;Leg wound|Flap checks|Tracheostomy care;Feeding tube|Flap failure > theatre|Hourly flap checks|Rehabilitation includes walking
After pharyngoplasty for velopharyngeal insufficiency|c @w d2-3|Nasal speech|Mouth wound|None|Soft diet|Sleep apnoea > monitoring|Overnight oximetry|Snoring may occur
After tracheostomy decannulation|a @w d1-2|Tube removed after recovery|Stoma dressing|Oximetry|Occlusive dressing|Respiratory distress > review|Breathing checks|Press on the dressing to speak and cough
After airway reconstruction (laryngotracheal)|c @i d7-14|Subglottic stenosis repaired|Stent or tube|Bronchoscopy|Sedation;Ventilation|Airway obstruction > emergency plan|Airway checks|Close follow-up with scopes
After balloon dilatation of subglottic stenosis|a @w d1|Narrowed airway dilated|Normal|None|Steroids|Recurrence > repeat|Stridor checks|Report noisy breathing
After sinus surgery with orbital complication|a @w d2-4|Orbital bleeding after sinus surgery|Proptosis|CT|Lateral canthotomy;Steroids|Vision loss > urgent review|Hourly vision checks|Report vision change immediately
After frontal sinus obliteration|a @w d2-4|Frontal sinus disease|Scalp wound|CT|Antibiotics|Mucocele > review|Wound checks|Long-term follow-up
After probing of the tear duct|i @p d1|Blocked tear duct|Normal|None|Antibiotic drops|Recurrence > repeat|Eye checks|Watering should settle
After lens dislocation surgery|a @w d1|Dislocated lens|Eye shield|Eye pressure|Drops|Retinal detachment > review|Vision checks|Report flashes or floaters
After corneal cross-linking|t @w d1|Keratoconus|Bandage lens|None|Antibiotic drops;Analgesia|Infection > review|Pain checks|Do not rub your eyes
After laser refractive surgery|y @w d1|Short-sightedness corrected|Normal|None|Drops|Infection > review|Vision checks|Avoid rubbing eyes
After eyelid tumour excision with reconstruction|o @w d1-2|Basal cell carcinoma of the eyelid|Lid wound|Histology|Antibiotic ointment|Lid malposition > review|Wound checks|Sun protection
After entropion repair|e @w d1|Inturned eyelid|Lid wound|None|Ointment|Overcorrection > review|Eye checks|Irritation should ease
After evisceration of the eye|o @w d1-2|Painful blind eye|Pad|None|Analgesia;Prosthesis later|Infection > antibiotics|Socket checks|An artificial eye is fitted later
After scleral buckle|a @w d1|Retinal detachment|Eye shield|None|Drops|Double vision > review|Vision checks|Avoid heavy activity
After pneumatic retinopexy|a @w d1|Retinal detachment with gas|Eye|None|Head positioning|Pressure rise > review|Posture checks|No flying with gas in the eye
After laser for diabetic retinopathy|m @w d1|Proliferative retinopathy|Normal|None|Glucose control|Vision dip > review|Vision checks|Blood sugar control protects sight
After YAG laser iridotomy|m @w d1|Narrow angles|Normal|Eye pressure|Steroid drops|Pressure spike > review|Pressure checks|Glare may happen
After selective laser trabeculoplasty|o @w d1|Open-angle glaucoma|Normal|Eye pressure|Continue drops|Pressure spike > review|Pressure checks|Effect builds over weeks
After squint surgery in an adult|a @w d1|Adult strabismus|Red eye|None|Drops|Double vision > review|Vision checks|Double vision often settles
`;
