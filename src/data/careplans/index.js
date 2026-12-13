// Condition catalogue with full plans of care. Every condition carries:
// key features, typical vital signs, the confirming test, other tests with the
// expected abnormal finding (normal ranges in NORMS), how to rule out the main
// differentials, nursing diagnoses, nursing interventions, first-line medical
// management, condition-specific emergencies ("what to do if…"),
// complications to monitor and discharge teaching. Adult values unless stated;
// local protocols apply.
import { CP_CARDIO_RESP } from './cardioResp.js';
import { CP_GI_RENAL_ENDO } from './giRenalEndo.js';
import { CP_NEURO_HEME_INF } from './neuroHemeInf.js';
import { CP_MSK_OBS_PEDS } from './mskObsPeds.js';
import { CP_PSYCH_SKIN_TOX } from './psychSkinTox.js';

export const CP_SYSTEMS = {
  cardio: 'Cardiovascular', resp: 'Respiratory', gi: 'Gastrointestinal & Hepatobiliary', renal: 'Renal & Urology', endo: 'Endocrine & Metabolic',
  neuro: 'Neurology', heme: 'Haematology & Oncology', infect: 'Infectious Diseases', msk: 'Musculoskeletal & Rheumatology', obs: 'Obstetrics & Gynaecology',
  peds: 'Paediatrics & Neonates', psych: 'Mental Health', skin: 'Skin, Eye, Ear, Nose & Throat', tox: 'Toxicology & Environmental',
};

// Normal (reference) values for tests used across the catalogue
export const NORMS = {
  'FBC': 'Hb 130–180 g/L (men), 115–165 g/L (women); WCC 4–11 × 10⁹/L; platelets 150–400 × 10⁹/L',
  'Haemoglobin': '130–180 g/L (men), 115–165 g/L (women)', 'White cell count': '4–11 × 10⁹/L', 'Neutrophils': '2.0–7.5 × 10⁹/L', 'Platelets': '150–400 × 10⁹/L',
  'MCV': '80–100 fL', 'Ferritin': '30–300 µg/L (lower in women)', 'Vitamin B12': '> 200 ng/L', 'Reticulocytes': '0.5–2.5%',
  'CRP': '< 5 mg/L', 'ESR': '< 20 mm/h (rises with age)', 'Procalcitonin': '< 0.1 ng/mL', 'Lactate': '< 2 mmol/L',
  'Sodium': '135–145 mmol/L', 'Potassium': '3.5–5.0 mmol/L', 'Urea': '2.5–7.8 mmol/L', 'Creatinine': '60–110 µmol/L', 'eGFR': '> 90 mL/min/1.73m²',
  'Calcium (corrected)': '2.2–2.6 mmol/L', 'Magnesium': '0.7–1.0 mmol/L', 'Phosphate': '0.8–1.5 mmol/L', 'Glucose': '4–7 mmol/L (fasting < 6)', 'HbA1c': '< 42 mmol/mol (< 6.0%)',
  'Ketones': '< 0.6 mmol/L', 'Serum osmolality': '275–295 mOsm/kg', 'Urine osmolality': '50–1200 mOsm/kg (concentrated > 600)', 'Albumin': '35–50 g/L',
  'Bilirubin': '< 21 µmol/L', 'ALT': '< 40 U/L', 'ALP': '30–130 U/L', 'GGT': '< 50 U/L', 'Amylase': '< 100 U/L', 'Lipase': '< 60 U/L', 'Ammonia': '< 50 µmol/L',
  'INR': '0.8–1.2 (target 2–3 on warfarin)', 'APTT': '25–35 s', 'Fibrinogen': '1.5–4.0 g/L', 'D-dimer': '< 0.5 mg/L FEU', 'Troponin (high-sensitivity)': 'below the 99th centile (assay-specific)',
  'BNP': '< 100 pg/mL (NT-proBNP < 400 pg/mL)', 'TSH': '0.4–4.0 mU/L', 'Free T4': '10–22 pmol/L', 'Cortisol (9 am)': '> 400 nmol/L makes adrenal insufficiency unlikely',
  'CK': '< 200 U/L', 'Urate': '< 360 µmol/L', 'PSA': 'age-specific (< 4 ng/mL commonly used)', 'Ca-125': '< 35 U/mL', 'AFP': '< 10 kU/L', 'β-hCG': '< 5 IU/L (non-pregnant)',
  'ABG': 'pH 7.35–7.45; PaO2 10–13 kPa; PaCO2 4.7–6.0 kPa; HCO3 22–26 mmol/L; base excess ±2',
  'Urinalysis': 'Negative for protein, blood, nitrites, leucocytes, glucose and ketones', 'Urine protein:creatinine ratio': '< 15 mg/mmol',
  'CSF': 'Clear; WCC < 5 cells/µL; protein 0.15–0.45 g/L; glucose > 60% of blood glucose; opening pressure 10–20 cmH2O',
  'ECG': 'Sinus rhythm 60–100/min, PR 120–200 ms, QRS < 120 ms, QTc < 440–460 ms', 'Peak flow': 'Compare with predicted/best (> 80% normal)',
  'Chest X-ray': 'Clear lung fields, normal heart size (CTR < 0.5), sharp costophrenic angles', 'Blood cultures': 'No growth',
  'Echocardiogram': 'LVEF 55–70%, normal valves, no effusion', 'Spirometry': 'FEV1/FVC ≥ 0.7; FEV1 ≥ 80% predicted', 'Bone density (DEXA)': 'T-score ≥ −1.0',
  'Serum lithium': '0.4–1.0 mmol/L (therapeutic)', 'Paracetamol level': 'Below the treatment line on the nomogram', 'Carboxyhaemoglobin': '< 3% (up to 10% in smokers)',
  'Lipids': 'Total cholesterol < 5 mmol/L; LDL < 3 mmol/L; HDL > 1.0 mmol/L; triglycerides < 1.7 mmol/L',
  'Haematocrit': '0.40–0.52 (men), 0.36–0.48 (women)', 'PT': '10–14 s', 'AST': '< 40 U/L', 'C3': '0.75–1.65 g/L', 'C4': '0.14–0.54 g/L', 'PTH': '1.6–6.9 pmol/L',
  'Prolactin': '< 500 mU/L (non-pregnant)', 'CEA': '< 5 µg/L', 'Urine ACR': '< 3 mg/mmol', 'Urine output': '≥ 0.5 mL/kg/h (adults); ≥ 1 mL/kg/h (children)',
  'Core temperature': '36.5–37.5 °C', 'Serum iron': '10–30 µmol/L', 'CD4 count': '500–1500 cells/mm³', 'Viral load': 'Undetectable on effective treatment',
  'Intraocular pressure': '10–21 mmHg', 'Forced vital capacity': '≥ 80% predicted (about 60–70 mL/kg); < 20 mL/kg signals impending respiratory failure',
  'Bladder scan': 'Post-void residual < 100 mL', 'Pregnancy test': 'Negative (β-hCG < 5 IU/L) unless pregnant', 'Faecal immunochemical test': 'Negative (below the laboratory threshold)',
  'Anti-tTG': 'Negative', 'Urine culture': 'No significant growth (< 10⁵ CFU/mL)', 'Stool culture': 'No pathogens isolated', 'Coagulation screen': 'PT 10–14 s; APTT 25–35 s; fibrinogen 1.5–4.0 g/L; INR 0.8–1.2',
  'Fetal fibronectin': 'Negative (< 50 ng/mL) — preterm birth unlikely within 2 weeks', 'Cervical length': '> 25 mm in mid-pregnancy', 'Visual acuity': '6/6 (20/20)',
  'Blood film': 'Normal red cell morphology; no blasts', 'Bicarbonate': '22–26 mmol/L', 'Anion gap': '8–16 mmol/L', 'Cholesterol': 'Total < 5 mmol/L',
  'Red cell cholinesterase': 'Within laboratory reference (a fall > 50% indicates significant poisoning)', 'Lying and standing BP': 'Systolic fall < 20 mmHg and diastolic fall < 10 mmHg within 3 minutes of standing',
  'Compartment pressure': '< 10 mmHg (delta pressure = diastolic − compartment > 30 mmHg)', 'Synovial fluid': 'Clear, straw-coloured; WCC < 200 cells/µL; no crystals or organisms',
  'Pleural fluid': 'Small volume clear fluid; protein < 25 g/L (transudate range); pH 7.6', 'Capillary refill': '< 2 seconds', 'GCS': '15/15', 'Ankle–brachial pressure index': '0.9–1.3', 'Fetal heart rate': '110–160 bpm', 'Faecal calprotectin': '< 50 µg/g',
};

// Resolve a test name used in a care plan to its normal value, matching
// aliases and composite names such as "ESR/CRP" or "Haemoglobin/WCC".
const ALIAS = {
  'troponin': 'Troponin (high-sensitivity)', 'wcc': 'White cell count', 'calcium': 'Calcium (corrected)', 'blood gas': 'ABG', 'blood culture': 'Blood cultures',
  'ctg': 'Fetal heart rate', 'fvc': 'Forced vital capacity', 'cohb': 'Carboxyhaemoglobin', 'lithium level': 'Serum lithium', 'dexa': 'Bone density (DEXA)',
  'iop': 'Intraocular pressure', 'hcg': 'β-hCG', 'creatine kinase': 'CK', 'anti-tissue transglutaminase iga': 'Anti-tTG', 'lumbar puncture': 'CSF',
  'bilirubin (unconjugated)': 'Bilirubin', 'post-void bladder scan': 'Bladder scan', 'b12': 'Vitamin B12', 'ca-125': 'Ca-125', 'ascitic tap': null,
  'electrolytes': 'Sodium', 'liver enzymes': 'ALT', 'cultures': 'Blood cultures', 'ecg/troponin': null, 'sputum culture': null, 'gcs': 'GCS',
};
const NORM_LC = Object.fromEntries(Object.keys(NORMS).map((k) => [k.toLowerCase(), k]));
export function normKey(test) {
  const t = test.toLowerCase().trim();
  if (NORM_LC[t]) return [NORM_LC[t]];
  if (t in ALIAS) return ALIAS[t] ? [ALIAS[t]] : [];
  const parts = t.split(/\/|,| and /).map((x) => x.trim()).filter(Boolean);
  if (parts.length < 2) return [];
  const keys = parts.map((x) => NORM_LC[x] || ALIAS[x] || NORM_LC[x.toUpperCase().toLowerCase()]).filter(Boolean);
  return [...new Set(keys)];
}
export function normFor(test) {
  const ks = normKey(test);
  return ks.length ? ks.map((k) => (ks.length > 1 ? `${k}: ${NORMS[k]}` : NORMS[k])).join(' · ') : null;
}

export const CAREPLANS = [...CP_CARDIO_RESP, ...CP_GI_RENAL_ENDO, ...CP_NEURO_HEME_INF, ...CP_MSK_OBS_PEDS, ...CP_PSYCH_SKIN_TOX];
