// Further poisonings: plants, fungi, chemicals, gases and recreational substances (format in build.js).
export default `
# Toxicology — plants, fungi and foods
@sys neuro
@age a
@los 1-4
@nurse ABCDE with cardiac monitoring;GCS, pupils, glucose and temperature;Specialist poisons advice followed;Fluid balance;Mental health review if intentional
@teach Safe storage and identification of plants and chemicals;Where to get help fast
@pri Support vital functions, give the antidote and limit absorption
@rx Activated charcoal 50 g PO once
Yew poisoning|y @i d1-3|Collapse after eating yew needles|Broad-complex bradycardia|ECG: wide QRS|Supportive;Consider digoxin-specific antibody;ECMO|Cardiac arrest > urgent
Hemlock poisoning|m M @i d1-3|Weakness after eating 'wild parsnip'|Ascending paralysis|Clinical|Supportive ventilation|Respiratory failure > monitor
Water hemlock poisoning|y M @i d1-3|Seizures within an hour of eating a wild root|Status epilepticus|Clinical|Benzodiazepines;Airway|Rhabdomyolysis > CK
Castor bean (ricin) ingestion|c @p d2-4|Chewed castor beans then vomiting and diarrhoea|Dehydrated|Clinical|Fluids;Supportive|Organ failure > monitor
Rosary pea (abrin) ingestion|c @p d2-4|Chewed bright red seeds from a necklace|Vomiting|Clinical|Fluids;Supportive|Haemorrhagic gastroenteritis > review
Aconite (monkshood) poisoning|m @i d1-3|Tingling mouth and palpitations after herbal remedy|Ventricular arrhythmias|ECG: bidirectional VT|Amiodarone;ECMO|Cardiac arrest > urgent
Lily poisoning in a cat owner|y F @w d0-1|Worried owner after cat chewed lilies|Normal|Clinical|Reassure for humans;Vet for cat|None > reassure
Rhubarb leaf poisoning|m @w d1-3|Vomiting after eating rhubarb leaves|Normal|Calcium: low;Urine oxalate crystals|Fluids;Calcium|Kidney injury > review
Star fruit intoxication in kidney failure|o @w d3-5|Hiccups and confusion after star fruit on dialysis|Confused|Clinical|Haemodialysis|Seizures > urgent
Bitter apricot kernel (amygdalin) poisoning|m @i d1-3|Collapse after eating apricot kernels for 'cancer cure'|Lactic acidosis|Lactate: 12|Hydroxocobalamin|Death > urgent
Nutmeg intoxication|t @w d0-1|Hallucinations after eating nutmeg for a high|Tachycardia|Clinical|Supportive|Anxiety > reassure
Mad honey (grayanotoxin) poisoning|m M @w d1-2|Dizzy and bradycardic after eating imported honey|Bradycardia;Hypotension|ECG: heart block|Atropine;Fluids|Collapse > monitor
Lupin bean poisoning|m @w d0-1|Anticholinergic symptoms after eating home-prepared lupini beans|Dry mouth;Blurred vision|Clinical|Supportive|Urinary retention > catheter
Ergotism|m F @w d3-5|Cold painful hands after ergotamine with a macrolide|Cold limbs|Angiography: vasospasm|Stop drugs;Vasodilators|Gangrene > urgent
Cortinarius mushroom poisoning|m @w d7-14|Kidney failure days after eating foraged mushrooms|Normal|Creatinine: 600|Supportive;Dialysis|Permanent kidney failure > review
Gyromitra (false morel) poisoning|m @w d2-4|Vomiting then seizures after eating false morels|Seizures|Clinical|Pyridoxine;Benzodiazepines|Liver injury > LFTs
Muscarinic mushroom poisoning|m @w d0-1|Sweating and salivating 30 minutes after mushrooms|Bradycardia;Miosis|Clinical|Atropine|Bronchorrhoea > monitor
Fly agaric (Amanita muscaria) poisoning|y M @w d0-1|Confusion and agitation after eating red mushrooms|Agitated|Clinical|Supportive;Benzodiazepine|Injury > supervision
# Toxicology — chemicals, gases and metals
@sys resp
@age a
@unit icu
@los 1-5
@nurse Decontamination before entry;ABCDE with oxygen;Respiratory monitoring for delayed oedema;Poisons advice followed;Occupational and public health reporting
@teach Workplace protection and exposure reporting;Delayed breathlessness needs urgent return
@pri Decontaminate, support breathing and give specific treatment
@rx Oxygen 15 L/min INH continuous
Methylene chloride (paint stripper) exposure|m M @i d1-3|Drowsy after stripping paint in a closed room|Drowsy|Carboxyhaemoglobin: 15%|High-flow oxygen|Arrhythmia > monitor
Carbon tetrachloride poisoning|m M @i d5-10|Liver failure after solvent exposure|Jaundice|ALT: 5000|Acetylcysteine;Supportive|Liver failure > transplant centre
Phosgene exposure|m M @i d2-4|Breathless hours after industrial gas leak|Crackles|CXR: pulmonary oedema|Rest;Oxygen;Supportive|Delayed oedema > observe 24 hours
Ammonia inhalation|m M @i d2-4|Burning eyes and cough after refrigeration leak|Stridor|Laryngoscopy|Humidified oxygen;Airway protection|Airway oedema > urgent
Sulfur dioxide inhalation|m @w d1-3|Wheeze after volcanic or industrial exposure|Wheeze|Clinical|Bronchodilators|Reactive airways > review
Nitrogen dioxide exposure|m M @w d2-5|Cough days after welding in a confined space|Crackles|CXR|Oxygen;Steroids|Bronchiolitis obliterans > follow-up
Acrylonitrile poisoning|m M @i d1-3|Collapse at a plastics plant|Lactic acidosis|Lactate: 10|Hydroxocobalamin|Death > urgent
Methaemoglobinaemia from well-water nitrates|i @p d1-3|Blue baby fed formula made with well water|Cyanosis;Normal sats probe|Methaemoglobin: 35%|Methylthioninium chloride|Recurrence > change water
Aniline dye poisoning|y M @i d1-2|Blue lips after skin contact with dye|Cyanosis|Methaemoglobin: 40%|Methylthioninium chloride;Decontaminate|Haemolysis > review
Sodium chlorate poisoning|m @i d3-7|Weedkiller ingestion with dark urine|Cyanosis|Methaemoglobin high;Haemolysis|Haemodialysis|Kidney failure > dialysis
Fluoride poisoning|c @p d1-3|Toddler swallowed fluoride tablets|Vomiting|Calcium: low;Potassium high|Calcium;Magnesium|Arrhythmia > ECG
Boric acid poisoning|c @p d2-4|Boiled-lobster red rash after insecticide ingestion|Erythroderma|Clinical|Supportive;Haemodialysis|Kidney injury > review
Camphor poisoning|k @p d1-2|Seizure after swallowing camphor rub|Seizure|Clinical|Benzodiazepines|Status > monitor
Eucalyptus oil poisoning|k @p d1-2|Drowsy after drinking eucalyptus oil|Drowsy|Clinical|Supportive|Aspiration > airway
Tea tree oil ingestion|k @p d0-1|Ataxic toddler after tea tree oil|Ataxia|Clinical|Supportive|Aspiration > observe
Essential oil aspiration pneumonitis in a child|k @p d3-5|Cough and fever after choking on aromatherapy oil|Crackles|CXR: lower lobe changes|Supportive;Oxygen|ARDS > review
Zinc toxicity from denture cream|o @w d3-5|Numb legs from overuse of zinc denture fixative|Sensory ataxia|Copper: low;Zinc high|Stop source;Copper|Myelopathy > review
Copper sulfate poisoning|y @i d3-7|Blue vomit and haemolysis after ingestion|Jaundice|Copper: high|Chelation;Supportive|Kidney failure > review
Barium poisoning|m @i d1-3|Profound weakness after swallowing rat poison|Flaccid paralysis|Potassium: 1.6|IV potassium;Dialysis|Respiratory failure > monitor
Selenium poisoning from supplements|m @w d3-5|Hair loss and garlic breath after supplements|Brittle nails|Selenium: high|Stop source|Neuropathy > review
Button battery in the ear canal|c @p d0-1|Child put battery in ear|Battery visible|Otoscopy|Urgent removal|Perforation > urgent
Superglue in the eye|c @p d0-1|Eyelids stuck after glue mistaken for drops|Glued lids|Clinical|Warm compresses;Gentle separation|Corneal abrasion > fluorescein
Sulfur mustard exposure|y M @i d14-28|Blisters and eye pain hours after exposure|Bullae;Conjunctivitis|Clinical|Decontamination;Burns care|Bone marrow suppression > counts
Lewisite exposure|y M @i d7-14|Immediate pain and blistering after exposure|Bullae|Clinical|Dimercaprol;Decontamination|Shock > fluids
Radiological contamination of a wound|y M @w d1-3|Industrial accident with radioactive dust in a wound|Wound|Radiation survey|Decontaminate;Specialist advice|Internal contamination > chelation
Vitamin A toxicity|y F @w d2-4|Headache and peeling skin after high-dose supplements|Papilloedema|Retinol: high|Stop supplements|Liver injury > LFTs
Pyridoxine (vitamin B6) toxicity|m F @w d1-3|Numb feet from high-dose B vitamins|Sensory neuropathy|B6: very high|Stop supplements|Persistent neuropathy > review
Kava hepatotoxicity|m F @w d5-7|Jaundice after herbal anxiety remedy|Jaundiced|ALT: 2000|Stop kava|Liver failure > review
# Toxicology — recreational substances and withdrawal
@sys psych
@age y
@los 1-4
@nurse ABCDE with cardiac monitoring;GCS and temperature;Calm environment;Harm-reduction discussion;Mental health and safeguarding review
@teach Harm reduction and where to get help;Naloxone kit and training where relevant
@pri Treat the toxic effects and engage with support services
@rx Diazepam 5 mg PO 6-hourly PRN
Kratom toxicity|y M @w d1-2|Seizure after using kratom|Drowsy|Clinical|Supportive|Dependence > support
Ayahuasca toxicity|y @w d0-1|Vomiting and hallucinations after a ceremony;on an antidepressant|Hyperthermia|Clinical|Supportive;Benzodiazepines|Serotonin syndrome > cooling
Salvia divinorum intoxication|t M @w d0-1|Short intense dissociation after smoking salvia|Disoriented|Clinical|Reassure|Injury > supervision
Xylazine-associated wounds|y @w d7-14|Necrotic wounds on arms in injecting opioid user|Necrotic ulcers|Clinical|Wound care;Harm reduction|Infection > review
Nitazene opioid overdose|y M @i d1-2|Overdose needing repeated naloxone|Apnoea|Clinical|Naloxone infusion|Respiratory arrest > monitor
Pregabalin overdose|y F @w d1-2|Drowsy after taking a month's pregabalin|Drowsy|Clinical|Supportive|Opioid co-ingestion > naloxone
Dextromethorphan misuse|t M @w d0-1|Agitation after drinking cough syrup bottles|Nystagmus|Clinical|Supportive|Serotonin syndrome > monitor
Diuretic misuse for weight loss|y F @w d2-3|Weak with low potassium;body image concerns|Dry|Potassium: 2.5;Urine diuretic screen positive|Potassium;Eating disorder team|Arrhythmia > ECG
Clenbuterol toxicity|y M @w d1-2|Palpitations after gym 'fat burner'|Tachycardia|Potassium: 2.6;Glucose high|Beta-blocker;Potassium|Myocardial injury > troponin
Sildenafil overdose|m M @w d0-1|Headache and blue vision after many tablets|Hypotension|Clinical|Fluids|Priapism > review
Ivermectin overdose|m @w d1-3|Confusion and ataxia after self-treatment|Ataxia|Clinical|Supportive|Coma > monitor
Phenobarbital overdose|m F @i d3-7|Deep coma after overdose|Hypothermia|Phenobarbital level: high|Multiple-dose activated charcoal;Urine alkalinisation|Pneumonia > airway
Barbiturate withdrawal|m @w d5-10|Tremor and seizures after stopping barbiturates|Tremor|Clinical|Phenobarbital taper|Seizures > slow taper
Ketamine withdrawal|y @w d3-5|Cravings and low mood after stopping daily ketamine|Anxious|Clinical|Supportive;Addiction team|Relapse > support
Cannabis withdrawal|y M @w d1-3|Irritable and not sleeping after stopping cannabis|Irritable|Clinical|Supportive|Relapse > support
`;
