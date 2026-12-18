// Ophthalmology, ENT and oral/dental conditions (format in build.js).
export default `
# Ophthalmology
@sys skin
@age o
@los 1-3
@nurse Visual acuity in each eye recorded at every review;Eye drops given on time with correct technique (wait 5 minutes between drops);Eye shield and no rubbing after surgery;Falls risk with poor vision
@teach Put drops in exactly as prescribed and wash hands first;Return at once for sudden loss of vision, a painful red eye or flashes and floaters
@pri Protect sight: urgent assessment of visual acuity and same-day eye review for red-flag symptoms
@rx Chloramphenicol 0.5% 1 drop EYE every 2 hours
Acute angle-closure glaucoma|o F @e d1-3|Severe eye pain, headache and vomiting with haloes around lights|Red eye;Fixed mid-dilated pupil;Rock-hard eye|Intraocular pressure: 58 mmHg;Gonioscopy: closed angle|Acetazolamide 500 mg IV stat;Pilocarpine 2% 1 drop EYE every 15 minutes;Timolol 0.5% 1 drop EYE;Laser iridotomy to both eyes|Permanent visual loss > pressure stays high > urgent surgical iridectomy
Primary open-angle glaucoma|o @w d0-1|Found on an optician check;no symptoms|Cupped optic discs|Intraocular pressure: 28 mmHg;Visual fields: arcuate defects|Latanoprost 0.005% 1 drop EYE at night;Lifelong monitoring|Progressive field loss > adherence check
Central retinal artery occlusion|o M @e d1-2|Sudden painless total loss of vision in one eye|Relative afferent pupillary defect;Pale retina with cherry-red spot|Fundoscopy: cherry-red spot;ESR: check for giant cell arteritis|Urgent stroke pathway assessment;Aspirin 300 mg PO;Treat as a stroke equivalent|Stroke > new weakness > stroke call
Central retinal vein occlusion|o @w d1-2|Sudden blurred vision in one eye;high BP|Stormy-sunset fundus|Fundoscopy: widespread haemorrhages;OCT: macular oedema|Anti-VEGF intravitreal injections;Control BP and glucose|Neovascular glaucoma > painful red eye > laser
Retinal detachment|m @w d2-4|Flashes, floaters and a shadow coming across the vision|Visual field defect|Dilated fundoscopy: retinal tear with detachment|Urgent vitreoretinal surgery;Posture as instructed after surgery|Macula-off detachment > central vision lost > urgent surgery
Posterior vitreous detachment|m @w d0-1|New floaters and flashes|Normal acuity|Dilated fundoscopy: no tear|Reassure;Return for a curtain or more floaters|Retinal tear > review
Vitreous haemorrhage from diabetic retinopathy|m @w d1-3|Sudden cloud of floaters;diabetic|Reduced red reflex|B-scan ultrasound: vitreous haemorrhage|Laser photocoagulation;Vitrectomy if not clearing|Retinal detachment > imaging
Proliferative diabetic retinopathy|m @w d0-1|Blurred vision;diabetic for 20 years|New vessels on the disc|Fundoscopy: neovascularisation|Panretinal photocoagulation;Optimise glucose and BP|Vitreous haemorrhage > sudden loss > review
Wet age-related macular degeneration|e @w d0-1|Straight lines look wavy and central blur|Distortion on Amsler grid|OCT: subretinal fluid|Anti-VEGF intravitreal injections monthly|Endophthalmitis after injection > painful red eye > urgent review
Dry age-related macular degeneration|e @w d0-1|Gradual central vision loss|Drusen|OCT: geographic atrophy|Low-vision aids;Stop smoking|Conversion to wet AMD > distortion > urgent review
Endophthalmitis after cataract surgery|o @e d5-10|Painful red eye 3 days after cataract surgery|Hypopyon;Reduced vision|Vitreous tap: Gram-positive cocci|Intravitreal vancomycin and ceftazidime;Vitrectomy if severe|Blindness > delay > urgent treatment
Bacterial keratitis in a contact lens wearer|y @e d2-4|Painful red eye and blurred vision;sleeps in contact lenses|Corneal ulcer with infiltrate|Corneal scrape: Pseudomonas|Levofloxacin 0.5% 1 drop EYE hourly day and night;Stop contact lenses|Corneal perforation > flat chamber > surgery
Acanthamoeba keratitis|y @w d3-6|Severe eye pain;rinses lenses in tap water|Ring infiltrate|Corneal scrape: Acanthamoeba|Polyhexanide 0.02% 1 drop EYE hourly|Corneal scarring > transplant
Herpes simplex keratitis|y @e d0-1|Watery red eye with light sensitivity|Dendritic ulcer on fluorescein|Clinical diagnosis|Aciclovir 3% eye ointment five times daily;Avoid steroid drops|Stromal scarring > reduced vision
Acute anterior uveitis|y M @e d0-1|Painful red eye and light sensitivity;ankylosing spondylitis|Ciliary flush;Small pupil|Slit lamp: cells and flare|Prednisolone acetate 1% 1 drop EYE hourly;Cyclopentolate 1% 1 drop EYE twice daily|Glaucoma from steroids > pressure checks
Scleritis|m F @w d2-4|Severe boring eye pain waking her at night;rheumatoid arthritis|Deep violaceous redness, tender|Clinical;ANCA and rheumatoid screen|Oral NSAID or prednisolone;Treat the systemic disease|Scleral thinning and perforation > urgent review
Episcleritis|y @e d0-1|Mild discomfort and red patch on the eye|Sectoral redness, blanches with phenylephrine|Clinical diagnosis|Lubricants;Oral NSAID if needed|Recurrence > check for systemic disease
Chemical eye injury (alkali)|a @e d1-3|Splash of oven cleaner in the eye|White blanched conjunctiva|pH of tears: 10|Immediate irrigation with 2 L or more until pH 7;Remove particles;Urgent ophthalmology|Limbal ischaemia and corneal melt > specialist care
Penetrating eye injury|a M @e d2-4|Metal shard hit the eye while hammering|Teardrop pupil;Positive Seidel test|CT orbit: intraocular foreign body (no MRI)|Shield, no pressure;Nil by mouth;IV antibiotics;Tetanus cover;Surgery|Sympathetic ophthalmia > other eye inflamed weeks later > steroids
Hyphaema|y M @e d1-3|Hit in the eye by a squash ball|Blood level in the anterior chamber|Intraocular pressure: 30 mmHg|Head up 45 degrees;Rest;Steroid drops;Avoid NSAIDs|Rebleed > day 3–5 > review
Orbital blowout fracture|y M @e d1-3|Punched in the eye, double vision looking up|Restricted upgaze;Infraorbital numbness|CT orbit: orbital floor fracture with muscle entrapment|Avoid nose blowing;Surgical repair if entrapped|Oculocardiac reflex > bradycardia in children > urgent surgery
Corneal abrasion|y @e d0-1|Scratched the eye on a branch|Fluorescein uptake|Clinical diagnosis|Chloramphenicol 1% eye ointment four times daily for 5 days;Analgesia|Infection > ulcer > review
Arc eye (ultraviolet keratitis)|y M @e d0-1|Gritty painful eyes hours after welding without a mask|Punctate staining both eyes|Clinical diagnosis|Lubricants and analgesia;Short-acting cycloplegic|Infection rarely > review
Subconjunctival haemorrhage|o @e d0-1|Bright red patch on the white of the eye after coughing|Painless red patch|BP check|Reassurance;Check INR if on warfarin|Recurrence > check BP and clotting
Bacterial conjunctivitis|a @e d0-1|Sticky red eyes|Purulent discharge|Clinical diagnosis|Chloramphenicol 0.5% 1 drop EYE every 2 hours for 2 days then 4 times daily|Keratitis > pain and reduced vision > review
Adenoviral conjunctivitis|a @e d0-1|Watery red eye spreading to the other|Follicles;Preauricular node|Clinical diagnosis|Cold compresses and lubricants;Strict hand hygiene|Subepithelial infiltrates > blurred vision > review
Allergic conjunctivitis|y @e d0-1|Itchy watery eyes in spring|Chemosis|Clinical diagnosis|Sodium cromoglicate 2% 1 drop EYE four times daily|Vernal keratoconjunctivitis > shield ulcer > review
Orbital cellulitis in an adult|a @w d5-10|Painful swollen eye with double vision after sinusitis|Proptosis;Restricted eye movements|CT orbit: subperiosteal abscess|Ceftriaxone 2 g IV daily with metronidazole;ENT drainage|Cavernous sinus thrombosis > bilateral signs > urgent imaging
Cavernous sinus thrombosis|a @i d14-28|Headache, fever and both eyes bulging|Bilateral proptosis;Ophthalmoplegia|MR venography: cavernous sinus thrombosis|IV antibiotics;Anticoagulation per specialist|Meningitis > neck stiffness > LP
Thyroid eye disease (sight-threatening)|m F @w d3-6|Bulging eyes and dim colours|Proptosis;Reduced colour vision|CT orbit: enlarged muscles compressing the optic nerve|Methylprednisolone IV;Orbital decompression|Optic neuropathy > vision loss > urgent decompression
Third nerve palsy (compressive)|m @e d1-3|Droopy eyelid and double vision with headache|Eye down and out;Dilated pupil|CT angiography: posterior communicating artery aneurysm|Urgent neurosurgical review|Aneurysm rupture > thunderclap headache > emergency
Sixth nerve palsy|o @w d1-2|Double vision looking to the side;diabetic|Failure of abduction|MRI: normal|Observe;Control vascular risk factors|Raised ICP > headache > imaging
Papilloedema from intracranial mass|m @w d2-4|Headache worse lying and brief greying of vision|Swollen optic discs|MRI: frontal mass|Neurosurgical referral;Dexamethasone|Herniation > drowsy > emergency
Ischaemic optic neuropathy (non-arteritic)|o M @w d1-2|Woke with lower half of vision missing|Swollen disc;Inferior field loss|ESR: normal|Control vascular risk factors|Other eye involvement > review
Cataract (age-related)|e @w d0-1|Gradually blurred vision and glare at night|Lens opacity|Visual acuity: 6/24|Phacoemulsification with lens implant|Posterior capsule opacification > laser
Congenital cataract|i @p d1-2|Absent red reflex on newborn check|White pupil|Examination: dense cataract|Early surgery to prevent amblyopia|Amblyopia > patching
Amblyopia with squint|k @p d0-1|Eye turns in|Esotropia|Visual acuity: reduced in one eye|Glasses and patching|Permanent poor vision > early treatment
Retinitis pigmentosa|y @w d0-1|Night blindness and tunnel vision|Bone-spicule pigmentation|Electroretinogram: reduced|Low-vision support;Genetic counselling|Cataract > surgery
Keratoconus|t M @w d0-1|Worsening short-sight and distortion|Conical cornea|Corneal topography: steepening|Corneal cross-linking;Rigid lenses|Hydrops > sudden clouding > review
Blepharitis with chalazion|m @w d0-1|Lump on the eyelid and gritty eyes|Firm lid nodule|Clinical diagnosis|Warm compresses and lid hygiene|Infected chalazion > cellulitis > antibiotics
Dacryocystitis|o F @w d2-4|Painful swelling at the inner corner of the eye|Tender swelling over the lacrimal sac|Clinical diagnosis|Co-amoxiclav;Dacryocystorhinostomy later|Orbital cellulitis > spreading > IV antibiotics
Entropion with trichiasis|e @w d0-1|Eyelashes scratching the eye|Inturned lid margin|Clinical diagnosis|Lid surgery;Lubricants|Corneal ulcer > review
Trachoma|c @p d1-2|Itchy eyes and discharge;dusty village with flies|Follicles on the upper lid|Swab: Chlamydia trachomatis|Azithromycin 20 mg/kg PO single dose;Face washing|Trichiasis and blindness > lid surgery
Vitamin A deficiency (xerophthalmia)|k @p d3-6|Night blindness and dry eyes;malnourished|Bitot spots|Clinical diagnosis|Vitamin A 200,000 IU PO on days 1, 2 and 14 (over 1 year)|Keratomalacia > corneal melt > urgent treatment
Retinoblastoma screening finding|k @p d2-4|Squint and white pupil in a photograph|Leukocoria|Examination under anaesthesia: retinal tumour|Specialist oncology|Spread > imaging
Giant cell arteritis with visual loss|o F @i d3-6|Sudden loss of vision with headache and jaw pain|Pale swollen disc|ESR: 105 mm/h|Methylprednisolone 1 g IV daily for 3 days|Other eye loss > continue high-dose steroids

# ENT — ear, nose and throat
@age a
@los 1-3
@nurse Airway observation (stridor, drooling, voice change);Bleeding observation;Pain and swallowing assessment;Hydration
@teach Do not blow the nose hard after surgery;Return for bleeding, difficulty breathing or swallowing
@pri Secure the airway and control bleeding
@rx Paracetamol 1 g PO 6-hourly
Posterior epistaxis|o M @w d2-4|Heavy nosebleed not stopping;on warfarin and high BP|Blood pouring down the throat|INR: 4.1;Haemoglobin: 102 g/L|Sit forward, pinch the soft part of the nose 15 minutes;Posterior packing;Tranexamic acid;Reverse anticoagulation if indicated|Hypovolaemia > BP falls > resuscitation, sphenopalatine ligation
Anterior epistaxis in a child|c @p d0-1|Recurrent nosebleeds from picking|Little area vessels|Clinical diagnosis|First aid pressure;Antiseptic nasal cream;Cautery if recurrent|Persistent bleeding > clotting screen
Peritonsillar abscess (quinsy)|y @w d1-3|Severe one-sided sore throat and cannot open the mouth|Trismus;Uvula pushed away|Clinical diagnosis|Needle aspiration or incision;Benzylpenicillin 1.2 g IV 6-hourly with metronidazole;IV dexamethasone|Airway obstruction > stridor > airway team
Post-tonsillectomy haemorrhage|c @p d1-3|Spitting fresh blood 6 days after tonsillectomy|Clot on the tonsil bed|Haemoglobin: check|Sit up;Hydrogen peroxide gargle;IV antibiotics;Return to theatre if heavy|Aspiration of blood > airway > theatre
Acute epiglottitis in an adult|a @i d3-6|Severe sore throat, muffled voice and drooling|Stridor;Tripod position|Nasendoscopy (in a safe setting): swollen epiglottis|Keep upright, do not lie flat;Ceftriaxone 2 g IV;Dexamethasone;Airway team on standby|Airway obstruction > intubation or surgical airway
Ludwig angina|a @i d5-10|Swelling under the jaw and tongue raised;bad tooth|Woody floor of the mouth|CT neck: submandibular space infection|Secure the airway;IV antibiotics;Surgical drainage|Airway compromise > awake fibreoptic intubation
Deep neck space abscess|a @w d5-10|Neck swelling and fever|Tender neck mass|CT: parapharyngeal abscess|Drainage;IV antibiotics|Mediastinitis > chest pain > CT
Acute otitis externa (severe)|a @e d0-1|Painful itchy ear;swims a lot|Swollen ear canal|Clinical diagnosis|Aural toilet;Ciprofloxacin with dexamethasone ear drops;Ear wick if swollen|Necrotising otitis externa in diabetics > granulation tissue > CT
Necrotising otitis externa|o M @w d14-42|Severe ear pain at night;diabetic|Granulation tissue in the canal|CT: skull base erosion;Swab: Pseudomonas|Ciprofloxacin IV then oral for 6 weeks;Glucose control|Cranial nerve palsy > facial weakness > specialist review
Acute mastoiditis in an adult|a @w d5-10|Ear pain and swelling behind the ear|Mastoid tenderness|CT: coalescent mastoiditis|IV antibiotics;Mastoidectomy if abscess|Intracranial abscess > headache > imaging
Cholesteatoma|m @w d2-4|Smelly discharging ear and hearing loss|Attic retraction with keratin|CT: erosion of ossicles|Surgical removal|Facial nerve palsy > urgent surgery
Sudden sensorineural hearing loss|m @e d1-3|Woke deaf in one ear|Weber lateralises to the good ear|Audiogram: 50 dB sensorineural loss;MRI: exclude schwannoma|Prednisolone 1 mg/kg PO daily within 2 weeks|Permanent loss > hearing aid
Benign paroxysmal positional vertigo|o F @e d0-1|Brief spinning when turning over in bed|Positive Dix–Hallpike test|Clinical diagnosis|Epley manoeuvre|Falls > advice
Vestibular neuritis|m @w d1-3|Severe constant vertigo and vomiting for 2 days after a cold|Horizontal nystagmus;Normal hearing|HINTS: peripheral pattern|Prochlorperazine short-term;Early vestibular rehabilitation|Missed stroke > central signs > MRI
Ménière disease|m @w d1-2|Attacks of vertigo with ringing and fullness in one ear|Low-frequency hearing loss|Audiogram: low-frequency loss|Betahistine;Salt restriction|Progressive hearing loss > review
Otosclerosis|y F @w d0-1|Gradual hearing loss worse in pregnancy|Normal eardrum|Audiogram: conductive loss with Carhart notch|Hearing aid or stapedotomy|Surgery complications > vertigo
Foreign body in the ear (insect)|a @e d0-1|Buzzing in the ear|Insect in canal|Clinical diagnosis|Drown with olive oil then remove|Canal injury > bleeding
Foreign body in the nose (button battery)|k @p d0-1|Child pushed a battery up the nose|Unilateral discharge|Clinical diagnosis|Urgent removal|Septal perforation > damage
Nasal fracture with septal haematoma|y M @e d0-1|Punched in the nose|Boggy septal swelling|Clinical diagnosis|Urgent drainage of the haematoma|Septal abscess and collapse > saddle nose
Acute bacterial sinusitis with frontal complication|a @w d5-10|Forehead swelling and headache after sinusitis|Pott puffy tumour|CT: frontal osteomyelitis with subperiosteal abscess|IV antibiotics;Surgical drainage|Intracranial abscess > neuro signs > urgent surgery
Chronic rhinosinusitis with nasal polyps|m @w d1-2|Blocked nose and loss of smell|Bilateral polyps|CT sinuses: opacification|Mometasone nasal spray;Endoscopic sinus surgery|Asthma worsening > review
Invasive fungal sinusitis|m @i d14-28|Facial numbness and black nasal tissue;neutropenic|Black necrotic turbinate|Biopsy: invasive fungal hyphae|Amphotericin B IV;Urgent debridement|Orbital and cerebral spread > emergency
Laryngeal cancer|o M @w d5-10|Hoarse voice for 2 months;smoker|Neck node|Laryngoscopy and biopsy: squamous cell carcinoma|Radiotherapy or laryngectomy by stage|Airway obstruction > stridor > tracheostomy
Nasopharyngeal carcinoma|m M @w d5-10|Blocked ear and nosebleeds;Southern Chinese heritage|Neck lymph node|Biopsy: undifferentiated carcinoma;EBV DNA: raised|Chemoradiotherapy|Cranial nerve palsies > double vision
Oral cavity cancer (tongue)|o M @w d5-10|Non-healing tongue ulcer;smoker and drinker|Indurated ulcer|Biopsy: squamous cell carcinoma|Surgical resection with neck dissection|Airway or bleeding after surgery > review
Salivary gland stone|m @w d0-1|Swelling under the jaw at mealtimes|Palpable stone in the floor of mouth|Ultrasound: submandibular stone|Sialagogues;Stone removal|Sialadenitis > infection > antibiotics
Acute suppurative parotitis|e @w d3-6|Painful swollen cheek in a dehydrated patient|Pus from Stensen duct|Ultrasound: parotid swelling|IV fluids;Flucloxacillin IV;Mouth care|Abscess > drainage
Pleomorphic adenoma of the parotid|m F @w d2-4|Slow-growing lump in front of the ear|Firm mobile mass|FNA: pleomorphic adenoma|Superficial parotidectomy|Facial nerve injury > weakness after surgery
Tracheostomy blockage|m @i d5-10|Sudden breathlessness with a tracheostomy|No airflow through the tube|Clinical (capnography absent)|Remove the inner tube;Suction;Change the tube;Follow the emergency tracheostomy algorithm|Respiratory arrest > emergency oxygenation via face and stoma
Laryngeal oedema after extubation|a @i d1-3|Stridor after extubation|Inspiratory stridor|Clinical|Nebulised adrenaline 1 mg in 5 mL;Dexamethasone IV|Reintubation > airway team
Vocal cord palsy after thyroid surgery|m F @w d1-3|Hoarse weak voice after surgery|Breathy voice|Laryngoscopy: left cord palsy|Speech therapy;Observe for recovery|Bilateral palsy > stridor > airway
Tinnitus with hearing loss|o @w d0-1|Constant ringing in both ears|Normal ears|Audiogram: bilateral high-frequency loss|Hearing aids;Sound therapy|Distress > psychological support
Ear wax impaction|o @e d0-1|Blocked muffled ear|Wax filling the canal|Clinical diagnosis|Olive oil drops then irrigation or microsuction|Otitis externa after irrigation > review
Perichondritis of the ear|y @w d2-4|Hot swollen ear after a cartilage piercing|Red swollen pinna|Swab: Pseudomonas|Ciprofloxacin;Remove the piercing|Cauliflower ear > deformity
Auricular haematoma|y M @e d0-1|Swollen ear after a rugby tackle|Fluctuant swelling|Clinical diagnosis|Drain and apply pressure dressing|Cauliflower ear > reaccumulation

# Oral and dental conditions
@age a
@los 0-2
@nurse Mouth care and oral hygiene;Pain assessment;Swallowing and hydration;Airway watch in facial swelling
@teach Brush twice daily with fluoride toothpaste;See a dentist regularly;Return for swelling spreading to the neck or eye
@pri Relieve dental pain, drain infection and protect the airway
@rx Paracetamol 1 g PO 6-hourly;Ibuprofen 400 mg PO 8-hourly with food
Dental abscess with facial swelling|a @w d1-3|Painful swollen face from a bad molar|Fluctuant swelling;Trismus|OPG: periapical radiolucency|Drainage and extraction;Amoxicillin 500 mg PO three times daily with metronidazole|Ludwig angina > floor of mouth swelling > airway
Irreversible pulpitis|y @e d0-1|Throbbing toothache waking her at night|Deep caries|Clinical;X-ray: deep caries near pulp|Root canal treatment or extraction|Abscess > swelling
Dry socket (alveolar osteitis)|y @e d0-1|Severe pain 3 days after a tooth extraction|Empty socket|Clinical diagnosis|Irrigate and dress the socket|Infection > review
Pericoronitis|y @e d0-1|Painful gum over a partly erupted wisdom tooth|Swollen operculum|Clinical diagnosis|Irrigation;Metronidazole if systemic|Spreading infection > admission
Acute necrotising ulcerative gingivitis|y @w d0-1|Painful bleeding gums and bad breath;stressed smoker|Punched-out papillae|Clinical diagnosis|Metronidazole 400 mg PO three times daily;Chlorhexidine mouthwash|Noma in malnutrition > tissue loss > urgent care
Noma (cancrum oris)|k @p d14-28|Rapidly destroying sore on the cheek;malnourished child|Gangrene of the cheek|Clinical diagnosis|Nutrition;Penicillin with metronidazole;Reconstruction later|Death or disfigurement > urgent care
Avulsed permanent tooth|c @e d0-1|Tooth knocked out playing|Empty socket|Clinical diagnosis|Hold by the crown, rinse briefly and replant within 60 minutes or store in milk|Ankylosis > follow-up
Mandible fracture|y M @w d3-6|Punched on the jaw;teeth do not meet|Malocclusion;Numb lip|OPG: bilateral mandible fracture|Surgical fixation;Soft diet;Chlorhexidine mouthwash|Airway compromise with bilateral fractures > airway
Zygomatic fracture|y M @w d2-4|Flattened cheek after an assault|Numb cheek|CT: tripod fracture|Surgical elevation if displaced|Orbital involvement > double vision > review
Le Fort facial fracture|y M @i d5-10|Facial injury in a crash, mobile upper jaw|Mobile maxilla|CT: Le Fort II fracture|Secure the airway;Surgical fixation|CSF leak > clear nasal fluid > neurosurgery
Temporomandibular joint dislocation|y F @e d0-1|Jaw stuck open after yawning|Open locked jaw|Clinical diagnosis|Manual reduction|Recurrence > advice
Oral candidiasis (adult)|o @w d0-1|Sore white patches in the mouth;inhaled steroid user|Removable white plaques|Clinical diagnosis|Nystatin 1 mL PO four times daily;Rinse mouth after inhaler|Oesophageal candidiasis > painful swallow
Aphthous ulcers (major)|y @w d0-1|Large painful mouth ulcers that take weeks to heal|Deep ulcers|Exclude Behçet, coeliac and IBD|Topical steroids;Chlorhexidine|Non-healing ulcer > biopsy
Medication-related osteonecrosis of the jaw|o F @w d2-4|Exposed bone in the jaw;on zoledronic acid|Exposed necrotic bone|Clinical;X-ray|Chlorhexidine mouthwash;Specialist oral surgery|Infection > antibiotics
Oral leukoplakia|m M @w d0-1|White patch on the tongue that does not rub off|Non-removable plaque|Biopsy: dysplasia|Stop smoking;Excision|Cancer > monitoring
Teething fever confusion (dental eruption)|i @p d0-1|Irritable and drooling while teething|Erupting tooth|Clinical diagnosis — fever over 38 is not due to teething|Look for another cause of fever|Missed infection > review
Early childhood caries|k @p d0-1|Black front teeth;bottle at night|Decay of incisors|Clinical diagnosis|Dental treatment under anaesthetic;Stop night bottles|Dental abscess > swelling
`;
