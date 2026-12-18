// Further gastroenterology, hepatology, nephrology and urology (format in build.js).
export default `
# Gastroenterology — further
@sys gi
@age m
@los 2-6
@nurse Observations and early-warning score;Fluid balance and stool chart;Nutrition screening;Pain and nausea control;Bowel preparation and procedure care
@teach Diet and medicines for the condition;Red-flag symptoms: blood, black stool, vomiting blood, severe pain
@pri Find the cause, rehydrate and treat, watching for bleeding and perforation
@rx Paracetamol 1 g PO 6-hourly;Omeprazole 40 mg PO daily
Gastro-oesophageal reflux disease with oesophagitis|m @w d1-2|Heartburn every night|Normal|Endoscopy: grade C oesophagitis|Omeprazole 40 mg PO daily for 8 weeks;Raise bed head|Stricture > dysphagia
Peptic stricture of the oesophagus|o @w d2-3|Solid food sticking for months|Normal|Endoscopy: benign stricture|Balloon dilatation;Long-term PPI|Perforation after dilatation > chest pain
Schatzki ring|m M @w d1-2|Steak sticking intermittently|Normal|Endoscopy: lower oesophageal ring|Dilatation|Food bolus > urgent scope
Oesophageal web with iron deficiency|m F @w d1-2|Difficulty swallowing and tiredness|Koilonychia|Haemoglobin: 85;Barium: upper web|Iron;Dilatation|Pharyngeal cancer risk > surveillance
Pill oesophagitis|y F @w d1-2|Painful swallowing after doxycycline at bedtime|Normal|Endoscopy: kissing ulcers|Stop and sit upright with tablets;Sucralfate|Stricture > review
Candida oesophagitis after inhaled steroids|m @w d1-2|Painful swallowing|Oral thrush|Endoscopy: plaques|Fluconazole 200 mg PO daily for 14 days;Rinse after inhaler|Recurrence > review
Distal oesophageal spasm|m F @w d1-2|Chest pain and dysphagia|Normal|Manometry: premature contractions|Nitrate or calcium-channel blocker|Mistaken for angina > ECG first
Hiatus hernia (paraoesophageal) with obstruction|e F @w d3-7|Vomiting and chest pain after meals|Normal|CT: intrathoracic stomach|NG decompression;Surgical repair|Strangulation > urgent
Acute erosive gastritis from NSAIDs|o @w d2-3|Coffee-ground vomit after ibuprofen|Epigastric tenderness|Endoscopy: erosions|Stop NSAID;PPI|Rebleed > review
Bleeding gastric ulcer|o @w d3-5|Black stool and fainting|Pale;BP 95/60|Endoscopy: gastric ulcer with visible vessel;Glasgow-Blatchford: 12|Endoscopic therapy;Omeprazole 80 mg IV then 8 mg/hour;Transfuse to Hb 70-80|Rebleed > repeat endoscopy or IR ~ Malignancy > biopsy and re-scope
Portal hypertensive gastropathy|m M @w d2-4|Chronic anaemia in cirrhosis|Splenomegaly|Endoscopy: mosaic mucosa|Propranolol;Iron|Acute bleed > review
Gastric antral vascular ectasia|o F @w d2-4|Iron deficiency anaemia;scleroderma|Pale|Endoscopy: watermelon stomach|Argon plasma coagulation;Iron|Transfusion dependence > review
Bezoar causing obstruction|o @w d3-5|Vomiting;previous gastric surgery|Epigastric mass|Endoscopy: phytobezoar|Endoscopic fragmentation;Cola lavage|Perforation > surgery
Superior mesenteric artery syndrome|y F @w d5-10|Vomiting after rapid weight loss|Thin|CT: narrowed aortomesenteric angle|Nutrition via jejunal tube|Recurrence > surgery
Functional dyspepsia|y F @w d0-1|Upper abdominal discomfort for months|Normal|Endoscopy: normal;Helicobacter: negative|PPI trial;Low-dose tricyclic|Anxiety > support
Irritable bowel syndrome with severe pain|y F @w d1-2|Cramps and bloating relieved by opening bowels|Normal|Calprotectin: normal;Coeliac serology: negative|Low-FODMAP diet;Antispasmodic|Over-investigation > reassure
Chronic constipation (slow transit)|y F @w d1-3|Opens bowels once in 10 days|Distended|Transit study: slow|Osmotic then stimulant laxatives;Prucalopride|Faecal impaction > enemas
Obstructed defaecation (rectocele)|o F @w d1-2|Needs to press on vagina to open bowels|Rectocele|Defaecating proctogram|Biofeedback;Surgery|Persistence > review
Faecal incontinence after childbirth|y F @w d0-1|Urgency and leakage after forceps delivery|Weak anal tone|Endoanal ultrasound: sphincter defect|Loperamide;Pelvic floor;Sphincter repair|Social isolation > support
Solitary rectal ulcer syndrome|y F @w d1-2|Rectal bleeding and straining|Anterior rectal ulcer|Biopsy: fibromuscular obliteration|Bowel habit retraining|Persistence > review
Collagenous colitis|o F @w d1-3|Watery diarrhoea 10 times a day|Normal|Colonoscopy normal;Biopsy: thick collagen band|Budesonide 9 mg PO daily|Relapse > review
Crohn disease with stricture|y @w d5-7|Colicky pain and vomiting after meals|Distended|MR enterography: terminal ileal stricture|Endoscopic dilatation or resection|Obstruction > NG
Crohn disease with intra-abdominal abscess|y @w d7-14|Fever and right iliac fossa mass|Tender mass|CT: abscess|Drainage;IV antibiotics|Fistula > review
Ulcerative proctitis|y F @w d0-1|Bleeding with mucus;urgency|Normal|Sigmoidoscopy: distal proctitis|Mesalazine suppositories|Extension > review
Pouchitis|y @w d2-3|Frequency and urgency after ileal pouch|Normal|Pouchoscopy: inflamed pouch|Ciprofloxacin 500 mg PO 12-hourly for 2 weeks|Chronic pouchitis > review
Infective colitis (Campylobacter)|y M @w d2-4|Bloody diarrhoea and cramps after barbecue|Tender abdomen|Stool PCR: Campylobacter|Fluids;Azithromycin if severe|Guillain–Barré > weakness
Escherichia coli O157 infection|c @p d5-10|Bloody diarrhoea after petting farm|Tender|Stool: STEC|Fluids;No antibiotics;Daily bloods for HUS|HUS > kidney injury
Typhlitis (neutropenic enterocolitis)|m @i d7-14|Right lower pain and fever after chemotherapy|Tender right iliac fossa|CT: caecal wall thickening|Bowel rest;Broad-spectrum antibiotics|Perforation > surgery
Colonic perforation at colonoscopy|o @w d5-10|Pain after polyp removal|Peritonism|CT: free air|Surgery or endoscopic clip|Peritonitis > review
Post-polypectomy bleeding|o @w d2-3|Bright red bleeding a week after polyp removal|Normal|Haemoglobin: stable|Repeat colonoscopy with clip|Shock > IR
Large bowel pseudo-obstruction from opioids|e @w d3-7|Distended abdomen on morphine|Tympanic|CT: dilated colon no obstruction|Stop opioid;Methylnaltrexone;Neostigmine|Caecal perforation > decompression
Anal fistula|y M @w d1-2|Recurrent discharge near anus|External opening|MRI: intersphincteric fistula|Fistulotomy or seton|Incontinence > careful surgery
Anal warts|y M @w d0-1|Lumps around the anus|Warts|Clinical|Podophyllotoxin or cryotherapy|Recurrence > review
Pruritus ani|m M @w d0-1|Itchy bottom at night|Excoriation|Clinical|Hygiene;Barrier cream|Persistence > review
Proctalgia fugax|y @w d0-1|Sudden severe rectal pain at night lasting minutes|Normal|Clinical|Reassure;Warm bath|Anxiety > reassure
Strangulated haemorrhoids|m @w d2-3|Painful prolapsed lumps that will not go back|Thrombosed prolapse|Clinical|Analgesia;Stool softener;Surgery if needed|Necrosis > surgery
Rectal foreign body|y M @w d1-2|Object stuck in rectum|Palpable object|X-ray: foreign body|Removal under sedation|Perforation > CT
Sclerosing mesenteritis|o M @w d2-4|Abdominal pain and weight loss|Vague mass|CT: misty mesentery|Steroids or tamoxifen|Obstruction > review
Abdominal tuberculosis peritonitis|y @w d10-14|Ascites, fever and weight loss|Doughy abdomen|Ascitic ADA: high;Biopsy: granulomas|TB treatment|Obstruction > review
Chronic intestinal pseudo-obstruction|y F @w d7-14|Recurrent obstruction without blockage|Distended|Manometry: neuropathic|Nutrition support;Prokinetics|Intestinal failure > parenteral nutrition
Intestinal failure on home parenteral nutrition|m F @w d7-14|Line fever on home PN|Fever|Blood cultures from line: positive|Line salvage or removal;IV antibiotics|Liver disease > review
Protein-losing enteropathy|m @w d5-7|Swollen legs with normal urine|Oedema|Albumin: 18;Faecal alpha-1 antitrypsin: high|Treat cause;Low-fat diet|Infection > review
Lactose intolerance|y @w d0-1|Bloating and diarrhoea after milk|Normal|Hydrogen breath test: positive|Lactose-free diet|Calcium deficit > advice
Tropical sprue|y @w d3-5|Diarrhoea and anaemia after a year in India|Glossitis|Biopsy: villous blunting;Folate: low|Folic acid with tetracycline|B12 deficiency > replace
Refractory coeliac disease|m F @w d5-10|Diarrhoea despite strict gluten-free diet|Thin|Biopsy: persistent atrophy|Steroids;Specialist care|Lymphoma > surveillance

# Hepatology and pancreas — further
@sys gi
@age m
@los 3-7
@nurse Fluid balance and daily weight;Confusion and bowel monitoring;Nutrition with late-evening snack;Alcohol withdrawal assessment;Skin and bleeding watch
@teach Avoid alcohol completely;Medicines and warning signs of decompensation
@pri Prevent decompensation, treat the trigger and refer for specialist care
@rx Lactulose 20 mL PO 12-hourly titrated to 2-3 soft stools daily
Acute-on-chronic liver failure|m M @i d10-21|Jaundice, confusion and kidney failure in cirrhosis|Jaundice;Asterixis|Bilirubin: 350;INR: 2.8;Creatinine: high|Organ support;Treat precipitant;Transplant assessment|Death > ICU
Hepatitis B flare|y M @w d5-10|Jaundice after stopping antiviral|Jaundice|HBV DNA: very high;ALT: 1500|Restart antiviral (tenofovir)|Liver failure > review
Ischaemic hepatitis (shock liver)|o @i d3-7|Very high liver enzymes after cardiac arrest|Shock resolved|ALT: 4500 falling fast|Restore circulation|Liver failure > review
Congestive hepatopathy|o @w d3-5|Tender liver with heart failure|Pulsatile liver|ALT: mildly raised;Echo: severe TR|Diuretics|Cardiac cirrhosis > review
Polycystic liver disease|m F @w d2-4|Abdominal fullness and early satiety|Massive liver|CT: innumerable liver cysts|Somatostatin analogue;Surgery|Cyst infection > antibiotics
Liver haemangioma|y F @w d0-1|Incidental liver lesion|Normal|MRI: haemangioma|Reassure|Rare bleeding > review
Hepatic adenoma on the pill|y F @w d2-4|Right upper pain;on contraceptive pill|Tender liver|MRI: adenoma 6 cm|Stop pill;Resect if large|Rupture > bleed
Focal nodular hyperplasia|y F @w d0-1|Incidental liver lesion|Normal|MRI: central scar|Reassure|None usually
Cholangiocarcinoma (hilar)|o @w d5-10|Painless jaundice and itch|Jaundice|MRCP: hilar stricture;CA 19-9: high|Biliary drainage;Surgery or chemotherapy|Cholangitis > fever
IgG4-related sclerosing cholangitis|o M @w d3-7|Jaundice with weight loss|Jaundice|IgG4: high;MRCP: strictures|Prednisolone|Mistaken for cancer > biopsy
Biliary atresia (late presentation)|i @p d7-14|Pale stools and jaundice at 8 weeks|Hepatomegaly|Ultrasound: absent gallbladder|Kasai portoenterostomy|Cirrhosis > transplant
Post-ERCP pancreatitis|m F @w d3-7|Abdominal pain after ERCP|Epigastric tenderness|Lipase: 10 times normal|Fluids;Analgesia|Necrosis > CT
Pancreatic exocrine insufficiency|m M @w d1-2|Pale floating stools and weight loss;chronic pancreatitis|Thin|Faecal elastase: very low|Pancreatin with meals|Vitamin deficiency > replace
Type 3c diabetes from chronic pancreatitis|m M @w d2-4|High sugars with chronic pancreatitis|Thin|HbA1c: 75|Insulin;Enzymes|Hypoglycaemia > careful dosing
Intraductal papillary mucinous neoplasm|o @w d1-2|Pancreatic cyst on CT|Normal|MRI: branch-duct cyst|Surveillance;Surgery if worrying features|Cancer > review
Pancreatic divisum with recurrent pancreatitis|y @w d3-5|Repeated pancreatitis attacks|Tender|MRCP: pancreas divisum|Endoscopic sphincterotomy|Chronic pancreatitis > review
Gallbladder polyp|m @w d0-1|Incidental polyp 11 mm|Normal|Ultrasound: polyp|Cholecystectomy|Cancer > surgery
Biliary leak after cholecystectomy|m F @w d5-7|Pain and fever after keyhole gallbladder removal|Tender|HIDA: bile leak|ERCP with stent;Drain collection|Bile peritonitis > surgery
Hepatic encephalopathy with GI bleed trigger|m M @w d5-7|Confused with black stools;cirrhosis|Asterixis|Haemoglobin: 75|Endoscopy;Lactulose;Rifaximin 550 mg PO 12-hourly|Aspiration > airway

# Nephrology and urology — further
@sys renal
@age m
@los 2-6
@nurse Fluid balance and daily weight;Urine output and catheter care;Electrolyte and drug-level monitoring;BP control;Diet: potassium, phosphate and fluid advice
@teach Medicines to avoid with kidney disease (e.g. NSAIDs);Signs of infection or reduced urine
@pri Protect the kidneys, correct electrolytes and treat the cause
@rx Paracetamol 1 g PO 6-hourly
Nephrotic syndrome with renal vein thrombosis|m @w d5-10|Flank pain and haematuria with heavy proteinuria|Oedema|CT: renal vein thrombosis;Albumin: 15|Anticoagulation;Treat nephrotic syndrome|PE > review
Membranoproliferative glomerulonephritis from hepatitis C|m @w d5-7|Swelling and blood in urine;hepatitis C|Oedema|Complement: low;Cryoglobulins: positive|Treat hepatitis C;Immunosuppression|Kidney failure > review
Cryoglobulinaemic vasculitis|m F @w d5-10|Purpura, joint pain and kidney impairment|Palpable purpura|Cryoglobulins: positive|Treat cause;Rituximab|Kidney failure > review
Anti-phospholipase A2 receptor membranous nephropathy relapse|m M @w d3-7|Swelling returned|Oedema|Anti-PLA2R: high|Rituximab|Thrombosis > anticoagulation
Collapsing glomerulopathy in HIV|y M @w d5-10|Heavy proteinuria and kidney failure;HIV|Oedema|Biopsy: collapsing FSGS|Antiretroviral therapy|Dialysis > plan
Myeloma cast nephropathy|o @w d7-14|Kidney failure with back pain|Normal|Free light chains: very high|Chemotherapy;Fluids|Dialysis > review
Scleroderma renal crisis|m F @i d5-10|Sudden severe hypertension and kidney failure;scleroderma|BP 210/120|Creatinine: rising;Haemolysis|ACE inhibitor (captopril) titrated|Dialysis > review
Renal infarction|m @w d3-5|Flank pain;atrial fibrillation|Tender flank|LDH: high;CT: wedge infarct|Anticoagulation|Kidney loss > review
Sickle cell nephropathy|y @w d3-5|Haematuria and proteinuria;sickle cell|Normal|Urine: blood;Imaging: papillary necrosis|Fluids;ACE inhibitor|CKD > review
Renal papillary necrosis|o F @w d3-5|Colic with tissue in urine;analgesic use|Tender flank|CT: papillary defects|Stop NSAIDs;Treat infection|Obstruction > stent
Cystinuria|y @w d2-4|Recurrent kidney stones since teens|Normal|Urine: hexagonal crystals|High fluids;Urine alkalinisation|Recurrent stones > review
Primary hyperoxaluria|c @p d5-10|Kidney stones and kidney failure in childhood|Normal|Urine oxalate: very high|Hyperhydration;Specialist therapy|Kidney failure > transplant
Uric acid stones|m M @w d2-3|Colic;gout|Tender flank|CT: radiolucent stone|Urine alkalinisation;Allopurinol|Recurrence > fluids
Bartter syndrome|c @p d3-7|Poor growth and polyuria|Normal BP|Potassium: 2.5;Alkalosis|Potassium supplements;NSAID|Kidney stones > review
Gitelman syndrome|y F @w d1-3|Cramps and tiredness|Normal BP|Potassium: 2.9;Magnesium: low;Urine calcium: low|Potassium and magnesium supplements|Arrhythmia > ECG
Liddle syndrome|t @w d1-3|High BP in a teenager|BP 160/100|Potassium: low;Renin and aldosterone: low|Amiloride|Stroke later > control
Renal tubular acidosis type 4|o @w d2-3|High potassium with diabetes|Normal|Potassium: 6.0;Bicarbonate: low|Low-potassium diet;Fludrocortisone or diuretic|Hyperkalaemia > review
Alport syndrome|y M @w d2-4|Blood in urine and deafness|Hearing loss|Biopsy: split GBM;Genetic: COL4A5|ACE inhibitor|Kidney failure > plan
Tuberous sclerosis angiomyolipoma bleed|y F @i d3-7|Flank pain and shock|Flank mass|CT: bleeding angiomyolipoma|Embolisation|Kidney loss > review
Loin pain haematuria syndrome|y F @w d1-3|Recurrent severe loin pain with blood|Normal|Imaging: normal|Pain management|Opioid dependence > review
Uraemic pericarditis|m M @w d5-7|Chest pain;missed dialysis|Pericardial rub|Urea: 45|Intensified dialysis|Tamponade > echo
Dialysis disequilibrium syndrome|m @w d1-2|Headache and confusion during first dialysis|Agitated|Urea: high pre-dialysis|Slow short dialysis sessions|Seizure > review
Peritoneal dialysis catheter exit-site infection|m @w d1-3|Red crusted catheter exit site|Erythema|Swab: Staphylococcus aureus|Oral antibiotics;Exit-site care|Tunnel infection > catheter removal
Encapsulating peritoneal sclerosis|m @w d10-21|Obstruction after years of peritoneal dialysis|Distended|CT: cocooned bowel|Surgery;Nutrition|Death > review
Tertiary hyperparathyroidism after transplant|m @w d2-4|High calcium after kidney transplant|Normal|Calcium: 2.9;PTH: very high|Cinacalcet or parathyroidectomy|Kidney stones > review
Post-transplant lymphoproliferative disorder|m @w d7-14|Fever and nodes after transplant|Lymphadenopathy|EBV DNA: high;Biopsy: PTLD|Reduce immunosuppression;Rituximab|Graft loss > review
Urinary tract infection in a man|o M @w d3-5|Fever and burning urine|Tender prostate|Urine: E. coli|Antibiotics for 7-14 days|Prostatic abscess > imaging
Recurrent UTI in a postmenopausal woman|o F @w d1-2|Fifth UTI this year|Atrophic vagina|Urine: E. coli|Vaginal oestrogen;Prophylaxis options|Pyelonephritis > review
Asymptomatic bacteriuria in pregnancy|w F @m d0-1|Routine urine positive at booking|Normal|Urine culture: E. coli|Nitrofurantoin per sensitivities|Pyelonephritis > review
Overactive bladder with urge incontinence|o F @w d0-1|Rushes to the toilet and leaks|Normal|Bladder diary;Urine: normal|Bladder training;Mirabegron|Falls at night > review
Nocturia in an older man|e M @w d0-1|Up 5 times a night|Enlarged prostate|Frequency–volume chart: nocturnal polyuria|Reduce evening fluids;Treat cause|Falls > review
Bladder stone|o M @w d1-2|Interrupted stream and pain|Normal|Cystoscopy: stone|Cystolitholapaxy|Infection > review
Ureteric injury after hysterectomy|m F @w d5-10|Flank pain and leaking urine vaginally|Watery discharge|CT urogram: leak|Stent or nephrostomy|Fistula > repair
Urethral diverticulum|m F @w d1-3|Dribbling after voiding and painful lump|Tender anterior vaginal mass|MRI: diverticulum|Surgical excision|Infection > antibiotics
Balanitis xerotica obliterans|m M @w d1-2|Tight white foreskin|Sclerotic foreskin|Clinical|Potent steroid;Circumcision|Meatal stenosis > review
Spermatocele|m M @w d0-1|Painless lump above testis|Separate cystic lump|Ultrasound: epididymal cyst|Reassure|Pain > excision
Male infertility (azoospermia)|y M @w d0-1|No sperm on semen test|Small testes|FSH: high;Karyotype: 47,XXY|Specialist fertility care|Psychological impact > support
Erectile dysfunction as cardiovascular warning|m M @w d0-1|Erection problems;smoker|Normal|HbA1c: 50;Lipids: high|Sildenafil;Cardiovascular risk management|Heart disease > assessment
`;
