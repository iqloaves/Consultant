// Further cardiology, syncope, older-adult and end-of-life diagnoses (format in build.js).
export default `
# Cardiology — further diagnoses
@sys cardio
@age o
@los 2-6
@nurse Cardiac monitoring and 12-lead ECGs;Observations and fluid balance;Pain assessment;Medicines and secondary prevention;Cardiac rehabilitation referral
@teach Heart medicines and what each one does;Chest pain and breathlessness action plan
@pri Stabilise the heart and start evidence-based treatment
@rx Aspirin 75 mg PO daily
Infective endocarditis with septic cerebral emboli|m M @i d28-42|Fever, new murmur and sudden weakness|Hemiparesis;Splinter haemorrhages|Blood cultures;MRI: multiple emboli|IV antibiotics;Early surgery discussion|Haemorrhagic transformation > avoid anticoagulation
Cardiac device lead endocarditis|o M @w d28-42|Fever months after pacemaker|Normal pocket|Blood cultures: Staphylococcus;TOE: lead vegetation|Complete device extraction;IV antibiotics|Septic emboli > review
Large pericardial effusion without tamponade|o F @w d3-5|Breathless with large effusion on echo|Quiet heart sounds|Echo: 3 cm effusion, no tamponade|Treat cause;Drain if diagnostic|Tamponade > repeat echo
Myopericarditis|y M @w d2-4|Pleuritic chest pain with raised troponin after virus|Pericardial rub|Troponin raised;MRI: myocardial oedema|NSAID;Colchicine;Avoid exercise|Arrhythmia > monitor
Hypersensitivity myocarditis|m @w d5-7|Rash, eosinophilia and heart failure on new drug|Rash|Eosinophils high;MRI|Stop drug;Steroids|Heart failure > review
Diphtheritic myocarditis|c @i d14-28|Heart block 2 weeks after a grey throat membrane|Bradycardia|Culture: Corynebacterium diphtheriae|Antitoxin;Pacing|Death > urgent
Dynamic left ventricular outflow obstruction in sepsis|o F @i d3-5|Worsening low BP with inotropes|Systolic murmur|Echo: LVOT gradient with SAM|Fluids;Stop inotropes;Beta-blocker|Shock > urgent
Heart failure with reduced ejection fraction (new diagnosis)|o M @w d5-7|Breathless and swollen ankles with EF 25%|Raised JVP;Crackles|Echo: EF 25%;BNP high|Diuretic;Four pillars of therapy titration|Sudden death > ICD review
Out-of-hospital cardiac arrest with return of circulation|m M @i d7-14|Collapsed at a gym and was shocked by a bystander|Ventilated|ECG;Angiography;CT head|Temperature control;Coronary angiography|Hypoxic brain injury > prognostication
Ventricular fibrillation cardiac arrest|m M @i d5-10|Collapse with VF on monitor|Pulseless|Rhythm: VF|Defibrillation;Adrenaline and amiodarone|Brain injury > post-arrest care
Pulseless electrical activity arrest|o @i d3-7|Collapse with organised rhythm but no pulse|Pulseless|Echo during arrest|CPR;Find reversible causes|Death > urgent
Micturition syncope|m M @w d0-1|Fainted while passing urine at night|Normal|ECG;Orthostatic BP|Sit to void at night|Injury > advice
Cough syncope|m M @w d0-1|Faints after coughing fits;COPD|Normal|ECG|Treat cough|Driving > advice
Postprandial hypotension|e @w d1-3|Falls after meals|Postural drop after eating|BP before and after meals|Small meals;Caffeine|Falls > review
Pure autonomic failure|o M @w d3-5|Severe dizziness on standing for years|Drop 40 mmHg without heart rate rise|Autonomic testing;Noradrenaline low|Fludrocortisone;Midodrine|Falls > review
Isolated systolic hypertension in an older adult|e F @w d0-1|BP 180/70|Wide pulse pressure|ECG;Renal function|Calcium channel blocker|Stroke > control
Arrhythmic mitral valve prolapse|y F @w d2-4|Palpitations and syncope with MVP|Mid-systolic click|MRI: papillary fibrosis;Holter: ventricular ectopy|Beta-blocker;ICD if VT|Sudden death > review
Bioprosthetic valve degeneration|o @w d3-5|Breathless 12 years after tissue valve|Murmur|Echo: severe stenosis|Valve-in-valve TAVI|Heart failure > review
Implantable defibrillator deactivation at end of life|e M @w d1-3|Dying patient with an ICD|Frail|Clinical|Discussion and deactivation|Distressing shocks > deactivate
Stable angina|o M @w d1-2|Chest tightness on hills relieved by rest|Normal|CT coronary angiography|Antianginal drugs;Secondary prevention|MI > education
Anterior STEMI|m M @i d5-7|Crushing chest pain with ST elevation V1–V4|Sweaty|ECG: anterior ST elevation;Troponin|Primary PCI|LV thrombus > echo
Left main coronary artery disease|o M @w d5-10|Angina with left main stenosis|Normal|Angiography: 70% left main|CABG|Sudden death > urgent
Anomalous coronary artery in an athlete|t M @w d3-5|Exertional syncope in a footballer|Normal|CT coronary angiography: anomalous origin|Surgical repair;No competitive sport|Sudden death > restrict exercise
Cardiac rehabilitation after myocardial infarction|m M @w d0-1|Recovering after MI and stent|Normal|Exercise test|Supervised exercise;Lifestyle and medicines|Recurrence > adherence
# Older adults and end of life — further diagnoses
@sys neuro
@age e
@los 3-10
@nurse Comprehensive geriatric assessment;Delirium screening and orientation;Falls and pressure-area care;Nutrition, hydration and continence;Family and carer involvement
@teach What to expect and how families can help;Who to call
@pri Treat what is reversible and keep the person comfortable and independent
@rx Paracetamol 1 g PO 6-hourly
Mixed Alzheimer and vascular dementia|e F @w d3-7|Gradual memory loss with stepwise falls|Cognitive impairment|MRI: atrophy and small vessel disease|Cholinesterase inhibitor;Vascular risk control|Delirium > review
Parkinson disease dementia|e M @w d3-7|Memory problems years after Parkinson diagnosis|Bradykinesia|Cognitive testing|Rivastigmine;Avoid antipsychotics|Hallucinations > review
Parkinsonism–hyperpyrexia syndrome|o M @i d3-7|Rigid and feverish after missed levodopa|Rigidity;Fever|CK: high|Restart dopaminergic drugs urgently;Cooling|Death > urgent
Parkinson disease while nil by mouth|o M @w d2-5|Unable to swallow tablets after surgery|Worsening rigidity|Clinical|Rotigotine patch or NG levodopa on time|Parkinsonism–hyperpyrexia > time-critical medicines
Asymptomatic bacteriuria in an older adult|e F @w d0-1|Positive dipstick with no urinary symptoms|Normal|Urine culture: E. coli|Do not treat;Look for other causes of confusion|Antibiotic harm > stewardship
Functional urinary incontinence|e F @w d1-3|Cannot reach the toilet in time due to arthritis|Reduced mobility|Bladder diary|Toileting schedule;Commode;Mobility aids|Falls > review
Pubic ramus fracture|e F @w d5-10|Cannot walk after a fall;hip X-ray normal|Groin tenderness|CT pelvis: rami fractures|Analgesia;Mobilise as able;Bone health|Immobility > physio
Palliative care in end-stage liver disease|m M @w d5-10|Recurrent ascites and confusion not for transplant|Jaundice;Ascites|Clinical|Symptom control;Long-term ascitic drain|Hepatic encephalopathy > lactulose
Withdrawal of life-sustaining treatment in intensive care|o @i d1-3|Family meeting agrees treatment is no longer helping|Ventilated|Clinical|Comfort-focused care;Family support|Distress > chaplaincy and support
`;
