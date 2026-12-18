// Adverse drug reactions as ward admissions (format in build.js).
export default `
# Adverse drug reactions — systemic and organ
@sys immune
@age o
@los 2-6
@nurse Stop or hold the suspected drug and document it as an allergy or intolerance;Observations for deterioration;Fluid balance;Report through the yellow-card style pharmacovigilance scheme;Medicines reconciliation
@teach Name of the drug that caused the reaction and to tell every prescriber and pharmacist;Wear an alert card or bracelet if serious
@pri Recognise the drug as the cause, stop it, treat the effect and record it so it does not happen again
@rx Paracetamol 1 g PO 6-hourly as needed
Fixed drug eruption|a @w d0-1|Same dusky patch returns each time she takes co-trimoxazole|Violaceous plaque on lip|Clinical|Stop the drug;Topical steroid|Bullous form > review
Acute generalised exanthematous pustulosis|o F @w d5-7|Hundreds of tiny pustules after starting an antibiotic|Pustules on red skin;Fever|Neutrophils: high;Biopsy: subcorneal pustules|Stop antibiotic;Topical steroid|Superinfection > review
Drug-induced angioedema (ACE inhibitor)|o @w d1-2|Swollen tongue and lips on ramipril for 3 years|Tongue swelling;No urticaria|Clinical;C1 inhibitor: normal|Airway assessment;Stop ACE inhibitor forever;Tranexamic acid or icatibant in severe cases|Airway obstruction > anaesthetics
Vancomycin infusion reaction|m @w d0-1|Flushing and itching during vancomycin infusion|Red face and neck|Clinical|Stop and restart infusion slower over 2 hours;Antihistamine|Hypotension > fluids
Isoniazid hepatitis|m @w d5-10|Nausea and jaundice on TB treatment|Jaundice|ALT: 12 times normal|Stop TB drugs;Reintroduce one at a time when LFTs settle|Liver failure > review
Lithium-induced hypothyroidism|m F @w d1-2|Tired and gaining weight on lithium|Slow reflexes|TSH: 18|Levothyroxine;Continue lithium if effective|Depression relapse > review
Drug-induced lupus (hydralazine)|o F @w d2-4|Joint pains and pleuritic pain on hydralazine|Pleural rub|Anti-histone antibodies: positive;dsDNA: negative|Stop hydralazine;NSAID|Pericarditis > echo
Drug-induced interstitial nephritis (omeprazole)|o @w d5-7|Rising creatinine weeks after starting omeprazole|Rash|Urine: white cells;Biopsy: interstitial nephritis|Stop PPI;Prednisolone|Chronic kidney disease > follow-up
Aminoglycoside ototoxicity|o @w d3-7|Unsteady and ringing in the ears after gentamicin|Positive head-impulse test|Audiogram: high-frequency loss|Stop gentamicin;Vestibular rehabilitation|Permanent hearing loss > hearing aids
Aminoglycoside nephrotoxicity|o @w d3-7|Creatinine rising on day 6 of gentamicin|Normal|Gentamicin trough: high;Creatinine: doubled|Stop gentamicin;Fluids;Alternative antibiotic|Dialysis rarely > review
Drug-induced QT prolongation with torsades|e F @i d2-4|Collapse on erythromycin and citalopram|Normal between episodes|ECG: QTc 590 ms with torsades|Magnesium sulfate 2 g IV;Stop QT drugs;Correct potassium|Recurrence > pacing
Statin myopathy|o @w d2-4|Aching legs on high-dose statin with clarithromycin|Tender muscles|CK: 6500|Stop statin and the interacting drug;Fluids|Rhabdomyolysis > kidney injury
Serotonin syndrome (tramadol with antidepressant)|m F @w d1-3|Agitation, sweating and twitching after tramadol added to sertraline|Clonus;Hyperreflexia;Dilated pupils|Clinical (Hunter criteria)|Stop serotonergic drugs;Benzodiazepine;Cyproheptadine|Hyperthermia > cooling
Antipsychotic-induced acute dystonia|t M @w d0-1|Neck twisted and eyes rolled up after metoclopramide|Oculogyric crisis|Clinical|Procyclidine 5 mg IV or IM|Recurrence > avoid drug
Clozapine-induced constipation (ileus)|y M @w d3-7|Distended abdomen, no bowel action for 6 days|Distended|X-ray: faecal loading|Laxatives;Review clozapine dose|Bowel perforation > surgery
Carbimazole agranulocytosis|m F @i d5-10|Sore throat and fever on carbimazole|Pharyngitis|Neutrophils: 0.1|Stop carbimazole;Neutropenic sepsis antibiotics|Septic shock > ICU
Warfarin-associated intracranial bleed|e @i d7-14|Sudden headache and weakness on warfarin|Hemiparesis|CT: intracerebral bleed;INR: 3.5|Prothrombin complex concentrate IV with vitamin K 10 mg IV|Expansion > neurosurgery
DOAC-associated GI bleed|e @w d3-7|Black stools on apixaban|Pale|Haemoglobin: 72|Hold apixaban;Transfusion;Endoscopy;Reversal agent if life-threatening|Rebleed > repeat endoscopy
Steroid-induced psychosis|m @w d3-7|Agitated and paranoid on prednisolone 60 mg|Agitated|Clinical|Reduce steroid;Short antipsychotic|Harm > observation
Opioid-induced constipation|e @w d2-3|No bowel action for 5 days on morphine|Distended|Clinical|Laxative (stimulant with softener);Methylnaltrexone if resistant|Faecal impaction > enema
Opioid-induced neurotoxicity|e @w d2-4|Twitching and hallucinations on high-dose morphine with kidney impairment|Myoclonus|Creatinine: raised|Reduce or rotate opioid;Fluids|Seizures > review
Drug-induced hyponatraemia (SSRI)|e F @w d3-5|Confused after starting citalopram|Euvolaemic|Sodium: 119;Urine osmolality: high|Stop SSRI;Fluid restriction|Seizure > hypertonic saline
Sulfonylurea hypoglycaemia in kidney failure|e @w d2-3|Recurrent low sugars on gliclazide|Sweaty|Glucose: 2.1|Glucose IV;Octreotide;Stop gliclazide|Rebound hypoglycaemia > 24h monitoring
Insulin prescribing error hypoglycaemia|e @w d1-2|Unresponsive after 10 times insulin dose given|Unresponsive|Glucose: 1.4|Glucose 20% IV;Incident report;Hourly glucose|Brain injury > review
Drug-induced pancreatitis (azathioprine)|y @w d5-7|Severe abdominal pain on azathioprine for Crohn disease|Epigastric tenderness|Lipase: 3 times normal|Stop azathioprine;Fluids|Recurrence > avoid drug
Thiopurine myelotoxicity (low TPMT)|y @w d7-10|Fever and mouth ulcers on azathioprine|Unwell|Neutrophils: 0.2;TPMT: low|Stop drug;Neutropenic care|Sepsis > antibiotics
Bisphosphonate-related osteonecrosis of the jaw|e F @w d1-3|Exposed jaw bone after tooth extraction;on zoledronic acid|Exposed bone|Clinical|Chlorhexidine mouthwash;Antibiotics;Maxillofacial care|Fracture > surgery
Atypical femoral fracture on bisphosphonate|e F @w d5-10|Thigh pain then fracture with minimal trauma|Shortened leg|X-ray: transverse subtrochanteric fracture|Intramedullary nail;Stop bisphosphonate|Other side > imaging
Fluoroquinolone Achilles tendon rupture|e @w d1-3|Snap in heel after ciprofloxacin and steroids|Palpable gap|Ultrasound: rupture|Boot or surgery;Stop fluoroquinolone|Re-rupture > review
Nitrofurantoin lung reaction|e F @w d3-5|Breathless and fever days into nitrofurantoin|Crackles|CXR: interstitial shadowing;Eosinophils: high|Stop nitrofurantoin|Chronic fibrosis > review
Trimethoprim-induced hyperkalaemia|e @w d2-3|High potassium on trimethoprim with ramipril|Normal|Potassium: 6.4|Stop trimethoprim;Treat hyperkalaemia|Arrhythmia > monitor
Linezolid serotonin syndrome and thrombocytopenia|m @w d3-5|Agitated with low platelets on linezolid and fluoxetine|Clonus|Platelets: 40|Stop linezolid;Supportive|Bleeding > review
Ethambutol optic neuropathy|m @w d1-3|Colours look washed out on TB treatment|Reduced red–green vision|Ishihara: errors|Stop ethambutol;Ophthalmology|Permanent vision loss > early detection
Ifosfamide encephalopathy|m @w d2-4|Confused and drowsy during ifosfamide|Drowsy|Clinical;Exclude other causes|Stop infusion;Methylene blue|Coma > ICU
Cytarabine syndrome|m @w d1-3|Fever, rash and conjunctivitis on cytarabine|Rash|Clinical|Steroid eye drops;Supportive|Cerebellar toxicity > check coordination
Capecitabine with warfarin interaction|o @w d2-4|INR 8 on capecitabine and warfarin|Bruising|INR: 8|Hold warfarin;Switch to LMWH|Bleeding > review
Drug-induced thrombocytopenia (quinine)|e F @w d3-5|Petechiae after quinine for cramps|Petechiae|Platelets: 6|Stop quinine forever;Platelets if bleeding|Bleeding > review
Drug-induced haemolysis in G6PD deficiency|y M @w d3-5|Dark urine after primaquine|Jaundice|Haemoglobin: 80;Blood film: bite cells|Stop drug;Transfusion if needed|Kidney injury > fluids
Drug-induced aplastic anaemia (chloramphenicol)|a @w d14-28|Bruising and fatigue after chloramphenicol|Pale|Pancytopenia;Marrow: hypocellular|Stop drug;Supportive;Specialist care|Infection > review
Propylthiouracil hepatotoxicity|w F @w d5-10|Jaundice on propylthiouracil|Jaundice|ALT: very high|Stop drug;Alternative antithyroid plan|Liver failure > transplant
Valproate hyperammonaemic encephalopathy|y @w d2-4|Drowsy and vomiting on valproate|Drowsy|Ammonia: 140;Valproate level: normal|Stop valproate;Levocarnitine|Coma > ICU
Phenytoin toxicity|o @w d2-4|Unsteady with double vision after dose increase|Nystagmus;Ataxia|Phenytoin level: 35 mg/L|Hold phenytoin;Recheck levels|Falls > safety
Vigabatrin visual field loss|y @w d1-2|Bumps into things on vigabatrin|Constricted fields|Perimetry: concentric loss|Review vigabatrin|Permanent > monitoring
Topiramate-induced angle-closure glaucoma|y F @w d1-2|Blurred vision and eye pain a week after topiramate|Shallow chambers|Pressure: 50 mmHg both eyes|Stop topiramate;Pressure-lowering drops|Vision loss > urgent
Hydroxychloroquine retinopathy|m F @w d1-2|Screening shows bull's-eye maculopathy|Reduced acuity|OCT: parafoveal thinning|Stop hydroxychloroquine|Progression > review
Minocycline-induced hyperpigmentation and lupus|t F @w d1-2|Blue skin patches and joint pain on minocycline for acne|Blue-grey pigment|ANA: positive|Stop minocycline|Autoimmune hepatitis > LFTs
Isotretinoin depression and hepatitis|t @w d1-3|Low mood on isotretinoin|Dry lips|ALT: raised|Stop isotretinoin;Mental health review|Suicide risk > safety plan
Ciclosporin nephrotoxicity and hypertension|m @w d2-4|Rising creatinine after transplant|BP 168/96|Ciclosporin level: high|Reduce dose;Control BP|Graft injury > biopsy
Tacrolimus neurotoxicity|m @w d2-4|Tremor and headache after transplant|Tremor|Tacrolimus level: 22|Reduce dose|PRES > MRI
Mycophenolate-induced diarrhoea|m @w d2-3|Diarrhoea after kidney transplant|Dry|Stool cultures: negative|Dose split or switch|Dehydration > fluids
Immune effector cell neurotoxicity syndrome|m @i d5-10|Confused with word-finding problems after CAR-T|Handwriting change|ICE score: falling|Dexamethasone IV;Seizure precautions|Cerebral oedema > ICU
Bevacizumab hypertension and proteinuria|m @w d1-3|BP rising on bevacizumab|BP 172/100|Urine protein: 3+|Antihypertensive;Hold drug if severe|Bowel perforation > review
Trastuzumab-related heart failure|m F @w d3-7|Breathless on trastuzumab|Raised JVP|Echo: EF fall from 62% to 40%|Hold trastuzumab;Heart failure treatment|Recovery > restart decision
EGFR inhibitor acneiform rash|m @w d1-2|Pustular rash on face on targeted therapy|Pustules|Clinical|Doxycycline;Topical steroid|Infection > review
Tyrosine kinase inhibitor hand–foot skin reaction|m @w d1-2|Painful thick calluses on feet on sorafenib|Hyperkeratosis|Clinical|Urea creams;Dose interruption|Infection > review
Rituximab infusion reaction|m @w d0-1|Rigors and wheeze 30 minutes into rituximab|Wheeze|Clinical|Stop infusion;Antihistamine, hydrocortisone;Restart slower|Anaphylaxis > adrenaline
Infliximab-associated TB reactivation|y @w d14-28|Fever and cough months after starting infliximab|Crackles|Sputum: AFB positive|TB treatment;Stop biologic|Disseminated TB > review
Hepatitis B reactivation on chemotherapy|m @w d7-14|Jaundice during rituximab|Jaundice|HBV DNA: high;ALT: high|Entecavir;Specialist hepatology|Liver failure > review
Intravenous iron hypersensitivity|m F @w d0-1|Flushing and chest tightness during IV iron|Flushing|Clinical|Stop infusion;Observe;Treat as anaphylaxis if severe|Hypophosphataemia later > check
Gadolinium allergy with previous reaction|a @w d0-1|Previous urticaria to MRI contrast|Normal|Clinical|Alternative imaging or premedication plan|Anaphylaxis > preparedness
Malignant hyperthermia under anaesthesia|y M @i d2-4|Rising end-tidal CO2 and rigidity during surgery|Temperature 40;Rigid|CK: very high;Potassium: high|Stop volatile anaesthetic;Dantrolene 2.5 mg/kg IV;Cooling|Hyperkalaemia > treat
Suxamethonium apnoea|a @i d0-1|Slow to breathe after short anaesthetic|Paralysed|Cholinesterase: low|Ventilate and sedate until recovery;Family testing|Awareness > sedation
Propofol infusion syndrome|y @i d5-10|Metabolic acidosis after days of high-dose propofol|Arrhythmia|Lactate: high;CK: high;Triglycerides: high|Stop propofol;Supportive|Cardiac arrest > ICU
Postoperative urinary retention from anticholinergics|e M @w d1-2|Cannot pass urine after surgery;on oxybutynin|Palpable bladder|Bladder scan: 900 mL|Catheter;Stop anticholinergic|Kidney injury > review
Anticholinergic delirium|e @w d2-4|Confused with dry hot skin on several anticholinergic drugs|Dilated pupils;Retention|Anticholinergic burden score: high|Stop culprits;Supportive|Falls > safety
Benzodiazepine-induced falls in older adult|e F @w d3-7|Recurrent falls on diazepam|Drowsy|Clinical|Gradual taper;Falls care|Fracture > review
Gabapentinoid respiratory depression|e @w d1-3|Drowsy and slow breathing on pregabalin with morphine|RR 8|ABG: CO2 high|Reduce or stop;Naloxone for opioid part|Arrest > monitoring
Hypermagnesaemia from laxative|e @w d2-3|Weak and drowsy using magnesium laxatives with kidney disease|Absent reflexes|Magnesium: 3.2 mmol/L|Stop magnesium;Calcium gluconate IV;Dialysis if severe|Cardiac arrest > monitor
Bowel cleansing-induced hyponatraemia|e F @w d1-2|Confused after colonoscopy preparation|Normal|Sodium: 120|Fluid restriction;Careful correction|Seizure > hypertonic saline
NSAID-induced acute kidney injury|e @w d3-5|Rising creatinine after ibuprofen for back pain|Dry|Creatinine: doubled|Stop NSAID;Fluids;Hold ACE inhibitor|Hyperkalaemia > treat
Calcium channel blocker ankle oedema|o @w d0-1|Swollen ankles after amlodipine increase|Pitting oedema|Clinical|Reduce dose or switch|Mistaken for heart failure > education
Beta-blocker induced bradycardia|e @w d1-3|Dizzy on bisoprolol with verapamil|HR 38|ECG: sinus bradycardia|Stop verapamil;Hold beta-blocker;Atropine if unstable|Heart block > pacing
Alpha-blocker first-dose hypotension|e M @w d0-1|Faint after first doxazosin dose|Postural drop|Clinical|Lie flat;Start at night|Falls > advice
Nitrate headache and hypotension|o @w d0-1|Headache after starting isosorbide mononitrate|BP 92/60|Clinical|Dose adjustment|Falls > review
Drug-induced gynaecomastia (spironolactone)|o M @w d0-1|Painful breasts on spironolactone|Breast tissue|Clinical|Switch to eplerenone|Cosmetic distress > reassure
Antibiotic-associated rash in glandular fever|t @w d0-1|Rash after amoxicillin for sore throat|Maculopapular rash|Monospot: positive|Stop amoxicillin;Reassure not true allergy|Mislabel > document correctly
Ototoxicity from loop diuretic infusion|o @w d1-3|Deaf after rapid furosemide infusion|Reduced hearing|Audiogram: loss|Slow infusion rates|Permanent loss > avoid
Delayed haemolytic transfusion reaction|m F @w d3-5|Jaundice a week after transfusion|Jaundice|DAT: positive;New alloantibody|Supportive;Antibody card|Future reactions > record antibodies
Febrile non-haemolytic transfusion reaction|o @w d0-1|Fever during platelet transfusion|Temperature 38.4|Clinical|Pause;Paracetamol;Exclude haemolysis|Missed sepsis > cultures
`;
