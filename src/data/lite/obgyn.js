// Obstetrics, gynaecology and sexual health: distinct conditions (format in build.js).
export default `
# Obstetrics — antenatal complications
@sys repro
@age w
@unit m
@los 2-5
@nurse Maternal observations on a maternity early warning chart;Fetal heart and movements (CTG when indicated);Fluid balance;VTE risk assessment;Emotional support and clear explanation
@teach Report reduced fetal movements, bleeding, fluid loss or severe headache straight away;Keep all antenatal appointments
@pri Stabilise the mother first, then assess fetal wellbeing
Hyperemesis gravidarum|w F|Vomiting many times a day at 9 weeks, cannot keep fluids down|Dehydrated;Weight loss|Urine ketones: 4+;Sodium: 131 mmol/L|Sodium chloride 0.9% with potassium chloride IV;Cyclizine 50 mg IV 8-hourly;Thiamine 100 mg PO three times daily;Enoxaparin 40 mg SC daily|Wernicke encephalopathy > confusion and ataxia > IV thiamine
Threatened miscarriage|w F d0-1|Light bleeding at 8 weeks|Closed cervical os|Ultrasound: live intrauterine pregnancy|Reassurance;Return if bleeding increases|Inevitable miscarriage > heavy bleeding, open os > review
Incomplete miscarriage with heavy bleeding|w F d1-2|Heavy bleeding and cramps at 10 weeks|Open os with products in the canal|Ultrasound: retained products|Remove products from the os with forceps (relieves cervical shock);Misoprostol 600 micrograms PO or surgical evacuation;Anti-D if Rh-negative|Cervical shock > bradycardia and hypotension > remove products from the os
Molar pregnancy|w F d1-3|Bleeding and severe vomiting at 11 weeks|Uterus large for dates|Ultrasound: snowstorm appearance;hCG: very high|Suction evacuation;hCG follow-up registration|Gestational trophoblastic neoplasia > hCG plateaus > chemotherapy
Cervical ectopic pregnancy|w F @i d3-6|Painless heavy bleeding at 7 weeks|Ballooned cervix|Ultrasound: gestational sac in the cervix|Methotrexate;Prepare for major haemorrhage|Massive haemorrhage > shock > embolisation, surgery
Pregnancy of unknown location|w F d0-1|Positive test with mild pain at 6 weeks|Mild tenderness|Ultrasound: no pregnancy seen;hCG: 900 IU/L|Repeat hCG at 48 hours|Ectopic rupture > shoulder tip pain and collapse > surgery
Antepartum haemorrhage from placenta praevia|w F d3-7|Painless bright red bleeding at 32 weeks|Soft non-tender uterus;High presenting part|Ultrasound: placenta covering the os|No vaginal examination;Dexamethasone 12 mg IM 2 doses 24 hours apart;Anti-D if Rh-negative;Crossmatch|Major haemorrhage > shock > caesarean section
Placental abruption|w F @i d3-7|Sudden constant abdominal pain with dark bleeding at 34 weeks|Woody hard tender uterus|CTG: fetal distress;Coagulation: falling fibrinogen|Resuscitate;Urgent delivery;Blood products for DIC|DIC > oozing > blood products
Vasa praevia|w F d3-7|Painless bleeding when the waters broke, baby heart rate dropped|Fetal bradycardia|Ultrasound with Doppler (antenatal): vessels over the os|Category 1 caesarean section|Fetal exsanguination > neonatal resuscitation with blood
Preterm prelabour rupture of membranes|w F d3-10|Gush of fluid at 30 weeks|Pooling of liquor on speculum|Speculum: amniotic fluid;Infection markers: normal|Erythromycin 250 mg PO four times daily for 10 days;Dexamethasone 12 mg IM 2 doses;Magnesium for neuroprotection if delivery under 30 weeks|Chorioamnionitis > fever, tender uterus > deliver, IV antibiotics
Preterm labour|w F d2-5|Regular painful tightenings at 29 weeks|Cervix 3 cm dilated|Fetal fibronectin: positive|Atosiban IV for tocolysis;Dexamethasone 12 mg IM 2 doses;Magnesium sulfate for neuroprotection|Delivery of preterm baby > neonatal team present
Chorioamnionitis|w F d3-6|Fever and offensive fluid at 38 weeks|Tender uterus;Fetal tachycardia|Maternal WCC: high;CTG: fetal tachycardia 180|Broad-spectrum IV antibiotics;Expedite delivery|Maternal sepsis > hypotension > sepsis bundle
Intrahepatic cholestasis of pregnancy|w F d1-3|Itching of the palms and soles at 34 weeks, worse at night|No rash|Bile acids: 48 µmol/L;ALT: raised|Ursodeoxycholic acid 500 mg PO twice daily;Plan delivery by bile acid level|Stillbirth risk > very high bile acids > earlier delivery
HELLP syndrome|w F @i d4-8|Upper abdominal pain and vomiting at 35 weeks|BP 160/105;RUQ tenderness|Platelets: 62 × 10⁹/L;ALT: 280 U/L;LDH: high|Magnesium sulfate 4 g IV over 15 minutes then 1 g/h;Labetalol for BP;Delivery|Liver rupture > collapse with abdominal pain > emergency surgery
Eclampsia|w F @i d4-8|Generalised seizure at 36 weeks|BP 170/112;Postictal|Urine protein: 3+|Magnesium sulfate 4 g IV over 5–15 minutes then 1 g/h for 24 hours;Left lateral position;Deliver once stable|Magnesium toxicity > loss of reflexes, RR 8 > stop infusion, calcium gluconate
Gestational hypertension|w F d1-3|BP 152/98 at 30 weeks, no protein|Mild oedema|Urine protein: negative|Labetalol 100 mg PO twice daily;Weekly BP and urine checks|Pre-eclampsia > proteinuria develops > admission
Pemphigoid gestationis|w F d2-4|Blisters around the umbilicus at 28 weeks|Tense blisters|Skin biopsy: linear C3 at the basement membrane|Potent topical steroids;Prednisolone if severe|Neonatal blisters > transient > reassure
Pyelonephritis in pregnancy|w F d3-5|Fever, loin pain and vomiting at 24 weeks|Tender loin|Urine culture: E. coli|Cefuroxime 1.5 g IV 8-hourly;IV fluids;Fetal monitoring|Preterm labour > tightenings > obstetric review
Pulmonary embolism in pregnancy|w F @i d3-6|Sudden breathlessness at 30 weeks|HR 118;SpO2 92%|CTPA or V/Q: pulmonary embolus|Enoxaparin by booking weight twice daily for the rest of pregnancy and 6 weeks after|Massive PE > collapse > thrombolysis, perimortem caesarean if arrest
Peripartum stroke|w F @i d10-21|Sudden weakness 5 days after delivery|Hemiparesis|MRI: infarct|Stroke pathway;Thrombectomy if eligible|Haemorrhagic transformation > drowsy > CT
Reduced fetal movements at term|w F d0-1|Baby moving less for 24 hours at 39 weeks|Normal maternal observations|CTG: reactive and normal|Reassurance after normal CTG;Plan delivery if recurrent|Stillbirth risk > recurrence > review
Intrauterine fetal death|w F d2-4|No fetal movements for 2 days at 37 weeks|No fetal heart heard|Ultrasound: no fetal heart activity|Mifepristone then misoprostol induction;Bereavement support;Investigations for cause|DIC if delayed > check coagulation
Fetal growth restriction|w F d2-5|Fundal height small at 32 weeks|Small for dates|Ultrasound: EFW under 3rd centile with abnormal umbilical Doppler|Dexamethasone;Plan timing of delivery by Doppler|Fetal distress > abnormal CTG > deliver
Rhesus isoimmunisation with fetal anaemia|w F d3-6|Raised antibodies at 26 weeks|Normal examination|Middle cerebral artery Doppler: raised peak velocity|Intrauterine transfusion at a fetal medicine centre|Hydrops fetalis > fetal oedema > delivery planning
Polyhydramnios|w F d2-4|Very large tense abdomen at 32 weeks|Tense uterus, fetal parts hard to feel|Ultrasound: amniotic fluid index 30 cm;Glucose tolerance test|Investigate cause;Amnioreduction if severe|Cord prolapse at rupture > deliver
Oligohydramnios|w F d2-4|Small fundal height at 36 weeks|Fetal parts easily felt|Ultrasound: deepest pool under 2 cm|Fetal assessment;Plan delivery|Cord compression > decelerations > deliver
Cord prolapse|w F d1-2|Waters broke and cord seen at the vulva|Cord visible|Fetal bradycardia on CTG|Knee-chest position;Fill the bladder or push the presenting part up;Category 1 caesarean|Fetal death > delay > rapid delivery
Uterine rupture|w F @i d4-8|Sudden severe pain in labour;previous caesarean|Loss of station;Fetal distress|CTG: prolonged bradycardia|Emergency laparotomy and delivery|Maternal haemorrhage > shock > blood products
Shoulder dystocia|w F d2-4|Head delivered but body does not follow|Turtle sign|Clinical diagnosis|Call for help;McRoberts position and suprapubic pressure;Internal manoeuvres|Brachial plexus injury in the baby > floppy arm > neonatal review
Breech presentation at term|w F d1-3|Baby lying bottom-first at 37 weeks|Head felt in the fundus|Ultrasound: frank breech|Offer external cephalic version;Planned caesarean if declined|Cord prolapse > deliver
Twin pregnancy with twin-to-twin transfusion|w F d3-6|Rapidly growing abdomen at 20 weeks;monochorionic twins|Tense uterus|Ultrasound: polyhydramnios in one sac, oligohydramnios in the other|Fetoscopic laser therapy|Fetal loss > counselling
Obstetric anal sphincter injury|w F d2-3|Third-degree tear after forceps delivery|Torn external anal sphincter|Clinical examination|Repair in theatre;Co-amoxiclav;Lactulose and laxatives|Faecal incontinence > follow-up clinic
Uterine inversion|w F @i d2-4|Mass at the vulva and collapse after delivery|No fundus palpable|Clinical diagnosis|Immediate manual replacement;Treat shock|Haemorrhage > blood products
Retained placenta|w F d1-2|Placenta not delivered an hour after birth|Bleeding|Clinical diagnosis|Manual removal in theatre;Antibiotic cover|PPH > heavy bleeding > uterotonics
Puerperal sepsis|w F d4-8|Fever and offensive lochia 4 days after caesarean|Tender uterus|Blood cultures: Group A Streptococcus|Piperacillin with tazobactam plus clindamycin IV|Septic shock > intensive care
Post-caesarean wound infection|w F d3-6|Red wound with discharge 7 days after caesarean|Wound erythema|Wound swab: Staphylococcus aureus|Flucloxacillin 1 g PO 6-hourly|Wound dehiscence > gaping wound > review
Breast abscess in a breastfeeding mother|w F d1-3|Hot painful breast lump 3 weeks postpartum|Fluctuant mass|Ultrasound: abscess|Needle aspiration;Flucloxacillin 500 mg PO 6-hourly;Continue breastfeeding or expressing|Recurrence > repeat aspiration
Postpartum preeclampsia|w F d2-4|Severe headache 4 days after delivery|BP 168/110|Urine protein: positive|Labetalol or nifedipine;Magnesium if severe|Eclampsia > seizure > magnesium
Postpartum psychosis|w F @w d14-28|Confused and hearing voices 1 week after delivery|Agitated|Clinical assessment;Organic screen normal|Admit to a mother-and-baby unit;Antipsychotic;Safeguarding|Risk to self or baby > urgent psychiatric care
Gestational diabetes on insulin|w F d1-3|High glucose despite diet at 30 weeks|Normal examination|OGTT: fasting 6.1 mmol/L|Insulin per glucose profile;Monitor fetal growth|Macrosomia > shoulder dystocia risk > plan delivery
Sickle cell crisis in pregnancy|w F d4-8|Severe bone pain at 28 weeks;sickle cell disease|Tender limbs|Haemoglobin: 70 g/L|Opioid analgesia;Oxygen if hypoxic;Enoxaparin;Fluids|Acute chest syndrome > breathless > exchange transfusion
Epilepsy in pregnancy with breakthrough seizure|w F d2-4|Seizure at 24 weeks;stopped valproate|Postictal|Antiseizure drug level: low|Lamotrigine optimised;Folic acid 5 mg PO daily|Status epilepticus > benzodiazepine
Cardiac disease in pregnancy (mitral stenosis)|w F d4-8|Breathless at 26 weeks|Mid-diastolic murmur|Echocardiogram: severe mitral stenosis|Bisoprolol;Diuretic;Plan delivery with cardiology|Pulmonary oedema > breathless > diuretic

# Gynaecology
@unit w
@los 1-3
@nurse Pain assessment;Pad count for bleeding;Observations;Pregnancy test for every woman of childbearing age;Emotional support
@teach Report heavy bleeding, fever or worsening pain;Attend cervical screening when invited
@pri Exclude pregnancy, control bleeding and pain
Ovarian torsion|y F d2-4|Sudden severe one-sided pelvic pain with vomiting|Tender adnexa|Ultrasound: enlarged ovary with whirlpool sign|Emergency laparoscopy and detorsion|Ovarian loss > necrotic ovary > oophorectomy
Ruptured ovarian cyst with haemoperitoneum|y F @w d2-4|Sudden pelvic pain after intercourse|Peritonism;Pale|Ultrasound: free fluid;Haemoglobin: falling|Analgesia;Laparoscopy if unstable|Shock > BP 85 > theatre
Tubo-ovarian abscess|y F d5-10|Pelvic pain and fever|Adnexal mass|Ultrasound: complex adnexal collection|IV antibiotics;Drainage if large|Rupture > peritonitis > surgery
Endometriosis|y F d1-2|Painful periods, painful intercourse and difficulty conceiving|Tender uterosacral ligaments|Laparoscopy: endometriotic deposits|Analgesia;Hormonal suppression;Laparoscopic excision|Ruptured endometrioma > acute pain > surgery
Adenomyosis|m F d1-2|Heavy painful periods|Bulky tender uterus|MRI: thickened junctional zone|Levonorgestrel intrauterine system;Hysterectomy if completed family|Anaemia > tired > iron
Uterine fibroids with menorrhagia|m F d1-3|Heavy periods with clots and fullness|Enlarged irregular uterus|Ultrasound: multiple fibroids;Haemoglobin: 84 g/L|Tranexamic acid 1 g PO three times daily during periods;Iron;Myomectomy or hysterectomy|Red degeneration in pregnancy > pain > analgesia
Acute heavy menstrual bleeding|t F d1-2|Soaking pads every hour since her first period|Pale|Haemoglobin: 72 g/L;Screen for von Willebrand disease|Tranexamic acid;Norethisterone 5 mg PO three times daily|Haemodynamic instability > transfusion
Postmenopausal bleeding (endometrial cancer)|o F d2-4|Bleeding 5 years after the menopause|Normal cervix|Ultrasound: endometrium 12 mm;Biopsy: endometrioid adenocarcinoma|Total hysterectomy and bilateral salpingo-oophorectomy|Lymphoedema after node removal > leg swelling
Cervical cancer|m F d3-6|Bleeding after intercourse|Friable cervical mass|Biopsy: squamous cell carcinoma|Chemoradiotherapy or radical hysterectomy by stage|Ureteric obstruction > rising creatinine > nephrostomy
Vulval cancer|o F d5-10|Itchy vulval lump that bleeds|Ulcerated lesion|Biopsy: squamous cell carcinoma|Wide local excision with node assessment|Wound breakdown > review
Lichen sclerosus|o F d0-1|Itchy white vulval skin|Porcelain-white plaques|Clinical diagnosis|Clobetasol propionate 0.05% ointment TOP daily for 4 weeks then taper|Squamous cell carcinoma > new lump > biopsy
Bartholin abscess|y F d0-1|Painful swelling at the vaginal opening|Fluctuant labial swelling|Clinical diagnosis|Word catheter or marsupialisation|Recurrence > repeat procedure
Ovarian hyperstimulation syndrome|y F @w d3-7|Bloated and breathless after IVF egg collection|Ascites|Ultrasound: enlarged ovaries;Haematocrit: high|IV fluids carefully;Enoxaparin;Paracentesis|Thrombosis > swollen leg > anticoagulate
Pelvic organ prolapse|o F d1-3|Dragging feeling and a lump in the vagina|Uterine descent to the introitus|Clinical examination|Pelvic floor physiotherapy;Pessary or surgery|Urinary retention > catheter
Stress urinary incontinence|m F d1-2|Leaks urine on coughing and sneezing|Leak on cough test|Urodynamics: stress incontinence|Pelvic floor muscle training for 3 months;Surgery if needed|Recurrence > review
Overactive bladder|o F d1-2|Urgency and leaks on the way to the toilet|Normal examination|Bladder diary: frequent small voids|Bladder training;Mirabegron 50 mg PO daily|Anticholinergic confusion > avoid in elderly
Asherman syndrome|y F d1-2|No periods after a D&C for miscarriage|Normal examination|Hysteroscopy: intrauterine adhesions|Hysteroscopic adhesiolysis|Infertility > review
Premature ovarian insufficiency|y F d0-1|No periods for 6 months at 32|Hot flushes|FSH: high on two tests|Hormone replacement until natural menopause age|Osteoporosis > fracture > bone protection
Menopause with severe vasomotor symptoms|m F d0-1|Hot flushes and night sweats ruining sleep|Normal examination|Clinical diagnosis|Hormone replacement therapy with progestogen if uterus present|Venous thromboembolism > leg swelling > review
Mature cystic teratoma (dermoid)|y F d1-3|Pelvic fullness|Adnexal mass|Ultrasound: cyst with fat and calcification|Laparoscopic cystectomy|Torsion > acute pain > surgery
Epithelial ovarian cancer (early)|o F d3-6|Bloating and needing to pass urine often|Pelvic mass|CA-125: 380 U/mL;CT: complex ovarian mass|Staging laparotomy|Recurrence > rising CA-125 > chemotherapy
Granulosa cell tumour|o F d3-6|Postmenopausal bleeding and breast tenderness|Pelvic mass|Inhibin: high|Surgery|Endometrial hyperplasia > biopsy
Female genital mutilation with urinary problems|y F d1-3|Slow painful urination and painful periods|Type 3 FGM|Clinical examination|De-infibulation by a specialist;Safeguarding and mandatory reporting rules|Recurrent infection > review
Sexual assault (acute forensic care)|y F @e d0-1|Disclosed rape 12 hours ago|Distressed|Forensic examination by a specialist centre with consent|Emergency contraception;HIV post-exposure prophylaxis;STI prophylaxis;Psychological support|Post-traumatic stress > nightmares > referral
Retained tampon with offensive discharge|y F d0-1|Smelly discharge for a week|Foreign body seen|Speculum examination|Remove the tampon;Watch for toxic shock|Toxic shock > fever, rash > urgent care

# Sexual health
@unit w
@los 0-1
@nurse Confidential history and partner notification support;Test for other infections;Safer sex advice
@teach Use condoms;Avoid sex until treatment is finished and partners are treated
@pri Treat the infection, test for others and notify partners
Uncomplicated gonorrhoea|y M d0-1|Painful urination and pus from the penis|Purulent discharge|NAAT and culture: Neisseria gonorrhoeae|Ceftriaxone 1 g IM single dose;Test of cure;Partner notification|Disseminated infection > joint pain and rash > IV ceftriaxone
Genital herpes (primary)|y F d1-3|Painful blisters and unable to pass urine|Multiple genital ulcers|Swab PCR: HSV-2|Aciclovir 400 mg PO three times daily for 5 days;Catheter if retention|Aseptic meningitis > headache > review
Trichomoniasis|y F d0-1|Frothy yellow-green discharge and itch|Strawberry cervix|NAAT: Trichomonas vaginalis|Metronidazole 400 mg PO twice daily for 7 days;Treat partners|Reinfection > partners untreated
Lymphogranuloma venereum|y M d1-3|Rectal pain, bleeding and discharge|Proctitis|NAAT: Chlamydia L2 serovar|Doxycycline 100 mg PO twice daily for 21 days|Stricture > rectal narrowing > surgery
Chancroid|y M d0-1|Painful ragged genital ulcer and a tender groin lump|Painful ulcer;Bubo|Culture: Haemophilus ducreyi|Azithromycin 1 g PO single dose|Bubo rupture > aspiration
Genital warts|y d0-1|Painless lumps on the genitals|Papillomatous lesions|Clinical diagnosis|Podophyllotoxin or cryotherapy;HPV vaccination advice|Recurrence > repeat treatment
Vulvovaginal candidiasis (recurrent)|y F d0-1|Itchy white discharge 5 times this year|Vulval erythema|Swab: Candida albicans|Fluconazole 150 mg PO every 72 hours for 3 doses then weekly for 6 months;Check for diabetes|Treatment resistance > culture
HIV post-exposure prophylaxis after needlestick|y F @e d0-1|Needlestick from a patient with HIV|Puncture wound|Source viral load and baseline tests|Encourage bleeding and wash with soap and water;Start post-exposure prophylaxis within 72 hours (ideally 1 hour);Report to occupational health|Side effects > nausea > support adherence
Pre-exposure prophylaxis start|y M d0-1|Wants HIV prevention|Normal examination|HIV test: negative;Kidney function: normal|Emtricitabine with tenofovir disoproxil PO daily;3-monthly testing|Seroconversion > test regularly
Contraceptive implant complication|y F d0-1|Arm tingling after implant insertion|Deep implant|Ultrasound: implant near the nerve|Removal by a specialist|Nerve injury > persistent numbness > review
Emergency contraception|y F d0-1|Unprotected sex 3 days ago|Normal examination|Pregnancy test: negative|Copper intrauterine device (most effective) or ulipristal 30 mg PO|Ectopic pregnancy if method fails > pain > review
`;
