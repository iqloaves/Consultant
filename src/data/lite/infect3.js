// Further infections by organism and by site (format in build.js).
export default `
# Infection — further organisms
@sys infect
@age a
@los 3-10
@nurse Infection-control precautions;Fever and sepsis observations;Antimicrobial timing and levels;Fluid balance;Line and wound care
@teach Finish the full course;Return if fever or new symptoms come back
@pri Identify the organism, start the right antimicrobial on time and control the source
@rx Paracetamol 1 g PO 6-hourly as needed for fever
Pneumococcal bacteraemia with pneumonia|o @w d5-7|Rigors and pleuritic pain|Bronchial breathing|Blood cultures: Streptococcus pneumoniae;Urine antigen: positive|Benzylpenicillin 1.2 g IV 4-hourly|Empyema > review
Invasive Haemophilus influenzae infection|o @w d5-7|Pneumonia with bacteraemia;COPD|Crackles|Blood cultures: H. influenzae|Ceftriaxone 2 g IV daily|Meningitis > review
Group B streptococcal bacteraemia in an older adult|e @w d5-10|Fever with foot ulcer;diabetic|Infected ulcer|Blood cultures: Streptococcus agalactiae|Benzylpenicillin IV|Endocarditis > echo
Streptococcus bovis endocarditis|o M @w d28-42|Fever and weight loss|New murmur|Blood cultures: S. gallolyticus;Colonoscopy: tumour|Benzylpenicillin IV;Colonoscopy|Colon cancer > surgery
HACEK endocarditis|m @w d28|Culture-negative-seeming fever with murmur|Murmur|Prolonged cultures: Aggregatibacter|Ceftriaxone 4 weeks|Emboli > review
Culture-negative endocarditis from Q fever|m M @w d28-42|Fever and valve vegetation with negative cultures|Murmur|Coxiella phase I IgG: very high|Doxycycline with hydroxychloroquine long-term|Valve destruction > surgery
Fungal endocarditis|m @i d42|Fever on long-term parenteral nutrition|Large vegetation|Blood cultures: Candida|Valve surgery;Antifungal|Emboli > review
Capnocytophaga sepsis after dog bite|m M @i d7-14|Sepsis 2 days after dog lick;no spleen|Purpura;Shock|Blood cultures: Capnocytophaga canimorsus|Benzylpenicillin or co-amoxiclav IV|Gangrene > review
Aeromonas wound infection|y M @w d5-7|Leg wound after freshwater injury|Spreading cellulitis|Culture: Aeromonas|Ciprofloxacin|Necrotising infection > surgery
Clostridium perfringens food poisoning|a @w d0-1|Watery diarrhoea 12 hours after reheated stew|Dry|Clinical|Fluids|Dehydration > fluids
Bacillus cereus food poisoning|a @w d0-1|Vomiting 2 hours after fried rice|Dry|Clinical|Fluids|None > reassure
Staphylococcal food poisoning|a @w d0-1|Vomiting within hours of a buffet|Dry|Clinical|Fluids|Dehydration > fluids
Listeria gastroenteritis with bacteraemia|e @w d7-10|Fever after soft cheese;on steroids|Febrile|Blood cultures: Listeria|Amoxicillin IV|Meningitis > review
Cutibacterium shoulder prosthesis infection|o M @w d14-28|Stiff painful shoulder replacement|Normal|Tissue culture (14 days): Cutibacterium acnes|Revision;Antibiotics|Recurrence > review
Kingella kingae septic arthritis|k @p d3-7|Limping toddler with mild fever|Swollen knee|Joint PCR: Kingella|Cefuroxime IV|Growth plate damage > review
Salmonella osteomyelitis in sickle cell disease|c @p d14-42|Bone pain and fever with sickle cell|Tender femur|MRI: osteomyelitis;Blood cultures: Salmonella|Ceftriaxone IV|Chronic osteomyelitis > review
Rhodococcus pneumonia|m @w d14-28|Cavitating pneumonia;HIV|Crackles|Sputum: Rhodococcus equi|Combination antibiotics|Relapse > long therapy
Chlamydia pneumoniae pneumonia|y @w d3-5|Hoarse voice and cough|Crackles|PCR: Chlamydophila pneumoniae|Doxycycline|Asthma onset > review
Burkholderia cepacia in cystic fibrosis|y @i d14-21|Rapid decline in lung function with CF|Fever|Sputum: B. cepacia complex|Combination IV antibiotics;Segregation|Cepacia syndrome > ICU
Moraxella exacerbation of COPD|o @w d3-5|Worse breathlessness with purulent sputum|Wheeze|Sputum: Moraxella catarrhalis|Amoxicillin–clavulanate|Respiratory failure > review
African tick-bite fever|a @w d1-3|Fever and black eschar after safari|Multiple eschars|Serology: Rickettsia africae|Doxycycline|Complications rare > reassure
Human granulocytic anaplasmosis|a @w d3-5|Fever and low platelets after tick bite|Unwell|PCR: Anaplasma|Doxycycline|Severe disease > review
Crimean–Congo haemorrhagic fever (suspected)|a @i d14|Fever and bleeding after tick bite in endemic area|Bleeding|PCR: CCHF|High-level isolation;Supportive|Transmission > PPE
Marburg virus disease (suspected)|a @i d14-21|Fever and bleeding after visiting caves in Africa|Bleeding|PCR: Marburg|High-level isolation|Death > urgent
Rift Valley fever|a @w d5-10|Fever after contact with livestock|Retinitis|PCR or serology|Supportive|Encephalitis > review
Nipah virus encephalitis (suspected)|a @i d14-21|Encephalitis after date palm sap|Coma|PCR: Nipah|Isolation;Supportive|Death > urgent
Enterovirus myocarditis|y M @i d7-14|Chest pain and breathless after a flu-like illness|Tachycardia|Troponin: high;MRI: myocarditis|Supportive heart-failure care|Arrhythmia > monitor
Adenovirus haemorrhagic cystitis after transplant|m @w d7-14|Blood in urine after stem cell transplant|Normal|Urine PCR: adenovirus|Supportive;Cidofovir if severe|Clot retention > irrigation
Human metapneumovirus pneumonia|e @w d5-7|Breathless in a care home outbreak|Wheeze|PCR: hMPV|Supportive|Respiratory failure > review
Parainfluenza pneumonia after transplant|m @w d7-10|Cough and fever after lung transplant|Crackles|PCR: parainfluenza 3|Supportive|Rejection > review
HTLV-1 associated myelopathy|m F @w d3-7|Stiff legs and bladder problems;from the Caribbean|Spastic paraparesis|HTLV-1 serology: positive;CSF antibodies|Supportive;Steroids|Progression > rehab
Acute hepatitis C|y @w d2-4|Jaundice after injecting drugs|Jaundice|HCV RNA: positive;ALT: 1200|Direct-acting antivirals|Reinfection > harm reduction
Long COVID with exertional intolerance|m F @w d0-1|Breathless and exhausted months after COVID|Normal|Bloods and CXR: normal|Pacing and rehabilitation|Distress > support
Blastomycosis|m M @w d7-14|Pneumonia and skin lesions after outdoor work in North America|Verrucous skin lesions|Culture: Blastomyces|Itraconazole|Dissemination > review
Paracoccidioidomycosis|m M @w d7-14|Mouth ulcers and lung infiltrates;farmer from Brazil|Mulberry ulcers|Culture: Paracoccidioides|Itraconazole|Adrenal failure > review
Pneumocystis pneumonia on steroids (HIV-negative)|o @i d10-14|Breathless on high-dose prednisolone|Hypoxia on exertion|PCR: Pneumocystis|Co-trimoxazole high-dose;Steroids|Respiratory failure > ICU
Candida auris colonisation|o @w d3-7|Screening positive after overseas hospital|Well|Swab: Candida auris|Isolation;Infection control|Outbreak > containment
Enterobiasis (threadworm)|c @p d0-1|Itchy bottom at night|Excoriation|Tape test: eggs|Mebendazole for the household;Hygiene|Reinfection > hygiene
Trichuriasis|c @p d1-3|Chronic diarrhoea and rectal prolapse|Rectal prolapse|Stool: whipworm eggs|Albendazole|Anaemia > iron
Taenia saginata infection|a @w d0-1|Passing tapeworm segments|Normal|Stool: proglottids|Praziquantel|None > reassure
Diphyllobothrium (fish tapeworm) with B12 deficiency|a @w d1-3|Tired after eating raw fish|Pale|B12: low;Stool: eggs|Praziquantel;B12|Neuropathy > review
Clonorchiasis|m M @w d3-5|Right upper pain after raw river fish|Tender liver|Stool: fluke eggs|Praziquantel|Cholangiocarcinoma > surveillance
Paragonimiasis|a @w d5-7|Coughing blood after raw crab|Crackles|Sputum: fluke eggs|Praziquantel|Misdiagnosed as TB > test
Angiostrongylus eosinophilic meningitis|a @w d5-10|Headache after eating raw snails|Neck stiffness|CSF: eosinophils|Steroids;Repeated LPs|Persistent headache > review
Gnathostomiasis|a @w d3-5|Migrating swellings after raw fish|Migratory swelling|Eosinophils: high|Albendazole|CNS invasion > review
Dracunculiasis (guinea worm)|a @w d3-7|Blister on the leg with a worm emerging|Ulcer with worm|Clinical|Slow worm extraction;Wound care|Infection > review
Primary amoebic meningoencephalitis|y M @i d7-14|Severe headache after swimming in a warm lake|Coma|CSF: motile amoebae|Specialist multi-drug therapy|Death > urgent
Granulomatous amoebic encephalitis|m @i d14-28|Slow confusion and seizures;immunosuppressed|Focal signs|Biopsy: Acanthamoeba|Specialist therapy|Death > review
# Infection — by site
@sys infect
@age m
@los 3-14
@nurse Fever and sepsis observations;Antibiotic timing;Source-control preparation;Pain control;Nutrition and mobility
@teach Finish antibiotics and attend follow-up imaging;Report fever, pain or wound change
@pri Drain the source and give targeted antibiotics
@rx Paracetamol 1 g PO 6-hourly as needed for fever
Psoas abscess|m M @w d14-21|Fever and limp;hip held flexed|Positive psoas sign|CT: psoas abscess|Drainage;IV antibiotics|Spinal infection > MRI
Splenic abscess|m @w d14-21|Left upper pain and fever with endocarditis|Tender spleen|CT: splenic abscess|Drainage or splenectomy;Antibiotics|Rupture > review
Renal abscess|m @w d10-14|Fever and flank pain not settling|Tender flank|CT: renal abscess|Drainage;IV antibiotics|Sepsis > review
Perinephric abscess|m F @w d14-21|Persistent fever despite pyelonephritis treatment;diabetic|Flank mass|CT: perinephric collection|Drainage|Sepsis > review
Prostatic abscess|o M @w d7-14|Fever and retention|Fluctuant prostate|MRI: abscess|Drainage;Antibiotics|Septic shock > review
Pelvic abscess after surgery|m F @w d7-14|Swinging fever after hysterectomy|Pelvic tenderness|CT: collection|Drainage;Antibiotics|Sepsis > review
Subphrenic abscess|m @w d10-14|Hiccups and fever after laparotomy|Reduced base|CT: subphrenic collection|Drainage|Empyema > review
Descending necrotising mediastinitis|m M @i d14-28|Neck infection spreading to the chest|Neck swelling;Chest pain|CT: mediastinal gas|Surgical drainage;IV antibiotics|Death > urgent
Septic thrombophlebitis of a cannula vein|o @w d7-10|Fever with a red cord at an old drip site|Pus at site|Blood cultures: Staphylococcus aureus|Remove;Antibiotics;Surgical excision if persists|Endocarditis > echo
Infected sebaceous cyst|y @w d0-1|Painful red lump on back|Fluctuant cyst|Clinical|Incision and drainage|Recurrence > excision later
Breast abscess (non-lactational)|m F @w d1-3|Painful lump near nipple;smoker|Fluctuant mass|Ultrasound: abscess|Aspiration;Antibiotics|Fistula > review
Hand web space infection|y M @w d2-4|Swollen web between fingers|Fingers spread apart|X-ray: no foreign body|Surgical drainage|Spread > review
Septic arthritis of the sternoclavicular joint|m M @w d14-28|Swollen joint;injects drugs|Tender SC joint|CT: joint infection|Washout;Antibiotics|Mediastinitis > review
Septic arthritis of the shoulder in an older adult|e @w d14-28|Painful hot shoulder|Restricted movement|Aspirate: Staphylococcus aureus|Washout;IV antibiotics|Joint destruction > review
Infected pressure ulcer with osteomyelitis|e @w d21-42|Sacral sore with fever|Bone visible|MRI: sacral osteomyelitis|Debridement;Antibiotics;Offloading|Sepsis > review
Infected burn wound|y @w d7-14|Burn wound turning green|Green exudate|Swab: Pseudomonas|Dressings;Antibiotics|Graft loss > review
Sternal osteomyelitis|o @w d28-42|Sternal pain after surgery|Discharging sinus|MRI: osteomyelitis|Debridement;Antibiotics|Mediastinitis > review
Mastoid abscess (subperiosteal)|c @p d5-10|Ear pushed forward with swelling behind|Fluctuant postauricular swelling|CT: subperiosteal abscess|Drainage;Mastoidectomy|Intracranial spread > review
Endophthalmitis after intravitreal injection|o @w d5-7|Painful red eye 3 days after injection|Hypopyon|Vitreous tap|Intravitreal antibiotics|Blindness > urgent
Spinal implant infection|m @w d14-42|Wound discharge after spinal fusion|Discharging wound|MRI: collection|Washout;Antibiotics|Loss of fixation > review
Cardiac device pocket infection|e M @w d14-28|Red swollen pacemaker pocket|Eroding device|Blood cultures: negative|Device extraction;Antibiotics|Endocarditis > review
Infected hydrocele|o M @w d3-5|Hot swollen scrotum|Tender swelling|Ultrasound: complex fluid|Drainage;Antibiotics|Fournier gangrene > review
Infected urachal remnant|y @w d3-5|Discharging umbilicus with pain|Umbilical discharge|Ultrasound: urachal cyst|Antibiotics then excision|Recurrence > review
`;
