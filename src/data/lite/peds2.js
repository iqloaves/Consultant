// Further paediatric conditions (format in build.js).
export default `
# Paediatrics — orthopaedics, surgery and kidney
@sys msk
@age c
@unit peds
@los 1-5
@nurse Paediatric early-warning observations;Weight-based dosing double-checked;Pain assessment with an age-appropriate tool;Family-centred care and play;Hydration and feeding chart
@teach Parents: warning signs and when to return;How to give medicines at home by weight
@pri Recognise the sick child early and treat with weight-based care
@rx Paracetamol 15 mg/kg PO 6-hourly as needed
Abusive head trauma in an infant|i @i d7-21|Floppy, vomiting baby;story does not fit|Bulging fontanelle|CT: subdural bleeds;Retinal haemorrhages|Neuro-intensive care;Safeguarding;Skeletal survey|Death > urgent
Fractures from suspected abuse in an infant|i @p d3-7|Swollen thigh in a non-mobile baby|Swelling|Skeletal survey: multiple fractures of different ages|Safeguarding;Exclude bone disease|Repeat harm > protection
Neonatal testicular torsion|n M @p d1-2|Hard swollen scrotum at birth|Firm testis|Clinical|Exploration|Loss > early
Posterior urethral valves|n M @p d7-21|Poor stream and distended bladder in a newborn|Palpable bladder|Ultrasound: thick bladder and hydronephrosis;MCUG: valves|Catheter;Valve ablation|Chronic kidney disease > follow-up
Pelviureteric junction obstruction|c @p d2-4|Flank pain after drinking a lot|Normal|Ultrasound: hydronephrosis;MAG3: obstructed|Pyeloplasty|Kidney loss > surgery
Steroid-resistant nephrotic syndrome|c @p d5-10|Oedema not responding to steroids|Oedema|Biopsy: FSGS|Calcineurin inhibitor|Kidney failure > review
Nephrotic syndrome with peritonitis|c @p d5-10|Abdominal pain and fever in nephrotic child|Peritonism|Ascitic fluid: pneumococcus|Ceftriaxone IV|Septic shock > review
# Paediatrics — endocrine and neurology
@sys endo
@age c
@unit peds
@los 1-5
@nurse Paediatric early-warning observations;Weight-based dosing double-checked;Pain assessment with an age-appropriate tool;Family-centred care and play;Hydration and feeding chart
@teach Parents: warning signs and when to return;How to give medicines at home by weight
@pri Recognise the sick child early and treat with weight-based care
@rx Paracetamol 15 mg/kg PO 6-hourly as needed
Childhood obesity with complications|c @p d1-3|BMI above 99th centile with snoring|Acanthosis|HbA1c: 44;Sleep study: OSA|Family weight programme|Type 2 diabetes > screening
Type 2 diabetes in a teenager|t F @p d1-3|Thirst;overweight;family history|Acanthosis|HbA1c: 70;Antibodies: negative|Metformin;Lifestyle|Complications > early review
Ketotic hypoglycaemia|k @p d1-2|Floppy in the morning after a missed dinner|Drowsy|Glucose: 2.3;Ketones: high|Glucose;Bedtime snack;Sick-day plan|Seizure > review
Congenital hyperinsulinism|n @p d10-21|Repeated hypoglycaemia in a large newborn|Jittery|Insulin: detectable when glucose 1.8|Glucose infusion;Diazoxide|Brain injury > urgent
Neonatal diabetes|i @p d7-14|High sugars in a 2-month-old|Dehydrated|Glucose: 30;Genetic: KCNJ11|Sulfonylurea in some forms|DKA > review
Hypocalcaemic seizures in an infant|i @p d3-5|Seizures in a breastfed baby with dark skin|Normal|Calcium: 1.6;Vitamin D: very low|Calcium gluconate 10% IV;Vitamin D|Cardiomyopathy > echo
Short stature (constitutional delay)|c M @p d0-1|Shortest in class|Normal proportions|Bone age: delayed|Reassure|Distress > support
Benign epilepsy with centrotemporal spikes|c M @p d1-2|Drooling and face twitching at night|Normal|EEG: centrotemporal spikes|Often no treatment|Remission in teens > reassure
Childhood migraine|c @p d0-1|Headaches with vomiting|Normal|Clinical|Ibuprofen;Rest in dark room|Medication overuse > advice
Abdominal migraine|c @p d0-1|Episodes of central abdominal pain with pallor|Normal|Clinical|Reassure;Analgesia|Migraine later > review
Acute flaccid myelitis|c @i d10-21|Sudden floppy arm after a cold|Flaccid limb|MRI: grey matter lesion|Supportive;Rehab|Respiratory failure > review
Infant botulism|i @p d10-21|Constipated floppy baby;honey|Weak suck;Ptosis|Stool: botulinum toxin|Botulism immunoglobulin;Support|Respiratory failure > ICU
# Paediatrics — infection
@sys infect
@age c
@unit peds
@los 1-5
@nurse Paediatric early-warning observations;Weight-based dosing double-checked;Pain assessment with an age-appropriate tool;Family-centred care and play;Hydration and feeding chart
@teach Parents: warning signs and when to return;How to give medicines at home by weight
@pri Recognise the sick child early and treat with weight-based care
@rx Paracetamol 15 mg/kg PO 6-hourly as needed
Invasive group A streptococcal infection in a child|c @i d7-14|Chickenpox then very unwell|Spreading cellulitis|Blood cultures: Streptococcus pyogenes|Benzylpenicillin with clindamycin IV|Toxic shock > ICU
Mumps in a child|c @p d1-2|Swollen jaw both sides|Parotid swelling|PCR: mumps|Supportive;Exclude from school|Meningitis > review
Ophthalmia neonatorum (chlamydial)|n @p d1-3|Sticky eye at 10 days|Discharge|Swab NAAT: chlamydia|Erythromycin PO|Pneumonia > review
Congenital rubella syndrome|i @p d5-10|Baby with cataracts and heart murmur|Cataracts;PDA murmur|Rubella IgM: positive|Multidisciplinary care;Isolation|Deafness > hearing test
# Paediatrics — medical wards
@sys resp
@age c
@unit peds
@los 1-5
@nurse Paediatric early-warning observations;Weight-based dosing double-checked;Pain assessment with an age-appropriate tool;Family-centred care and play;Hydration and feeding chart
@teach Parents: warning signs and when to return;How to give medicines at home by weight
@pri Recognise the sick child early and treat with weight-based care
@rx Paracetamol 15 mg/kg PO 6-hourly as needed
Bronchiolitis obliterans after infection|c @p d5-10|Persistent wheeze after adenovirus pneumonia|Crackles|CT: mosaic pattern|Supportive;Steroids|Chronic lung disease > review
Toddler's diarrhoea|k @p d0-1|Loose stools with undigested food;thriving|Normal|Growth: normal|Reassure;Diet advice|None > reassure
Meckel diverticulum with painless bleeding|k M @p d3-5|Large painless red rectal bleed|Pale|Meckel scan: positive|Transfusion;Resection|Shock > urgent
Functional abdominal pain in childhood|c F @p d0-1|Daily tummy aches|Normal|Bloods: normal|Reassure;Address school stress|Missed organic cause > red flags
Infant with faltering growth from inadequate feeding|i @p d3-7|Weight dropped across centiles|Thin|Feeding observation|Feeding support;Dietitian|Safeguarding > assess
Coarctation of the aorta in a child|c @p d3-7|High BP found at a check|Radiofemoral delay|Echo: coarctation|Stent or surgery|Hypertension later > follow-up
Iron deficiency from excess cow's milk|k @p d1-2|Pale toddler drinking 1.5 L of milk|Pale|Haemoglobin: 70;Ferritin: 3|Limit milk;Iron supplements|Developmental delay > treatment
Child sexual abuse disclosure|c F @p d1-3|Disclosure at school|Normal|Clinical|Child protection;Specialist examination|Ongoing harm > protection
Fabricated or induced illness|c @p d7-14|Many admissions with unexplained symptoms|Normal|Observation shows no illness|Safeguarding|Harm > protection
Adolescent with chronic illness transitioning to adult care|t @p d1-2|Poor adherence with diabetes at 17|Normal|HbA1c: 95|Transition clinic;Peer support|DKA > education
`;
