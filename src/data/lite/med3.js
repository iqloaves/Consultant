// Further internal medicine: heart, lung, gut and liver (format in build.js).
export default `
# Cardiology — further diagnoses
@sys cardio
@age m
@los 2-5
@nurse Cardiac monitoring and ECG with any change;Observations and fluid balance;Daily weight;Medicines teaching;Cardiac rehabilitation referral
@teach What each heart medicine does;When to call for help with chest pain, palpitations or breathlessness
@pri Confirm the diagnosis, treat and prevent recurrence
@rx Bisoprolol 2.5 mg PO daily
Inappropriate sinus tachycardia|y F @w d1-2|Racing heart at rest|HR 115 at rest|Holter: sinus tachycardia;Thyroid: normal|Ivabradine or beta-blocker|Anxiety > support
Right ventricular outflow tract tachycardia|y F @w d1-3|Palpitations on exercise|Normal between episodes|ECG: LBBB with inferior axis VT|Beta-blocker;Ablation|Recurrence > ablation
Fascicular ventricular tachycardia|y M @w d1-3|Palpitations in a fit young man|HR 180|ECG: RBBB with left axis VT|Verapamil IV;Ablation|Mistaken for SVT > review
Frequent ventricular ectopics|m @w d0-1|Skipped beats|Irregular pulse|Holter: 18% ectopics;Echo: normal|Reassure or beta-blocker;Ablation if burden high|Cardiomyopathy > echo
Mobitz type I (Wenckebach) block|y M @w d0-1|Found on night-time monitoring|Normal|ECG: progressive PR lengthening|Reassure if asymptomatic|Progression > rare
Sinus arrest with syncope|e @w d2-4|Collapse with pauses|Normal|Holter: 6-second pause|Permanent pacemaker|Injury > safety
New left bundle branch block with breathlessness|o @w d2-4|Breathless with new LBBB|Raised JVP|Echo: low ejection fraction|Heart-failure therapy;Cardiac resynchronisation|Heart failure > review
Thyrotoxic cardiomyopathy|m F @w d5-10|AF and heart failure with weight loss|Tremor;Raised JVP|Free T4: high;Echo: impaired|Beta-blocker;Antithyroid drugs;Anticoagulation|Thyroid storm > review
HIV-associated cardiomyopathy|y @w d5-10|Breathless with uncontrolled HIV|Raised JVP|Echo: dilated LV|ART;Heart-failure therapy|Arrhythmia > review
High-output heart failure from an AV fistula|m @w d3-7|Breathless with a large dialysis fistula|Bounding pulse|Echo: high output|Fistula banding|Heart failure > review
Libman–Sacks endocarditis|y F @w d5-10|Stroke with lupus|Murmur|Echo: sterile vegetations;Antiphospholipid: positive|Anticoagulation|Further emboli > review
Non-bacterial thrombotic (marantic) endocarditis|o @w d5-10|Stroke with advanced pancreatic cancer|Murmur|Echo: vegetations;Cultures: negative|Anticoagulation with heparin|Emboli > review
Purulent pericarditis|m @i d7-14|Fever and tamponade after pneumonia|Rub;Hypotension|Pericardial fluid: pus|Drainage;IV antibiotics|Constriction > review
Pericardial cyst|m @w d0-1|Mass on chest X-ray|Normal|CT: cardiophrenic cyst|Reassure|Compression > rare
Papillary fibroelastoma|o @w d2-4|Stroke with mobile valve mass|Normal|Echo: frond-like aortic valve mass|Surgical excision|Further emboli > urgent
Cardiac metastases with arrhythmia|o @w d3-7|New AF with melanoma|Irregular pulse|MRI: myocardial deposits|Rate control;Oncology|Tamponade > review
Mitral annular calcification with stenosis|e F @w d3-7|Breathless with heavily calcified mitral ring;dialysis|Murmur|Echo: MAC stenosis|Diuretics;Rate control|Heart failure > review
Rheumatic multivalve disease|y F @w d5-10|Breathless with mitral and aortic disease|Multiple murmurs|Echo: rheumatic MS and AR|Diuretics;Penicillin prophylaxis;Surgery|AF > anticoagulation
Subclavian artery aneurysm|o M @w d3-5|Pulsatile lump above collarbone|Pulsatile mass|CT angiogram: aneurysm|Stent graft|Emboli to hand > review
Iliac artery aneurysm|o M @w d3-5|Found on scan for AAA|Normal|CT: 4 cm common iliac aneurysm|Endovascular repair|Rupture > review
Femoral artery aneurysm|o M @w d3-5|Pulsatile groin lump|Pulsatile mass|Duplex: aneurysm|Repair|Thrombosis > review
Renal artery aneurysm|m F @w d2-4|Found on imaging with high BP|Normal|CT angiogram: aneurysm|Repair if large|Rupture in pregnancy > review
Primary Raynaud phenomenon|y F @w d0-1|White then blue fingers in the cold|Normal between attacks|ANA: negative;Capillaroscopy: normal|Keep warm;Nifedipine|Ulcers > review secondary causes
Sneddon syndrome|y F @w d3-7|Strokes with net-like skin rash|Livedo racemosa|MRI: infarcts;Antiphospholipid: positive|Anticoagulation|Dementia > review

Hypertensive heart disease|o @w d2-4|Breathless with long-standing high BP|BP 180/100|Echo: concentric LVH, diastolic dysfunction|BP control;Diuretics|Heart failure > review
White-coat hypertension|m F @w d0-1|High BP in clinic only|BP 165/95 in clinic|Ambulatory BP: normal|Lifestyle;Monitor|Sustained hypertension > review
# Respiratory — further diagnoses
@sys resp
@age m
@los 2-6
@nurse Oxygen to target saturations;Respiratory rate and work of breathing;Inhaler and nebuliser technique;Sputum and fluid balance;Positioning and physiotherapy
@teach Inhaler technique and self-management plan;When to seek help
@pri Keep oxygenation safe and treat the cause
@rx Salbutamol 2.5 mg NEB 4-hourly as needed
Farmer's lung|m M @w d3-5|Breathless and feverish hours after handling mouldy hay|Crackles|Precipitins: positive;CT: ground-glass|Avoid exposure;Prednisolone|Fibrosis > review
Bird fancier's lung|m @w d3-5|Breathless;keeps pigeons|Crackles|Avian precipitins: positive|Remove birds;Steroids|Fibrosis > review
Byssinosis|m @w d1-3|Chest tightness on Mondays;cotton mill|Wheeze|Spirometry: falling across shift|Exposure control|COPD > review
Hard metal lung disease|m M @w d3-5|Breathless;tool grinder|Crackles|Lavage: giant cells|Avoid exposure;Steroids|Fibrosis > review
E-cigarette or vaping-associated lung injury|y M @i d5-10|Breathless and vomiting after heavy vaping|Hypoxia|CT: bilateral ground-glass|Stop vaping;Steroids;Oxygen|Respiratory failure > ICU
Simple pulmonary eosinophilia (Löffler syndrome)|y @w d1-2|Cough and wheeze after travel|Wheeze|Eosinophils: high;CXR: fleeting shadows|Antiparasitic;Reassure|Persistence > review
Tropical pulmonary eosinophilia|y @w d3-5|Night cough and wheeze;from South Asia|Wheeze|Eosinophils: very high;Filarial serology: positive|Diethylcarbamazine|Fibrosis > review
Lymphocytic interstitial pneumonia|m F @w d3-5|Breathless with Sjögren syndrome|Crackles|CT: cysts and ground-glass|Steroids|Lymphoma > review
Diffuse panbronchiolitis|m @w d3-5|Chronic sinusitis with wet cough|Crackles|CT: tree-in-bud|Long-term macrolide|Bronchiectasis > review
Middle lobe syndrome|m F @w d3-5|Recurrent right middle lobe pneumonia|Crackles|CT: collapsed middle lobe|Bronchoscopy;Physiotherapy|Bronchiectasis > review
Broncholithiasis|m @w d2-4|Coughing up stones|Normal|CT: calcified node in bronchus|Bronchoscopic removal|Haemoptysis > review
Endobronchial tuberculosis|y F @w d7-14|Wheeze and cough not responding to inhalers|Localised wheeze|Bronchoscopy: caseous lesions|TB treatment|Stenosis > review
Pulmonary infarction|m @w d3-5|Pleuritic pain and haemoptysis|Pleural rub|CTPA: PE with wedge infarct|Anticoagulation|Cavitation > review
Tumour embolism|o @w d5-10|Rapid breathlessness with cancer|Hypoxia;Raised JVP|CT: normal major vessels;Echo: RV strain|Treat cancer;Supportive|Right heart failure > review
Central sleep apnoea with Cheyne–Stokes breathing|e M @w d2-4|Waxing and waning breathing at night;heart failure|Periodic breathing|Sleep study: central apnoeas|Optimise heart failure;Oxygen at night|Arrhythmia > review
Neuromuscular hypoventilation from myasthenia|m F @i d5-10|Breathless lying flat with weak cough|Weak neck flexion|FVC: 1.1 L|NIV;Treat myasthenia|Respiratory arrest > ICU
Iatrogenic pneumothorax after biopsy|o @w d1-3|Breathless after lung biopsy|Reduced breath sounds|CXR: pneumothorax|Aspiration or drain|Tension > review
Haemopneumothorax|y M @w d3-5|Stab to chest|Reduced breath sounds|CXR: air and fluid level|Chest drain|Ongoing bleeding > surgery
Pulmonary amyloidosis|o @w d3-5|Breathless with nodules|Crackles|Biopsy: amyloid|Treat cause|Haemoptysis > review
Hermansky–Pudlak syndrome lung fibrosis|y @w d3-7|Breathless with albinism and easy bruising|Albinism|CT: fibrosis|Transplant referral|Bleeding > platelet care
Congenital pulmonary airway malformation|i @p d3-7|Lung cyst on antenatal scan, now infection|Crackles|CT: multicystic lesion|Lobectomy|Infection > review
Lung transplant acute rejection|m @w d7-14|Breathless and falling spirometry after transplant|Crackles|Transbronchial biopsy: rejection|High-dose steroids|Chronic rejection > review
CMV pneumonitis after transplant|m @i d10-14|Fever and hypoxia after lung transplant|Crackles|CMV PCR: very high|Ganciclovir IV|Respiratory failure > ICU
Silicotuberculosis|m M @w d14-28|Weight loss in a former miner|Crackles|Sputum: AFB positive;CT: silicotic nodules|TB treatment|Fibrosis > review
# Gastroenterology and hepatology — further diagnoses
@sys gi
@age m
@los 2-6
@nurse Observations and fluid balance;Stool and nutrition charts;Pain and nausea control;Procedure preparation;Liver and bleeding monitoring
@teach Diet and medicines for the condition;Warning signs to report
@pri Make the diagnosis, treat and prevent complications
@rx Omeprazole 20 mg PO daily
Jackhammer oesophagus|m F @w d1-2|Chest pain and food sticking|Normal|Manometry: hypercontractile|Nitrates or calcium-channel blocker|Weight loss > review
Epiphrenic diverticulum|o @w d2-4|Regurgitation at night|Normal|Barium swallow: lower diverticulum|Myotomy with diverticulectomy|Aspiration > review
Oesophageal leiomyoma|m @w d2-3|Slow dysphagia|Normal|EUS: submucosal mass|Enucleation if symptomatic|None > surveillance
Fundic gland polyps on PPI|m F @w d0-1|Polyps on endoscopy|Normal|Biopsy: fundic gland polyps|Reassure;Review PPI|None > reassure
Ménétrier disease|m M @w d3-5|Swelling and weight loss with giant gastric folds|Oedema|Endoscopy: giant folds;Albumin: low|Supportive;Gastrectomy if severe|Gastric cancer > surveillance
Duodenal diverticulum with bleeding|o @w d3-5|Melaena|Pale|Endoscopy: bleeding diverticulum|Endoscopic therapy|Rebleed > review
Radiation enteritis|o F @w d5-7|Diarrhoea and colic years after pelvic radiotherapy|Thin|MRI: thickened ileum|Diet;Loperamide;Surgery if obstruction|Malabsorption > review
Intestinal lymphangiectasia|y @w d3-5|Swelling and low lymphocytes|Oedema|Albumin: low;Biopsy: dilated lacteals|Low-fat medium-chain triglyceride diet|Infection > review
NSAID enteropathy with diaphragm disease|o F @w d3-5|Anaemia and obstruction on long-term NSAIDs|Pale|Capsule: web-like strictures|Stop NSAIDs;Dilatation|Capsule retention > surgery
Small bowel volvulus in an adult|m @w d5-7|Sudden colicky pain and vomiting|Distended|CT: whirl sign|Surgery|Infarction > resection
Adult intussusception with lipoma|m @w d5-7|Intermittent colicky pain|Mass|CT: target sign with lipoma|Resection|Obstruction > urgent
Segmental colitis with diverticulosis|o @w d2-4|Bloody diarrhoea with diverticular disease|Tender left side|Colonoscopy: inflammation between diverticula|Mesalazine|Recurrence > review
Diversion colitis|m @w d1-2|Mucus and blood from rectal stump|Normal|Sigmoidoscopy: inflamed stump|Short-chain fatty acid enemas;Reversal|Persistence > review
Pneumatosis intestinalis|o @w d2-4|Incidental gas in bowel wall;on chemotherapy|Soft abdomen|CT: pneumatosis without portal gas|Observe;Oxygen|Ischaemia > surgery
Sessile serrated lesion|o @w d0-1|Large flat polyp found at colonoscopy|Normal|Histology: SSL with dysplasia|Endoscopic resection|Cancer > surveillance
Anal stenosis after haemorrhoidectomy|m @w d1-2|Narrow painful stools|Tight anus|Clinical|Dilators;Anoplasty|Persistence > review
Levator ani syndrome|m F @w d0-1|Dull rectal ache when sitting|Tender levator|Clinical|Biofeedback;Physiotherapy|Persistence > review
Nodular regenerative hyperplasia|m @w d3-5|Varices without cirrhosis|Splenomegaly|Biopsy: nodular regeneration|Variceal management|Bleeding > review
Granulomatous hepatitis|m @w d5-7|Fever with raised ALP|Hepatomegaly|Biopsy: granulomas|Treat cause|Liver failure > rare
Benign recurrent intrahepatic cholestasis|y @w d2-4|Recurrent itching and jaundice|Jaundice|GGT: normal|Rifampicin for itch|Recurrence > reassure
Liver transplant acute rejection|m @w d7-14|Rising LFTs a week after transplant|Jaundice|Biopsy: rejection|Methylprednisolone IV|Graft loss > review
Post-transplant biliary anastomotic stricture|m @w d3-7|Jaundice months after liver transplant|Jaundice|MRCP: anastomotic stricture|ERCP dilation and stent|Cholangitis > review
Serous cystadenoma of the pancreas|o F @w d0-1|Pancreatic cyst on imaging|Normal|MRI: microcystic honeycomb|Reassure|Growth > review
Mucinous cystic neoplasm of the pancreas|m F @w d3-7|Pancreatic tail cyst in a woman|Normal|EUS: cyst with septations|Distal pancreatectomy|Cancer > surgery
Pancreatic ascites|m M @w d7-14|Massive ascites after pancreatitis|Ascites|Ascitic amylase: very high|ERCP stent;Octreotide|Infection > review
Splenic vein thrombosis with gastric varices|m M @w d3-5|Bleeding gastric varices with chronic pancreatitis|Splenomegaly|CT: splenic vein occlusion|Splenectomy or embolisation|Rebleed > review
Gallbladder empyema|o @w d5-7|Persistent fever with cholecystitis|Tender mass|Ultrasound: pus in gallbladder|Cholecystostomy or surgery;Antibiotics|Perforation > review
Emphysematous cholecystitis|o M @i d5-10|Severe pain and sepsis;diabetic|Peritonism|CT: gas in gallbladder wall|Urgent cholecystectomy;Antibiotics|Perforation > urgent
Porcelain gallbladder|o F @w d1-2|Calcified gallbladder on X-ray|Normal|CT: wall calcification|Cholecystectomy|Cancer > surgery
Gallbladder adenomyomatosis|m @w d0-1|Wall thickening on ultrasound|Normal|Ultrasound: comet-tail artefact|Reassure|None > reassure
Caroli disease|y @w d5-10|Recurrent cholangitis|Hepatomegaly|MRCP: saccular duct dilatation|Antibiotics;Liver resection or transplant|Cholangiocarcinoma > surveillance
Recurrent pyogenic cholangitis|m @w d7-14|Repeated cholangitis;from Southeast Asia|Jaundice|MRCP: intrahepatic stones|Biliary clearance;Surgery|Cholangiocarcinoma > review
Biliary ascariasis|y F @w d3-5|Biliary colic with worms|Tender RUQ|Ultrasound: worm in duct|Albendazole;ERCP removal|Pancreatitis > review
Haemobilia|m @w d5-7|Black stool and jaundice after liver biopsy|Jaundice|CT angiogram: pseudoaneurysm|Embolisation|Shock > urgent
Sphincter of Oddi dysfunction|m F @w d1-3|Biliary-type pain after cholecystectomy|Normal|MRCP: dilated duct;LFTs raised in attacks|Endoscopic sphincterotomy in selected|Pancreatitis > review
Benign biliary stricture after cholecystectomy|m F @w d5-7|Jaundice months after gallbladder surgery|Jaundice|MRCP: common duct stricture|Endoscopic stenting or hepaticojejunostomy|Cholangitis > review
`;
