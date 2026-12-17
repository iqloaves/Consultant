// Values bank — the numbers every nurse and doctor must know by heart, each
// paired with the authority that sets or publishes it. Powers the compulsory
// memorisation session on every entry and the tablet's Values tab.
//
// Lines: category | what | value | authority (a key of AUTH or literal text).
// Reference intervals vary between laboratories and guidelines are revised:
// always follow the local range and the current edition.

import { LABS, RHYTHMS } from './labs.js';
import { NORMS } from './careplans/index.js';
import { DRUGS } from './drugs.js';

export const AUTH = {
  LAB: 'Laboratory reference interval (typical adult; local ranges vary)',
  WHO: 'World Health Organization (WHO)',
  NICE: 'National Institute for Health and Care Excellence (NICE)',
  BTS: 'British Thoracic Society (BTS)',
  BTSSIGN: 'BTS/SIGN British guideline on the management of asthma',
  SIGN: 'Scottish Intercollegiate Guidelines Network (SIGN)',
  KDIGO: 'Kidney Disease: Improving Global Outcomes (KDIGO)',
  GOLD: 'Global Initiative for Chronic Obstructive Lung Disease (GOLD)',
  GINA: 'Global Initiative for Asthma (GINA)',
  ESC: 'European Society of Cardiology (ESC)',
  AHA: 'American Heart Association / American College of Cardiology',
  RCUK: 'Resuscitation Council UK / European Resuscitation Council (2021)',
  RCP: 'Royal College of Physicians — NEWS2 (2017)',
  SSC: 'Surviving Sepsis Campaign (2021)',
  SEP3: 'Sepsis-3 international consensus definitions (2016)',
  ADA: 'American Diabetes Association — Standards of Care',
  JBDS: 'Joint British Diabetes Societies for Inpatient Care (JBDS)',
  BSH: 'British Society for Haematology (BSH)',
  RCOG: 'Royal College of Obstetricians and Gynaecologists (RCOG)',
  FIGO: 'International Federation of Gynecology and Obstetrics (FIGO)',
  ACOG: 'American College of Obstetricians and Gynecologists (ACOG)',
  EASL: 'European Association for the Study of the Liver (EASL)',
  BSG: 'British Society of Gastroenterology (BSG)',
  AAGBI: 'Association of Anaesthetists (UK & Ireland)',
  ICRP: 'International Commission on Radiological Protection (ICRP)',
  UKHSA: 'UK Health Security Agency (UKHSA)',
  CDC: 'US Centers for Disease Control and Prevention (CDC)',
  ALSG: 'Advanced Life Support Group — paediatric reference ranges',
  BNF: 'British National Formulary (BNF)',
  BNFC: 'British National Formulary for Children (BNFC)',
  FORM: 'National formulary / product licence — usual adult dose (check local formulary)',
  UKKA: 'UK Kidney Association (UKKA)',
  SFE: 'Society for Endocrinology emergency guidance',
  EPUAP: 'NPIAP/EPUAP/PPPIA international pressure injury guideline (2019)',
  BAPEN: 'BAPEN — Malnutrition Universal Screening Tool (MUST)',
  MHA: 'Mental Health Act 1983 (England & Wales)',
  ECGC: 'Standard ECG recording convention',
  SI: 'SI unit conversion (standard)',
  BAPM: 'British Association of Perinatal Medicine (BAPM)',
  BSPED: 'British Society for Paediatric Endocrinology and Diabetes (BSPED)',
  ILAE: 'International League Against Epilepsy (ILAE)',
  NPSA: 'National Patient Safety Agency / NHS England safety alert',
  CMO: 'UK Chief Medical Officers’ guidelines',
  DEV: 'Developmental norms (WHO Multicentre Growth Reference Study)',
  BBA: 'British Burn Association (BBA)',
  ACS: 'American College of Surgeons — haemorrhage classification',
  ESE: 'European clinical practice guideline on hyponatraemia (2014)',
  UDMI: 'Fourth Universal Definition of Myocardial Infarction (2018)',
  ASA: 'American Society of Anesthesiologists (ASA)',
  BTF: 'Brain Trauma Foundation (2016)',
  AASLD: 'American Association for the Study of Liver Diseases (AASLD)',
  FITUK: 'Forum for Injection Technique (FIT UK)',
  RM: 'Royal Marsden Manual of Clinical Nursing Procedures',
  MHRA: 'Medicines and Healthcare products Regulatory Agency (MHRA)',
  ISMP: 'Institute for Safe Medication Practices (ISMP)',
  NHS: 'NHS England national programme',
  NOS: 'Royal Osteoporosis Society / SACN',
  WHOAQ: 'WHO Global Air Quality Guidelines (2021)',
  WHOW: 'WHO Guidelines for Drinking-water Quality',
  HSE: 'Health and Safety Executive (UK) — Control of Noise at Work Regulations 2005',
  UKSS: 'UK Sepsis guidance (NICE NG51)',
  ERA: 'European Society of Hypertension (ESH)',
  EAS: 'ESC/EAS dyslipidaemia guideline (2019)',
  APA: 'Association of Paediatric Anaesthetists / ESAIC fasting consensus',
  IDSA: 'Infectious Diseases Society of America / ASHP (2020)',
  BHIVA: 'British HIV Association (BHIVA)',
  ESETT: 'NICE NG217 (epilepsies) with ILAE definitions',
  KRO: 'Kroenke, Spitzer & Williams (2001) — PHQ-9',
  SPI: 'Spitzer et al. (2006) — GAD-7',
  COX: 'Cox, Holden & Sagovsky (1987) — EPDS',
  CIWA: 'Sullivan et al. (1989) — CIWA-Ar',
  COWS: 'Wesson & Ling (2003) — COWS',
  RASS: 'Sessler et al. (2002) — RASS',
  GCS: 'Teasdale & Jennett (1974) — Glasgow Coma Scale',
  APGAR: 'Apgar (1953) — Apgar score',
  BISHOP: 'Bishop (1964) — Bishop score',
  CURB: 'Lim et al. (2003) / BTS — CURB-65',
  WELLS: 'Wells et al. — clinical probability score (used by NICE NG158)',
  CHA: 'Lip et al. (2010) — CHA2DS2-VASc; NICE NG196',
  HASB: 'Pisters et al. (2010) — HAS-BLED',
  CP: 'Child–Pugh (Pugh 1973) classification',
  GBS: 'Blatchford et al. (2000) — Glasgow-Blatchford score; NICE CG141',
  ATL: 'Revised Atlanta classification of acute pancreatitis (2012)',
  BRADEN: 'Braden & Bergstrom (1987) — Braden scale',
  WATER: 'Waterlow (1985) — Waterlow score',
  MORSE: 'Morse (1989) — Morse Fall Scale',
  AUDIT: 'WHO — AUDIT (Alcohol Use Disorders Identification Test)',
  FAT: 'Bellelli et al. — 4AT delirium test; SIGN 157',
  NYHA: 'New York Heart Association (NYHA) classification',
  MALL: 'Mallampati (1985) / Samsoon & Young (1987)',
  BRISTOL: 'Lewis & Heaton (1997) — Bristol Stool Form Scale',
  ROME: 'Rome IV criteria (Rome Foundation, 2016)',
  RULE9: 'Wallace rule of nines',
  PARK: 'Baxter (1968) — Parkland formula',
  HS: 'Holliday & Segar (1957)',
  NAEG: 'Naegele’s rule',
  ISUOG: 'Fetal monitoring guidance (NICE NG229 / FIGO 2015)',
  CEOC: 'Collaborative Eclampsia Trial regimen (WHO / RCOG)',
  ONS: 'ONS / WHO population definition',
  DIAB: 'WHO / American Diabetes Association diagnostic criteria',
  ERCH: 'European Resuscitation Council (2021) — hypothermia',
  ILCOR: 'ILCOR / Resuscitation Council UK newborn life support (2021)',
};

const RAW = `
Vitals & early warning|Adult resting heart rate (normal)|60–100 beats/min|AHA
Vitals & early warning|Adult respiratory rate scoring 0 on NEWS2|12–20 breaths/min|RCP
Vitals & early warning|Adult SpO2 scoring 0 on NEWS2 scale 1|≥ 96%|RCP
Vitals & early warning|Systolic BP scoring 0 on NEWS2|111–219 mmHg|RCP
Vitals & early warning|Temperature scoring 0 on NEWS2|36.1–38.0 °C|RCP
Vitals & early warning|Pulse scoring 0 on NEWS2|51–90 beats/min|RCP
Vitals & early warning|NEWS2 respiratory rate scoring 3 (low)|≤ 8 breaths/min|RCP
Vitals & early warning|NEWS2 respiratory rate scoring 1|9–11 breaths/min|RCP
Vitals & early warning|NEWS2 respiratory rate scoring 2|21–24 breaths/min|RCP
Vitals & early warning|NEWS2 respiratory rate scoring 3 (high)|≥ 25 breaths/min|RCP
Vitals & early warning|NEWS2 SpO2 (scale 1) scoring 3|≤ 91%|RCP
Vitals & early warning|NEWS2 SpO2 (scale 1) scoring 2|92–93%|RCP
Vitals & early warning|NEWS2 SpO2 (scale 1) scoring 1|94–95%|RCP
Vitals & early warning|NEWS2 points for supplemental oxygen|2 points|RCP
Vitals & early warning|NEWS2 systolic BP scoring 3 (low)|≤ 90 mmHg|RCP
Vitals & early warning|NEWS2 systolic BP scoring 2|91–100 mmHg|RCP
Vitals & early warning|NEWS2 systolic BP scoring 1|101–110 mmHg|RCP
Vitals & early warning|NEWS2 systolic BP scoring 3 (high)|≥ 220 mmHg|RCP
Vitals & early warning|NEWS2 pulse scoring 3 (low)|≤ 40 beats/min|RCP
Vitals & early warning|NEWS2 pulse scoring 1 (low)|41–50 beats/min|RCP
Vitals & early warning|NEWS2 pulse scoring 1 (high)|91–110 beats/min|RCP
Vitals & early warning|NEWS2 pulse scoring 2|111–130 beats/min|RCP
Vitals & early warning|NEWS2 pulse scoring 3 (high)|≥ 131 beats/min|RCP
Vitals & early warning|NEWS2 temperature scoring 3|≤ 35.0 °C|RCP
Vitals & early warning|NEWS2 temperature scoring 1 (low)|35.1–36.0 °C|RCP
Vitals & early warning|NEWS2 temperature scoring 1 (high)|38.1–39.0 °C|RCP
Vitals & early warning|NEWS2 temperature scoring 2|≥ 39.1 °C|RCP
Vitals & early warning|NEWS2 points for new confusion, V, P or U on ACVPU|3 points|RCP
Vitals & early warning|NEWS2 total 0 — minimum observation frequency|12-hourly|RCP
Vitals & early warning|NEWS2 total 1–4 — minimum observation frequency|4–6-hourly|RCP
Vitals & early warning|NEWS2 total 5–6 (or 3 in one parameter) — response|Urgent ward-based review; at least hourly obs|RCP
Vitals & early warning|NEWS2 total ≥ 7 — response|Emergency response; continuous monitoring|RCP
Vitals & early warning|NEWS2 scale 2 SpO2 target (hypercapnic risk)|88–92%|RCP
Vitals & early warning|NEWS2 scale 2: SpO2 on oxygen scoring 3|≥ 97% on oxygen|RCP
Vitals & early warning|Mean arterial pressure (normal)|70–100 mmHg|LAB
Vitals & early warning|Mean arterial pressure formula|DBP + ⅓(SBP − DBP)|ECGC
Vitals & early warning|Normal pulse pressure|About 40 mmHg|AHA
Vitals & early warning|Shock index suggesting shock|HR ÷ SBP > 1.0|ACS
Vitals & early warning|Capillary refill time (normal)|< 2 seconds|NICE
Vitals & early warning|Adult urine output (minimum)|≥ 0.5 mL/kg/h|KDIGO
Vitals & early warning|Child urine output (minimum)|≥ 1 mL/kg/h|NICE
Vitals & early warning|Fever threshold|≥ 38.0 °C|NICE
Vitals & early warning|Normal core body temperature|36.5–37.5 °C|WHO
Vitals & early warning|Postural hypotension definition|SBP fall ≥ 20 or DBP fall ≥ 10 mmHg within 3 min of standing|NICE
Vitals & early warning|Adult BP: normal|< 120/80 mmHg|AHA
Vitals & early warning|Adult BP: elevated|120–129 / < 80 mmHg|AHA
Vitals & early warning|Adult BP: stage 1 hypertension|130–139 or 80–89 mmHg|AHA
Vitals & early warning|Adult BP: stage 2 hypertension|≥ 140 or ≥ 90 mmHg|AHA
Vitals & early warning|Hypertensive crisis|> 180 and/or > 120 mmHg|AHA
Cardiovascular|Stage 1 hypertension (clinic)|≥ 140/90 mmHg with ABPM ≥ 135/85|NICE
Cardiovascular|Stage 2 hypertension (clinic)|≥ 160/100 mmHg with ABPM ≥ 150/95|NICE
Cardiovascular|Severe hypertension (clinic)|Systolic ≥ 180 or diastolic ≥ 120 mmHg|NICE
Cardiovascular|Clinic BP target, adults under 80|< 140/90 mmHg|NICE
Cardiovascular|Clinic BP target, adults 80 and over|< 150/90 mmHg|NICE
Cardiovascular|Home/ABPM BP target, adults under 80|< 135/85 mmHg|NICE
Cardiovascular|Arm BP difference needing repeat on both arms|> 15 mmHg|NICE
Cardiovascular|LV ejection fraction (normal)|55–70%|ESC
Cardiovascular|Heart failure with reduced EF|LVEF ≤ 40%|ESC
Cardiovascular|Heart failure with mildly reduced EF|LVEF 41–49%|ESC
Cardiovascular|Heart failure with preserved EF|LVEF ≥ 50%|ESC
Cardiovascular|NYHA class I|No limitation of ordinary activity|NYHA
Cardiovascular|NYHA class II|Slight limitation; ordinary activity causes symptoms|NYHA
Cardiovascular|NYHA class III|Marked limitation; less than ordinary activity causes symptoms|NYHA
Cardiovascular|NYHA class IV|Symptoms at rest|NYHA
Cardiovascular|Heart failure weight gain to report|> 2 kg in 3 days|ESC
Cardiovascular|NT-proBNP making heart failure unlikely (non-acute)|< 125 pg/mL|ESC
Cardiovascular|NT-proBNP making acute heart failure unlikely|< 300 pg/mL|ESC
Cardiovascular|NT-proBNP over which to refer urgently (2 weeks)|> 2000 ng/L|NICE
Cardiovascular|Cardiac output (adult)|4–8 L/min|LAB
Cardiovascular|Cardiac index|2.5–4.0 L/min/m²|LAB
Cardiovascular|Central venous pressure|2–8 mmHg (3–10 cmH2O)|LAB
Cardiovascular|Pulmonary capillary wedge pressure|6–12 mmHg|LAB
Cardiovascular|Systemic vascular resistance|800–1200 dyn·s/cm⁵|LAB
Cardiovascular|Troponin threshold for myocardial injury|> 99th percentile upper reference limit|UDMI
Cardiovascular|STEMI: ST elevation in limb leads|≥ 1 mm in two contiguous leads|UDMI
Cardiovascular|STEMI: ST elevation V2–V3, women|≥ 1.5 mm|UDMI
Cardiovascular|STEMI: ST elevation V2–V3, men ≥ 40|≥ 2 mm|UDMI
Cardiovascular|STEMI: ST elevation V2–V3, men < 40|≥ 2.5 mm|UDMI
Cardiovascular|Primary PCI door-to-balloon time|≤ 90 minutes|AHA
Cardiovascular|Fibrinolysis door-to-needle time|≤ 30 minutes|AHA
Cardiovascular|Primary PCI if deliverable within|120 min of when fibrinolysis could be given|NICE
Cardiovascular|Aspirin loading dose in suspected ACS|300 mg|NICE
Cardiovascular|AF anticoagulation offered at CHA2DS2-VASc|≥ 2|CHA
Cardiovascular|HAS-BLED score meaning high bleeding risk|≥ 3|HASB
Cardiovascular|AF lenient rate-control target (resting)|< 110 beats/min|ESC
Cardiovascular|QRISK3 10-year risk to offer a statin|≥ 10%|NICE
Cardiovascular|Atorvastatin dose, primary prevention|20 mg daily|NICE
Cardiovascular|Atorvastatin dose, secondary prevention|80 mg daily|NICE
Cardiovascular|Statin goal (non-HDL cholesterol)|> 40% reduction|NICE
Cardiovascular|LDL target, very high CV risk|< 1.4 mmol/L and ≥ 50% reduction|EAS
Cardiovascular|LDL target, high CV risk|< 1.8 mmol/L|EAS
Cardiovascular|LDL target, moderate CV risk|< 2.6 mmol/L|EAS
Cardiovascular|Triglycerides (desirable, fasting)|< 1.7 mmol/L|EAS
Cardiovascular|HDL cholesterol (desirable, men)|> 1.0 mmol/L|EAS
Cardiovascular|HDL cholesterol (desirable, women)|> 1.2 mmol/L|EAS
Cardiovascular|Ankle–brachial index (normal)|0.9–1.3|ESC
Cardiovascular|ABPI indicating peripheral arterial disease|< 0.9|ESC
Cardiovascular|ABPI indicating severe ischaemia|< 0.5|ESC
Cardiovascular|ABPI suggesting incompressible (calcified) arteries|> 1.3|ESC
Cardiovascular|ABPI at which full compression is usually safe|0.8–1.3|SIGN
Cardiovascular|Wells DVT score: DVT likely|≥ 2|WELLS
Cardiovascular|Wells PE score: PE likely|> 4|WELLS
Cardiovascular|Age-adjusted D-dimer cut-off (over 50)|Age × 10 µg/L|NICE
Cardiovascular|Abdominal aortic aneurysm definition|Aortic diameter ≥ 3.0 cm|NHS
Cardiovascular|AAA diameter for surgical referral|≥ 5.5 cm|NHS
Cardiovascular|AAA screening (men)|Once, at age 65|NHS
ECG|ECG paper speed|25 mm/s|ECGC
ECG|One small square|0.04 s (40 ms)|ECGC
ECG|One large square|0.20 s (200 ms)|ECGC
ECG|Calibration|10 mm = 1 mV|ECGC
ECG|Heart rate from large squares|300 ÷ number of large squares between R waves|ECGC
ECG|Heart rate from small squares|1500 ÷ number of small squares between R waves|ECGC
ECG|Normal PR interval|120–200 ms|ECGC
ECG|Normal QRS duration|< 120 ms|ECGC
ECG|Prolonged QTc (men)|> 450 ms|AHA
ECG|Prolonged QTc (women)|> 460 ms|AHA
ECG|QTc with high torsades risk|> 500 ms|AHA
ECG|First-degree AV block|PR > 200 ms|ECGC
ECG|Pathological Q wave|≥ 40 ms wide or > 25% of R height|UDMI
ECG|LVH (Sokolow–Lyon)|S V1 + R V5/V6 > 35 mm|ECGC
ECG|Bradycardia (adult)|< 60 beats/min|AHA
ECG|Tachycardia (adult)|> 100 beats/min|AHA
ECG|Atrial flutter wave rate|About 300/min|ECGC
Emergency & resuscitation|Adult chest compression rate|100–120/min|RCUK
Emergency & resuscitation|Adult chest compression depth|5–6 cm|RCUK
Emergency & resuscitation|Adult compression : ventilation ratio|30 : 2|RCUK
Emergency & resuscitation|Rhythm check interval in CPR|Every 2 minutes|RCUK
Emergency & resuscitation|Adrenaline dose in adult cardiac arrest|1 mg IV every 3–5 min|RCUK
Emergency & resuscitation|Adrenaline timing, shockable rhythm|After the 3rd shock|RCUK
Emergency & resuscitation|Amiodarone after 3 shocks|300 mg IV|RCUK
Emergency & resuscitation|Further amiodarone after 5 shocks|150 mg IV|RCUK
Emergency & resuscitation|Minimum first biphasic shock energy (adult)|≥ 150 J|RCUK
Emergency & resuscitation|Pre-shock pause target|< 5 seconds|RCUK
Emergency & resuscitation|Paediatric compression : ventilation ratio (health professionals)|15 : 2|RCUK
Emergency & resuscitation|Initial rescue breaths in a child|5|RCUK
Emergency & resuscitation|Paediatric compression depth|At least one-third of chest depth (≈ 4 cm infant, 5 cm child)|RCUK
Emergency & resuscitation|Paediatric defibrillation energy|4 J/kg|RCUK
Emergency & resuscitation|Paediatric adrenaline in arrest|10 micrograms/kg IV/IO (max 1 mg)|RCUK
Emergency & resuscitation|Paediatric amiodarone in shockable arrest|5 mg/kg (max 300 mg)|RCUK
Emergency & resuscitation|Newborn inflation breaths|5 breaths of 2–3 s each|ILCOR
Emergency & resuscitation|Newborn inflation pressure (term)|30 cmH2O|ILCOR
Emergency & resuscitation|Newborn inflation pressure (preterm < 32 weeks)|25 cmH2O|ILCOR
Emergency & resuscitation|Newborn heart rate prompting chest compressions|< 60/min despite good ventilation|ILCOR
Emergency & resuscitation|Newborn compression : ventilation ratio|3 : 1|ILCOR
Emergency & resuscitation|Newborn adrenaline (IV)|20 micrograms/kg|ILCOR
Emergency & resuscitation|Delayed cord clamping (well baby)|At least 60 seconds|ILCOR
Emergency & resuscitation|Anaphylaxis IM adrenaline, adult|500 micrograms (0.5 mL of 1 mg/mL)|RCUK
Emergency & resuscitation|Anaphylaxis IM adrenaline, child 6–12 years|300 micrograms (0.3 mL of 1 mg/mL)|RCUK
Emergency & resuscitation|Anaphylaxis IM adrenaline, child 6 months–6 years|150 micrograms (0.15 mL of 1 mg/mL)|RCUK
Emergency & resuscitation|Anaphylaxis IM adrenaline, under 6 months|100–150 micrograms|RCUK
Emergency & resuscitation|Repeat IM adrenaline in anaphylaxis|After 5 minutes if no improvement|RCUK
Emergency & resuscitation|Anaphylaxis fluid bolus, adult|500–1000 mL crystalloid|RCUK
Emergency & resuscitation|Anaphylaxis fluid bolus, child|10 mL/kg crystalloid|RCUK
Emergency & resuscitation|Refractory anaphylaxis|Persisting after 2 doses of IM adrenaline|RCUK
Emergency & resuscitation|Mast cell tryptase samples|ASAP, then 1–2 h (no later than 4 h) after onset|RCUK
Emergency & resuscitation|Atropine for symptomatic bradycardia|500 micrograms IV, repeat to max 3 mg|RCUK
Emergency & resuscitation|Adenosine doses for SVT|6 mg, then 12 mg, then 18 mg rapid IV|RCUK
Emergency & resuscitation|Synchronised cardioversion attempts before amiodarone|Up to 3|RCUK
Emergency & resuscitation|Magnesium for torsades de pointes|2 g IV over 10 min|RCUK
Emergency & resuscitation|Hypothermia: mild|32–35 °C|ERCH
Emergency & resuscitation|Hypothermia: moderate|28–32 °C|ERCH
Emergency & resuscitation|Hypothermia: severe|< 28 °C|ERCH
Emergency & resuscitation|Hypothermic arrest: withhold adrenaline until|Core temp ≥ 30 °C|ERCH
Emergency & resuscitation|Hypothermic arrest: max shocks below 30 °C|3|ERCH
Emergency & resuscitation|Heat stroke core temperature|> 40 °C with CNS dysfunction|ERCH
Emergency & resuscitation|Status epilepticus (time to treat)|Seizure ≥ 5 minutes|ILAE
Emergency & resuscitation|Status epilepticus (long-term harm risk)|≥ 30 minutes|ILAE
Emergency & resuscitation|IV lorazepam in status epilepticus|0.1 mg/kg (max 4 mg), may repeat once|ESETT
Emergency & resuscitation|Buccal midazolam, adult|10 mg|ESETT
Emergency & resuscitation|Rectal diazepam, adult|10–20 mg|ESETT
Emergency & resuscitation|Pre-hospital benzylpenicillin (meningococcal), adult|1.2 g IM/IV|NICE
Emergency & resuscitation|Pre-hospital benzylpenicillin, child 1–9 years|600 mg|NICE
Emergency & resuscitation|Pre-hospital benzylpenicillin, under 1 year|300 mg|NICE
Emergency & resuscitation|Ceftriaxone in bacterial meningitis (adult)|2 g IV twice daily|NICE
Emergency & resuscitation|Naloxone in opioid toxicity (initial)|400 micrograms IV/IM, repeat as needed|BNF
Emergency & resuscitation|Activated charcoal (adult)|50 g within 1 h of ingestion|BNF
Emergency & resuscitation|Paracetamol overdose treatment line at 4 h|100 mg/L|MHRA
Emergency & resuscitation|Acetylcysteine 3-bag regimen|150 mg/kg over 1 h, 50 mg/kg over 4 h, 100 mg/kg over 16 h|MHRA
Emergency & resuscitation|Snakebite bedside coagulation test|20-minute whole blood clotting test|WHO
Emergency & resuscitation|Local anaesthetic toxicity lipid bolus|20% lipid 1.5 mL/kg over 1 min|AAGBI
Emergency & resuscitation|Local anaesthetic toxicity lipid infusion|15 mL/kg/h|AAGBI
Emergency & resuscitation|Lidocaine maximum dose (plain)|3 mg/kg|BNF
Emergency & resuscitation|Lidocaine maximum dose (with adrenaline)|7 mg/kg|BNF
Emergency & resuscitation|Bupivacaine maximum dose|2 mg/kg|BNF
Emergency & resuscitation|Dantrolene in malignant hyperthermia|2.5 mg/kg IV|AAGBI
Emergency & resuscitation|Class I haemorrhage blood loss|< 15% (< 750 mL)|ACS
Emergency & resuscitation|Class II haemorrhage blood loss|15–30% (750–1500 mL)|ACS
Emergency & resuscitation|Class III haemorrhage blood loss|30–40% (1500–2000 mL)|ACS
Emergency & resuscitation|Class IV haemorrhage blood loss|> 40% (> 2000 mL)|ACS
Emergency & resuscitation|Adult circulating blood volume|About 70 mL/kg|ACS
Emergency & resuscitation|Child circulating blood volume|About 80 mL/kg|ALSG
Emergency & resuscitation|Term newborn blood volume|About 85–90 mL/kg|ALSG
Emergency & resuscitation|Tranexamic acid in major trauma|1 g over 10 min, then 1 g over 8 h — within 3 h of injury|NICE
Emergency & resuscitation|Massive haemorrhage plasma : red cell ratio|At least 1 : 2, aiming 1 : 1|NICE
Emergency & resuscitation|Head injury CT within 1 h — GCS on first assessment|< 13|NICE
Emergency & resuscitation|Head injury CT within 1 h — GCS 2 h after injury|< 15|NICE
Emergency & resuscitation|Head injury observations until GCS 15|Half-hourly|NICE
Emergency & resuscitation|Intracranial pressure (normal adult)|5–15 mmHg|BTF
Emergency & resuscitation|ICP treatment threshold|> 22 mmHg|BTF
Emergency & resuscitation|Cerebral perfusion pressure target|60–70 mmHg|BTF
Emergency & resuscitation|Compartment syndrome: delta pressure for fasciotomy|< 30 mmHg (diastolic − compartment)|BTF
Scores & scales|GCS eye opening (max)|4|GCS
Scores & scales|GCS verbal response (max)|5|GCS
Scores & scales|GCS motor response (max)|6|GCS
Scores & scales|GCS total range|3–15|GCS
Scores & scales|GCS: severe brain injury|3–8|GCS
Scores & scales|GCS: moderate brain injury|9–12|GCS
Scores & scales|GCS: mild brain injury|13–15|GCS
Scores & scales|GCS at which the airway is at risk|≤ 8|GCS
Scores & scales|Apgar timings|1 and 5 minutes (then every 5 min if < 7)|APGAR
Scores & scales|Apgar: reassuring|7–10|APGAR
Scores & scales|Apgar: moderately abnormal|4–6|APGAR
Scores & scales|Apgar: low|0–3|APGAR
Scores & scales|Bishop score favourable for induction|≥ 8 (> 6 favourable per NICE)|BISHOP
Scores & scales|CURB-65 low severity|0–1|CURB
Scores & scales|CURB-65 moderate severity|2|CURB
Scores & scales|CURB-65 high severity|3–5|CURB
Scores & scales|CURB-65 urea criterion|> 7 mmol/L|CURB
Scores & scales|CURB-65 respiratory rate criterion|≥ 30/min|CURB
Scores & scales|CURB-65 blood pressure criterion|SBP < 90 or DBP ≤ 60 mmHg|CURB
Scores & scales|CURB-65 age criterion|≥ 65 years|CURB
Scores & scales|Child–Pugh class A|5–6 points|CP
Scores & scales|Child–Pugh class B|7–9 points|CP
Scores & scales|Child–Pugh class C|10–15 points|CP
Scores & scales|Glasgow-Blatchford score allowing early discharge|0|GBS
Scores & scales|Acute pancreatitis biochemistry|Lipase or amylase > 3 × upper limit|ATL
Scores & scales|Severe pancreatitis|Organ failure persisting > 48 h|ATL
Scores & scales|Braden scale range|6–23|BRADEN
Scores & scales|Braden: at risk of pressure injury|≤ 18|BRADEN
Scores & scales|Braden: high risk|10–12|BRADEN
Scores & scales|Braden: very high risk|≤ 9|BRADEN
Scores & scales|Waterlow: at risk|10+|WATER
Scores & scales|Waterlow: high risk|15+|WATER
Scores & scales|Waterlow: very high risk|20+|WATER
Scores & scales|MUST: low risk|0|BAPEN
Scores & scales|MUST: medium risk|1|BAPEN
Scores & scales|MUST: high risk|≥ 2|BAPEN
Scores & scales|MUST BMI score 2|BMI < 18.5 kg/m²|BAPEN
Scores & scales|MUST BMI score 1|BMI 18.5–20 kg/m²|BAPEN
Scores & scales|MUST weight-loss score 2|> 10% in 3–6 months|BAPEN
Scores & scales|MUST weight-loss score 1|5–10% in 3–6 months|BAPEN
Scores & scales|MUST acute disease effect|No intake for > 5 days → 2 points|BAPEN
Scores & scales|Morse Fall Scale: high risk|≥ 45|MORSE
Scores & scales|PHQ-9: mild depression|5–9|KRO
Scores & scales|PHQ-9: moderate depression|10–14|KRO
Scores & scales|PHQ-9: moderately severe depression|15–19|KRO
Scores & scales|PHQ-9: severe depression|20–27|KRO
Scores & scales|GAD-7: mild anxiety|5–9|SPI
Scores & scales|GAD-7: moderate anxiety|10–14|SPI
Scores & scales|GAD-7: severe anxiety|15–21|SPI
Scores & scales|EPDS: probable depression|≥ 13 (any positive item 10 needs urgent review)|COX
Scores & scales|AUDIT: hazardous drinking|8–15|AUDIT
Scores & scales|AUDIT: harmful drinking|16–19|AUDIT
Scores & scales|AUDIT: possible dependence|≥ 20|AUDIT
Scores & scales|CIWA-Ar: mild withdrawal|< 8–10|CIWA
Scores & scales|CIWA-Ar: severe withdrawal|> 15|CIWA
Scores & scales|COWS: mild withdrawal|5–12|COWS
Scores & scales|COWS: moderate withdrawal|13–24|COWS
Scores & scales|COWS: moderately severe withdrawal|25–36|COWS
Scores & scales|COWS: severe withdrawal|> 36|COWS
Scores & scales|RASS range|−5 (unrousable) to +4 (combative)|RASS
Scores & scales|RASS alert and calm|0|RASS
Scores & scales|4AT score suggesting delirium|≥ 4|FAT
Scores & scales|MMSE: mild Alzheimer’s disease|21–26|NICE
Scores & scales|MMSE: moderate Alzheimer’s disease|10–20|NICE
Scores & scales|MMSE: severe Alzheimer’s disease|< 10|NICE
Scores & scales|AMT score counting as confusion in CURB-65|≤ 8 out of 10|CURB
Scores & scales|ASA I|A normal healthy patient|ASA
Scores & scales|ASA III|Severe systemic disease|ASA
Scores & scales|ASA IV|Severe systemic disease that is a constant threat to life|ASA
Scores & scales|ASA V|Moribund; not expected to survive without the operation|ASA
Scores & scales|Mallampati class IV|Only the hard palate visible|MALL
Scores & scales|Bristol stool types suggesting constipation|Types 1–2|BRISTOL
Scores & scales|Bristol stool types considered ideal|Types 3–4|BRISTOL
Scores & scales|Bristol stool types suggesting diarrhoea|Types 5–7|BRISTOL
Scores & scales|Constipation frequency criterion|< 3 bowel movements per week|ROME
Scores & scales|Pain NRS: moderate pain|4–6 out of 10|WHO
Scores & scales|WHO analgesic ladder steps|3 (non-opioid → weak opioid → strong opioid)|WHO
Respiratory|Target SpO2 in most acutely ill adults|94–98%|BTS
Respiratory|Target SpO2 at risk of hypercapnic failure|88–92%|BTS
Respiratory|Oxygen in critical illness (initial)|15 L/min via reservoir mask|BTS
Respiratory|Nasal cannula flow|1–6 L/min|BTS
Respiratory|Simple face mask flow|5–10 L/min|BTS
Respiratory|Venturi blue|24% at 2–4 L/min|BTS
Respiratory|Venturi white|28% at 4–6 L/min|BTS
Respiratory|Venturi yellow|35% at 8–10 L/min|BTS
Respiratory|Venturi red|40% at 10–12 L/min|BTS
Respiratory|Venturi green|60% at 12–15 L/min|BTS
Respiratory|Type 1 respiratory failure|PaO2 < 8 kPa with normal/low PaCO2|BTS
Respiratory|Type 2 respiratory failure|PaO2 < 8 kPa and PaCO2 > 6.0 kPa|BTS
Respiratory|NIV in COPD exacerbation|pH < 7.35 and PaCO2 > 6.5 kPa despite optimal therapy|BTS
Respiratory|Initial NIV EPAP|4–5 cmH2O|BTS
Respiratory|Initial NIV IPAP|15 cmH2O, titrated to 20–30|BTS
Respiratory|Long-term oxygen therapy threshold|PaO2 < 7.3 kPa when stable|NICE
Respiratory|LTOT with polycythaemia, oedema or pulmonary hypertension|PaO2 7.3–8.0 kPa|NICE
Respiratory|COPD spirometry criterion|Post-bronchodilator FEV1/FVC < 0.70|GOLD
Respiratory|GOLD 1 (mild)|FEV1 ≥ 80% predicted|GOLD
Respiratory|GOLD 2 (moderate)|FEV1 50–79% predicted|GOLD
Respiratory|GOLD 3 (severe)|FEV1 30–49% predicted|GOLD
Respiratory|GOLD 4 (very severe)|FEV1 < 30% predicted|GOLD
Respiratory|GOLD group E|≥ 2 moderate exacerbations or ≥ 1 hospitalisation a year|GOLD
Respiratory|CAT score meaning high symptom burden|≥ 10|GOLD
Respiratory|COPD exacerbation prednisolone|30 mg daily for 5 days|NICE
Respiratory|Moderate asthma attack PEF|> 50–75% best or predicted|BTSSIGN
Respiratory|Acute severe asthma PEF|33–50% best or predicted|BTSSIGN
Respiratory|Acute severe asthma respiratory rate|≥ 25/min|BTSSIGN
Respiratory|Acute severe asthma heart rate|≥ 110/min|BTSSIGN
Respiratory|Life-threatening asthma PEF|< 33% best or predicted|BTSSIGN
Respiratory|Life-threatening asthma SpO2|< 92%|BTSSIGN
Respiratory|Life-threatening asthma PaO2|< 8 kPa|BTSSIGN
Respiratory|Life-threatening asthma PaCO2|‘Normal’ 4.6–6.0 kPa (a danger sign)|BTSSIGN
Respiratory|Near-fatal asthma|Raised PaCO2 or need for ventilation|BTSSIGN
Respiratory|Nebulised salbutamol in acute asthma (adult)|5 mg, oxygen-driven|BTSSIGN
Respiratory|Nebulised ipratropium (adult)|500 micrograms 4–6-hourly|BTSSIGN
Respiratory|Prednisolone in acute asthma (adult)|40–50 mg daily for at least 5 days|BTSSIGN
Respiratory|IV hydrocortisone in acute asthma|100 mg 6-hourly|BTSSIGN
Respiratory|IV magnesium in severe asthma (adult)|1.2–2 g over 20 min|BTSSIGN
Respiratory|Prednisolone in acute asthma, child 2–5 years|20 mg daily|BTSSIGN
Respiratory|Prednisolone in acute asthma, child over 5|30–40 mg daily|BTSSIGN
Respiratory|Nebulised salbutamol, child under 5|2.5 mg|BTSSIGN
Respiratory|Acute severe asthma heart rate, child over 5|> 125/min|BTSSIGN
Respiratory|Acute severe asthma heart rate, child 2–5|> 140/min|BTSSIGN
Respiratory|Acute severe asthma respiratory rate, child over 5|> 30/min|BTSSIGN
Respiratory|Acute severe asthma respiratory rate, child 2–5|> 40/min|BTSSIGN
Respiratory|Spirometry: normal FEV1|≥ 80% predicted|NICE
Respiratory|FVC signalling impending ventilatory failure (neuromuscular)|< 20 mL/kg|NICE
Respiratory|SpO2 90% corresponds to PaO2 about|8 kPa (60 mmHg)|BTS
Respiratory|Pleural fluid exudate (Light’s criteria)|Fluid:serum protein ratio > 0.5 or LDH ratio > 0.6|Light (1972) — Light’s criteria
Respiratory|Pleural infection chest drain indication|Pleural fluid pH < 7.2|BTS
Respiratory|TB standard regimen|2 months HRZE then 4 months HR (6 months)|WHO
Respiratory|Smear-positive TB considered non-infectious after|2 weeks of effective treatment|NICE
Diabetes & endocrine|Diabetes: fasting plasma glucose|≥ 7.0 mmol/L (126 mg/dL)|DIAB
Diabetes & endocrine|Diabetes: 2-h OGTT glucose|≥ 11.1 mmol/L (200 mg/dL)|DIAB
Diabetes & endocrine|Diabetes: HbA1c|≥ 48 mmol/mol (6.5%)|DIAB
Diabetes & endocrine|Diabetes: random glucose with symptoms|≥ 11.1 mmol/L|DIAB
Diabetes & endocrine|Prediabetes: fasting glucose (ADA)|5.6–6.9 mmol/L (100–125 mg/dL)|ADA
Diabetes & endocrine|Impaired fasting glucose (WHO)|6.1–6.9 mmol/L|WHO
Diabetes & endocrine|Prediabetes HbA1c (ADA)|5.7–6.4% (39–47 mmol/mol)|ADA
Diabetes & endocrine|Non-diabetic hyperglycaemia HbA1c (NICE)|42–47 mmol/mol (6.0–6.4%)|NICE
Diabetes & endocrine|Hypoglycaemia level 1|< 3.9 mmol/L (70 mg/dL)|ADA
Diabetes & endocrine|Hypoglycaemia level 2|< 3.0 mmol/L (54 mg/dL)|ADA
Diabetes & endocrine|Hypoglycaemia level 3|Severe — needs another person’s help|ADA
Diabetes & endocrine|Hypoglycaemia threshold in UK hospitals|< 4.0 mmol/L|JBDS
Diabetes & endocrine|Hypoglycaemia treatment (conscious adult)|15–20 g fast-acting carbohydrate|JBDS
Diabetes & endocrine|Recheck glucose after treating a hypo|After 10–15 minutes|JBDS
Diabetes & endocrine|IM glucagon for severe hypoglycaemia|1 mg|JBDS
Diabetes & endocrine|IV glucose for severe hypoglycaemia|10% glucose 150–200 mL over 15 min|JBDS
Diabetes & endocrine|HbA1c target, type 1 diabetes|≤ 48 mmol/mol (6.5%)|NICE
Diabetes & endocrine|HbA1c target, type 2 on lifestyle/metformin|48 mmol/mol (6.5%)|NICE
Diabetes & endocrine|HbA1c target, type 2 on a hypo-causing drug|53 mmol/mol (7.0%)|NICE
Diabetes & endocrine|HbA1c target for most non-pregnant adults (ADA)|< 7%|ADA
Diabetes & endocrine|Type 1 capillary glucose on waking|5–7 mmol/L|NICE
Diabetes & endocrine|Type 1 capillary glucose before meals|4–7 mmol/L|NICE
Diabetes & endocrine|Type 1 capillary glucose 90 min after meals|5–9 mmol/L|NICE
Diabetes & endocrine|Inpatient glucose target|6–10 mmol/L (4–12 acceptable)|JBDS
Diabetes & endocrine|DKA: ketones|≥ 3.0 mmol/L or urine ketones ≥ 2+|JBDS
Diabetes & endocrine|DKA: glucose|> 11.0 mmol/L or known diabetes|JBDS
Diabetes & endocrine|DKA: acidosis|Bicarbonate < 15 mmol/L and/or venous pH < 7.3|JBDS
Diabetes & endocrine|DKA fixed-rate insulin|0.1 units/kg/h|JBDS
Diabetes & endocrine|DKA ketone fall target|≥ 0.5 mmol/L/h|JBDS
Diabetes & endocrine|DKA bicarbonate rise target|≥ 3 mmol/L/h|JBDS
Diabetes & endocrine|DKA glucose fall target|≥ 3 mmol/L/h|JBDS
Diabetes & endocrine|DKA: add 10% glucose when glucose falls below|14 mmol/L (at 125 mL/h)|JBDS
Diabetes & endocrine|DKA resolution|Ketones < 0.6 mmol/L and venous pH > 7.3|JBDS
Diabetes & endocrine|HHS: glucose|≥ 30 mmol/L|JBDS
Diabetes & endocrine|HHS: osmolality|≥ 320 mOsm/kg|JBDS
Diabetes & endocrine|HHS: ketones|< 3.0 mmol/L (no significant ketonaemia)|JBDS
Diabetes & endocrine|Gestational diabetes: fasting glucose (UK)|≥ 5.6 mmol/L|NICE
Diabetes & endocrine|Gestational diabetes: 2-h OGTT (UK)|≥ 7.8 mmol/L|NICE
Diabetes & endocrine|Gestational diabetes: fasting glucose (WHO 2013)|5.1–6.9 mmol/L|WHO
Diabetes & endocrine|Gestational diabetes: 1-h OGTT (WHO 2013)|≥ 10.0 mmol/L|WHO
Diabetes & endocrine|Gestational diabetes: 2-h OGTT (WHO 2013)|8.5–11.0 mmol/L|WHO
Diabetes & endocrine|Diabetic foot sensation test|10 g monofilament|NICE
Diabetes & endocrine|Metformin: review dose when eGFR below|45 mL/min/1.73m²|NICE
Diabetes & endocrine|Metformin: stop when eGFR below|30 mL/min/1.73m²|NICE
Diabetes & endocrine|Adrenal crisis hydrocortisone (adult)|100 mg IV/IM, then 200 mg/24 h|SFE
Diabetes & endocrine|Steroid sick-day rule|Double the oral glucocorticoid dose during fever|SFE
Diabetes & endocrine|Severe hypercalcaemia (adjusted)|> 3.5 mmol/L|SFE
Diabetes & endocrine|Moderate hypercalcaemia (adjusted)|3.0–3.5 mmol/L|SFE
Diabetes & endocrine|Severe hypocalcaemia (adjusted)|< 1.9 mmol/L or symptomatic|SFE
Diabetes & endocrine|IV calcium gluconate for severe hypocalcaemia|10–20 mL 10% in 50–100 mL 5% glucose over 10 min|SFE
Diabetes & endocrine|Hyponatraemia: mild|130–135 mmol/L|ESE
Diabetes & endocrine|Hyponatraemia: moderate|125–129 mmol/L|ESE
Diabetes & endocrine|Hyponatraemia: profound|< 125 mmol/L|ESE
Diabetes & endocrine|Sodium correction limit, first 24 h|≤ 10 mmol/L|ESE
Diabetes & endocrine|Sodium correction limit, each later 24 h|≤ 8 mmol/L|ESE
Diabetes & endocrine|Severe symptomatic hyponatraemia|150 mL 3% saline over 20 min|ESE
Diabetes & endocrine|Osteoporosis (DEXA)|T-score ≤ −2.5|WHO
Diabetes & endocrine|Osteopenia (DEXA)|T-score −1.0 to −2.5|WHO
Diabetes & endocrine|Vitamin D deficiency|25(OH)D < 25 nmol/L|NOS
Diabetes & endocrine|Vitamin D insufficiency|25(OH)D 25–50 nmol/L|NOS
Diabetes & endocrine|Vitamin D sufficient|25(OH)D > 50 nmol/L|NOS
Diabetes & endocrine|Short tetracosactide test: normal 30-min cortisol|> 430–500 nmol/L (assay-specific)|SFE
Renal & fluids|AKI: creatinine rise within 48 h|≥ 26.5 µmol/L (0.3 mg/dL)|KDIGO
Renal & fluids|AKI: creatinine rise within 7 days|≥ 1.5 × baseline|KDIGO
Renal & fluids|AKI: urine output|< 0.5 mL/kg/h for 6 hours|KDIGO
Renal & fluids|AKI stage 1 creatinine|1.5–1.9 × baseline|KDIGO
Renal & fluids|AKI stage 2 creatinine|2.0–2.9 × baseline|KDIGO
Renal & fluids|AKI stage 3 creatinine|≥ 3 × baseline or ≥ 354 µmol/L or dialysis|KDIGO
Renal & fluids|AKI stage 2 urine output|< 0.5 mL/kg/h for ≥ 12 h|KDIGO
Renal & fluids|AKI stage 3 urine output|< 0.3 mL/kg/h for ≥ 24 h or anuria ≥ 12 h|KDIGO
Renal & fluids|CKD definition duration|Abnormality present > 3 months|KDIGO
Renal & fluids|CKD G1|eGFR ≥ 90|KDIGO
Renal & fluids|CKD G2|eGFR 60–89|KDIGO
Renal & fluids|CKD G3a|eGFR 45–59|KDIGO
Renal & fluids|CKD G3b|eGFR 30–44|KDIGO
Renal & fluids|CKD G4|eGFR 15–29|KDIGO
Renal & fluids|CKD G5 (kidney failure)|eGFR < 15|KDIGO
Renal & fluids|Albuminuria A1|ACR < 3 mg/mmol (< 30 mg/g)|KDIGO
Renal & fluids|Albuminuria A2|ACR 3–30 mg/mmol|KDIGO
Renal & fluids|Albuminuria A3|ACR > 30 mg/mmol (> 300 mg/g)|KDIGO
Renal & fluids|Refer to nephrology at ACR|≥ 70 mg/mmol|NICE
Renal & fluids|Refer to nephrology at eGFR|< 30 mL/min/1.73m²|NICE
Renal & fluids|Nephrotic-range proteinuria|> 3.5 g/24 h|KDIGO
Renal & fluids|Normal 24-h urine protein|< 150 mg|LAB
Renal & fluids|Hyperkalaemia: mild|5.5–5.9 mmol/L|UKKA
Renal & fluids|Hyperkalaemia: moderate|6.0–6.4 mmol/L|UKKA
Renal & fluids|Hyperkalaemia: severe|≥ 6.5 mmol/L|UKKA
Renal & fluids|Calcium gluconate for hyperkalaemia with ECG changes|30 mL 10% IV|UKKA
Renal & fluids|Insulin–glucose for hyperkalaemia|10 units soluble insulin with 25 g glucose|UKKA
Renal & fluids|Nebulised salbutamol for hyperkalaemia|10–20 mg|UKKA
Renal & fluids|Hypokalaemia: severe|< 2.5 mmol/L|LAB
Renal & fluids|Max IV potassium rate (peripheral, ward)|10 mmol/h|NPSA
Renal & fluids|Max potassium concentration peripherally|40 mmol/L|NPSA
Renal & fluids|Daily water requirement (adult)|25–30 mL/kg/day|NICE
Renal & fluids|Daily sodium, potassium, chloride requirement|About 1 mmol/kg/day each|NICE
Renal & fluids|Daily glucose requirement (to limit ketosis)|50–100 g/day|NICE
Renal & fluids|Adult resuscitation fluid bolus|500 mL crystalloid over < 15 min|NICE
Renal & fluids|Child fluid bolus|10 mL/kg over < 10 min|NICE
Renal & fluids|Maintenance fluid, first 10 kg (child)|100 mL/kg/day|HS
Renal & fluids|Maintenance fluid, second 10 kg (child)|50 mL/kg/day|HS
Renal & fluids|Maintenance fluid, each kg over 20 (child)|20 mL/kg/day|HS
Renal & fluids|Hourly maintenance ‘4-2-1’ rule|4, 2, 1 mL/kg/h for 1st, 2nd 10 kg and beyond|HS
Renal & fluids|0.9% sodium chloride sodium content|154 mmol/L|NICE
Renal & fluids|0.9% sodium chloride chloride content|154 mmol/L|NICE
Renal & fluids|Hartmann’s sodium content|131 mmol/L|NICE
Renal & fluids|Hartmann’s potassium content|5 mmol/L|NICE
Renal & fluids|Hartmann’s lactate content|29 mmol/L|NICE
Renal & fluids|5% glucose glucose content|50 g/L (≈ 200 kcal/L)|NICE
Renal & fluids|Glucose 4%/sodium chloride 0.18% sodium content|30 mmol/L|NICE
Renal & fluids|Metformin and contrast/AKI|Withhold metformin in AKI|NICE
Renal & fluids|Oliguria (adult)|< 400 mL/day or < 0.5 mL/kg/h|KDIGO
Renal & fluids|Anuria|< 100 mL/day|KDIGO
Renal & fluids|Normal daily urine output (adult)|About 800–2000 mL|LAB
Renal & fluids|Post-void residual (normal)|< 100 mL|NICE
Renal & fluids|Significant bacteriuria (culture)|≥ 10⁵ CFU/mL|LAB
Renal & fluids|Urine specific gravity (normal)|1.005–1.030|LAB
Renal & fluids|Urine pH (normal)|4.5–8.0|LAB
Haematology & transfusion|Anaemia: adult men|Hb < 130 g/L|WHO
Haematology & transfusion|Anaemia: non-pregnant women|Hb < 120 g/L|WHO
Haematology & transfusion|Anaemia: pregnancy|Hb < 110 g/L|WHO
Haematology & transfusion|Anaemia: children 6–59 months|Hb < 110 g/L|WHO
Haematology & transfusion|Anaemia: children 5–11 years|Hb < 115 g/L|WHO
Haematology & transfusion|Anaemia: children 12–14 years|Hb < 120 g/L|WHO
Haematology & transfusion|Severe anaemia (non-pregnant)|Hb < 80 g/L|WHO
Haematology & transfusion|Severe anaemia (pregnancy)|Hb < 70 g/L|WHO
Haematology & transfusion|Anaemia in pregnancy, first trimester (UK)|Hb < 110 g/L|BSH
Haematology & transfusion|Anaemia in pregnancy, 2nd–3rd trimester (UK)|Hb < 105 g/L|BSH
Haematology & transfusion|Postpartum anaemia (UK)|Hb < 100 g/L|BSH
Haematology & transfusion|Restrictive red cell transfusion threshold|Hb 70 g/L (target 70–90)|NICE
Haematology & transfusion|Transfusion threshold in acute coronary syndrome|Hb 80 g/L (target 80–100)|NICE
Haematology & transfusion|Prophylactic platelet transfusion threshold|< 10 × 10⁹/L|NICE
Haematology & transfusion|Platelets before invasive procedure|< 50 × 10⁹/L|NICE
Haematology & transfusion|Platelets before CNS or eye surgery|< 100 × 10⁹/L|NICE
Haematology & transfusion|One unit red cells raises Hb by about|10 g/L (70 kg adult)|NICE
Haematology & transfusion|Fresh frozen plasma dose|15–20 mL/kg|BSH
Haematology & transfusion|Paediatric red cell volume|Desired rise (g/L) × weight (kg) × 0.4 mL|BSH
Haematology & transfusion|Red cell storage temperature|2–6 °C|BSH
Haematology & transfusion|Platelet storage|20–24 °C with agitation|BSH
Haematology & transfusion|Frozen plasma storage|≤ −25 °C|BSH
Haematology & transfusion|Complete red cell transfusion within|4 h of leaving controlled storage|BSH
Haematology & transfusion|Transfusion observations|Before start, at 15 min, and at the end|BSH
Haematology & transfusion|Pre-transfusion observations taken within|60 minutes before starting|BSH
Haematology & transfusion|Universal red cell donor|Group O RhD negative|BSH
Haematology & transfusion|Universal plasma donor|Group AB|BSH
Haematology & transfusion|Anti-D routine antenatal prophylaxis|1500 IU at 28 weeks (or 500 IU at 28 and 34)|NICE
Haematology & transfusion|Anti-D after a sensitising event|Within 72 hours|BSH
Haematology & transfusion|Warfarin target INR (VTE, AF)|2.5 (range 2–3)|BSH
Haematology & transfusion|Warfarin target INR (recurrent VTE on warfarin)|3.5|BSH
Haematology & transfusion|Warfarin INR 5–8, no bleeding|Withhold 1–2 doses|BSH
Haematology & transfusion|Warfarin INR > 8, no bleeding|Oral vitamin K 1–5 mg|BSH
Haematology & transfusion|Warfarin with major bleeding|Vitamin K 5 mg IV + prothrombin complex concentrate|BSH
Haematology & transfusion|Prothrombin complex concentrate dose|25–50 units/kg|BSH
Haematology & transfusion|Unfractionated heparin APTT ratio target|1.5–2.5|BSH
Haematology & transfusion|Protamine to reverse heparin|1 mg per 100 units heparin (max 50 mg)|BNF
Haematology & transfusion|HIT typical timing|Platelets fall > 50%, 5–10 days after heparin|BSH
Haematology & transfusion|Enoxaparin VTE prophylaxis|40 mg SC once daily (20 mg if CrCl < 30)|BNF
Haematology & transfusion|Enoxaparin VTE treatment|1.5 mg/kg SC once daily|BNF
Haematology & transfusion|VTE risk reassessment after admission|Within 24 hours|NICE
Haematology & transfusion|Neutropenic sepsis definition|Neutrophils ≤ 0.5 × 10⁹/L with fever > 38 °C or sepsis signs|NICE
Haematology & transfusion|Neutropenic sepsis antibiotics|Within 1 hour|NICE
Haematology & transfusion|Fibrinogen target in obstetric haemorrhage|> 2 g/L|RCOG
Haematology & transfusion|Serum ferritin indicating iron deficiency|< 30 µg/L|BSG
Haematology & transfusion|Severe neutropenia|< 0.5 × 10⁹/L|LAB
Haematology & transfusion|Spontaneous bleeding risk with platelets|< 10–20 × 10⁹/L|BSH
Sepsis & infection|Sepsis definition|Organ dysfunction: acute SOFA rise ≥ 2|SEP3
Sepsis & infection|qSOFA respiratory rate|≥ 22/min|SEP3
Sepsis & infection|qSOFA systolic BP|≤ 100 mmHg|SEP3
Sepsis & infection|qSOFA positive|≥ 2 of 3 criteria|SEP3
Sepsis & infection|Septic shock lactate|> 2 mmol/L despite adequate fluids|SEP3
Sepsis & infection|Septic shock MAP target|≥ 65 mmHg|SSC
Sepsis & infection|Initial crystalloid in sepsis-induced hypoperfusion|30 mL/kg within 3 h|SSC
Sepsis & infection|Antibiotics in probable septic shock|Within 1 hour|SSC
Sepsis & infection|First-line vasopressor|Noradrenaline|SSC
Sepsis & infection|Sepsis high-risk respiratory rate|≥ 25/min|UKSS
Sepsis & infection|Sepsis high-risk systolic BP|≤ 90 mmHg or drop > 40 below normal|UKSS
Sepsis & infection|Sepsis high-risk heart rate|> 130/min|UKSS
Sepsis & infection|Sepsis high-risk urine criterion|No urine 18 h or < 0.5 mL/kg/h if catheterised|UKSS
Sepsis & infection|Sepsis high-risk oxygen need|New need for ≥ 40% oxygen|UKSS
Sepsis & infection|Lactate prompting urgent IV fluids in sepsis|> 4 mmol/L|UKSS
Sepsis & infection|Fever in infant under 3 months|≥ 38 °C = high risk (red)|NICE
Sepsis & infection|Fever in infant 3–6 months|≥ 39 °C = intermediate risk (amber)|NICE
Sepsis & infection|Alcohol hand rub duration|20–30 seconds|WHO
Sepsis & infection|Hand washing with soap duration|40–60 seconds|WHO
Sepsis & infection|Moments for hand hygiene|5 moments|WHO
Sepsis & infection|Sharps bin fill line|Close when ¾ full|WHO
Sepsis & infection|Steam sterilisation|121 °C for 15 min (or 134 °C for 3 min)|WHO
Sepsis & infection|Chlorine for blood spills|0.5% (5000 ppm)|WHO
Sepsis & infection|Chlorine for general environmental cleaning|0.1% (1000 ppm)|WHO
Sepsis & infection|Vaccine fridge temperature|2–8 °C|WHO
Sepsis & infection|HIV post-exposure prophylaxis start|ASAP, ideally within 1 h; not after 72 h|BHIVA
Sepsis & infection|HIV PEP course length|28 days|BHIVA
Sepsis & infection|Undetectable HIV viral load|< 50 copies/mL|BHIVA
Sepsis & infection|Untransmittable HIV (U = U)|Sustained viral load < 200 copies/mL|CDC
Sepsis & infection|Hepatitis B vaccine schedule (adult)|0, 1 and 6 months|WHO
Sepsis & infection|Protective anti-HBs level|≥ 10 mIU/mL|CDC
Sepsis & infection|Clostridioides difficile isolation until|48 h free of diarrhoea|UKHSA
Sepsis & infection|Norovirus: staff return to work|48 h after symptoms stop|UKHSA
Sepsis & infection|Measles infectious period|4 days before to 4 days after rash onset|UKHSA
Sepsis & infection|Chickenpox exclusion|Until all lesions crusted (≈ 5 days after rash)|UKHSA
Sepsis & infection|Mumps exclusion|5 days after onset of parotid swelling|UKHSA
Sepsis & infection|Severe malaria treatment|IV artesunate 2.4 mg/kg at 0, 12, 24 h, then daily|WHO
Sepsis & infection|Hyperparasitaemia (severe malaria)|> 10%|WHO
Sepsis & infection|Uncomplicated falciparum malaria (ACT course)|3 days (artemether–lumefantrine: 6 doses)|WHO
Sepsis & infection|Co-trimoxazole prophylaxis in HIV (CD4)|< 200 cells/mm³|BHIVA
Sepsis & infection|Spontaneous bacterial peritonitis|Ascitic neutrophils ≥ 250 cells/mm³|EASL
Sepsis & infection|Vancomycin target AUC (serious MRSA)|400–600 mg·h/L|IDSA
Sepsis & infection|Gentamicin once-daily dose|5–7 mg/kg|BNF
Sepsis & infection|Gentamicin trough target (once daily)|< 1 mg/L|BNF
Obstetrics & neonatal|Average length of pregnancy|280 days (40 weeks) from LMP|NAEG
Obstetrics & neonatal|Naegele’s rule|LMP + 7 days − 3 months + 1 year|NAEG
Obstetrics & neonatal|Term pregnancy|37+0 to 41+6 weeks|WHO
Obstetrics & neonatal|Preterm birth|Before 37 completed weeks|WHO
Obstetrics & neonatal|Very preterm birth|28 to < 32 weeks|WHO
Obstetrics & neonatal|Extremely preterm birth|< 28 weeks|WHO
Obstetrics & neonatal|Post-term pregnancy|≥ 42 weeks|WHO
Obstetrics & neonatal|Full term (ACOG)|39+0 to 40+6 weeks|ACOG
Obstetrics & neonatal|Fundus at the umbilicus|About 20 weeks|RCOG
Obstetrics & neonatal|Fundus at the xiphisternum|About 36 weeks|RCOG
Obstetrics & neonatal|Symphysis–fundal height measured from|24 weeks|NICE
Obstetrics & neonatal|Hypertension in pregnancy|≥ 140/90 mmHg|NICE
Obstetrics & neonatal|Severe hypertension in pregnancy|≥ 160/110 mmHg|NICE
Obstetrics & neonatal|BP target in pregnancy hypertension|135/85 mmHg|NICE
Obstetrics & neonatal|Pre-eclampsia onset|New hypertension after 20 weeks|NICE
Obstetrics & neonatal|Significant proteinuria in pregnancy (PCR)|≥ 30 mg/mmol|NICE
Obstetrics & neonatal|Significant proteinuria in pregnancy (ACR)|≥ 8 mg/mmol|NICE
Obstetrics & neonatal|Aspirin for pre-eclampsia risk|75–150 mg daily from 12 weeks|NICE
Obstetrics & neonatal|Magnesium sulfate loading dose|4 g IV over 5–15 min|CEOC
Obstetrics & neonatal|Magnesium sulfate maintenance|1 g/h for 24 h|CEOC
Obstetrics & neonatal|Magnesium for recurrent eclamptic seizure|2–4 g IV over 5 min|CEOC
Obstetrics & neonatal|Therapeutic serum magnesium|2–4 mmol/L|RCOG
Obstetrics & neonatal|Magnesium toxicity signs|Loss of patellar reflexes, RR < 12/min|RCOG
Obstetrics & neonatal|Magnesium toxicity antidote|10 mL 10% calcium gluconate IV|RCOG
Obstetrics & neonatal|Folic acid (standard)|400 micrograms daily until 12 weeks|NICE
Obstetrics & neonatal|Folic acid (high risk)|5 mg daily until 12 weeks|NICE
Obstetrics & neonatal|Vitamin D in pregnancy|10 micrograms daily|NICE
Obstetrics & neonatal|Daily iron supplement in pregnancy|30–60 mg elemental iron|WHO
Obstetrics & neonatal|Postpartum haemorrhage (vaginal)|≥ 500 mL within 24 h|WHO
Obstetrics & neonatal|Major postpartum haemorrhage|> 1000 mL|RCOG
Obstetrics & neonatal|Severe major PPH|> 2000 mL or continuing|RCOG
Obstetrics & neonatal|Oxytocin for active third stage|10 IU IM|NICE
Obstetrics & neonatal|Tranexamic acid in PPH|1 g IV within 3 h of birth|WHO
Obstetrics & neonatal|Ergometrine in PPH|500 micrograms IM|RCOG
Obstetrics & neonatal|Carboprost in PPH|250 micrograms IM every 15 min (max 8 doses)|RCOG
Obstetrics & neonatal|Misoprostol in PPH|800 micrograms sublingual|RCOG
Obstetrics & neonatal|Established first stage of labour (UK)|From 4 cm with regular contractions|NICE
Obstetrics & neonatal|Active first stage of labour (WHO 2018)|From 5 cm|WHO
Obstetrics & neonatal|Suspected delay in established first stage|< 2 cm in 4 hours|NICE
Obstetrics & neonatal|Delay in active second stage (nulliparous)|Birth not imminent after 2 hours|NICE
Obstetrics & neonatal|Delay in active second stage (parous)|Birth not imminent after 1 hour|NICE
Obstetrics & neonatal|Prolonged third stage (active management)|> 30 minutes|NICE
Obstetrics & neonatal|Prolonged third stage (physiological)|> 60 minutes|NICE
Obstetrics & neonatal|Fetal heart rate baseline|110–160 bpm|ISUOG
Obstetrics & neonatal|Fetal heart rate variability (normal)|5–25 bpm|ISUOG
Obstetrics & neonatal|Fetal heart acceleration|Rise ≥ 15 bpm for ≥ 15 s|ISUOG
Obstetrics & neonatal|Uterine tachysystole|> 5 contractions in 10 minutes|ISUOG
Obstetrics & neonatal|Fetal blood sample pH: normal|≥ 7.25|NICE
Obstetrics & neonatal|Fetal blood sample pH: borderline|7.21–7.24|NICE
Obstetrics & neonatal|Fetal blood sample pH: abnormal|≤ 7.20|NICE
Obstetrics & neonatal|Fetal blood sample lactate: abnormal|≥ 4.9 mmol/L|NICE
Obstetrics & neonatal|Breastfeeding initiation|Within 1 hour of birth|WHO
Obstetrics & neonatal|Exclusive breastfeeding|First 6 months|WHO
Obstetrics & neonatal|Continued breastfeeding|Up to 2 years or beyond|WHO
Obstetrics & neonatal|Low birth weight|< 2500 g|WHO
Obstetrics & neonatal|Very low birth weight|< 1500 g|WHO
Obstetrics & neonatal|Extremely low birth weight|< 1000 g|WHO
Obstetrics & neonatal|Macrosomia|> 4000 g|ACOG
Obstetrics & neonatal|Newborn heart rate (normal)|100–160 beats/min|ALSG
Obstetrics & neonatal|Newborn respiratory rate (normal)|30–60 breaths/min|NICE
Obstetrics & neonatal|Newborn temperature (normal)|36.5–37.5 °C|WHO
Obstetrics & neonatal|Newborn vitamin K|1 mg IM at birth|NICE
Obstetrics & neonatal|Neonatal hypoglycaemia (action threshold)|< 2.0 mmol/L|BAPM
Obstetrics & neonatal|Neonatal glucose needing urgent IV treatment|< 1.0 mmol/L|BAPM
Obstetrics & neonatal|Jaundice that is always pathological|Visible in the first 24 hours|NICE
Obstetrics & neonatal|Prolonged jaundice (term baby)|> 14 days|NICE
Obstetrics & neonatal|Prolonged jaundice (preterm baby)|> 21 days|NICE
Obstetrics & neonatal|Newborn weight loss needing assessment|> 10% of birth weight|NICE
Obstetrics & neonatal|Birth weight regained by|About 2 weeks|NICE
Obstetrics & neonatal|Umbilical cord vessels|2 arteries, 1 vein|WHO
Obstetrics & neonatal|Posterior fontanelle closes|By about 6–8 weeks|DEV
Obstetrics & neonatal|Anterior fontanelle closes|12–18 months|DEV
Obstetrics & neonatal|Term head circumference|About 33–37 cm|WHO
Obstetrics & neonatal|Birth weight doubles by|About 5 months|DEV
Obstetrics & neonatal|Birth weight triples by|About 12 months|DEV
Obstetrics & neonatal|Edinburgh postnatal screening timing|At 6–8 weeks and as needed|COX
Obstetrics & neonatal|Postnatal check of mother|6–8 weeks after birth|NICE
Obstetrics & neonatal|Newborn blood spot screening day (UK)|Day 5 (day of birth = 0)|NHS
Obstetrics & neonatal|Cervical length predicting preterm birth|< 25 mm in mid-pregnancy|NICE
Obstetrics & neonatal|Fetal fibronectin negative|< 50 ng/mL|NICE
Paediatrics|Weight estimate age 1–10|(Age + 4) × 2 kg|RCUK
Paediatrics|Weight estimate under 12 months|(0.5 × age in months) + 4 kg|ALSG
Paediatrics|Weight estimate age 6–12|(3 × age) + 7 kg|ALSG
Paediatrics|Minimum systolic BP age 1–10|70 + (2 × age) mmHg|AHA
Paediatrics|Uncuffed tube size (over 1 year)|Age ÷ 4 + 4 mm|RCUK
Paediatrics|Cuffed tube size (over 1 year)|Age ÷ 4 + 3.5 mm|RCUK
Paediatrics|Oral tube length (over 1 year)|Age ÷ 2 + 12 cm|ALSG
Paediatrics|Glucose for hypoglycaemia in a child|10% glucose 2 mL/kg IV|BSPED
Paediatrics|DKA insulin infusion in children|0.05–0.1 units/kg/h|BSPED
Paediatrics|Paracetamol dose (child)|15 mg/kg every 4–6 h, max 4 doses in 24 h|BNFC
Paediatrics|Ibuprofen dose (child)|5–10 mg/kg 6–8-hourly (max 30 mg/kg/day)|BNFC
Paediatrics|Buccal midazolam, child 1–4 years|5 mg|BNFC
Paediatrics|Buccal midazolam, child 5–9 years|7.5 mg|BNFC
Paediatrics|Buccal midazolam, 10 years and over|10 mg|BNFC
Paediatrics|Ceftriaxone in childhood meningitis|80 mg/kg once daily (max 4 g)|NICE
Paediatrics|Severe acute malnutrition MUAC|< 115 mm|WHO
Paediatrics|Moderate acute malnutrition MUAC|115–124 mm|WHO
Paediatrics|Severe wasting (weight-for-height)|Z-score < −3|WHO
Paediatrics|Moderate wasting (weight-for-height)|Z-score −3 to < −2|WHO
Paediatrics|Stunting|Height-for-age < −2 SD|WHO
Paediatrics|Underweight|Weight-for-age < −2 SD|WHO
Paediatrics|Overweight (under 5)|Weight-for-height > +2 SD|WHO
Paediatrics|Low-osmolarity ORS osmolarity|245 mOsm/L|WHO
Paediatrics|Low-osmolarity ORS sodium|75 mmol/L|WHO
Paediatrics|ORS for some dehydration (Plan B)|75 mL/kg over 4 hours|WHO
Paediatrics|Zinc in diarrhoea, under 6 months|10 mg daily for 10–14 days|WHO
Paediatrics|Zinc in diarrhoea, 6 months and over|20 mg daily for 10–14 days|WHO
Paediatrics|ORS rehydration for clinical dehydration (UK)|50 mL/kg over 4 h plus maintenance|NICE
Paediatrics|Vitamin A, 6–11 months|100 000 IU|WHO
Paediatrics|Vitamin A, 12–59 months|200 000 IU every 4–6 months|WHO
Paediatrics|BCG vaccine timing (endemic areas)|At birth|WHO
Paediatrics|Hepatitis B birth dose|Within 24 hours of birth|WHO
Paediatrics|DTP primary series (WHO)|6, 10 and 14 weeks|WHO
Paediatrics|First measles vaccine (high-transmission areas)|9 months|WHO
Paediatrics|HPV vaccine target age|9–14 years|WHO
Paediatrics|Social smile|About 6 weeks|DEV
Paediatrics|Good head control|3–4 months|DEV
Paediatrics|Sits without support|6–8 months|DEV
Paediatrics|Pincer grip|9–10 months|DEV
Paediatrics|Walks alone|About 12 months (refer if not by 18 months)|DEV
Paediatrics|First words|About 12 months|DEV
Paediatrics|Two-word phrases|About 2 years|DEV
Paediatrics|Physical activity, 5–17 years|Average 60 min/day moderate–vigorous|WHO
Paediatrics|Paediatric burns needing IV fluids|> 10% TBSA|BBA
Nursing practice|IM injection angle|90°|RM
Nursing practice|Subcutaneous injection angle|45–90°|RM
Nursing practice|Intradermal injection angle|10–15°|RM
Nursing practice|Max IM volume, deltoid (adult)|1 mL (up to 2 mL)|RM
Nursing practice|Max IM volume, ventrogluteal (adult)|2.5 mL|RM
Nursing practice|IM needle (adult)|21–23 G, 25 mm|WHO
Nursing practice|Insulin pen needle length|4 mm|FITUK
Nursing practice|Standard insulin concentration|100 units/mL|ISMP
Nursing practice|Write insulin doses as|‘units’ in full — never ‘u’ or ‘IU’|ISMP
Nursing practice|NG tube safe aspirate pH|≤ 5.5|NPSA
Nursing practice|NG tube measurement|Nose → ear → xiphisternum (NEX)|NPSA
Nursing practice|Adult urinary catheter size|12–14 Ch (smallest that drains)|NICE
Nursing practice|Catheter balloon (standard adult)|10 mL sterile water|RM
Nursing practice|Repositioning, adults at risk|At least every 6 hours|NICE
Nursing practice|Repositioning, adults at high risk|At least every 4 hours|NICE
Nursing practice|Pressure injury stage 1|Intact skin, non-blanchable erythema|EPUAP
Nursing practice|Pressure injury stage 2|Partial-thickness loss, exposed dermis|EPUAP
Nursing practice|Pressure injury stage 3|Full-thickness skin loss, fat visible|EPUAP
Nursing practice|Pressure injury stage 4|Full-thickness loss, bone/tendon/muscle exposed|EPUAP
Nursing practice|Refeeding: high risk BMI|< 16 kg/m²|NICE
Nursing practice|Refeeding: high-risk weight loss|> 15% in 3–6 months|NICE
Nursing practice|Refeeding: high-risk poor intake|Little or none for > 10 days|NICE
Nursing practice|Refeeding: starting energy (high risk)|Max 10 kcal/kg/day|NICE
Nursing practice|Thiamine before refeeding|200–300 mg daily|NICE
Nursing practice|Adult energy requirement|25–35 kcal/kg/day|NICE
Nursing practice|Adult protein requirement|0.8–1.5 g/kg/day|NICE
Nursing practice|Adult fluid requirement (nutrition support)|30–35 mL/kg/day|NICE
Nursing practice|Fasting before anaesthesia: solids|6 hours|AAGBI
Nursing practice|Fasting before anaesthesia: clear fluids (adult)|2 hours|AAGBI
Nursing practice|Fasting before anaesthesia: breast milk|4 hours|APA
Nursing practice|Fasting before anaesthesia: clear fluids (child)|1 hour|APA
Nursing practice|Surgical safety checklist phases|Sign in, time out, sign out|WHO
Nursing practice|Standard IV giving set drop factor|20 drops/mL|RM
Nursing practice|Blood giving set drop factor|15 drops/mL|RM
Nursing practice|Micro-drip set drop factor|60 drops/mL|RM
Nursing practice|Drip rate formula|Volume (mL) × drop factor ÷ time (min)|RM
Nursing practice|Dose formula|What you want ÷ what you have × volume|RM
Nursing practice|Cool a burn with running water|20 minutes (within 3 hours)|BBA
Nursing practice|Rule of nines: each arm|9%|RULE9
Nursing practice|Rule of nines: each leg|18%|RULE9
Nursing practice|Rule of nines: front of trunk|18%|RULE9
Nursing practice|Rule of nines: back of trunk|18%|RULE9
Nursing practice|Rule of nines: head and neck (adult)|9%|RULE9
Nursing practice|Rule of nines: perineum|1%|RULE9
Nursing practice|Palm (including fingers) of the patient|≈ 1% TBSA|BBA
Nursing practice|Parkland formula|4 mL × kg × %TBSA over 24 h|PARK
Nursing practice|Parkland: first half given over|First 8 h from time of burn|PARK
Nursing practice|Adult burns needing IV fluids|> 15% TBSA|BBA
Nursing practice|Burns urine output target (adult)|0.5 mL/kg/h|BBA
Nursing practice|Burns urine output target (child)|1 mL/kg/h|BBA
Nursing practice|Pupil size (normal, light)|2–4 mm|RM
Nursing practice|Bladder scan: significant residual|> 100 mL (adult, after voiding)|NICE
Nursing practice|Diarrhoea definition|≥ 3 loose stools in 24 h|WHO
Nursing practice|Paracetamol max adult dose|4 g in 24 hours|BNF
Nursing practice|IV paracetamol adult < 50 kg|15 mg/kg, max 60 mg/kg/day|MHRA
Nursing practice|Codeine max daily dose|240 mg|BNF
Nursing practice|Tramadol max daily dose|400 mg|BNF
Nursing practice|Ibuprofen max prescription dose|2.4 g daily|BNF
Nursing practice|Oral to SC morphine conversion|Divide oral dose by 2|BNF
Nursing practice|Oral morphine : oral oxycodone|About 1.5–2 : 1|BNF
Nursing practice|Breakthrough opioid dose|1/10–1/6 of 24-h dose|NICE
Nursing practice|Codeine relative potency|About 1/10 of oral morphine|BNF
Nursing practice|Syringe driver duration|Usually 24 hours|RM
Nursing practice|Infusion pump check interval|At least hourly|RM
Nursing practice|Peripheral cannula review|At least daily (VIP score each shift)|RM
Nursing practice|Visual acuity (normal)|6/6 (20/20)|RM
Nursing practice|Intraocular pressure (normal)|10–21 mmHg|RM
Nursing practice|Lumbar puncture opening pressure|10–20 cmH2O|LAB
Drug levels|Digoxin therapeutic range|0.5–2.0 µg/L (aim lower in heart failure)|BNF
Drug levels|Digoxin level timing|At least 6 h after the dose|BNF
Drug levels|Lithium maintenance range|0.4–1.0 mmol/L|NICE
Drug levels|Lithium level timing|12 h after the last dose|NICE
Drug levels|Lithium toxicity|> 1.5 mmol/L|BNF
Drug levels|Lithium level monitoring (stable)|Every 3 months for the first year|NICE
Drug levels|Phenytoin therapeutic range|10–20 mg/L (40–80 µmol/L)|BNF
Drug levels|Carbamazepine therapeutic range|4–12 mg/L|BNF
Drug levels|Theophylline therapeutic range|10–20 mg/L|BNF
Drug levels|Valproate typical range|50–100 mg/L|BNF
Drug levels|Gentamicin level timing (once daily)|6–14 h after the dose (nomogram)|BNF
Drug levels|Vancomycin trough (when used)|10–15 mg/L (15–20 in serious infection)|BNF
Drug levels|Salicylate level indicating severe poisoning|> 700 mg/L|BNF
Drug levels|Iron ingestion likely toxic|> 60 mg/kg elemental iron|BNF
Drug levels|Methotrexate (low dose) frequency|Once WEEKLY — never daily|MHRA
Drug levels|Clozapine: stop if neutrophils|< 1.5 × 10⁹/L|BNF
Drug levels|Carboxyhaemoglobin in non-smokers|< 3%|LAB
Public health|BMI underweight|< 18.5 kg/m²|WHO
Public health|BMI healthy|18.5–24.9 kg/m²|WHO
Public health|BMI overweight|25–29.9 kg/m²|WHO
Public health|BMI obesity class I|30–34.9 kg/m²|WHO
Public health|BMI obesity class II|35–39.9 kg/m²|WHO
Public health|BMI obesity class III|≥ 40 kg/m²|WHO
Public health|Overweight action point for Asian populations|BMI ≥ 23 kg/m²|WHO
Public health|Obesity action point for Asian populations|BMI ≥ 27.5 kg/m²|WHO
Public health|Waist circumference: increased risk (men)|> 94 cm|WHO
Public health|Waist circumference: substantially increased (men)|> 102 cm|WHO
Public health|Waist circumference: increased risk (women)|> 80 cm|WHO
Public health|Waist circumference: substantially increased (women)|> 88 cm|WHO
Public health|Healthy waist-to-height ratio|< 0.5|NICE
Public health|Adult physical activity (moderate)|150–300 min/week|WHO
Public health|Adult physical activity (vigorous)|75–150 min/week|WHO
Public health|Muscle-strengthening activity|≥ 2 days/week|WHO
Public health|Salt intake (adult)|< 5 g/day|WHO
Public health|Sodium intake (adult)|< 2 g/day|WHO
Public health|Free sugars|< 10% of energy (ideally < 5%)|WHO
Public health|Fruit and vegetables|≥ 400 g/day|WHO
Public health|Low-risk alcohol limit (UK)|≤ 14 units/week spread over ≥ 3 days|CMO
Public health|One UK alcohol unit|10 mL (8 g) pure alcohol|CMO
Public health|Standard drink (WHO)|10 g pure alcohol|WHO
Public health|Dietary fibre (adult)|30 g/day|NOS
Public health|Cervical screening (England), age 25–49|Every 3 years|NHS
Public health|Cervical screening (England), age 50–64|Every 5 years|NHS
Public health|Breast screening (England)|Age 50–71, every 3 years|NHS
Public health|Bowel screening (England)|FIT every 2 years, age 50–74|NHS
Public health|PM2.5 annual guideline|5 µg/m³|WHOAQ
Public health|PM2.5 24-hour guideline|15 µg/m³|WHOAQ
Public health|PM10 annual guideline|15 µg/m³|WHOAQ
Public health|NO2 annual guideline|10 µg/m³|WHOAQ
Public health|E. coli in drinking water|0 per 100 mL|WHOW
Public health|Lead in drinking water|10 µg/L|WHOW
Public health|Arsenic in drinking water|10 µg/L|WHOW
Public health|Nitrate in drinking water|50 mg/L|WHOW
Public health|Fluoride in drinking water|1.5 mg/L|WHOW
Public health|Free chlorine residual after 30 min contact|≥ 0.5 mg/L|WHOW
Public health|Noise: upper exposure action value|85 dB(A) daily|HSE
Public health|Noise: lower exposure action value|80 dB(A) daily|HSE
Public health|Occupational radiation dose limit|20 mSv/year (averaged over 5 years)|ICRP
Public health|Public radiation dose limit|1 mSv/year|ICRP
Public health|Fetal dose limit for a pregnant worker|1 mSv for the rest of pregnancy|ICRP
Public health|Older adult population (WHO definition)|≥ 60 years|ONS
Mental health|Section 2 assessment order|Up to 28 days|MHA
Mental health|Section 3 treatment order|Up to 6 months (renewable)|MHA
Mental health|Section 4 emergency order|Up to 72 hours|MHA
Mental health|Section 5(2) doctor’s holding power|Up to 72 hours|MHA
Mental health|Section 5(4) nurse’s holding power|Up to 6 hours|MHA
Mental health|Section 136 place of safety|Up to 24 hours (extendable by 12)|MHA
Mental health|Section 135 warrant (place of safety)|Up to 24 hours|MHA
Mental health|Lithium starting target range|0.6–0.8 mmol/L|NICE
Conversions|Glucose mmol/L → mg/dL|× 18|SI
Conversions|Creatinine µmol/L → mg/dL|÷ 88.4|SI
Conversions|Urea mmol/L → BUN mg/dL|× 2.8|SI
Conversions|Calcium mmol/L → mg/dL|× 4|SI
Conversions|Cholesterol mmol/L → mg/dL|× 38.7|SI
Conversions|Triglyceride mmol/L → mg/dL|× 88.6|SI
Conversions|Bilirubin µmol/L → mg/dL|÷ 17.1|SI
Conversions|Haemoglobin g/dL → g/L|× 10|SI
Conversions|Magnesium mmol/L → mg/dL|× 2.43|SI
Conversions|Phosphate mmol/L → mg/dL|× 3.1|SI
Conversions|kPa → mmHg|× 7.5|SI
Conversions|°C → °F|× 9/5 + 32|SI
Conversions|1 kg in pounds|2.2 lb|SI
Conversions|1 inch|2.54 cm|SI
Conversions|1 g in milligrams|1000 mg|SI
Conversions|1 mg in micrograms|1000 micrograms|SI
Conversions|1 teaspoon (medicine spoon)|5 mL|SI
Conversions|HbA1c % → mmol/mol|(% − 2.15) × 10.929|SI
Conversions|Adrenaline 1 mg/mL is|1 in 1000|SI
Conversions|Adrenaline 0.1 mg/mL is|1 in 10 000|SI
Conversions|1% solution|1 g in 100 mL (10 mg/mL)|SI
Conversions|10% calcium gluconate 10 mL contains|2.2 mmol calcium|BNF
`;

const PAEDS_VITALS = [ // ALSG paediatric reference ranges
  ['under 1 year', '110–160', '30–40', '70–90'],
  ['1–2 years', '100–150', '25–35', '80–95'],
  ['2–5 years', '95–140', '25–30', '80–100'],
  ['5–12 years', '80–120', '20–25', '90–110'],
  ['over 12 years', '60–100', '15–20', '100–120'],
];

const fmt = (v, d) => Number(v).toFixed(d ?? 0);
function hash(s) { let x = 5381; for (let i = 0; i < s.length; i++) x = ((x << 5) + x + s.charCodeAt(i)) | 0; return (x >>> 0).toString(36); }

function build() {
  const out = []; const seen = new Set();
  const add = (cat, q, a, auth) => {
    const key = (cat + '|' + q).toLowerCase(); if (seen.has(key) || !a) return; seen.add(key);
    out.push({ id: hash(key), cat, q, a, auth: AUTH[auth] || auth });
  };
  for (const line of RAW.split('\n')) { if (!line.trim()) continue; const [c, q, a, au] = line.split('|'); add(c.trim(), q.trim(), a.trim(), au.trim()); }
  for (const [age, hr, rr, sbp] of PAEDS_VITALS) {
    add('Paediatrics', `Heart rate, child ${age}`, `${hr} beats/min`, 'ALSG');
    add('Paediatrics', `Respiratory rate, child ${age}`, `${rr} breaths/min`, 'ALSG');
    add('Paediatrics', `Systolic BP, child ${age}`, `${sbp} mmHg`, 'ALSG');
  }
  for (const r of LABS) {
    const [name, unit, lo, hi, , , , , , dec] = r; const u = unit ? ' ' + unit : '';
    add('Lab values', `${name} — reference range`, `${fmt(lo, dec)}–${fmt(hi, dec)}${u}`, 'LAB');
  }
  for (const [k, v] of Object.entries(NORMS)) if (/\d/.test(v)) add('Lab values', `${k} — normal`, v, 'LAB');
  for (const r of RHYTHMS) if (r.hr && r.hr[1]) add('ECG', `${r.name} — typical rate`, `${r.hr[0]}–${r.hr[1]}/min`, 'ECGC');
  for (const d of DRUGS) if (d.dose) add('Medicine doses', `${d.n} (${d.c}) — usual adult dose`, `${d.dose}${d.route ? ' · ' + d.route : ''}`, 'FORM');
  return out;
}

export const VALUES = build();
export const VALUE_CATS = [...new Set(VALUES.map((v) => v.cat))];
export const VALUE_AUTHS = [...new Set(VALUES.map((v) => v.auth))];
export const valueById = (() => { const m = new Map(VALUES.map((v) => [v.id, v])); return (id) => m.get(id); })();
