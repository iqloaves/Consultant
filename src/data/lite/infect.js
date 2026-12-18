// Infectious diseases and tropical medicine: distinct conditions (format in build.js).
export default `
# Infectious diseases — bacterial
@sys infect
@age a
@los 4-10
@nurse Isolation and precautions per organism;Cultures before antibiotics;Sepsis screen and NEWS2;Antibiotic timing and levels;Fluid balance
@teach Complete the full antibiotic course;Wash hands well and follow infection-control advice at home
@pri Start the right antibiotic promptly and support circulation if septic
Meningococcal septicaemia|y @i d7-14|Fever, cold hands and a spreading rash|Non-blanching purpuric rash;Cold peripheries|Blood PCR: Neisseria meningitidis|Ceftriaxone 2 g IV immediately;Fluid resuscitation;Droplet precautions;Prophylaxis for close contacts|Purpura fulminans > limb ischaemia > intensive care
Staphylococcus aureus bacteraemia|m @w d14-28|Fever and rigors;cannula site red|Thrombophlebitis at an old cannula|Blood cultures: MSSA in 2 sets|Remove the line;Flucloxacillin 2 g IV 6-hourly for at least 14 days;Echocardiogram|Endocarditis or vertebral osteomyelitis > new murmur or back pain > imaging
MRSA bacteraemia|m @w d14-28|Fever with a central line|Line site pus|Blood cultures: MRSA|Remove the line;Vancomycin IV with level monitoring;Contact precautions|Vancomycin nephrotoxicity > creatinine rising > adjust dose
Streptococcal toxic shock syndrome|y @i d10-20|Fever, rash and low BP after a skin wound|Diffuse erythroderma;Hypotension|Blood cultures: Group A Streptococcus|Benzylpenicillin 2.4 g IV 4-hourly plus clindamycin;IV immunoglobulin|Necrotising fasciitis > severe pain > surgical debridement
Staphylococcal toxic shock syndrome|y F @i d7-14|High fever, rash and vomiting;tampon use|Sunburn-like rash;Hypotension|Clinical criteria;Blood cultures may be negative|Remove the tampon;Flucloxacillin with clindamycin IV;Fluids|Desquamation of palms > peeling skin 2 weeks later > reassure
Necrotising fasciitis|m @i d14-28|Severe leg pain out of proportion to a small cut|Tense skin with dusky patches;Crepitus|LRINEC score: high;CT: gas in the fascia|Emergency surgical debridement;Meropenem plus clindamycin IV|Septic shock > hypotension > intensive care
Gas gangrene (clostridial myonecrosis)|a @i d14-28|Extreme pain and swelling after a crush injury|Crepitus;Bronze skin with bullae|X-ray: gas in muscle;Gram stain: Gram-positive rods|Emergency debridement or amputation;Benzylpenicillin plus clindamycin IV|Haemolysis and kidney failure > dark urine > intensive care
Typhoid perforation|y @i d10-20|Sudden abdominal pain in week 3 of typhoid|Peritonism|Erect chest X-ray: free air|Ceftriaxone 2 g IV daily;Emergency laparotomy|Septic shock > hypotension > intensive care
Brucellosis|m @w d7-14|Undulating fever and back pain;drinks unpasteurised milk|Hepatosplenomegaly|Blood cultures (prolonged): Brucella|Doxycycline 100 mg PO twice daily for 6 weeks plus gentamicin|Spondylitis > back pain > MRI
Leptospirosis (Weil disease)|y M @i d7-14|Fever, red eyes and jaundice after floodwater exposure|Conjunctival suffusion;Calf tenderness|Leptospira PCR or serology: positive;Creatinine: high|Benzylpenicillin 1.2 g IV 6-hourly or ceftriaxone|Pulmonary haemorrhage > haemoptysis > intensive care
Lyme disease (early disseminated)|m @w d2-4|Facial palsy after a tick bite with a spreading red ring|Erythema migrans;Facial palsy|Lyme serology: positive|Doxycycline 100 mg PO twice daily for 21 days|Lyme carditis > heart block > ECG monitoring
Syphilis (secondary)|y M @w d1-2|Rash on palms and soles with mouth ulcers|Copper-coloured rash;Condylomata lata|Treponemal and RPR tests: positive|Benzathine benzylpenicillin 2.4 million units IM single dose;Partner notification|Jarisch–Herxheimer reaction > fever after first dose > reassure, antipyretic
Neurosyphilis|m M @w d10-14|Memory loss and unsteady walking|Argyll Robertson pupils|CSF VDRL: positive|Benzylpenicillin 2.4 g IV 4-hourly for 14 days|Ongoing decline > specialist review
Gonococcal arthritis|y F @w d5-10|Hot swollen knee with skin pustules|Septic knee;Pustules on hands|Joint aspirate and NAAT: Neisseria gonorrhoeae|Ceftriaxone 1 g IV daily;Partner notification|Joint destruction > washout
Pelvic actinomycosis|m F @w d10-21|Pelvic pain and weight loss;IUD for 10 years|Pelvic mass|Biopsy: sulphur granules|Remove IUD;Benzylpenicillin then amoxicillin for months|Fistula > discharge > surgery
Listeriosis in pregnancy|w F @m d7-14|Fever and flu-like illness at 30 weeks;ate soft cheese|Fever|Blood cultures: Listeria monocytogenes|Amoxicillin 2 g IV 4-hourly plus gentamicin|Preterm labour or fetal loss > contractions > obstetric care
Cat-scratch disease|c @p d2-4|Swollen tender gland after a kitten scratch|Tender axillary node|Bartonella serology: positive|Azithromycin|Suppuration > fluctuant node > aspiration
Diphtheria|c @p d10-14|Sore throat with grey membrane and bull neck;unvaccinated|Adherent pseudomembrane|Throat swab: Corynebacterium diphtheriae toxin|Diphtheria antitoxin;Benzylpenicillin;Strict isolation|Myocarditis > arrhythmia > ECG monitoring
Scarlet fever|c @p d1-2|Sore throat, fever and sandpaper rash|Strawberry tongue|Throat swab: Group A Streptococcus|Phenoxymethylpenicillin 250 mg PO four times daily for 10 days;Notify public health|Invasive group A strep > rapidly unwell > IV antibiotics
Cholera|a @i d3-6|Profuse rice-water diarrhoea after a flood|Severe dehydration|Stool culture: Vibrio cholerae|Oral rehydration solution or Ringer lactate IV rapidly;Doxycycline 300 mg PO single dose|Hypovolaemic shock > BP unrecordable > rapid IV fluids
Shigella dysentery|c @p d3-6|Bloody diarrhoea and fever|Abdominal tenderness|Stool culture: Shigella|Rehydration;Azithromycin|Seizures in children > fit > manage seizure
Campylobacter enteritis|y @w d2-4|Bloody diarrhoea after undercooked chicken|Dehydrated|Stool PCR: Campylobacter|Rehydration;Clarithromycin if severe|Guillain–Barré syndrome > ascending weakness weeks later > neurology
Non-typhoidal Salmonella bacteraemia|o @w d7-14|Diarrhoea then high fever;aortic graft|Fever|Blood cultures: Salmonella enteritidis|Ceftriaxone 2 g IV daily|Infected aneurysm > abdominal pain > CT
E. coli O157 infection|c @p d5-10|Bloody diarrhoea after a petting farm|Dehydrated|Stool: E. coli O157|Supportive fluids;Avoid antibiotics and antimotility drugs|Haemolytic uraemic syndrome > low urine, pale > dialysis
Yersinia mesenteric lymphadenitis|t @w d2-4|Right lower pain mimicking appendicitis|Tender right iliac fossa|Stool culture: Yersinia;Ultrasound: normal appendix|Supportive care|Reactive arthritis > joint pain later > NSAID
Whooping cough in an infant|i @p d7-14|Coughing fits with pauses in breathing|Apnoea after coughing|Nasal swab PCR: Bordetella pertussis|Clarithromycin;Monitor for apnoea|Apnoea and cyanosis > respiratory support
Tuberculous meningitis|y @i d21-42|Headache and confusion over 2 weeks|Neck stiffness;Cranial nerve palsy|CSF: lymphocytes, high protein, low glucose;GeneXpert: positive|Four-drug TB treatment for 12 months;Dexamethasone|Hydrocephalus > drowsy > neurosurgical drain
Spinal tuberculosis (Pott disease)|y @w d14-28|Back pain and weight loss for months|Gibbus deformity|MRI: vertebral destruction with paraspinal abscess|Anti-tuberculosis treatment for 12 months;Spinal support|Paraplegia > leg weakness > surgical decompression
Leprosy (multibacillary)|a @w d3-6|Numb skin patches and thick nerves|Anaesthetic patches;Thickened ulnar nerve|Slit-skin smear: acid-fast bacilli|Multidrug therapy (rifampicin, clofazimine, dapsone) for 12 months|Type 1 reaction > painful nerves > prednisolone
Non-tuberculous mycobacterial lung disease|o F @w d5-10|Chronic cough and weight loss;bronchiectasis|Crackles|Sputum: Mycobacterium avium complex on 3 samples|Macrolide-based combination therapy for over 12 months|Drug toxicity > eye problems with ethambutol > eye checks
Infective endocarditis (Enterococcus)|o M @w d28-42|Fever after a bladder procedure|New murmur|Blood cultures: Enterococcus faecalis|Amoxicillin 2 g IV 4-hourly plus ceftriaxone|Heart failure > breathless > surgery review
Septic arthritis (Staphylococcus)|o @w d14-28|Hot swollen knee and fever|Unable to bend the knee|Joint aspirate: pus, Gram-positive cocci|Joint washout;Flucloxacillin 2 g IV 6-hourly|Joint destruction > early washout
Vertebral osteomyelitis|o @w d28-42|Back pain and fever|Spinal tenderness|MRI: discitis;Blood cultures: Staphylococcus aureus|Long-course IV antibiotics per culture|Epidural abscess > leg weakness > surgery
Prosthetic joint infection|o @w d14-28|Hip pain and wound discharge after replacement|Sinus tract|Joint aspirate: Staphylococcus epidermidis|Surgical debridement or revision;Long-course antibiotics|Sepsis > fever, hypotension > sepsis bundle
Infected pancreatic necrosis|m @i d21-42|Persistent fever after severe pancreatitis|Tender epigastrium|CT: gas in necrosis|Meropenem 1 g IV 8-hourly;Step-up drainage|Septic shock > intensive care
Liver abscess (Klebsiella invasive syndrome)|m M @w d14-28|Fever and eye pain;diabetic|Red painful eye|CT: liver abscess;Blood cultures: hypervirulent Klebsiella|Ceftriaxone;Drainage;Urgent eye review|Endophthalmitis > vision loss > intravitreal antibiotics
Bacterial vaginosis in pregnancy|w F @m d0-1|Fishy-smelling discharge at 20 weeks|Thin grey discharge|Whiff test: positive;Clue cells|Metronidazole 400 mg PO twice daily for 7 days|Preterm labour risk > tightenings > review
Chlamydia pelvic inflammatory disease|y F @w d1-3|Lower abdominal pain and fever|Cervical motion tenderness|NAAT: Chlamydia trachomatis|Ceftriaxone 1 g IM stat;Doxycycline 100 mg PO twice daily for 14 days;Metronidazole 400 mg PO twice daily|Tubo-ovarian abscess > pelvic mass, fever > drainage
Anthrax (cutaneous)|a M @w d3-6|Painless black ulcer on the arm;handles animal hides|Black eschar with oedema|Swab: Bacillus anthracis|Ciprofloxacin 500 mg PO twice daily;Notify public health|Systemic spread > shock > IV antibiotics
Plague (bubonic)|a @i d7-14|Fever with a very painful swollen groin node after flea bites|Bubo|Aspirate: Yersinia pestis|Gentamicin IV;Strict isolation;Notify public health|Pneumonic plague > cough with blood > respiratory isolation
Tularaemia|a @w d5-10|Fever and ulcer after skinning a rabbit|Ulcer with tender node|Serology: Francisella tularensis|Gentamicin or ciprofloxacin|Pneumonia > breathless > imaging
Scrub typhus|a @w d5-10|Fever and headache after farming in Asia|Eschar;Lymphadenopathy|Orientia serology: positive|Doxycycline 100 mg PO twice daily for 7 days|Pneumonitis and meningoencephalitis > breathless, confused > supportive care
Rocky Mountain spotted fever|a @w d5-10|Fever and rash starting at wrists and ankles after a tick bite|Petechial rash on palms|Rickettsia serology: positive|Doxycycline 100 mg PO twice daily — start immediately|Shock and DIC > hypotension > intensive care
Murine typhus|a @w d3-6|Fever, headache and rash in a rat-infested area|Macular rash on the trunk|Rickettsia typhi serology: positive|Doxycycline 100 mg PO twice daily|Complications rare > supportive care
Relapsing fever (louse-borne)|a @w d5-10|Recurring fever crises in a refugee camp|Hepatosplenomegaly|Blood film: Borrelia spirochaetes|Doxycycline or penicillin|Jarisch–Herxheimer reaction > rigors after first dose > monitoring

# Infectious diseases — viral
@age a
@los 3-7
@nurse Isolation per virus;Fluid balance and hydration;Fever management;Vaccination status and contact tracing
@teach Stay away from vulnerable people while infectious;Return if breathing or confusion worsens
@pri Support the patient and prevent spread
Dengue with warning signs|y @w d4-8|Fever for 4 days then abdominal pain and vomiting;travel to Southeast Asia|Tender liver;Mucosal bleeding|Dengue NS1 antigen: positive;Haematocrit: rising with falling platelets|Careful IV fluids by haematocrit;Paracetamol only — no NSAIDs or aspirin|Dengue shock syndrome > narrow pulse pressure > fluid boluses
Dengue shock syndrome|y @i d5-10|Cold and drowsy on day 5 of dengue|Narrow pulse pressure;Cold peripheries|Haematocrit: 52%;Platelets: 18 × 10⁹/L|Crystalloid boluses 10 mL/kg guided by haematocrit;Watch for fluid overload in recovery|Fluid overload > breathless in recovery phase > diuretic
Chikungunya|a @w d2-4|Fever and severely painful joints after travel|Polyarthritis|Chikungunya PCR: positive|Paracetamol;Rest|Chronic arthritis > joint pain for months > physiotherapy
Zika virus in pregnancy|w F @m d1-3|Rash and red eyes at 14 weeks after travel|Maculopapular rash|Zika PCR: positive|Supportive care;Fetal ultrasound surveillance|Microcephaly > fetal scans > counselling
Yellow fever|a @i d7-14|Fever, jaundice and bleeding;unvaccinated traveller|Jaundice;Bleeding gums|Yellow fever PCR: positive|Supportive intensive care|Liver and kidney failure > intensive care
Lassa fever|a @i d10-21|Fever, sore throat and bleeding;West Africa|Facial swelling|Lassa PCR: positive|Ribavirin IV;Strict viral haemorrhagic fever isolation|Deafness > hearing loss > audiology
Ebola virus disease|a @i d14-28|Fever, vomiting and bleeding after caring for a sick relative|Haemorrhage|Ebola PCR: positive|High-level isolation unit;Supportive care and monoclonal antibodies|Shock > hypotension > fluids
Rabies|a @i d7-21|Fear of water and agitation weeks after a dog bite|Hydrophobia;Agitation|Saliva PCR: rabies|Palliative care (post-exposure prophylaxis prevents this)|Death > almost universally fatal once symptomatic
Rabies post-exposure prophylaxis after a dog bite|a @e d0-1|Bitten by a stray dog in a rabies area|Puncture wounds|Risk assessment|Wash the wound with soap and water for 15 minutes;Rabies vaccine course;Rabies immunoglobulin into the wound|Missed doses > risk > complete schedule
Measles with pneumonia|c @p d5-10|Fever, cough, red eyes then a rash;unvaccinated|Koplik spots;Maculopapular rash|Measles IgM: positive|Vitamin A by age;Airborne isolation;Supportive care|Encephalitis > drowsy, fits > intensive care
Mumps orchitis|y M @w d1-3|Swollen cheeks then a painful testicle|Parotid swelling;Swollen tender testis|Mumps PCR: positive|Analgesia and scrotal support|Meningitis > headache, neck stiffness > lumbar puncture
Rubella in pregnancy|w F @m d0-1|Rash and swollen glands at 10 weeks|Posterior auricular nodes|Rubella IgM: positive|Counselling about fetal risk|Congenital rubella syndrome > fetal anomalies > specialist care
Chickenpox pneumonia in an adult|y @i d5-10|Breathless 4 days after chickenpox;smoker|Vesicular rash;Crackles|Chest X-ray: diffuse nodular shadowing|Aciclovir 10 mg/kg IV 8-hourly|Respiratory failure > ventilation
Shingles (herpes zoster ophthalmicus)|o @w d2-4|Painful blistering rash on the forehead and nose tip|Hutchinson sign|Clinical diagnosis|Aciclovir 800 mg PO five times daily;Urgent eye review|Keratitis and uveitis > red painful eye > ophthalmology
Disseminated herpes zoster|o @w d5-10|Widespread blisters;on chemotherapy|Vesicles in several dermatomes|VZV PCR: positive|Aciclovir 10 mg/kg IV 8-hourly;Airborne isolation|Pneumonitis > breathless > oxygen
Infectious mononucleosis|t @w d1-3|Sore throat, fever and tiredness|Tonsillar exudate;Posterior neck nodes;Splenomegaly|Monospot: positive|Supportive care;Avoid contact sports for 4 weeks;Avoid amoxicillin|Splenic rupture > left upper pain > urgent surgery
Cytomegalovirus colitis after transplant|m @w d10-21|Diarrhoea and abdominal pain after kidney transplant|Tender abdomen|Biopsy: CMV inclusions;CMV viral load: high|Ganciclovir 5 mg/kg IV 12-hourly|Neutropenia on ganciclovir > low counts > adjust
Primary HIV infection|y @w d1-3|Fever, rash and sore throat 3 weeks after unprotected sex|Rash;Lymphadenopathy|HIV antigen/antibody test: positive;Viral load: very high|Start antiretroviral therapy;Partner notification and counselling|Opportunistic infection later if untreated > ART
HIV with cryptococcal meningitis|y @i d14-28|Headache and confusion;HIV not on treatment|Papilloedema|CSF: cryptococcal antigen positive, high opening pressure|Amphotericin B with flucytosine;Therapeutic lumbar punctures;Delay ART 4–6 weeks|Raised intracranial pressure > worsening headache > repeat LP
HIV with cerebral toxoplasmosis|y @w d14-28|Seizure and weakness;CD4 count 40|Hemiparesis|MRI: multiple ring-enhancing lesions;Toxoplasma IgG: positive|Pyrimethamine and sulfadiazine with folinic acid|IRIS after starting ART > worsening > review
HIV with progressive multifocal leukoencephalopathy|y @w d14-28|Gradual weakness and confusion;CD4 count 30|Hemiparesis|MRI: non-enhancing white-matter lesions;CSF JC virus PCR: positive|Start ART|IRIS > worsening after ART > steroids
HIV with oesophageal candidiasis|y @w d3-6|Painful swallowing;CD4 count 80|Oral thrush|Endoscopy: white plaques|Fluconazole 200 mg PO daily for 14–21 days|Dehydration > poor intake > IV fluids
Immune reconstitution inflammatory syndrome (TB)|y @w d7-14|Fever and swollen nodes 3 weeks after starting HIV treatment|Enlarged nodes|Clinical diagnosis after excluding new infection|Continue ART and TB drugs;Prednisolone|Node rupture > discharging sinus > care
Hepatitis D superinfection|y @w d7-14|Sudden worsening of known hepatitis B|Jaundice|HDV RNA: positive|Specialist antiviral therapy|Fulminant hepatitis > liver unit
Hand, foot and mouth disease (adult)|y @w d1-2|Mouth ulcers and spots on hands and feet|Vesicles on palms|Clinical diagnosis|Supportive care;Hydration|Dehydration > poor intake > fluids
Norovirus outbreak on a ward|o @w d2-4|Sudden vomiting and diarrhoea|Dehydrated|Stool PCR: norovirus|Contact precautions, close bay;Hand washing with soap (alcohol gel is less effective);Rehydration|Acute kidney injury in frail patients > rising creatinine > IV fluids
Mpox|y M @w d3-7|Fever then painful genital and skin lesions|Umbilicated pustules;Lymphadenopathy|Lesion swab PCR: monkeypox virus|Supportive care;Isolation until lesions crust;Vaccinate contacts|Secondary bacterial infection > spreading redness > antibiotics
Hantavirus pulmonary syndrome|a @i d7-14|Fever then breathlessness after cleaning a rodent-infested shed|Crackles|Hantavirus serology: positive|Supportive intensive care|Cardiogenic shock > ECMO
Japanese encephalitis|c @p d10-21|Fever, seizures and confusion in rural Asia|Parkinsonian features|CSF IgM: Japanese encephalitis|Supportive care|Long-term neurological deficits > rehabilitation
West Nile neuroinvasive disease|o @w d10-21|Fever and floppy arm weakness after mosquito bites|Flaccid paralysis|CSF IgM: West Nile virus|Supportive care|Respiratory failure > ventilation
Poliomyelitis|c @p d14-28|Fever then floppy leg weakness;unvaccinated|Asymmetric flaccid paralysis|Stool PCR: poliovirus|Supportive care;Notify public health|Respiratory paralysis > ventilation

# Infectious diseases — fungal, parasitic and tropical
@age a
@los 4-10
@nurse Fever chart;Fluid balance;Blood glucose in malaria;Isolation if needed;Travel history documented
@teach Use bed nets and repellent;Take prophylaxis as advised when travelling
@pri Treat the infection quickly and watch for complications
Uncomplicated falciparum malaria|y @w d2-4|Fever and headache after returning from West Africa|Fever;Mild splenomegaly|Thick and thin film: P. falciparum 0.8%|Artemether with lumefantrine PO 6 doses over 3 days with fatty food|Progression to severe malaria > confusion or parasitaemia over 2% > IV artesunate
Vivax malaria|y @w d2-4|Fever every 48 hours after travel to India|Splenomegaly|Blood film: P. vivax|Chloroquine or artemisinin combination;Primaquine after G6PD check|Relapse > fever months later > radical cure
Cerebral malaria|y @i d7-14|Fits and coma after returning from Kenya|GCS 7|Blood film: P. falciparum 12%;Glucose: low|Artesunate 2.4 mg/kg IV at 0, 12 and 24 hours then daily;Treat hypoglycaemia|Seizures > fit > benzodiazepine
Visceral leishmaniasis (kala-azar)|y @w d14-28|Prolonged fever, weight loss and big spleen|Massive splenomegaly;Darkened skin|Splenic or bone marrow aspirate: Leishman–Donovan bodies|Liposomal amphotericin B IV|Bleeding > low platelets > transfusion
Cutaneous leishmaniasis|y @w d1-2|Non-healing ulcer after travel to the Middle East|Painless ulcer with raised edge|Skin biopsy PCR: Leishmania|Local or systemic treatment per species|Disfiguring scar > cosmetic support
Schistosomiasis (urinary)|y M @w d1-3|Blood at the end of urination after swimming in Lake Malawi|Normal examination|Urine microscopy: Schistosoma haematobium eggs|Praziquantel 40 mg/kg PO single dose|Bladder cancer risk > haematuria later > cystoscopy
Katayama fever|y @w d3-6|Fever, cough and itchy rash weeks after freshwater swimming|Urticaria|Eosinophils: very high;Serology: Schistosoma|Prednisolone then praziquantel|Neuroschistosomiasis > leg weakness > MRI
Amoebic dysentery|y @w d3-6|Bloody diarrhoea after travel|Tender colon|Stool microscopy: Entamoeba histolytica trophozoites|Metronidazole 800 mg PO three times daily for 5 days then a luminal agent|Toxic megacolon > distension > surgery
Giardiasis|y @w d1-2|Greasy diarrhoea and bloating after hiking|Normal examination|Stool antigen: Giardia|Metronidazole 2 g PO daily for 3 days|Lactose intolerance > persistent bloating > dietary advice
Strongyloides hyperinfection|o @i d14-28|Diarrhoea, breathlessness and Gram-negative sepsis on steroids|Serpiginous rash|Stool and sputum: Strongyloides larvae|Ivermectin 200 micrograms/kg PO daily;Reduce steroids|Gram-negative meningitis > neck stiffness > antibiotics
Neurocysticercosis|y @w d5-10|First seizure;from a pig-farming area|Normal examination|CT: calcified and cystic lesions with scolex|Albendazole with steroids;Antiseizure medicine|Hydrocephalus > headache > shunt
Hookworm anaemia|c @p d2-4|Tired, pale and eating soil|Pale;Oedema|Haemoglobin: 58 g/L;Stool: hookworm ova|Albendazole 400 mg PO single dose;Iron replacement|Heart failure > breathless > slow transfusion
Ascaris intestinal obstruction|c @p d3-6|Colicky abdominal pain and vomiting worms|Distended abdomen|X-ray: worm bolus|Nil by mouth, NG tube;Surgery if not resolving|Perforation > peritonism > surgery
Chagas cardiomyopathy|m @w d5-10|Palpitations and breathlessness;grew up in rural Latin America|Heart failure signs|Trypanosoma cruzi serology: positive;ECG: RBBB with left anterior fascicular block|Heart-failure therapy;Pacing or ICD as needed|Sudden death > VT > ICD
African trypanosomiasis (sleeping sickness)|a @w d14-28|Daytime sleepiness and confusion after a safari|Posterior neck nodes|Blood film: trypanosomes;CSF: involvement|Fexinidazole or specialist regimen|Coma > untreated > death
Lymphatic filariasis|a @w d3-6|Swollen leg and recurrent fevers|Lymphoedema|Night blood film: microfilariae|Diethylcarbamazine or albendazole;Limb hygiene|Acute adenolymphangitis > hot red leg > antibiotics
Onchocerciasis|a @w d1-2|Intense itching and poor vision;river area|Skin nodules|Skin snip: microfilariae|Ivermectin|Blindness > eye involvement > ophthalmology
Loiasis|a @w d1-2|Worm seen crossing the eye|Calabar swellings|Day blood film: Loa loa|Specialist treatment (risk of encephalopathy)|Encephalopathy with treatment > confusion > careful protocol
Toxocariasis (ocular)|c @p d1-2|Squint and poor vision in one eye;plays with puppies|Retinal granuloma|Toxocara serology: positive|Albendazole with steroids|Retinal detachment > vision loss
Echinococcal lung cyst rupture|y @w d5-10|Coughing salty fluid and membranes|Wheeze|CT: ruptured hydatid cyst|Albendazole;Surgery|Anaphylaxis > collapse > adrenaline
Scabies (crusted)|e @w d7-14|Thick crusted itchy skin in a care home resident|Hyperkeratotic crusts|Skin scraping: many mites|Ivermectin PO plus permethrin 5% cream TOP;Contact isolation;Treat all contacts|Secondary bacterial sepsis > fever > antibiotics
Tinea capitis with kerion|c @p d1-2|Boggy swelling on the scalp with hair loss|Kerion|Scalp scraping: Trichophyton|Terbinafine PO by weight|Scarring alopecia > permanent hair loss
Histoplasmosis|a @w d7-14|Fever and cough after cleaning a bat-infested cave|Hepatosplenomegaly|Urine Histoplasma antigen: positive|Itraconazole (amphotericin if severe)|Disseminated disease > shock > amphotericin
Coccidioidomycosis|a @w d5-10|Cough and tender red shin lumps after desert travel|Erythema nodosum|Coccidioides serology: positive|Fluconazole if severe or immunocompromised|Meningitis > headache > lumbar puncture
Mucormycosis|m M @i d21-42|Black crust in the nose and face swelling;DKA|Black eschar on palate|Biopsy: broad non-septate hyphae|Liposomal amphotericin B IV;Urgent surgical debridement;Correct acidosis|Orbital and brain spread > vision loss > emergency surgery
Candidaemia|o @i d14-21|Fever on parenteral nutrition|Line site clean|Blood cultures: Candida albicans|Echinocandin IV;Remove the central line;Eye examination|Endophthalmitis > blurred vision > ophthalmology
Cryptococcal meningitis (HIV-negative)|m @w d14-28|Headache for weeks;on long-term steroids|Papilloedema|CSF: cryptococcal antigen positive|Amphotericin with flucytosine;Serial LPs for pressure|Blindness from pressure > vision loss > LPs
Talaromycosis|y @w d14-28|Fever and umbilicated skin lesions;HIV, travel to Southeast Asia|Skin papules|Blood culture: Talaromyces marneffei|Amphotericin B then itraconazole|Respiratory failure > breathless > oxygen
Sporotrichosis|a @w d1-2|Ulcerating nodules up the arm after a rose thorn|Lymphangitic nodules|Culture: Sporothrix|Itraconazole for 3–6 months|Disseminated disease > immunocompromised > amphotericin
`;
