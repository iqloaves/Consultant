// Toxicology, poisoning, envenomation and environmental emergencies (format in build.js).
export default `
# Toxicology — medicines in overdose
@sys immune
@age y
@unit e
@los 1-3
@nurse ABCDE and GCS monitoring;Cardiac monitoring and 12-lead ECG;Capillary glucose;Collect blood levels at the right times;Mental health and safeguarding assessment once medically fit
@teach Keep medicines locked away;Know the crisis line and safety plan;Never mix sedatives with alcohol
@pri Support airway, breathing and circulation, give the antidote when indicated and contact the poisons information service
Tricyclic antidepressant overdose|y F @i d2-4|Drowsy after taking amitriptyline tablets|Dilated pupils;Dry skin;Seizure|ECG: QRS 140 ms with tall R in aVR|Sodium bicarbonate 8.4% 50–100 mL IV for QRS over 100 ms;Benzodiazepines for seizures;Avoid physostigmine|Ventricular arrhythmia > broad complex tachycardia > more bicarbonate
Beta-blocker overdose|m @i d2-4|Dizzy and slow after propranolol overdose|Pulse: 38;BP 78/40|ECG: bradycardia with first-degree block;Glucose: low|Atropine;Glucagon 5–10 mg IV;High-dose insulin euglycaemia therapy|Cardiogenic shock > pacing, intensive care
Calcium-channel blocker overdose (verapamil)|m @i d2-5|Collapsed after verapamil overdose|Pulse: 40;BP 70/40|Glucose: high;ECG: junctional bradycardia|Calcium chloride 10% 10 mL IV;High-dose insulin euglycaemia therapy;Vasopressors|Refractory shock > lipid emulsion or ECMO
Lithium overdose (acute)|y @i d2-4|Took 40 lithium tablets|Tremor|Lithium level: 4.1 mmol/L|IV fluids;Whole bowel irrigation for modified-release;Haemodialysis if severe|Delayed neurotoxicity > ataxia, seizures > dialysis
Iron overdose|k @i d2-4|Child swallowed many iron tablets|Vomiting;Bloody diarrhoea|Serum iron at 4 hours: 90 µmol/L;X-ray: tablets in stomach|Desferrioxamine 15 mg/kg/h IV;Supportive care|Liver failure > jaundice day 3 > specialist care
Salicylate overdose|y F @i d2-4|Ringing in ears and vomiting after aspirin overdose|Tachypnoea;Sweating|Salicylate level: 650 mg/L;ABG: mixed acid–base disorder|Activated charcoal 50 g PO if early;Sodium bicarbonate 1.26% IV to urine pH 7.5–8.5;Haemodialysis if severe|Pulmonary oedema > breathless > dialysis
Digoxin overdose (acute)|m @i d2-4|Vomiting and visual change after digoxin overdose|Irregular slow pulse|Digoxin level: 9 micrograms/L;Potassium: 6.4 mmol/L|Digoxin-specific antibody fragments IV;Avoid calcium for hyperkalaemia|Ventricular arrhythmia > VT > antibody fragments
Insulin and sulfonylurea co-ingestion|m @i d3-5|Drowsy and sweaty after overdose of diabetes tablets|Sweaty|Glucose: 1.8 mmol/L|Glucose 10% infusion;Octreotide 50 micrograms SC 6-hourly for sulfonylurea|Recurrent hypoglycaemia > continue octreotide
Benzodiazepine overdose|y @e d0-1|Very drowsy after diazepam overdose|GCS 10;Normal breathing|Clinical diagnosis|Supportive care and airway monitoring (flumazenil rarely — seizure risk)|Aspiration > SpO2 falls > airway
Antipsychotic overdose (quetiapine)|y @i d1-3|Drowsy and fast heart after quetiapine overdose|Tachycardia;Hypotension|ECG: QTc 520 ms|IV fluids;Airway support;Magnesium if QT long|Torsades > polymorphic VT > magnesium
SSRI overdose (citalopram)|y F @e d1-2|Took 30 citalopram tablets|Tremor|ECG: QTc 500 ms|Cardiac monitoring for 12 hours;Magnesium if QTc prolonged|Seizure > fit > benzodiazepine
Venlafaxine overdose|y @i d1-3|Seizure after venlafaxine overdose|Tachycardia|ECG: broad QRS|Benzodiazepines;Bicarbonate if QRS broad|Cardiotoxicity > arrhythmia > monitor
Theophylline toxicity|o @i d2-4|Vomiting and palpitations on theophylline with clarithromycin|Tachycardia;Tremor|Theophylline level: 40 mg/L;Potassium: low|Multiple-dose activated charcoal;Correct potassium;Haemodialysis if severe|Seizures > fit > benzodiazepine
Methotrexate toxicity|o F @w d5-10|Mouth ulcers and bruising after taking methotrexate daily instead of weekly|Mucositis|Neutrophils: 0.3 × 10⁹/L;Methotrexate level: high|Calcium folinate IV;Neutropenic care|Sepsis > fever > antibiotics
Colchicine toxicity|m @i d5-10|Severe diarrhoea and vomiting after colchicine with clarithromycin|Dehydrated|FBC: falling counts;CK: high|Supportive intensive care|Multi-organ failure > intensive care
Paracetamol staggered overdose|m F @w d2-4|Took extra paracetamol over 3 days for toothache|Right upper tenderness|ALT: 900 U/L;Paracetamol level: detectable|Acetylcysteine IV regardless of level|Liver failure > INR rising > specialist
Ibuprofen overdose|y @e d0-1|Took 30 ibuprofen tablets|Epigastric pain|Creatinine: normal|Supportive care;Activated charcoal if within 1 hour and large dose|Kidney injury > check creatinine
Carbamazepine overdose|y @i d2-4|Drowsy and unsteady after carbamazepine overdose|Nystagmus;Ataxia|Carbamazepine level: very high|Multiple-dose activated charcoal;Airway support|Coma and seizures > intensive care
Sodium valproate overdose|y @i d2-4|Drowsy after valproate overdose|Reduced GCS|Ammonia: 160 µmol/L;Valproate level: high|Levocarnitine IV;Supportive care;Haemodialysis if severe|Cerebral oedema > deterioration
Baclofen overdose|m @i d2-5|Unresponsive with slow breathing after baclofen|Hypotonia;Hyporeflexia|Clinical diagnosis|Airway support;Haemodialysis in kidney failure|Seizures on recovery > benzodiazepine
Clonidine overdose in a child|k @i d1-2|Drowsy and slow pulse after taking grandparent's tablets|Pinpoint pupils;Bradycardia|Clinical diagnosis|Supportive care;Atropine for bradycardia|Apnoea > ventilation
Local anaesthetic systemic toxicity|a @i d1-3|Tingling lips then a seizure during a nerve block|Seizure;Arrhythmia|Clinical diagnosis|Stop injecting;Lipid emulsion 20% 1.5 mL/kg IV bolus;ALS|Cardiac arrest > prolonged CPR with lipid
Methaemoglobinaemia from local anaesthetic spray|a @w d1-2|Blue and breathless after a throat spray|Cyanosis with SpO2 85%|Methaemoglobin: 30%|Methylthioninium chloride 1 mg/kg IV|Haemolysis > avoid in G6PD deficiency
Isoniazid overdose|y @i d2-4|Repeated seizures after isoniazid tablets|Seizures|Lactate: high|Pyridoxine IV gram for gram;Benzodiazepines|Status epilepticus > pyridoxine
Warfarin poisoning (superwarfarin rodenticide)|y @w d5-10|Bleeding gums weeks after eating rat poison|Bruising|INR: over 10|Vitamin K high-dose for months;Prothrombin complex for bleeding|Recurrent coagulopathy > ongoing vitamin K
Loperamide abuse cardiotoxicity|y M @i d3-6|Fainting after taking 100 loperamide tablets daily|Broad complex tachycardia|ECG: QTc 600 ms|Magnesium;Overdrive pacing;Treat opioid dependence|Cardiac arrest > ALS

# Toxicology — recreational drugs and alcohols
@age y
@unit e
@los 1-3
@nurse Cardiac monitoring;Temperature;Calm low-stimulus environment;Safeguarding and harm-reduction advice
@teach Never use alone;Carry naloxone;Avoid mixing substances
@pri Support vital functions and treat agitation, hyperthermia and arrhythmias
MDMA toxicity with hyperthermia|y @i d2-4|Collapsed at a festival after taking ecstasy|Temperature 41.2;Dilated pupils;Agitation|CK: high;Sodium: 126 mmol/L|Active cooling;Benzodiazepines;Restrict fluids if hyponatraemic|Multi-organ failure > DIC > intensive care
Cocaine toxicity with hypertension|y M @i d1-3|Agitated with chest pain after cocaine|BP 210/120;Tachycardia|ECG: sinus tachycardia;Troponin: check|Diazepam IV;GTN;Avoid beta-blockers|Aortic dissection > tearing pain > CT
Synthetic cannabinoid toxicity|y M @e d1-2|Agitated and vomiting after smoking spice|Tachycardia|Clinical diagnosis|Benzodiazepines;Supportive care|Seizures > fit > benzodiazepine
Ketamine bladder (ulcerative cystitis)|y @w d3-6|Painful frequent passing of urine;daily ketamine use|Tender bladder|Cystoscopy: ulcerated bladder|Stop ketamine;Analgesia|Contracted bladder > surgery
Gamma-hydroxybutyrate (GHB) overdose|y M @i d1-2|Unconscious at a party, then wakes suddenly|GCS 3 with slow breathing|Clinical diagnosis|Airway support;Observation|Aspiration > airway
Methanol poisoning|m M @i d3-7|Blurred vision 18 hours after drinking homemade spirit|Visual loss;Kussmaul breathing|Osmolar gap: high;pH 7.05|Fomepizole IV (or ethanol);Haemodialysis;Folinic acid|Blindness > persistent visual loss
Isopropyl alcohol poisoning|y @w d1-2|Drunk after drinking hand sanitiser|Ketotic breath|Osmolar gap: high, no acidosis|Supportive care|Hypotension > fluids
Acute alcohol intoxication with hypoglycaemia|y @e d0-1|Found drunk and sweaty|Smells of alcohol|Glucose: 2.4 mmol/L|Glucose 10% IV;Pabrinex IV;Airway monitoring|Aspiration > airway
Alcoholic ketoacidosis|m M @w d2-4|Vomiting and abdominal pain after a binge|Dehydrated|Ketones: 5 mmol/L;Glucose: normal|Glucose 5% with sodium chloride IV;Thiamine first|Hypophosphataemia > replace
Heroin overdose with non-cardiogenic pulmonary oedema|y M @i d2-4|Found unresponsive with frothy sputum|Pinpoint pupils;RR 4|ABG: hypoxia;Chest X-ray: pulmonary oedema|Naloxone 400 micrograms IV, repeat;Oxygen and ventilation|Recurrent sedation > naloxone infusion
Fentanyl overdose|y @i d1-3|Collapsed after a counterfeit pill|Pinpoint pupils;Apnoea|Clinical diagnosis|Bag-valve-mask ventilation;Naloxone repeated doses|Withdrawal after naloxone > agitation > supportive
Methadone overdose|m @i d2-4|Drowsy with slow breathing;started methadone 3 days ago|Pinpoint pupils|ECG: QTc 520 ms|Naloxone infusion (long-acting opioid);Cardiac monitoring|Torsades > magnesium
Amphetamine-induced intracerebral haemorrhage|y M @i d10-21|Severe headache after amphetamine use|Hemiparesis|CT: lobar haemorrhage|BP control;Neurosurgical review|Raised ICP > neuro decline
Nitrous oxide myeloneuropathy|y M @w d7-14|Numb legs and falls;inhales canisters daily|Sensory ataxia|B12: low-normal;Homocysteine: high;MRI: dorsal column change|Hydroxocobalamin IM;Stop nitrous oxide|Permanent neuropathy > rehabilitation
Body packer|y M @w d2-5|Swallowed packets of cocaine at the airport|Normal|CT abdomen: multiple packets|Whole bowel irrigation;Surgery if obstruction or rupture|Packet rupture > seizures, chest pain > surgery

# Toxicology — chemicals, gases, plants and envenomation
@age a
@unit e
@los 1-5
@nurse Decontamination before entry to clean areas;Staff protection;Airway and breathing observation;Cardiac monitoring
@teach Store chemicals in original containers out of reach;Wear protective equipment at work
@pri Decontaminate safely, support breathing and give specific antidotes
Organophosphate poisoning|m M @i d5-10|Sweating, drooling and breathless after drinking pesticide|Pinpoint pupils;Bronchorrhoea;Bradycardia|Red cell cholinesterase: low|Atropine 2 mg IV, doubling every 5 minutes until chest clear;Pralidoxime;Decontaminate|Intermediate syndrome > neck and respiratory weakness day 2–4 > ventilation
Carbamate insecticide poisoning|m @i d2-4|Salivating and vomiting after spraying crops|Miosis;Fasciculations|Cholinesterase: low|Atropine titrated;Supportive care|Respiratory failure > ventilation
Paraquat poisoning|m M @i d7-21|Mouth burns after drinking weedkiller|Oral ulceration|Urine paraquat test: positive|Supportive care;Avoid high oxygen|Pulmonary fibrosis > progressive hypoxia > palliative care
Carbon monoxide poisoning|a @i d1-3|Headache and confusion;faulty boiler, whole family unwell|Confused|Carboxyhaemoglobin: 28%|100% oxygen via tight-fitting mask;Hyperbaric oxygen if severe;Inform gas safety|Delayed neurological syndrome > memory problems weeks later > follow-up
Cyanide poisoning from house fire|a @i d2-5|Collapsed in a burning building|Seizure;Hypotension|Lactate: 12 mmol/L|Hydroxocobalamin 5 g IV over 15 minutes;100% oxygen|Cardiac arrest > ALS
Hydrogen sulfide exposure|a M @i d1-3|Collapsed in a sewer|Unconscious|Clinical;Smell of rotten eggs|Remove from exposure (rescuers must be protected);Oxygen|Pulmonary oedema > breathless > ventilation
Chlorine gas inhalation|a @w d1-3|Coughing after mixing bleach and acid|Wheeze|Chest X-ray: normal initially|Oxygen;Nebulised salbutamol|Delayed pulmonary oedema > breathless > observe
Lead poisoning (adult)|m M @w d3-6|Abdominal colic and wrist drop;renovates old houses|Pale;Blue gum line|Blood lead: very high;Film: basophilic stippling|Remove from exposure;Chelation therapy|Encephalopathy > seizures > emergency chelation
Mercury poisoning|m @w d5-10|Tremor and mood change;gold mining|Tremor|Blood mercury: high|Chelation;Remove exposure|Kidney injury > rising creatinine
Arsenic poisoning|m @i d5-10|Vomiting and rice-water diarrhoea then numb feet|Mees lines|Urine arsenic: high|Chelation;Supportive care|Arrhythmia > QT prolongation > monitor
Thallium poisoning|m @w d7-14|Painful feet then hair falling out|Alopecia|Urine thallium: high|Prussian blue PO|Neuropathy > rehabilitation
Toxic alcohol in a child (mouthwash)|k @p d1-2|Drowsy after drinking mouthwash|Drowsy|Glucose: low;Blood ethanol: high|Glucose IV;Observation|Seizure from hypoglycaemia > glucose
Kerosene (paraffin) ingestion in a child|k @p d1-3|Coughing after drinking paraffin from a bottle|Tachypnoea|Chest X-ray at 6 hours: pneumonitis|Do not induce vomiting;Oxygen;Observe|Chemical pneumonitis > hypoxia > respiratory support
Household bleach ingestion|k @p d0-1|Swallowed a little bleach|Normal mouth|Clinical|Rinse the mouth;Observe;Endoscopy only if symptomatic|Oesophageal injury > drooling > endoscopy
Digoxin-like plant poisoning (oleander)|y @i d2-4|Vomiting and slow pulse after eating oleander leaves|Bradycardia|Potassium: high;ECG: heart block|Digoxin-specific antibody fragments;Atropine|Arrhythmia > pacing
Mushroom poisoning (Amanita phalloides)|m @i d5-10|Severe vomiting and diarrhoea 12 hours after eating wild mushrooms|Dehydrated|ALT: rising on day 2|IV fluids;Silibinin;Acetylcysteine;Liver unit referral|Acute liver failure > INR rising > transplant
Datura (anticholinergic plant) poisoning|t @e d1-2|Confused and hallucinating after drinking a plant tea|Dilated pupils;Hot dry skin|Clinical diagnosis|Benzodiazepines;Supportive care;Physostigmine in severe cases|Hyperthermia > cooling
Cassava (cyanogenic) poisoning|c @p d1-3|Vomiting and dizziness after eating poorly processed cassava|Tachypnoea|Lactate: high|Supportive care;Hydroxocobalamin if severe|Konzo > leg weakness
Ackee fruit poisoning (Jamaican vomiting sickness)|c @p d1-3|Vomiting then drowsiness after unripe ackee|Drowsy|Glucose: very low|Glucose IV|Seizures > fit > glucose
Ciguatera fish poisoning|a @w d1-3|Tingling lips and hot-cold reversal after reef fish|Paraesthesiae;Bradycardia|Clinical diagnosis|Supportive care|Long-term neuropathy > advice
Paralytic shellfish poisoning|a @i d1-3|Numb lips and weakness after eating mussels|Ascending weakness|Clinical diagnosis|Respiratory support|Respiratory failure > ventilation
Pufferfish (tetrodotoxin) poisoning|a M @i d2-4|Numb mouth and weakness after eating pufferfish|Paralysis with preserved consciousness|Clinical diagnosis|Ventilatory support|Respiratory arrest > ventilation
Snakebite (viper) with coagulopathy|a M @i d3-7|Bitten on the foot while farming, bleeding gums|Local swelling;Bleeding|20-minute whole blood clotting test: unclotted|Immobilise;Antivenom IV per local protocol;Adrenaline ready|Acute kidney injury > low urine > dialysis
Snakebite (elapid) with neurotoxicity|a @i d2-5|Bitten by a cobra, drooping eyelids|Ptosis;Dysphagia|Clinical diagnosis|Antivenom;Ventilatory support;Neostigmine trial|Respiratory failure > ventilation
Scorpion sting in a child|c @p d1-2|Scorpion sting, then vomiting and sweating|Tachycardia;Priapism|Clinical diagnosis|Prazosin;Scorpion antivenom if available|Pulmonary oedema > breathless > support
Black widow spider bite|a @w d1-2|Severe abdominal cramps after a spider bite|Rigid abdomen;Sweating|Clinical diagnosis|Analgesia;Benzodiazepines|Hypertension > review
Box jellyfish sting|a @i d1-2|Severe pain after a jellyfish sting while swimming|Whip-like marks|Clinical diagnosis|Vinegar on tentacles;Antivenom;Analgesia|Cardiac arrest > CPR
Bee sting swarm attack|a @w d2-4|Stung hundreds of times|Multiple stings;Swelling|CK: high|Remove stings;Treat anaphylaxis;IV fluids|Rhabdomyolysis > dark urine > fluids
Tick paralysis|k @p d1-3|Unsteady then weak legs;tick found in the hair|Ascending weakness|Clinical diagnosis|Remove the tick|Respiratory weakness > observe
Radiation exposure (acute radiation syndrome)|a @i d14-28|Vomiting within 2 hours of an industrial radiation accident|Erythema|Lymphocyte count: falling|Decontaminate;Supportive care;Specialist centre|Bone marrow failure > infections > G-CSF

# Environmental and emergency medicine
@age a
@unit e
@los 1-4
@nurse Core temperature monitoring;Cardiac monitoring;Fluid balance;Neurological observations
@teach Plan for weather extremes;Avoid alcohol in heat or cold
@pri Correct body temperature safely while monitoring the heart
@rx Sodium chloride 0.9% 1 L IV over 2 hours
Exertional heatstroke|y M @i|Collapsed confused at the end of a marathon|Temperature 41.5;Confused|CK: high;Sodium: normal|Cold-water immersion or evaporative cooling to 39;IV fluids|Rhabdomyolysis and DIC > dark urine, bleeding > intensive care
Classic heatstroke in an older adult|e @i|Found confused at home during a heatwave|Hot dry skin;Temperature 41|Creatinine: raised|Active cooling;IV fluids|Seizures > fit > benzodiazepine
Heat exhaustion|y @e d0-1|Dizzy and nauseated working in heat|Temperature 38.4;Sweaty|Sodium: 134 mmol/L|Rest in cool place;Oral or IV fluids|Heatstroke > confusion > cooling
Moderate accidental hypothermia|e @i|Found on the floor at home overnight|Temperature 30;Bradycardia|ECG: J waves|Active external rewarming;Warm IV fluids;Handle gently|Ventricular fibrillation > CPR, defibrillation (limit shocks under 30)
Severe hypothermia with cardiac arrest|a M @i|Pulled from icy water|No pulse;Temperature 26|Potassium: 5 mmol/L|CPR and transfer for ECMO rewarming;Withhold adrenaline under 30|Death certified only when warm > continue resuscitation
Drowning|c @p d2-4|Pulled from a pool after 3 minutes|Coughing;SpO2 90%|Chest X-ray: patchy infiltrates|Oxygen;Observe for 8 hours;Ventilation if needed|ARDS > worsening hypoxia > PICU
Decompression illness|a M @i d1-3|Joint pain and numb legs after a scuba dive|Paraesthesiae|Clinical diagnosis|100% oxygen;Lie flat;Urgent hyperbaric recompression|Spinal cord injury > weakness > recompression
Acute mountain sickness|y @e d0-1|Headache and nausea after reaching 3,500 m|Normal examination|Clinical diagnosis|Stop ascent;Acetazolamide 125 mg PO twice daily|High-altitude cerebral oedema > ataxia > descent, dexamethasone
High-altitude cerebral oedema|y @i d1-3|Confused and unsteady at high altitude|Ataxia|Clinical diagnosis|Immediate descent;Dexamethasone 8 mg IV then 4 mg 6-hourly;Oxygen|Coma > death without descent
Anaphylaxis to hair dye in the salon|y F @e d0-1|Swollen face and wheeze at a hairdresser|Angioedema;Wheeze|Clinical diagnosis|Adrenaline 500 micrograms IM;Remove dye with water|Biphasic reaction > observe
Smoke inhalation in a firefighter|a M @e d1-2|Coughing and hoarse after a fire|Hoarse voice|Carboxyhaemoglobin: 12%|100% oxygen;Airway assessment|Airway oedema > stridor > intubate
Hanging (near-hanging)|y M @i d3-7|Found hanging, now breathing|Ligature mark;GCS 9|CT neck angiography: no vascular injury|Airway support;Spinal precautions;Psychiatric assessment|Cerebral oedema > deterioration
Commotio cordis|t M @i d2-4|Collapsed after a cricket ball hit the chest|Pulseless|ECG: VF|Immediate CPR and defibrillation|Recurrent arrhythmia > ICD review
Traumatic cardiac arrest|y M @i d5-10|Arrest after a stab wound to the chest|Pulseless;Distended neck veins|Point-of-care ultrasound: tamponade|Resuscitative thoracotomy for tamponade|Death > rapid decision
Blast injury|a M @i d7-14|Injured in an explosion|Ruptured eardrums;Breathless|CT: blast lung|Oxygen;Lung-protective ventilation|Air embolism > stroke signs > hyperbaric
Crush injury of the chest (traumatic asphyxia)|a @i d3-6|Crushed under a vehicle|Facial petechiae and swelling|CT: lung contusion|Oxygen;Observe for associated injuries|Respiratory failure > ventilation
Electrical injury (low voltage) in a child|k @p d0-1|Bit a power cable|Burn on the lip corner|ECG: normal|Observe;Plastic surgery review|Labial artery bleed at day 5 > pressure
`;
