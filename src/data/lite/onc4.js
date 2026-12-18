// Further cancers and tumours by site and type (format in build.js).
export default `
# Oncology — further solid tumours
@sys onc
@age o
@los 3-7
@nurse Symptom assessment and control;Psychological support and information;Chemotherapy and radiotherapy safety checks;Nutrition and weight;Infection watch and neutropenic precautions
@teach Treatment plan and side effects;Who to call with fever or new symptoms
@pri Confirm stage, control symptoms and start the right cancer treatment
@rx Paracetamol 1 g PO 6-hourly;Ondansetron 8 mg PO 12-hourly
Gastrinoma|m @w d3-5|Multiple ulcers with diarrhoea|Tender|Gastrin: very high|PPI;Resection|Perforation > review
Glucagonoma|m @w d3-5|Rash, weight loss and diabetes|Necrolytic rash|Glucagon: very high|Somatostatin analogue;Resection|Thrombosis > prophylaxis
Small bowel neuroendocrine tumour|m @w d3-7|Flushing and diarrhoea with liver lesions|Hepatomegaly|Urine 5-HIAA: high|Somatostatin analogue|Carcinoid crisis > octreotide
Non-muscle-invasive bladder cancer|o M @w d1-3|Painless haematuria|Normal|Cystoscopy: papillary tumour|TURBT;Intravesical BCG|Recurrence > surveillance
Adrenal phaeochromocytoma (malignant)|m @w d7-14|Hypertension with bone metastases|Hypertensive|Metanephrines: very high|Alpha-blockade;Surgery|Hypertensive crisis > monitor
Testicular cancer with retroperitoneal nodes|y M @w d5-10|Back pain and testicular lump|Testicular mass|AFP and hCG high;CT: nodes|Orchidectomy;Chemotherapy|Infertility > sperm banking
Ovarian sex cord–stromal tumour (granulosa cell)|m F @w d3-5|Postmenopausal bleeding with pelvic mass|Pelvic mass|Inhibin: high|Surgery|Recurrence > inhibin
Endometrial cancer (endometrioid)|o F @w d3-5|Postmenopausal bleeding|Normal|Biopsy: endometrioid|Hysterectomy|Lymph node spread > staging
Vulval melanoma|o F @w d3-5|Pigmented vulval lesion|Pigmented lesion|Biopsy|Wide excision|Spread > review
Small cell lung cancer (limited stage)|o M @w d5-7|Cough and weight loss;smoker|Normal|Biopsy: small cell|Chemoradiotherapy;Brain irradiation|SIADH > sodium
Lung adenocarcinoma with malignant effusion|o F @w d5-7|Breathless with pleural effusion|Dull base|Pleural fluid cytology: adenocarcinoma|Indwelling pleural catheter;Systemic therapy|Recurrence > drain
Pulmonary carcinoid|m F @w d3-5|Recurrent pneumonia in same lobe|Wheeze|Bronchoscopy: carcinoid|Lobectomy|Bleeding at biopsy > caution
Cancer of unknown primary|o @w d7-14|Liver metastases with no primary found|Hepatomegaly|Biopsy: adenocarcinoma|Site-directed therapy|Rapid decline > palliative care
Brainstem glioma in a child|c @p d7-14|Squint and unsteadiness|Cranial nerve palsies|MRI: pontine lesion|Radiotherapy|Hydrocephalus > shunt
Atypical teratoid rhabdoid tumour|k @p d7-14|Vomiting and head tilt in a toddler|Ataxia|MRI;Biopsy: SMARCB1 loss|Surgery;Chemotherapy|Poor prognosis > family support
Germ cell tumour in a child (yolk sac)|k @p d5-10|Sacral mass|Mass|AFP: very high|Chemotherapy;Surgery|Recurrence > AFP
Nephroblastomatosis|i @p d3-5|Kidney rests on scan|Normal|MRI|Surveillance|Wilms tumour > scans
# Oncology — further blood cancers and treatment problems
@sys heme
@age m
@los 3-10
@nurse Neutropenic precautions;Blood product checks;Chemotherapy safety;Mouth care and nutrition;Psychological support
@teach Fever is an emergency during treatment;Central line care
@pri Control the blood cancer and prevent infection and bleeding
@rx Paracetamol 1 g PO 6-hourly
Nodular lymphocyte-predominant Hodgkin lymphoma|y M @w d2-4|Single slowly enlarging node|Node|Biopsy: popcorn cells|Radiotherapy|Transformation > review
Monoclonal gammopathy of renal significance|o @w d3-5|Proteinuria with small paraprotein|Oedema|Kidney biopsy: monoclonal deposits|Clone-directed therapy|Kidney failure > review
Mastocytosis with leukaemia (aggressive)|m @w d7-14|Weight loss, big liver and spleen with mast cell infiltration|Hepatosplenomegaly|Tryptase: very high|Midostaurin|Organ failure > review
Philadelphia-positive acute lymphoblastic leukaemia|m @w d21-42|Bone pain and high white count|Bruising|BCR-ABL1 positive|Chemotherapy with tyrosine kinase inhibitor|CNS relapse > intrathecal therapy
Cutaneous T-cell lymphoma (Sézary syndrome)|o M @w d5-7|Red itchy skin all over with nodes|Erythroderma|Sézary cells in blood|Extracorporeal photopheresis|Infection > skin care
Graft failure after stem cell transplant|m @w d14-28|Counts not recovering after transplant|Pale|Chimerism: low donor|Stem cell boost|Infection > review
Invasive aspergillosis in neutropenia|m @w d14-28|Fever not responding to antibiotics|Pleuritic pain|CT: halo sign;Galactomannan high|Voriconazole|Haemoptysis > review
Chemotherapy-induced peripheral neuropathy from bortezomib|o @w d1-3|Numb feet during myeloma treatment|Glove-and-stocking loss|Clinical|Dose reduction|Falls > review
Immunotherapy colitis|m @w d5-7|Diarrhoea 8 times a day on immunotherapy|Tender|Colonoscopy: colitis|Steroids;Infliximab|Perforation > review
Hypophysitis from immunotherapy|m M @w d3-5|Headache and fatigue on immunotherapy|Normal|Cortisol: low;MRI: swollen pituitary|Hydrocortisone|Adrenal crisis > education
Radiation-induced brachial plexopathy|m F @w d1-3|Arm weakness years after breast radiotherapy|Weak arm|MRI|Pain management|Disability > therapy
Late effects of childhood cancer (anthracycline cardiomyopathy)|y @w d3-5|Breathless in adult survivor of childhood leukaemia|Gallop|Echo: low EF|Heart failure therapy|Arrhythmia > review
Second cancer after radiotherapy (breast after mantle)|m F @w d3-5|Breast lump 20 years after Hodgkin radiotherapy|Lump|Biopsy|Surgery|Further cancers > screening
Malignant hypercalcaemia from PTHrP|o M @w d3-5|Confused and thirsty with lung cancer|Dry|Calcium: 3.6;PTH low|IV fluids;Zoledronic acid|Arrhythmia > ECG
Malignant pericardial effusion with tamponade|o F @i d3-7|Breathless with low BP and lung cancer|Pulsus paradoxus|Echo: tamponade|Pericardiocentesis|Recurrence > window
`;
