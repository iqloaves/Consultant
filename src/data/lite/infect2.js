// More infections by organism and site (format in build.js).
export default `
# Infection — bacterial by organism
@sys infect
@age a
@los 4-10
@nurse Infection-control precautions;Fever and sepsis observations;Antibiotic timing and levels;Fluid balance;Line and wound care
@teach Finish the full antibiotic course;Return if fever, rash or confusion recur
@pri Identify the organism, start the right antimicrobial on time and control the source
@rx Paracetamol 1 g PO 6-hourly as needed for fever
MRSA pneumonia|o @w d7-14|Cough with blood after flu|Crackles;fever|Sputum: MRSA;CXR: cavitating consolidation|Vancomycin IV dosed by levels;Linezolid alternative|Necrotising pneumonia > deterioration > ICU
Streptococcus pyogenes necrotising soft tissue infection|a @i d10-21|Severe leg pain out of proportion;fever|Tense skin;Pain beyond redness|CRP: 320;CK: raised|Urgent surgical debridement;Benzylpenicillin 2.4 g IV 4-hourly with clindamycin 900 mg IV 8-hourly|Toxic shock > hypotension > ICU
Enterococcal endocarditis|o M @w d28-42|Fever and weight loss after prostate procedure|New murmur|Blood cultures: Enterococcus faecalis first;Echo: aortic vegetation|Amoxicillin 2 g IV 4-hourly with ceftriaxone for 6 weeks|Heart failure > surgery
Pseudomonas aeruginosa bacteraemia|o @w d10-14|Fever;neutropenic on chemotherapy|Hypotension|Blood cultures: Pseudomonas first|Piperacillin–tazobactam 4.5 g IV 6-hourly|Septic shock > ICU
Klebsiella liver abscess|m @w d14-28|Fever and right upper quadrant pain;diabetic|Tender liver|CT: liver abscess;Blood cultures: Klebsiella pneumoniae|Drainage;Ceftriaxone 2 g IV daily|Endophthalmitis > eye pain > ophthalmology
Escherichia coli bacteraemia from urine|e F @w d5-10|Fever and confusion;burning urine|Suprapubic tenderness|Blood cultures: E. coli first;Urine: E. coli|Gentamicin IV dosed by weight;Switch to oral per sensitivities|Septic shock > fluids
Extended-spectrum beta-lactamase urinary infection|e F @w d5-10|Recurrent UTI not responding|Fever|Urine: ESBL-producing E. coli|Meropenem 1 g IV 8-hourly or per sensitivities;Isolation|Bacteraemia > cultures
Carbapenemase-producing Enterobacterales colonisation|o @w d3-7|Screening swab positive after hospital stay abroad|Well|Rectal swab: carbapenemase gene detected|Single room;Contact precautions;No treatment unless infected|Outbreak > infection control
Acinetobacter ventilator-associated pneumonia|m @i d10-21|New fever on the ventilator|Purulent secretions|Aspirate: multidrug-resistant Acinetobacter|Colistin or per microbiology|Resistance > infection control
Stenotrophomonas infection|m @i d7-14|Fever in ICU on carbapenem|Secretions|Culture: Stenotrophomonas maltophilia|Co-trimoxazole high-dose IV|Bacteraemia > line removal
Haemophilus influenzae epiglottitis in an adult|a @i d3-6|Severe sore throat and drooling|Muffled voice;Stridor|Nasendoscopy (by airway team): swollen epiglottis|Secure airway;Ceftriaxone 2 g IV daily|Airway obstruction > emergency airway
Listeria meningitis|e @w d21|Fever and confusion at 78|Neck stiffness|CSF: Listeria monocytogenes|Amoxicillin 2 g IV 4-hourly for 21 days|Brainstem abscess > cranial nerve palsies
Nocardiosis|m @w d14-28|Cough and new seizure;on steroids|Focal weakness|Culture: Nocardia;MRI: brain abscess|Co-trimoxazole high-dose for months|Relapse > long therapy
Actinomycosis of the jaw|a M @w d7-14|Lumpy jaw with discharging sinus after dental work|Woody swelling;Sulphur granules|Pus: Actinomyces|Benzylpenicillin IV then amoxicillin for months|Bone involvement > surgery
Bartonella endocarditis|m M @w d28-42|Fever, homeless with lice|Murmur|Serology: Bartonella quintana high;Cultures: negative|Doxycycline with gentamicin|Valve destruction > surgery
Q fever|a M @w d3-7|Fever and headache;farm worker|Hepatomegaly|Coxiella serology: phase II antibodies|Doxycycline 100 mg PO 12-hourly|Chronic endocarditis > surveillance
Ehrlichiosis|a @w d3-7|Fever and low platelets after tick bite|Unwell|PCR: Ehrlichia;Platelets: low|Doxycycline|Organ failure > review
Relapsing fever|a @w d3-7|Recurrent fevers after travel|Febrile|Blood film: spirochaetes|Doxycycline;Watch first dose|Jarisch–Herxheimer reaction > rigors
Mycoplasma pneumonia with haemolysis|y @w d5-7|Dry cough, headache and dark urine|Few crackles|Mycoplasma PCR: positive;Cold agglutinins|Doxycycline 100 mg PO 12-hourly|Encephalitis > review
Chlamydia psittaci pneumonia|a @w d5-7|Fever and cough;owns parrots|Crackles|Serology: psittacosis|Doxycycline|Severe pneumonia > ICU
Clostridium botulinum wound infection|y M @i d14-42|Drooping eyelids and weakness;injects drugs|Descending paralysis|Clinical;Toxin assay|Botulinum antitoxin;Wound debridement;Ventilatory support|Respiratory failure > ventilation
Tuberculous lymphadenitis|y @w d1-3|Painless neck lump for months|Matted nodes|FNA: granulomas;Culture: M. tuberculosis|Standard TB therapy 6 months|Paradoxical swelling > reassure
Genitourinary tuberculosis|m M @w d3-7|Sterile pyuria and frequency|Thickened epididymis|Early morning urines: M. tuberculosis|TB treatment|Ureteric stricture > stent
Latent tuberculosis before biologic therapy|a @w d0-1|Screening before starting anti-TNF|Well|Interferon-gamma release assay: positive;CXR: clear|Isoniazid with rifampicin for 3 months|Hepatitis > LFTs
Tropical pyomyositis|y M @w d7-14|Painful swollen thigh with fever|Woody muscle|MRI: intramuscular abscess|Drainage;Flucloxacillin IV|Sepsis > review

# Infection — viral and fungal additions
@sys infect
@age a
@los 3-8
@nurse Isolation per pathogen;Fever and fluid observations;Nutrition;Skin and mouth care;Psychological support
@teach How it spreads and how to protect others;When to return
@pri Confirm the virus or fungus, treat or support, and protect contacts
@rx Paracetamol 1 g PO 6-hourly as needed for fever
Acute HIV seroconversion|y M @w d1-3|Fever, rash and sore throat after new partner|Lymphadenopathy;Rash|HIV antigen/antibody: positive;Viral load: very high|Start antiretroviral therapy;Partner notification|Opportunistic infection later > adherence
Advanced HIV with cryptococcal meningitis|y @w d14-28|Headache for 2 weeks;CD4 30|Neck stiffness mild|CSF cryptococcal antigen: positive;Opening pressure: 32 cmH2O|Amphotericin with flucytosine;Therapeutic lumbar punctures|Raised pressure > repeated LP ~ IRIS > deterioration on ART
HIV-associated Kaposi sarcoma|y M @w d3-7|Purple skin lesions and breathlessness|Violaceous plaques|Biopsy: Kaposi sarcoma|Antiretroviral therapy;Chemotherapy if extensive|Pulmonary KS > bleeding
Immune reconstitution inflammatory syndrome|y @w d5-10|Worsening fever 3 weeks after starting HIV treatment|Enlarging nodes|Clinical;CD4 rising|Continue ART;Prednisolone if severe|Airway compression > review
Progressive multifocal leukoencephalopathy|m @w d7-14|Progressive weakness and speech change;immunosuppressed|Hemiparesis|MRI: white matter lesions;CSF JC virus PCR: positive|Restore immunity|Death > palliative planning
Cytomegalovirus retinitis|y @w d7-14|Floaters and blurred vision;CD4 under 50|Retinal haemorrhage and necrosis|Fundoscopy: pizza-pie retina|Ganciclovir IV or valganciclovir|Retinal detachment > surgery
CMV colitis after transplant|m @w d10-14|Bloody diarrhoea after kidney transplant|Tender abdomen|Biopsy: CMV inclusions;CMV PCR: high|Ganciclovir IV|Perforation > surgery
EBV infectious mononucleosis with airway swelling|t @w d2-4|Sore throat, cannot swallow|Massive tonsils;Splenomegaly|Monospot: positive|Steroids for airway;Fluids|Splenic rupture > avoid contact sport
Varicella pneumonia in an adult|y @i d7-14|Chickenpox then breathless;smoker|Vesicular rash;Crackles|CXR: nodular infiltrates|Aciclovir 10 mg/kg IV 8-hourly|Respiratory failure > ICU
Herpes zoster ophthalmicus|o @w d5-7|Painful rash on forehead and tip of nose|Hutchinson sign|Clinical;Slit lamp|Aciclovir;Urgent eye review|Keratitis > vision loss
Herpes simplex hepatitis in pregnancy|w F @m d7-14|Fever and very high liver enzymes in third trimester|Unwell|ALT: 3000;HSV PCR: positive|Aciclovir IV|Liver failure > ICU
Measles in an adult|y @w d5-7|Fever, cough, red eyes then rash|Koplik spots;Maculopapular rash|Measles IgM or PCR: positive|Supportive;Airborne isolation;Vitamin A|Pneumonia ~ Encephalitis > review
Parvovirus aplastic crisis|t @w d3-7|Very pale with sickle cell after a cold|Pale|Haemoglobin: 45 g/L;Reticulocytes: near zero|Transfusion|Heart failure > review
Hantavirus infection|a @i d7-14|Fever then kidney failure after cleaning a barn|Oliguria|Hantavirus serology: positive|Supportive;Dialysis|Pulmonary syndrome > ICU
Zika in pregnancy|w F @m d1-2|Rash and red eyes after travel, pregnant|Rash|Zika PCR: positive|Fetal growth scans|Microcephaly > fetal medicine
Rabies (suspected exposure)|a @w d0-1|Bitten by a dog abroad|Puncture wounds|Clinical|Wound washing;Rabies vaccine schedule;Rabies immunoglobulin|Rabies once symptomatic is fatal > prevention
Rabies (clinical)|a @i d7-14|Fear of water and agitation weeks after a bat bite|Hydrophobia;Hypersalivation|Saliva PCR: rabies|Palliative intensive care;Staff protection|Death > family support
Viral haemorrhagic fever (suspected)|a @i d14-21|Fever and bleeding after returning from outbreak area|Bleeding|Specialist lab: Ebola PCR|High-level isolation;Supportive care;Notify|Transmission to staff > PPE
Hand, foot and mouth disease in an adult|y @w d0-1|Mouth ulcers and spots on hands|Vesicles|Clinical|Fluids;Analgesia|Nail shedding later > reassure
Norovirus outbreak|e @w d2-4|Sudden vomiting and diarrhoea on the ward|Dry|Stool PCR: norovirus|Fluids;Bay closure;Hand washing with soap|Dehydration > IV fluids
Rotavirus gastroenteritis|i @p d2-4|Vomiting and watery diarrhoea in a baby|Dry|Stool: rotavirus|Oral rehydration;NG if needed|Hypernatraemia > careful fluids
Respiratory syncytial virus in an older adult|e @w d5-7|Breathless and wheezy;care home outbreak|Wheeze|PCR: RSV|Oxygen;Supportive|Pneumonia > review
Influenza with myocarditis|y @i d7-14|Flu then chest pain and breathless|Tachycardia|Troponin: high;Echo: reduced function|Oseltamivir;Supportive|Arrhythmia > monitor
Invasive aspergillosis|m @w d14-28|Fever not responding to antibiotics;neutropenic|Chest pain|CT: halo sign;Galactomannan: positive|Voriconazole IV|Haemoptysis > review
Oesophageal candidiasis|y @w d1-3|Painful swallowing;HIV|Oral thrush|Endoscopy: white plaques|Fluconazole 200 mg PO daily|Recurrence > review
Histoplasmosis (disseminated)|m @w d14-28|Fever and weight loss;HIV|Hepatosplenomegaly;Mouth ulcers|Urine antigen: Histoplasma|Liposomal amphotericin then itraconazole|Adrenal failure > review
Chromoblastomycosis|a M @w d1-2|Warty foot lesion for years;farmer|Verrucous plaque|Biopsy: sclerotic bodies|Itraconazole;Excision|Lymphoedema > care
Mycetoma|a M @w d3-7|Swollen foot with draining sinuses and grains|Sinuses|Grain culture: eumycetoma|Itraconazole plus surgery|Bone involvement > amputation

# Infection — parasites and tropical
@sys infect
@age a
@los 3-7
@nurse Fever observations;Fluid balance;Nutrition;Travel history documentation;Vector precautions
@teach Bite prevention and safe water;Take preventive tablets as prescribed when travelling
@pri Identify the parasite and treat, watching for severe disease
@rx Paracetamol 1 g PO 6-hourly as needed for fever
Plasmodium vivax malaria|a @w d3-5|Fever every two days after travel|Splenomegaly|Blood film: P. vivax|Artemisinin combination or chloroquine;Primaquine after G6PD check|Relapse > primaquine
Cerebral malaria in a child|c @p d5-10|Fever, coma and seizures after travel|Coma|Blood film: P. falciparum 8%;Glucose: 2.5|Artesunate IV;Glucose;Antiseizure medicine|Hypoglycaemia > glucose checks
Malaria in pregnancy|w F @m d3-7|Fever at 24 weeks after visiting family|Febrile|Blood film: P. falciparum|Artesunate per severity|Hypoglycaemia and preterm labour > monitor
Cryptosporidiosis|y @w d2-4|Watery diarrhoea after swimming pool|Dry|Stool PCR: Cryptosporidium|Fluids|Chronic in immunosuppression > review
Cyclosporiasis|a @w d1-3|Prolonged watery diarrhoea after imported berries|Weight loss|Stool: Cyclospora|Co-trimoxazole|Relapse > review
Schistosomiasis (Katayama fever)|y @w d1-3|Fever and urticaria after swimming in an African lake|Wheeze;Urticaria|Eosinophils: high;Serology: Schistosoma|Praziquantel (repeat later);Steroids|Bladder fibrosis later > urology
Urinary schistosomiasis|t M @w d1-2|Blood at the end of urination;African lake|Normal|Urine: Schistosoma haematobium eggs|Praziquantel 40 mg/kg PO once|Bladder cancer later > surveillance
Trichinellosis|a @w d3-7|Muscle pains and swollen eyes after eating wild boar|Periorbital oedema|CK: high;Eosinophils: high|Albendazole;Steroids|Myocarditis > ECG
African trypanosomiasis|a @i d14-28|Fever and sleepiness after safari|Chancre;Somnolence|Blood film: trypanosomes|Specialist drug per stage|Coma > death
Head lice|c @p d0-1|Itchy scalp|Live lice|Detection combing|Dimeticone lotion twice a week apart|Secondary infection > review
Toxoplasmosis in pregnancy|w F @m d1-2|Flu-like illness, owns cats|Lymphadenopathy|Toxoplasma IgM and low-avidity IgG|Spiramycin;Fetal assessment|Congenital toxoplasmosis > follow-up
Cerebral toxoplasmosis|y @w d14-28|Headache and weakness;HIV|Hemiparesis|MRI: ring-enhancing lesions|Pyrimethamine, sulfadiazine and folinic acid|Raised pressure > steroids
Babesiosis|o @w d5-10|Fever and dark urine after tick bite;no spleen|Jaundice|Blood film: Babesia|Atovaquone with azithromycin|Haemolysis > exchange transfusion
Fascioliasis|a @w d1-3|Fever and liver pain after eating watercress|Tender liver|Eosinophils: high;Serology: Fasciola|Triclabendazole|Biliary obstruction > ERCP
Anisakiasis|a @w d0-1|Severe stomach pain hours after raw fish|Epigastric tenderness|Endoscopy: larva|Endoscopic removal|Allergy > review
`;
