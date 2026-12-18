// Specific diagnoses: each of the ward conditions comes in its real clinical
// subtypes — the organism grown, the cause, the stage or grade, the score,
// the site, the complication — as a coded final diagnosis would record them.
// Every patient gets one specific diagnosis; each detail carries a nursing or
// medical teaching point. Details never contradict the case's fixed findings.
// DX[condition id] = [[detail name, teaching point, ...values], ...]
export const DX = {
  stemi: [
    ['Culprit lesion', 'The culprit artery decides which territory and which complications to expect.', 'proximal LAD occlusion', 'mid LAD occlusion', 'distal LAD occlusion', 'first diagonal branch occlusion', 'LAD occlusion with a wrap-around apex'],
    ['Time from onset', 'Time is muscle: the earlier the reperfusion, the more heart muscle is saved.', 'reperfused within 2 hours of onset', 'reperfused 2–6 hours after onset', 'reperfused 6–12 hours after onset', 'presented more than 12 hours after onset'],
    ['Left ventricular function', 'Ejection fraction guides heart-failure medicines and device decisions.', 'ejection fraction preserved (≥ 50%)', 'mildly reduced ejection fraction (41–49%)', 'reduced ejection fraction (≤ 40%)'],
    ['Reperfusion', 'Record the reperfusion route: it changes antiplatelet and access-site care.', 'primary PCI via the radial artery', 'primary PCI via the femoral artery', 'thrombolysis then PCI', 'thrombolysis with rescue PCI'],
    ['Arrhythmia', 'Arrhythmias are commonest in the first 48 hours — continuous monitoring.', 'no arrhythmia', 'ventricular fibrillation before arrival, resuscitated', 'non-sustained ventricular tachycardia', 'new atrial fibrillation', 'transient second-degree heart block'],
  ],
  adhf: [
    ['Ejection fraction', 'HFrEF and HFpEF are treated differently: the four pillars apply to HFrEF.', 'reduced ejection fraction (≤ 40%)', 'mildly reduced ejection fraction (41–49%)', 'preserved ejection fraction (≥ 50%)'],
    ['Cause of heart failure', 'Treating the cause prevents the next admission.', 'ischaemic heart disease', 'hypertensive heart disease', 'dilated cardiomyopathy', 'valvular heart disease (aortic stenosis)', 'valvular heart disease (mitral regurgitation)', 'alcohol-related cardiomyopathy'],
    ['Haemodynamic profile', 'Warm/wet needs diuretics; cold/wet may need inotropes.', 'warm and wet', 'cold and wet'],
    ['NYHA class at baseline', 'Baseline function sets the discharge goal.', 'NYHA class II at baseline', 'NYHA class III at baseline', 'NYHA class IV at baseline'],
    ['Kidney function', 'Diuresis can worsen creatinine — check renal function daily.', 'normal kidney function', 'chronic kidney disease stage 3', 'cardiorenal syndrome (creatinine rising)', 'hyponatraemia (sodium 128 mmol/L)'],
  ],
  cap: [
    ['Organism', 'Narrow antibiotics once the organism is known.', 'Streptococcus pneumoniae', 'Haemophilus influenzae', 'Moraxella catarrhalis', 'Staphylococcus aureus', 'Mycoplasma pneumoniae', 'Legionella pneumophila', 'influenza A with bacterial co-infection', 'no organism identified'],
    ['Severity (CURB-65)', 'CURB-65 guides the place of care and antibiotic route.', 'CURB-65 score 1', 'CURB-65 score 2', 'CURB-65 score 3'],
    ['Complication', 'A persistent fever after 48–72 hours means look for a complication.', 'uncomplicated', 'parapneumonic effusion', 'complicated effusion needing a chest drain', 'acute kidney injury', 'new atrial fibrillation'],
    ['Smoking status', 'Every admission is a chance to stop smoking.', 'never smoked', 'current smoker', 'ex-smoker'],
    ['Pneumococcal vaccination', 'Offer vaccination before discharge if due.', 'not vaccinated', 'vaccinated'],
  ],
  copd: [
    ['Trigger', 'Treat the trigger as well as the airways.', 'viral (rhinovirus)', 'Haemophilus influenzae', 'Moraxella catarrhalis', 'Streptococcus pneumoniae', 'Pseudomonas aeruginosa', 'air pollution', 'no cause found'],
    ['Blood gas', 'Respiratory acidosis with pH < 7.35 despite treatment is the trigger for non-invasive ventilation.', 'no acidosis (pH ≥ 7.35)', 'compensated hypercapnia', 'respiratory acidosis needing non-invasive ventilation'],
    ['Blood eosinophils', 'High eosinophils predict a better response to steroids.', 'eosinophils ≥ 0.3 × 10⁹/L', 'eosinophils < 0.3 × 10⁹/L'],
    ['Baseline severity', 'Spirometry grade guides long-term inhalers.', 'GOLD grade 2 (FEV1 50–79%)', 'GOLD grade 3 (FEV1 30–49%)', 'GOLD grade 4 (FEV1 < 30%)'],
    ['Long-term oxygen', 'Home oxygen means a smoking-safety check at home.', 'no home oxygen', 'on long-term home oxygen'],
  ],
  dka: [
    ['Severity', 'Severe DKA (pH < 7.0, bicarbonate < 5) needs a higher-dependency bed.', 'mild (pH 7.25–7.30)', 'moderate (pH 7.00–7.24)', 'severe (pH below 7.00)'],
    ['Precipitant confirmed', 'Find and treat the cause, or DKA returns.', 'missed insulin', 'chest infection', 'urinary infection', 'gastroenteritis', 'insulin pump failure', 'new diagnosis of type 1 diabetes'],
    ['Potassium on arrival', 'Potassium falls fast once insulin starts — replace from the second bag unless above 5.5.', 'potassium above 5.5 mmol/L', 'potassium 3.5–5.5 mmol/L', 'potassium below 3.5 mmol/L'],
    ['Glycaemic control', 'HbA1c shows long-term control and drives education.', 'HbA1c 58 mmol/mol', 'HbA1c 75 mmol/mol', 'HbA1c 97 mmol/mol', 'HbA1c above 110 mmol/mol'],
  ],
  stroke: [
    ['Stroke classification', 'The cause decides secondary prevention.', 'cardioembolic (atrial fibrillation)', 'large-artery atherosclerosis (carotid stenosis)', 'small-vessel disease', 'cause undetermined after full workup'],
    ['Severity (NIHSS)', 'NIHSS sets the baseline and guides thrombolysis and thrombectomy.', 'NIHSS 8 (moderate)', 'NIHSS 12 (moderate)', 'NIHSS 16 (moderately severe)', 'NIHSS 20 (severe)'],
    ['Reperfusion', 'After thrombolysis no antiplatelets for 24 hours and a repeat scan before starting.', 'thrombolysed within 3 hours', 'thrombolysed 3–4.5 hours from onset', 'thrombolysis then thrombectomy', 'thrombectomy alone'],
    ['Swallow', 'Nil by mouth until the swallow is screened — aspiration pneumonia is a leading cause of death.', 'unsafe swallow, nasogastric feeding', 'modified diet and thickened fluids', 'safe swallow by day 3'],
    ['Carotid imaging', 'Symptomatic carotid stenosis above 50% needs urgent surgical review.', 'left carotid stenosis 30%', 'left carotid stenosis 60%', 'left carotid stenosis 80%', 'no carotid disease'],
  ],
  ugib: [
    ['Endoscopic finding', 'Ulcers with stigmata of recent bleeding need endoscopic therapy.', 'Forrest Ia (spurting)', 'Forrest Ib (oozing)', 'Forrest IIa (visible vessel)', 'Forrest IIb (adherent clot)', 'Forrest IIc (flat pigmented spot)', 'Forrest III (clean base)'],
    ['Risk score', 'Glasgow-Blatchford ≥ 1 needs admission; higher scores predict intervention.', 'Glasgow-Blatchford score 8', 'Glasgow-Blatchford score 12', 'Glasgow-Blatchford score 15'],
    ['Helicobacter pylori', 'Eradicating H. pylori prevents re-bleeding.', 'H. pylori positive', 'H. pylori negative'],
    ['Haemostasis', 'Re-bleeding risk is highest in the first 72 hours.', 'adrenaline injection plus clips', 'thermal coagulation plus adrenaline', 'clips alone', 'no therapy needed'],
    ['Transfusion', 'Restrictive transfusion: aim haemoglobin 70–90 g/L unless cardiac disease.', 'no transfusion', '2 units red cells', '4 units red cells'],
  ],
  pancreatitis: [
    ['Severity (revised Atlanta)', 'Organ failure beyond 48 hours makes it severe.', 'mild (no organ failure)', 'moderately severe (transient organ failure)', 'severe (persistent organ failure)'],
    ['Local complication', 'Collections are watched; infected necrosis needs intervention.', 'none', 'acute peripancreatic fluid collection', 'acute necrotic collection', 'walled-off necrosis'],
    ['Gallstone management', 'Cholecystectomy in the same admission prevents recurrence.', 'cholecystectomy this admission', 'ERCP for cholangitis then cholecystectomy', 'cholecystectomy planned within 2 weeks'],
    ['Lipase', 'Lipase above three times normal supports the diagnosis but not severity.', 'lipase 4 × upper limit', 'lipase 10 × upper limit', 'lipase 25 × upper limit'],
    ['Nutrition', 'Early oral or enteral feeding is better than resting the gut.', 'oral diet within 24 hours', 'nasogastric feeding', 'nasojejunal feeding'],
  ],
  appendicitis: [
    ['Operative finding', 'Perforation means longer antibiotics and higher abscess risk.', 'uncomplicated inflamed appendix', 'gangrenous appendix', 'perforated appendix with local pus', 'perforated appendix with generalised peritonitis'],
    ['Appendix position', 'Retrocaecal and pelvic positions cause atypical symptoms.', 'retrocaecal', 'pelvic', 'pre-ileal', 'post-ileal', 'subcaecal'],
    ['Histology', 'Always check histology — a tumour is occasionally found.', 'acute appendicitis', 'acute appendicitis with periappendicitis', 'incidental appendiceal neuroendocrine tumour'],
    ['Post-operative course', 'Fever on day 5–7 suggests a pelvic collection.', 'routine recovery', 'wound infection', 'pelvic collection', 'paralytic ileus'],
  ],
  sbo: [
    ['Cause', 'Adhesions are the commonest cause after previous surgery.', 'adhesional band after appendicectomy', 'adhesions after previous bowel surgery', 'adhesions after previous open cholecystectomy'],
    ['Level of obstruction', 'Higher obstruction vomits early; lower obstruction distends more.', 'proximal jejunal', 'mid small bowel', 'distal ileal'],
    ['Management', 'Water-soluble contrast is both a test and a treatment.', 'resolved with conservative care and oral contrast', 'laparotomy and adhesiolysis', 'laparoscopic adhesiolysis', 'small bowel resection'],
    ['Electrolytes', 'Vomiting and NG losses deplete potassium — replace it.', 'hypokalaemia', 'acute kidney injury', 'metabolic alkalosis', 'electrolytes normal'],
  ],
  cirrhosis: [
    ['Cause', 'Treating the cause can halt progression.', 'alcohol-related liver disease', 'alcohol plus hepatitis C', 'alcohol plus metabolic fatty liver disease'],
    ['Child–Pugh class', 'Child–Pugh predicts survival and drug-dosing caution.', 'Child–Pugh class B', 'Child–Pugh class C'],
    ['Encephalopathy grade (West Haven)', 'Higher grades risk aspiration — protect the airway.', 'grade 2', 'grade 3'],
    ['Precipitant confirmed', 'Every episode has a precipitant — infection, bleeding, constipation, drugs, electrolytes.', 'spontaneous bacterial peritonitis', 'constipation', 'hypokalaemia', 'small variceal bleed', 'sedative use', 'urinary infection'],
    ['MELD score', 'MELD guides transplant referral.', 'MELD 15', 'MELD 20', 'MELD 26'],
  ],
  aki: [
    ['KDIGO stage', 'Stage drives monitoring and when to call the renal team.', 'stage 1', 'stage 2', 'stage 3'],
    ['Main cause', 'Pre-renal AKI usually reverses with fluids and stopping the culprits.', 'dehydration and ibuprofen', 'dehydration and naproxen', 'dehydration and diclofenac', 'diarrhoea and ibuprofen'],
    ['Potassium', 'Potassium above 6.5 or ECG changes needs emergency treatment.', 'potassium normal', 'potassium 5.5–5.9 mmol/L', 'potassium 6.0–6.4 mmol/L', 'potassium ≥ 6.5 mmol/L'],
    ['Recovery', 'Creatinine should fall within 48–72 hours of the right fluids.', 'creatinine back to baseline', 'recovered to a new baseline (CKD)', 'slow recovery over 1 week'],
  ],
  dvt: [
    ['Extent', 'Proximal DVT carries more PE risk than calf DVT.', 'popliteal vein', 'femoral vein', 'femoral and popliteal veins', 'iliofemoral'],
    ['Provocation', 'Provoked clots need 3 months; unprovoked may need longer.', 'provoked by surgery', 'provoked by immobility', 'provoked by oestrogen therapy', 'provoked by long-haul travel', 'unprovoked'],
    ['Anticoagulant', 'Choose by kidney function, weight, interactions and patient choice.', 'apixaban', 'rivaroxaban', 'low molecular weight heparin then edoxaban', 'warfarin with heparin bridging'],
    ['Thrombophilia', 'Testing is only for selected patients and should not change initial treatment.', 'not tested', 'factor V Leiden heterozygous', 'antiphospholipid antibodies negative'],
  ],
  pe: [
    ['Risk class', 'Intermediate-high risk needs close monitoring for collapse.', 'low risk (sPESI 0)', 'intermediate-low risk', 'intermediate-high risk'],
    ['Clot location', 'More central clot means more right-heart strain.', 'saddle embolus', 'bilateral main pulmonary arteries', 'lobar arteries', 'segmental arteries'],
    ['Right ventricle', 'Right ventricular strain on echo or CT raises risk.', 'no right ventricular strain', 'right ventricular dilatation', 'raised troponin and right ventricular strain'],
    ['Treatment', 'Systemic thrombolysis is for haemodynamic collapse only.', 'apixaban', 'rivaroxaban', 'low molecular weight heparin', 'unfractionated heparin infusion'],
    ['Provocation', 'Provoked clots need 3 months of anticoagulation.', 'provoked by orthopaedic surgery', 'provoked by immobility'],
  ],
  cellulitis: [
    ['Site', 'Mark the edge and elevate the limb.', 'left foot to mid-shin', 'right foot to mid-shin'],
    ['Organism', 'Most cellulitis is streptococcal or staphylococcal; MRSA needs a different drug.', 'Streptococcus pyogenes', 'group G streptococcus', 'Staphylococcus aureus (MSSA)', 'MRSA', 'no organism grown'],
    ['Eron class', 'Eron class guides oral vs IV antibiotics.', 'Eron class II', 'Eron class III'],
    ['Complication', 'Pain out of proportion to the skin = necrotising fasciitis until proven otherwise.', 'uncomplicated', 'abscess drained', 'lymphangitis', 'blistering (bullous cellulitis)'],
    ['Portal of entry', 'Treat the portal of entry to prevent recurrence.', 'tinea pedis', 'small wound on the dorsum of the foot', 'tinea pedis and a small foot wound'],
  ],
  urosepsis: [
    ['Organism', 'Narrow to the culture result; ESBL needs a carbapenem or other agent.', 'Escherichia coli', 'Klebsiella pneumoniae', 'Proteus mirabilis', 'Enterococcus faecalis', 'ESBL-producing E. coli', 'Pseudomonas aeruginosa'],
    ['Side', 'Unilateral flank pain points to the affected kidney.', 'left pyelonephritis', 'left pyelonephritis with right-sided cystitis'],
    ['Obstruction', 'Infection behind a stone needs urgent drainage.', 'no obstruction', 'obstructing ureteric stone — nephrostomy', 'obstructing ureteric stone — ureteric stent'],
    ['Bacteraemia', 'Positive blood cultures mean a longer course.', 'blood cultures positive', 'blood cultures negative'],
    ['Sepsis severity', 'Lactate and organ dysfunction define septic shock.', 'sepsis without shock', 'septic shock, fluid-responsive'],
  ],
  sickle: [
    ['Genotype', 'HbSS and HbSβ0 are the most severe genotypes.', 'HbSS', 'HbSβ0-thalassaemia'],
    ['Pain sites', 'Bone pain is from infarction — strong analgesia within 30 minutes.', 'lumbar spine and both tibiae', 'lumbar spine, tibiae and chest', 'long bones and joints'],
    ['Complication', 'Chest pain, fever and new infiltrate = acute chest syndrome.', 'uncomplicated crisis', 'acute chest syndrome on day 2', 'aplastic crisis (parvovirus)', 'splenic sequestration'],
    ['Haemoglobin vs baseline', 'A fall of more than 20 g/L below baseline needs a transfusion review.', 'at baseline', '10 g/L below baseline', '25 g/L below baseline'],
    ['Disease-modifying therapy', 'Hydroxycarbamide reduces crises — review adherence.', 'on hydroxycarbamide', 'not on hydroxycarbamide', 'on regular transfusions'],
  ],
  severemalaria: [
    ['Severity feature', 'Each severe feature needs its own treatment as well as artesunate.', 'impaired consciousness', 'severe anaemia', 'acute kidney injury', 'jaundice with parasitaemia above 5%', 'hypoglycaemia', 'acidosis', 'repeated seizures'],
    ['Parasitaemia', 'Parasite count should fall by day 3 — repeat films.', 'parasitaemia 2%', 'parasitaemia 5%', 'parasitaemia 10%', 'parasitaemia 20%'],
    ['Exposure', 'Travellers have no immunity and deteriorate quickly.', 'visiting friends and relatives', 'resident of an endemic area', 'returning traveller without chemoprophylaxis'],
    ['Post-artesunate haemolysis', 'Check haemoglobin at day 7, 14 and 28 after artesunate.', 'no delayed haemolysis', 'delayed haemolysis at day 14'],
  ],
  typhoid: [
    ['Organism', 'Paratyphoid is clinically similar.', 'Salmonella Typhi', 'Salmonella Paratyphi A'],
    ['Resistance', 'Resistance decides the antibiotic.', 'fully sensitive', 'fluoroquinolone-resistant', 'multidrug-resistant', 'extensively drug-resistant (XDR)'],
    ['Complication', 'Sudden abdominal pain in week 3 = perforation.', 'uncomplicated', 'gastrointestinal bleeding', 'hepatitis', 'encephalopathy'],
    ['Confirmation', 'Blood culture is the key test; serology is unreliable.', 'blood culture positive', 'bone marrow culture positive', 'stool culture positive'],
    ['Carrier screening', 'Food handlers need clearance before returning to work.', 'not a food handler', 'food handler — public health informed'],
  ],
  tb: [
    ['Drug sensitivity', 'Rapid molecular testing for rifampicin resistance changes the regimen.', 'fully sensitive', 'isoniazid-resistant', 'rifampicin-resistant (MDR referral)'],
    ['Extent', 'Cavities mean more infectious.', 'right upper lobe cavity', 'bilateral upper lobe disease', 'right upper lobe without cavity'],
    ['HIV status', 'Test every TB patient for HIV.', 'HIV negative', 'HIV positive, starting antiretrovirals after 2 weeks'],
    ['Smear grade', 'Higher smear grades are more infectious.', 'smear 1+', 'smear 2+', 'smear 3+'],
    ['Contacts', 'Household contacts need screening.', 'household contacts screened', 'workplace contacts to screen'],
  ],
  sepsis: [
    ['Source', 'Source control is as important as antibiotics.', 'anastomotic leak', 'intra-abdominal abscess', 'faecal peritonitis', 'wound infection extending to the fascia'],
    ['Organism', 'Mixed gut flora needs anaerobic cover.', 'Escherichia coli and anaerobes', 'Klebsiella and Bacteroides', 'Enterococcus and E. coli', 'Candida in peritoneal fluid'],
    ['Source control', 'Drain the pus.', 'laparotomy and washout', 'radiological drainage', 'stoma formation'],
    ['Organ support', 'Count the organs failing — each adds mortality.', 'vasopressor only', 'vasopressor and ventilation', 'vasopressor and kidney replacement therapy'],
    ['Lactate', 'A falling lactate shows resuscitation is working.', 'lactate 4.2 falling', 'lactate 6.0 falling', 'lactate 6.0 rising'],
  ],
  hipfx: [
    ['Fracture type', 'Intracapsular displaced fractures are replaced; extracapsular fixed.', 'displaced intracapsular (Garden III)', 'displaced intracapsular (Garden IV)'],
    ['Side', 'Check the side on the consent form and the marking.', 'left hip', 'right hip'],
    ['Delirium', 'Screen daily with a validated tool.', 'no delirium', 'delirium on day 1', 'delirium on day 2'],
    ['Bone health', 'Start bone protection to prevent the next fracture.', 'vitamin D deficiency', 'osteoporosis confirmed', 'not yet assessed'],
    ['Mobility', 'Get up the day after surgery.', 'mobilised day 1', 'mobilised day 2', 'mobilisation delayed by pain'],
  ],
  htn_emerg: [
    ['Target organ damage', 'Damage decides the target and speed of lowering.', 'hypertensive encephalopathy', 'encephalopathy with acute kidney injury', 'encephalopathy with retinopathy (grade 4)'],
    ['Cause', 'Look for a secondary cause in the young or resistant.', 'essential hypertension, poor adherence', 'renal artery stenosis', 'primary aldosteronism', 'chronic kidney disease'],
    ['Lowering', 'Lower by no more than 25% in the first hours to avoid strokes.', 'IV labetalol', 'IV nicardipine', 'IV labetalol then oral amlodipine'],
    ['Imaging', 'PRES may need MRI.', 'CT head normal', 'posterior reversible encephalopathy on MRI'],
  ],
  af: [
    ['Type', 'Type decides rhythm-control options.', 'first detected', 'paroxysmal', 'persistent'],
    ['Stroke risk (CHA₂DS₂-VASc)', 'Score ≥ 2 in men or ≥ 3 in women: anticoagulate.', 'score 2', 'score 3', 'score 4', 'score 5'],
    ['Bleeding risk (ORBIT/HAS-BLED)', 'Bleeding scores flag fixable risks — they rarely stop anticoagulation.', 'low bleeding risk', 'moderate bleeding risk', 'high bleeding risk — fix reversible factors'],
    ['Trigger', 'Treat the trigger.', 'alcohol', 'infection', 'hyperthyroidism', 'no trigger found'],
    ['Echo', 'Structural heart disease changes the choice of drugs.', 'normal echo', 'dilated left atrium', 'mitral regurgitation'],
  ],
  meningitis: [
    ['Organism', 'Contacts need prophylaxis for meningococcus.', 'Neisseria meningitidis group B', 'Neisseria meningitidis group C', 'Neisseria meningitidis group W', 'Neisseria meningitidis group Y', 'meningococcus on PCR only (cultures sterile after antibiotics)'],
    ['CSF', 'Bacterial CSF: high neutrophils, high protein, low glucose.', 'CSF neutrophils 1200, glucose ratio 0.2', 'CSF neutrophils 3500, glucose ratio 0.1', 'CSF neutrophils 800, glucose ratio 0.3'],
    ['Complication', 'Hearing tests are needed after bacterial meningitis.', 'none', 'hearing loss', 'seizures', 'hydrocephalus'],
    ['Public health', 'Notify on suspicion, not confirmation.', 'notified, contacts given prophylaxis', 'notified, no close contacts'],
  ],
  tbi: [
    ['Imaging', 'Midline shift above 5 mm needs urgent neurosurgery.', 'right subdural 10 mm, midline shift 6 mm', 'right subdural 12 mm, midline shift 8 mm', 'right subdural with contusions', 'right subdural and skull fracture'],
    ['Surgery', 'Post-craniotomy: neuro obs, head up 30°, avoid hypotension.', 'craniotomy and evacuation', 'decompressive craniectomy', 'burr holes'],
    ['Secondary injury', 'Avoid hypoxia, hypotension, fever and high glucose.', 'none', 'post-traumatic seizure', 'hyponatraemia'],
    ['Associated injury', 'Secondary survey finds what the head injury hides.', 'none', 'cervical spine injury excluded on CT', 'rib fractures', 'wrist fracture'],
  ],
  burns: [
    ['Depth mix', 'Full-thickness areas need grafting.', 'mostly partial thickness', 'mixed partial and full thickness', 'mostly full thickness'],
    ['Inhalation injury', 'Early intubation before the airway swells.', 'inhalation injury, intubated', 'inhalation injury, airway watched closely', 'carbon monoxide poisoning'],
    ['Escharotomy', 'Circumferential burns cut off circulation — check pulses hourly.', 'left arm escharotomy', 'left arm and chest escharotomy'],
    ['Wound infection', 'Burns lose the skin barrier — watch for sepsis.', 'none', 'Pseudomonas wound colonisation', 'Staphylococcus aureus wound infection'],
  ],
  asthma: [
    ['Response', 'Measure peak flow before and after treatment — a poor response needs senior and ICU review.', 'peak flow 60% of best after 1 hour', 'peak flow 75% of best after 4 hours', 'slow response over 24 hours'],
    ['Trigger', 'Find and avoid the trigger.', 'viral infection', 'allergen exposure', 'stopped inhaled steroid', 'cold air', 'NSAID sensitivity'],
    ['Phenotype', 'Allergic eosinophilic asthma may qualify for biologics.', 'allergic eosinophilic', 'non-allergic', 'obesity-related'],
    ['Control before admission', 'Two admissions a year = specialist review.', 'well controlled', 'poorly controlled', 'two admissions this year'],
  ],
  anaphylaxis: [
    ['Trigger', 'Record the exact trigger and report it.', 'co-amoxiclav', 'ceftriaxone', 'piperacillin–tazobactam', 'teicoplanin'],
    ['Reaction grade', 'Grade guides observation time.', 'grade 3 (airway and circulation)', 'grade 4 (cardiac arrest averted)'],
    ['Adrenaline doses', 'Refractory anaphylaxis (2 doses) needs an infusion.', 'one IM dose', 'two IM doses', 'refractory — adrenaline infusion'],
    ['Mast cell tryptase', 'Take tryptase at 0–2 h, 1–4 h and baseline.', 'tryptase raised', 'tryptase normal'],
  ],
  thyroidstorm: [
    ['Thyroid eye disease', 'Graves eye disease needs eye checks — corneal exposure and optic nerve compression.', 'mild thyroid eye disease', 'moderate-to-severe thyroid eye disease'],
    ['Burch–Wartofsky score', 'Score ≥ 45 is highly suggestive.', 'score 45', 'score 55', 'score 70'],
    ['Precipitant', 'Treat the trigger.', 'infection', 'stopped antithyroid drugs', 'surgery', 'iodinated contrast'],
    ['Heart', 'Heart failure needs careful beta-blocker titration.', 'AF with fast rate', 'high-output heart failure', 'sinus tachycardia'],
  ],
  addison: [
    ['Cause', 'Autoimmune adrenalitis is commonest; tuberculosis worldwide.', 'autoimmune adrenalitis', 'tuberculous adrenalitis', 'adrenal haemorrhage'],
    ['Precipitant', 'Sick-day rules double the dose in illness.', 'gastroenteritis', 'infection', 'missed doses', 'surgery'],
    ['Electrolytes', 'Hyponatraemia and hyperkalaemia are classic in primary disease.', 'sodium 124, potassium 5.9', 'sodium 128, potassium 5.4', 'sodium 131, potassium 5.0'],
    ['Steroid card', 'Every patient needs a steroid emergency card.', 'card issued', 'card already held'],
  ],
  etoh: [
    ['Withdrawal severity (CIWA-Ar)', 'Scores guide symptom-triggered benzodiazepines.', 'CIWA-Ar 16', 'CIWA-Ar 22', 'CIWA-Ar 28'],
    ['Complication', 'Wernicke needs high-dose IV thiamine before glucose.', 'none', 'withdrawal seizure', 'Wernicke encephalopathy suspected', 'hypomagnesaemia'],
    ['Liver', 'Check for liver disease in every heavy drinker.', 'fatty liver', 'alcohol-related hepatitis', 'compensated cirrhosis'],
    ['Units', 'Record units per week to plan detoxification and follow-up.', '80 units/week', '120 units/week', '160 units/week'],
  ],
  paracetamolod: [
    ['Ingestion', 'Staggered overdoses cannot use the nomogram — treat.', 'single acute ingestion', 'staggered ingestion over 24 hours', 'ingestion time unknown'],
    ['Level vs treatment line', 'Above the line = treat with acetylcysteine.', 'above the treatment line', 'well above the treatment line'],
    ['Liver injury', 'Rising INR and ALT mean hepatic injury.', 'no liver injury', 'raised ALT', 'raised ALT and INR'],
    ['Mental health', 'Every intentional overdose needs a psychosocial assessment.', 'low ongoing risk', 'moderate risk — community follow-up', 'high risk — psychiatric admission'],
  ],
  gbs: [
    ['Variant', 'Variants differ in pattern and recovery.', 'acute inflammatory demyelinating polyneuropathy', 'acute motor axonal neuropathy', 'acute motor and sensory axonal neuropathy'],
    ['Preceding infection', 'Campylobacter is linked to the axonal forms.', 'Campylobacter jejuni', 'cytomegalovirus', 'upper respiratory infection'],
    ['Treatment', 'IV immunoglobulin or plasma exchange speeds recovery.', 'IV immunoglobulin', 'plasma exchange'],
    ['Breathing', 'FVC below 20 mL/kg = ICU.', 'FVC stable', 'FVC falling — ICU review', 'ventilated'],
    ['Autonomic', 'Autonomic instability causes arrhythmias.', 'none', 'labile blood pressure', 'bradyarrhythmias'],
  ],
  febneut: [
    ['Underlying cancer', 'The cancer and regimen predict neutropenia length.', 'breast cancer on docetaxel', 'breast cancer on epirubicin and cyclophosphamide', 'breast cancer on FEC-T chemotherapy'],
    ['Source', 'Lines are a common source.', 'PICC line infection', 'no source found', 'mucositis', 'chest infection'],
    ['Organism', 'Gram-negatives kill fastest — antibiotics within 1 hour.', 'coagulase-negative staphylococcus', 'Escherichia coli', 'Pseudomonas aeruginosa', 'Staphylococcus aureus', 'cultures negative'],
    ['Risk (MASCC)', 'Low-risk patients may switch to oral antibiotics sooner.', 'MASCC ≥ 21 (lower risk)', 'MASCC < 21 (higher risk)'],
    ['Neutrophils', 'Recovery is when neutrophils rise above 0.5 × 10⁹/L.', 'neutrophils 0.1', 'neutrophils 0.3', 'neutrophils 0.0'],
  ],
  hivpcp: [
    ['CD4 count', 'Low CD4 means more opportunistic infections.', 'CD4 18', 'CD4 45', 'CD4 90', 'CD4 140'],
    ['Severity', 'PaO₂ below 9.3 kPa needs steroids.', 'moderate (PaO₂ 8.5 kPa)', 'severe (PaO₂ 7.0 kPa)'],
    ['Other infection', 'Screen for co-infections.', 'none', 'oral candidiasis', 'cytomegalovirus viraemia', 'latent tuberculosis'],
    ['Antiretroviral start', 'Start antiretrovirals within 2 weeks of PCP treatment.', 'started at week 2', 'started at week 1'],
  ],
  hyperk_ckd: [
    ['Potassium', 'Higher levels and ECG changes need faster action.', 'potassium 6.6 mmol/L', 'potassium 7.2 mmol/L', 'potassium 7.8 mmol/L'],
    ['ECG', 'ECG changes = calcium gluconate now.', 'peaked T waves', 'broad QRS', 'bradycardia'],
    ['Cause of ESKD', 'The cause guides long-term care.', 'diabetic kidney disease', 'hypertensive nephropathy', 'glomerulonephritis', 'polycystic kidney disease'],
    ['Precipitant', 'Prevent the next episode.', 'missed dialysis', 'dietary potassium', 'ACE inhibitor', 'fistula malfunction'],
  ],
  dfu: [
    ['Wagner grade', 'Deeper ulcers need surgery.', 'grade 3 (osteomyelitis)', 'grade 3 (deep abscess)'],
    ['Organism', 'Deep tissue samples beat swabs.', 'Staphylococcus aureus', 'MRSA', 'streptococci', 'mixed with anaerobes', 'Pseudomonas aeruginosa'],
    ['Perfusion', 'Poor perfusion stops healing — revascularise first.', 'ABPI 0.9', 'ABPI 0.6', 'toe pressure 30 mmHg'],
    ['Surgery', 'Remove dead bone to control infection.', 'debridement', 'first ray amputation', 'toe amputation'],
    ['Glycaemic control', 'High glucose impairs healing and immunity.', 'HbA1c 64 mmol/mol', 'HbA1c 82 mmol/mol', 'HbA1c 100 mmol/mol'],
  ],
  preeclampsia: [
    ['Severe feature', 'Severe features mean delivery planning.', 'severe hypertension', 'HELLP syndrome', 'neurological symptoms', 'thrombocytopenia', 'raised liver enzymes'],
    ['Gestation', 'Steroids before 34 weeks for lung maturity.', '32 weeks', '34 weeks', '36 weeks'],
    ['Fetal status', 'Growth restriction affects timing.', 'normal growth', 'growth restriction (< 10th centile)', 'abnormal umbilical artery Doppler'],
    ['Delivery', 'Delivery is the cure.', 'induction of labour', 'caesarean section', 'expectant management 48 hours'],
  ],
  pph: [
    ['Cause (four Ts)', 'Tone, trauma, tissue, thrombin.', 'tone (atony)', 'tone with retained tissue', 'tone with coagulopathy'],
    ['Blood loss', 'Major PPH above 1000 mL.', '1000 mL', '1500 mL', '2000 mL', '2500 mL'],
    ['Intervention', 'Escalate: drugs → balloon → surgery.', 'uterotonics only', 'intrauterine balloon', 'compression suture', 'hysterectomy'],
    ['Delivery', 'Mode of birth changes the likely cause.', 'vaginal birth', 'instrumental birth'],
  ],
  labour: [
    ['Parity', 'First labours are longer.', 'first baby', 'second baby', 'third baby'],
    ['Analgesia', 'Offer the full range.', 'nitrous oxide', 'epidural', 'pethidine (meperidine)', 'no analgesia'],
    ['Outcome', 'Record the third stage management.', 'spontaneous vaginal birth', 'assisted vaginal birth', 'emergency caesarean'],
    ['Perineum', 'Check carefully for tears.', 'intact', 'first-degree tear', 'second-degree tear'],
  ],
  ectopic: [
    ['Site', 'Tubal ectopics are commonest.', 'left ampullary', 'left isthmic', 'left fimbrial'],
    ['Surgery', 'Salpingectomy if the other tube is healthy.', 'laparoscopic salpingectomy', 'laparoscopic salpingotomy', 'laparotomy'],
    ['Blood loss', 'Haemoperitoneum is common.', 'haemoperitoneum 500 mL', 'haemoperitoneum 1000 mL', 'haemoperitoneum 1500 mL'],
    ['Rhesus', 'Anti-D if Rhesus negative and surgically managed.', 'Rhesus negative — anti-D given', 'Rhesus positive'],
  ],
  gdm: [
    ['Diagnosis', 'Diagnosed by oral glucose tolerance test.', 'OGTT fasting 5.8', 'OGTT 2-h 8.6', 'OGTT fasting 6.2 and 2-h 9.1'],
    ['Treatment', 'Diet first, then metformin, then insulin.', 'diet alone', 'metformin', 'metformin plus insulin', 'insulin alone'],
    ['Fetal growth', 'Macrosomia changes delivery planning.', 'normal growth', 'estimated weight above 90th centile', 'polyhydramnios'],
    ['Postnatal', 'Test glucose 6–13 weeks after birth; lifelong risk of type 2 diabetes.', 'follow-up booked', 'breastfeeding planned'],
  ],
  bronchiolitis: [
    ['Virus', 'RSV is commonest.', 'respiratory syncytial virus', 'rhinovirus', 'human metapneumovirus', 'RSV with rhinovirus'],
    ['Support', 'High-flow is for increased work of breathing.', 'low-flow oxygen', 'high-flow nasal cannula', 'CPAP'],
    ['Feeding', 'Feed less, more often; NG feeds if intake below 50–75%.', 'breastfeeding', 'nasogastric feeds', 'IV fluids'],
    ['Risk', 'Prematurity and heart disease raise risk.', 'born at 34 weeks', 'born at 34 weeks with chronic lung disease'],
  ],
  pedsmalaria: [
    ['Severity', 'Each severe feature needs its own care.', 'cerebral malaria', 'severe anaemia', 'respiratory distress (acidosis)', 'hypoglycaemia'],
    ['Haemoglobin', 'Transfuse if below 50 g/L or with distress.', 'haemoglobin 40 g/L', 'haemoglobin 45 g/L', 'haemoglobin 52 g/L'],
    ['Parasitaemia', 'Repeat films to confirm clearance.', 'parasitaemia 5%', 'parasitaemia 10%', 'parasitaemia 20%'],
    ['Prevention', 'Insecticide-treated nets save lives.', 'no bed net', 'bed net in poor condition'],
  ],
  gastro_dehyd: [
    ['Virus', 'Rotavirus is commonest in young children.', 'rotavirus', 'norovirus', 'adenovirus', 'no organism identified'],
    ['Sodium', 'Hypernatraemia must be corrected slowly.', 'isonatraemic', 'hypernatraemic (sodium 152)', 'hyponatraemic (sodium 131)'],
    ['Rehydration', 'Use ORS when possible.', 'IV bolus then ORS', 'nasogastric ORS', 'IV fluids for 24 hours'],
    ['Weight loss', 'Weight loss estimates the deficit.', '7% weight loss', '10% weight loss'],
  ],
  febsz: [
    ['Temperature at the seizure', 'It is the rise of the fever, not its height, that triggers the seizure — antipyretics do not prevent recurrence.', '38.6 °C', '39.2 °C', '40.1 °C'],
    ['Seizure', 'Simple: generalised, under 15 minutes, once in 24 hours.', 'single generalised seizure, 3 minutes', 'single generalised seizure, 5 minutes'],
    ['Family history', 'Family history raises recurrence risk.', 'none', 'parent had febrile seizures'],
    ['Recurrence risk', 'One in three have another febrile seizure.', 'first seizure', 'second seizure'],
  ],
  neojaundice: [
    ['Cause', 'Haemolysis needs closer monitoring.', 'physiological jaundice', 'breastfeeding jaundice', 'ABO incompatibility', 'Rhesus haemolytic disease', 'G6PD deficiency'],
    ['Bilirubin', 'Compare the level with the treatment threshold for age.', 'below the exchange line', 'near the exchange line'],
    ['Phototherapy', 'Eye protection and feeding during phototherapy.', 'single phototherapy', 'multiple phototherapy'],
    ['Feeding', 'Good feeding clears bilirubin.', 'exclusive breastfeeding with support', 'expressed breast milk top-ups', 'formula top-ups'],
  ],
  croup: [
    ['Virus', 'Parainfluenza is commonest.', 'parainfluenza', 'RSV', 'influenza'],
    ['Westley score', 'Score guides treatment.', 'Westley 4 (moderate)', 'Westley 6 (moderate)', 'Westley 8 (severe)'],
    ['Response', 'Nebulised adrenaline lasts about 2 hours — watch for rebound.', 'settled with steroid', 'needed nebulised adrenaline once', 'needed nebulised adrenaline twice'],
  ],
  sam: [
    ['Type', 'Oedematous malnutrition needs careful fluid handling.', 'oedematous (kwashiorkor)', 'marasmic kwashiorkor'],
    ['Complication', 'Hypoglycaemia, hypothermia and infection are the killers.', 'hypoglycaemia', 'hypothermia', 'pneumonia', 'diarrhoea', 'septicaemia'],
    ['Phase', 'Stabilise first; catch-up growth later.', 'stabilisation phase', 'transition phase', 'rehabilitation phase'],
    ['HIV status', 'Test every malnourished child.', 'HIV negative', 'HIV exposed', 'HIV positive'],
  ],
  psychosis: [
    ['Diagnosis', 'Diagnosis evolves with time.', 'brief psychotic disorder', 'schizophreniform disorder', 'schizophrenia', 'substance-induced psychosis'],
    ['Risk', 'Risk drives observation level.', 'low risk', 'risk to others', 'risk of self-neglect'],
    ['Legal status', 'Know the patient’s legal status and rights.', 'informal', 'detained under mental health law'],
    ['Substance use', 'Cannabis worsens outcomes.', 'none', 'daily cannabis', 'stimulants'],
  ],
  mdd_si: [
    ['Severity', 'Severity guides treatment.', 'moderate', 'severe without psychosis', 'severe with psychosis'],
    ['Suicide risk', 'Risk guides observation.', 'intermittent observation', 'constant observation'],
    ['Treatment', 'Combine medicine and talking therapy.', 'sertraline and psychological therapy', 'switched to mirtazapine', 'ECT considered'],
    ['Precipitant', 'Address social factors.', 'bereavement', 'job loss', 'relationship breakdown', 'chronic illness'],
  ],
  opioidod: [
    ['Opioid', 'Long-acting opioids outlast naloxone.', 'heroin', 'methadone', 'fentanyl', 'oxycodone'],
    ['Co-ingestion', 'Mixed overdoses deepen respiratory depression.', 'none', 'alcohol', 'benzodiazepines', 'gabapentinoids'],
    ['Complication', 'Watch for aspiration and rhabdomyolysis.', 'none', 'aspiration pneumonia', 'rhabdomyolysis', 'compartment syndrome'],
    ['Naloxone doses', 'Recurring sedation may need an infusion.', 'one dose', 'two doses', 'naloxone infusion'],
  ],
  hypoglycaemia: [
    ['Drug', 'Long-acting sulfonylureas cause prolonged hypoglycaemia.', 'gliclazide', 'glibenclamide (glyburide)', 'glimepiride'],
    ['Kidney function', 'Reduced kidney function prolongs sulfonylurea action.', 'eGFR 32', 'eGFR 37', 'eGFR 42'],
    ['Recurrence', 'Monitor glucose for at least 24 hours.', 'no recurrence', 'recurrence at 6 hours', 'recurrence at 12 hours'],
    ['Plan', 'Review the diabetes plan before discharge.', 'stop sulfonylurea', 'reduce sulfonylurea', 'switch to a DPP-4 inhibitor'],
  ],
};

// Recorded for every admission whatever the condition: the nutrition screen.
const NUTRITION = ['Nutrition screen', 'Screen every admission with a validated tool (adults: MUST; children: a paediatric tool). High risk → dietitian referral and a food chart; malnutrition slows healing and recovery.', 'low nutritional risk', 'medium nutritional risk', 'high nutritional risk'];
const axesOf = (id) => (DX[id] ? [...DX[id], NUTRITION] : null);

/** How many distinct specific diagnoses exist. */
export function dxCount() {
  let n = 0; for (const id of Object.keys(DX)) n += axesOf(id).reduce((a, ax) => a * (ax.length - 2), 1);
  return n;
}

/** One specific diagnosis for a patient of condition c. */
export function dxFor(c, r = Math.random) {
  const axes = axesOf(c.id); if (!axes) return null;
  const parts = axes.map(([name, tip, ...vals]) => [name, vals[Math.floor(r() * vals.length)], tip]);
  return { label: `${c.name.split(' (')[0]} — ${parts.slice(0, -1).map((p) => p[1]).join('; ')}`, parts };
}
