// Immunology, allergy, transplant, sexual health and further poisonings (format in build.js).
export default `
# Immunology and allergy — further diagnoses
@sys immune
@age y
@los 2-6
@nurse Observations and infection watch;Allergy status clearly recorded;Medicines and infusion monitoring;Hand hygiene and protective isolation if needed;Education and written plan
@teach Allergy or infection action plan;When to seek help
@pri Confirm the diagnosis, prevent reactions and infections
@rx Cetirizine 10 mg PO daily
Good syndrome (thymoma with immunodeficiency)|o @w d5-10|Recurrent infections with thymoma|Normal|B cells: absent;CT: thymoma|Immunoglobulin replacement|Opportunistic infection > review
Chronic mucocutaneous candidiasis|c @p d3-5|Persistent thrush of mouth and nails|Candida|Genetic testing|Antifungals|Autoimmunity > review
Leucocyte adhesion deficiency|i @p d7-14|Delayed cord separation with infections without pus|Ulcers|WCC: very high;CD18: absent|Stem cell transplant|Sepsis > review
Mast cell activation syndrome|y F @w d1-3|Episodes of flushing, diarrhoea and faintness|Normal|Tryptase rise during attack|H1 and H2 blockers|Anaphylaxis > plan
Chlorhexidine anaphylaxis|m M @i d1-2|Collapse after urinary catheter insertion|Hypotension|Tryptase: high;Chlorhexidine IgE|Adrenaline;Allergy label|Recurrence > alert
Periodic fever (PFAPA)|k @p d1-2|Monthly fevers with mouth ulcers and sore throat|Tonsillitis|Bloods: normal between attacks|Single-dose prednisolone|Recurrence > tonsillectomy
Hyper-IgD syndrome (mevalonate kinase deficiency)|k @p d3-5|Fevers with swollen neck nodes from infancy|Nodes|Urine mevalonic acid: high|NSAID;Anakinra|Amyloidosis > review
# Transplant medicine — further diagnoses
@sys renal
@age m
@los 3-7
@nurse Observations and infection watch;Immunosuppressant levels and timing;Fluid balance and graft function;Hand hygiene and protective isolation if needed;Medicine adherence teaching
@teach Never miss immunosuppressants;Infection and rejection warning signs
@pri Protect the graft and prevent infection
@rx Tacrolimus 4 mg PO 12-hourly
Delayed graft function|m @w d7-14|No urine after deceased-donor transplant|Fluid overloaded|Ultrasound: perfused graft|Dialysis;Watch|Rejection > biopsy
Antibody-mediated kidney rejection|m F @w d7-14|Creatinine rising with donor-specific antibodies|Normal|Biopsy: C4d positive|Plasma exchange;IVIG|Graft loss > review
Calcineurin inhibitor toxicity|m @w d3-5|Tremor and rising creatinine on tacrolimus|Tremor|Tacrolimus level: 18|Reduce dose|Kidney damage > review
Heart transplant acute rejection|m M @i d7-14|Tired and breathless months after heart transplant|Gallop|Endomyocardial biopsy: rejection|Pulsed steroids|Heart failure > review
Cardiac allograft vasculopathy|m M @w d3-5|Breathless years after heart transplant|Normal|Angiography: diffuse narrowing|Statin;Sirolimus|Sudden death > review
Pancreas transplant graft thrombosis|m @i d5-10|High glucose and pain day 2 after pancreas transplant|Tender graft|Doppler: no flow|Thrombectomy or removal|Graft loss > urgent
Hepatic artery thrombosis after liver transplant|m @i d7-14|Rising LFTs after liver transplant|Unwell|Doppler: no arterial flow|Revascularisation;Retransplant|Biliary necrosis > urgent
Small-for-size syndrome after living liver donation|m @i d7-14|Jaundice and ascites after partial liver graft|Ascites|Bilirubin: rising|Portal flow modulation|Graft failure > review
Donor after living kidney donation|m F @w d2-4|Recovery after giving a kidney|Wound|Creatinine: mildly raised|Analgesia;Long-term follow-up|Hypertension > yearly check
Nocardia infection after transplant|m @w d14-28|Lung nodule and brain abscess|Focal signs|Culture: Nocardia|Co-trimoxazole|Death > review
Epstein–Barr viraemia after transplant|c @p d3-5|Rising EBV load after transplant|Nodes|EBV PCR: rising|Reduce immunosuppression|PTLD > scan
# Sexual health — further diagnoses
@sys infect
@age y
@los 0-2
@nurse Confidential sexual history;Partner notification;Testing for other infections;Safer sex advice;Follow-up for test of cure
@teach Partner notification and treatment;Condom use and no sex until treated
@pri Treat the infection, prevent spread and protect partners
@rx Doxycycline 100 mg PO 12-hourly
Primary syphilis (chancre)|y M @w d0-1|Painless genital ulcer|Indurated ulcer|Dark-ground microscopy;Treponemal antibody: positive|Benzathine penicillin IM|Jarisch–Herxheimer > warn
Latent syphilis|y @w d0-1|Positive antenatal syphilis screen|Normal|RPR: 1:16|Benzathine penicillin weekly for 3 doses|Progression > follow-up
Ocular syphilis|y M @w d10-14|Blurred vision with rash|Uveitis|Treponemal antibody: positive|IV benzylpenicillin 14 days|Blindness > urgent
Mycoplasma genitalium urethritis|y M @w d0-1|Persistent urethritis after doxycycline|Discharge|NAAT: M. genitalium|Doxycycline then moxifloxacin|Resistance > test of cure
Disseminated gonococcal infection|y F @w d5-7|Fever, pustules and painful joints|Tenosynovitis|Culture: Neisseria gonorrhoeae|Ceftriaxone IV|Endocarditis > review
Gonococcal pharyngitis|y @w d0-1|Positive throat swab on screening|Normal|NAAT: positive|Ceftriaxone IM|Spread > partner notification
Granuloma inguinale (donovanosis)|y M @w d1-3|Beefy red painless ulcer|Granulating ulcer|Tissue smear: Donovan bodies|Azithromycin|Scarring > review
Shigella sexually acquired|y M @w d2-4|Bloody diarrhoea in a man who has sex with men|Fever|Stool culture: Shigella|Antibiotics by sensitivity|Spread > advice
Anogenital herpes recurrent frequent|y F @w d0-1|Six outbreaks a year|Ulcers|PCR: HSV-2|Suppressive aciclovir|Neonatal risk in pregnancy > plan
Molluscum contagiosum (genital adult)|y @w d0-1|Pearly genital papules|Umbilicated papules|Clinical;HIV test|Cryotherapy|HIV > test
Pubic lice|y @w d0-1|Itchy pubic area|Lice and nits|Clinical|Permethrin;Treat partner|Eyelash infestation > review
# Further poisonings and envenomations
@sys neuro
@age y
@unit icu
@los 1-4
@nurse ABCDE with cardiac monitoring;GCS and pupils;Glucose and temperature;Poisons information advice followed;Mental health review after intentional overdose
@teach Safe storage of medicines and chemicals;Where to get help
@pri Support vital functions, give the antidote and limit absorption
@rx Activated charcoal 50 g PO once
Sodium nitrite poisoning|y @i d1-2|Blue and breathless after drinking a powder|Cyanosis|Methaemoglobin: 70%|Methylthioninium chloride|Death > urgent
Dinitrophenol poisoning|y @i d1-3|Hot and sweating after diet pills|Hyperthermia|CK: high|Active cooling|Cardiac arrest > urgent
Sulfonylurea overdose|m @i d2-3|Recurrent hypoglycaemia after gliclazide overdose|Drowsy|Glucose: 1.8|Glucose;Octreotide|Brain injury > monitor
Bupropion overdose|t F @i d1-3|Seizures after overdose|Tachycardia|ECG: wide QRS|Benzodiazepines;Sodium bicarbonate|Cardiac arrest > monitor
Olanzapine overdose|y M @i d1-2|Fluctuating drowsiness and agitation|Miosis|ECG|Supportive|Aspiration > airway
Trazodone overdose with priapism|m M @i d1-2|Painful erection after overdose|Priapism|ECG|Aspiration of corpora|Erectile dysfunction > urgent
Clozapine overdose|y M @i d2-4|Drowsy with hypersalivation|Tachycardia|ECG|Supportive|Seizures > benzodiazepine
Hydroxychloroquine overdose|y F @i d2-4|Collapse with low potassium|Hypotension|Potassium: 2.5;Wide QRS|Diazepam;Adrenaline|Death > urgent
Acetylcysteine anaphylactoid reaction|y F @w d0-1|Flushing and wheeze during paracetamol treatment|Urticaria|Clinical|Pause infusion;Antihistamine;Restart|Delay in treatment > restart
Magic mushroom (psilocybin) intoxication|y M @w d0-1|Frightening hallucinations|Dilated pupils|Clinical|Reassure;Benzodiazepine|Injury > supervision
Hyoscine patch toxicity in an older adult|e @w d1-2|Confused after travel-sickness patches|Dry and flushed|Clinical|Remove patch|Falls > review
Puff adder bite|y M @w d5-10|Massive swelling after snake bite|Blistering|Clotting: normal|Antivenom;Elevation|Necrosis > surgery
Saw-scaled viper bite|y M @w d5-10|Bleeding gums after snake bite|Bleeding|20-minute whole blood clotting test: unclotted|Antivenom|Kidney injury > review
Sea snake bite|y M @i d3-7|Muscle pain and dark urine after bite while fishing|Weakness|CK: very high|Antivenom;Dialysis|Kidney failure > review
Funnel-web spider bite|y M @i d1-3|Sweating and tingling mouth after spider bite|Fasciculations|Clinical|Antivenom|Pulmonary oedema > urgent
Recluse spider bite|y @w d3-7|Expanding necrotic ulcer after bite|Necrotic centre|Clinical|Wound care|Haemolysis > bloods
Portuguese man-of-war sting|y @w d0-1|Linear painful welts at the beach|Welts|Clinical|Hot water immersion|Anaphylaxis > rare
Lionfish sting|y @w d0-1|Severe hand pain after aquarium cleaning|Swollen|Clinical|Hot water immersion|Infection > review
Cone snail sting|y @i d1-2|Paralysis after picking up a shell|Weakness|Clinical|Ventilatory support|Respiratory failure > urgent
Caterpillar dermatitis|c @p d0-1|Itchy rash after touching a hairy caterpillar|Wheals|Clinical|Antihistamine|Eye injury > review
Fire ant stings|c @p d0-1|Multiple pustules after stepping on a nest|Pustules|Clinical|Antihistamine|Anaphylaxis > adrenaline
`;
