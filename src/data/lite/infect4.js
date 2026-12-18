// Further infections named by organism (format in build.js).
export default `
# Infectious diseases — further organisms
@sys infect
@age a
@los 3-10
@nurse Observations with early-warning score;Isolation and infection control as needed;Fluid balance;Antimicrobial timing and levels;Contact tracing and public health notification where required
@teach How the infection spreads and how to prevent it;Complete the full course
@pri Identify the organism, start the right antimicrobial and prevent spread
@rx Paracetamol 1 g PO 6-hourly
Inhalational anthrax|m M @i d14-28|Flu-like illness then severe breathlessness;wool worker|Hypoxic|CXR: widened mediastinum;Blood culture: Bacillus anthracis|IV ciprofloxacin with meropenem and linezolid;Antitoxin|Death > notify public health
Bacillary angiomatosis|m M @w d7-14|Purple papules in advanced HIV|Vascular papules|Biopsy: Bartonella|Doxycycline or azithromycin|Liver peliosis > review
Erysipelothrix bacteraemia with endocarditis|m M @w d28-42|Fever in a fishmonger with skin lesion|Murmur|Blood culture: Erysipelothrix rhusiopathiae|Benzylpenicillin|Valve damage > echo
Glanders|y M @i d14-28|Fever and ulcers after horse contact|Nodules|Culture: Burkholderia mallei|Meropenem then co-trimoxazole|Death > urgent
Pontiac fever|y @w d0-2|Flu-like illness after spa exposure|Normal|Legionella antibody rise|Supportive|None > self-limiting
Lyme neuroborreliosis|m @w d7-14|Facial palsy and radicular pain after tick bite|Bilateral facial palsy|CSF: lymphocytes;Lyme antibody index|Ceftriaxone or doxycycline|Persistent symptoms > review
Mycoplasma hominis postpartum fever|w F @m d3-5|Fever after birth not settling on standard antibiotics|Tender uterus|Culture: Mycoplasma hominis|Clindamycin or doxycycline|Abscess > imaging
Pasteurella multocida cellulitis after cat scratch|m F @w d2-4|Rapid swelling within hours of a cat scratch|Spreading cellulitis|Wound culture: Pasteurella|Amoxicillin–clavulanate|Tenosynovitis > review
Pneumonic plague|y @i d7-14|Fever and bloody cough after rodent exposure|Hypoxic|Sputum: Yersinia pestis|Gentamicin or doxycycline;Respiratory isolation|Death > public health
Rat-bite fever|c @p d7-14|Fever, rash and joint pain after pet rat bite|Rash on hands and feet|Blood culture: Streptobacillus moniliformis|Benzylpenicillin|Endocarditis > echo
Epidemic typhus|y M @i d7-14|Fever and rash in crowded camp with body lice|Truncal rash|Rickettsia prowazekii serology|Doxycycline;Delousing|Gangrene > review
Paratyphoid fever|y @w d7-10|Fever and abdominal pain after travel|Rose spots|Blood culture: Salmonella Paratyphi A|Azithromycin or ceftriaxone|Perforation > review
Staphylococcus lugdunensis endocarditis|o @w d28-42|Fever with new murmur;aggressive course|Murmur|Blood culture: S. lugdunensis|Flucloxacillin;Early surgery|Abscess > echo
Streptococcus suis meningitis|m M @w d10-14|Meningitis and deafness in a pig farmer|Deaf|CSF culture: Streptococcus suis|Ceftriaxone;Dexamethasone|Permanent deafness > audiology
Vibrio vulnificus septicaemia|m M @i d7-14|Blistering legs after raw oysters;cirrhosis|Haemorrhagic bullae|Blood culture: Vibrio vulnificus|Doxycycline with ceftriaxone;Debridement|Death > urgent
Yaws|c @p d5-7|Raspberry-like skin lesion in tropical village|Papilloma|Treponemal serology|Single-dose azithromycin|Bone deformity > treat community
Pinta|y @w d1-3|Patchy skin colour change|Dyschromic patches|Treponemal serology|Benzathine penicillin|Permanent pigment change > early treatment
Leprosy (tuberculoid)|y M @w d3-5|Numb pale patch with thick nerve|Anaesthetic patch|Skin biopsy: granulomas|Multidrug therapy|Nerve damage > foot care
Leprosy type 1 (reversal) reaction|y M @w d5-10|Leprosy patches became red and painful on treatment|Tender nerves|Clinical|Prednisolone;Continue treatment|Nerve damage > urgent steroids
Mycobacterium avium complex lung disease|o F @w d5-10|Chronic cough in thin older woman|Thin|Sputum: MAC on 2 cultures;CT: bronchiectasis|Azithromycin, ethambutol and rifampicin|Progression > review
Fish tank granuloma (Mycobacterium marinum)|m @w d1-3|Nodules up the arm after cleaning fish tank|Sporotrichoid nodules|Biopsy culture at 30 °C|Clarithromycin with ethambutol|Tenosynovitis > review
Mycobacterium abscessus in cystic fibrosis|y @w d14-28|Lung function falling with new organism|Crackles|Sputum: M. abscessus|IV amikacin, imipenem and tigecycline|Transplant ineligibility > review
Disseminated Mycobacterium avium complex in advanced HIV|m M @w d14-28|Fever, sweats and diarrhoea with CD4 30|Hepatosplenomegaly|Blood culture: MAC|Clarithromycin with ethambutol;ART|IRIS > monitor
Colorado tick fever|y @w d3-5|Saddleback fever after tick bite in mountains|Normal|PCR|Supportive|None > reassure
Hendra virus infection|m M @i d14-28|Encephalitis after caring for a sick horse|Confusion|PCR: Hendra|Supportive|Death > public health
Parvovirus B19 in pregnancy with fetal hydrops|w F @m d3-7|Exposure to slapped cheek and fetal ascites|Normal|Parvovirus IgM: positive;Ultrasound: hydrops|Intrauterine transfusion|Fetal death > fetal medicine
Cytomegalovirus mononucleosis|y @w d1-3|Prolonged fever with mild hepatitis|Normal|CMV IgM: positive;Monospot negative|Supportive|Hepatitis > LFTs
Mumps meningitis|y M @w d3-5|Headache and neck stiffness with parotid swelling|Parotitis|CSF: lymphocytes;Mumps PCR|Supportive|Deafness > hearing test
Rubella arthritis in an adult woman|y F @w d1-3|Rash then finger joint pain|Arthritis|Rubella IgM: positive|NSAID|Pregnancy exposure > counsel
Enterovirus meningitis|y @w d1-3|Headache, fever and photophobia in summer|Neck stiffness|CSF PCR: enterovirus|Supportive;Stop antibiotics when confirmed|None > reassure
Astrovirus gastroenteritis in a child|k @p d1-2|Watery diarrhoea in a nursery outbreak|Mildly dry|Stool PCR: astrovirus|Oral rehydration solution|Dehydration > fluids
Chronic hepatitis E in a transplant patient|m @w d3-5|Persistently raised ALT after kidney transplant|Normal|HEV RNA: positive at 3 months|Reduce immunosuppression;Ribavirin|Cirrhosis > review
Aspergilloma with haemoptysis|m M @w d5-10|Coughing blood with old TB cavity|Normal|CT: fungus ball in cavity|Bronchial artery embolisation;Surgery|Massive haemoptysis > urgent
Cryptococcal pneumonia|m @w d7-14|Lung nodule on steroids|Normal|Serum cryptococcal antigen: positive|Fluconazole;LP to exclude meningitis|Meningitis > LP
Chronic strongyloidiasis|m M @w d1-3|Itchy migrating rash and eosinophilia;ex-serviceman|Larva currens|Strongyloides serology: positive|Ivermectin|Hyperinfection on steroids > treat first
Visceral larva migrans (toxocariasis)|k @p d3-5|Wheeze, big liver and high eosinophils;puppy at home|Hepatomegaly|Toxocara serology|Albendazole|Eye involvement > review
Alveolar echinococcosis|m @w d14-28|Liver mass like a tumour;fox contact|Hepatomegaly|Serology;CT: infiltrative lesion|Resection;Albendazole long-term|Spread > review
Intestinal schistosomiasis with portal hypertension|m M @w d5-10|Vomiting blood with big spleen;African origin|Splenomegaly|Ultrasound: periportal fibrosis;Ova in stool|Praziquantel;Variceal banding|Variceal bleed > endoscopy
Chagas megacolon|m @w d7-14|Severe constipation for years;Bolivian origin|Distended|Barium enema: megacolon;Chagas serology|Surgery|Volvulus > urgent
Plasmodium knowlesi malaria|m M @w d5-7|Fever after visiting Borneo forest|Fever|Film: high parasitaemia;PCR knowlesi|IV artesunate if severe|Kidney injury > monitor
`;
