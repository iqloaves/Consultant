// Further dermatology, ENT and dental conditions (format in build.js).
export default `
# Dermatology — common and specific diagnoses
@sys skin
@age a
@los 0-2
@nurse Skin assessment and photographs;Topical treatment schedule;Itch, sleep and pain;Infection watch;Body image support
@teach How to apply treatments and for how long;When to come back
@pri Make the specific diagnosis and treat it
@rx White soft paraffin with liquid paraffin 500 g TOP apply 4 times daily
Seborrhoeic keratosis (irritated)|o @w d0-1|Itchy stuck-on warty lesion|Stuck-on plaque|Dermoscopy: milia-like cysts|Cryotherapy or curettage|Mistaken for melanoma > dermoscopy
Dermatofibroma|y F @w d0-1|Firm lump on leg after insect bite|Dimple sign|Clinical|Reassure|None > reassure
Pyogenic granuloma|y @w d0-1|Rapidly growing bleeding red lump on finger|Friable red nodule|Histology|Curettage and cautery|Recurrence > review
Cherry angiomas|m @w d0-1|Many small red spots|Red papules|Clinical|Reassure|None > reassure
Pilomatrixoma|c @p d0-1|Hard lump on cheek in a child|Stony nodule|Ultrasound|Excision|Recurrence > rare
Sebaceous hyperplasia|m M @w d0-1|Yellow bumps on the face|Umbilicated papules|Clinical|Reassure or cautery|Mistaken for BCC > dermoscopy
Milia|y @w d0-1|Tiny white bumps on cheeks|Milia|Clinical|Extraction|None > reassure
Lichen simplex chronicus|m @w d0-1|Itchy thick patch on neck|Lichenified plaque|Clinical|Potent steroid under occlusion|Itch–scratch cycle > behaviour
Nummular eczema|m M @w d0-1|Coin-shaped itchy patches|Discoid plaques|Clinical|Potent steroid;Emollients|Infection > review
Pompholyx|y @w d0-1|Itchy blisters on palms and soles|Deep vesicles|Clinical|Potent steroid;Potassium permanganate soaks|Infection > review
Asteatotic eczema|e @w d0-1|Cracked itchy shins in winter|Crazy-paving skin|Clinical|Emollients|Infection > review
Stasis dermatitis|o @w d0-1|Itchy rash on swollen lower legs|Pigmented eczema|Clinical|Compression;Steroid|Ulceration > review
Perioral dermatitis|y F @w d0-1|Bumps around the mouth after steroid cream|Papules sparing lip border|Clinical|Stop steroid;Topical metronidazole|Flare on stopping > reassure
Rhinophyma|o M @w d0-1|Enlarged bulbous nose|Thickened nose|Clinical|Surgical reshaping|Distress > support
Acne vulgaris (moderate)|t @w d0-1|Spots on face and back|Papules and pustules|Clinical|Topical retinoid with benzoyl peroxide;Oral doxycycline|Scarring > early treatment
Acne keloidalis nuchae|y M @w d0-1|Bumps on the back of the neck after close shaving|Keloidal papules|Clinical|Topical steroid;Avoid close shaving|Scarring > review
Pseudofolliculitis barbae|y M @w d0-1|Painful bumps after shaving|Papules in beard area|Clinical|Stop close shaving;Laser hair removal|Hyperpigmentation > review
Hot tub folliculitis|y @w d0-1|Itchy spots after a hot tub|Follicular pustules|Clinical|Self-limiting|Recurrence > clean tub
Furunculosis (recurrent boils)|y @w d1-2|Repeated boils|Fluctuant nodules|Swab: Staphylococcus aureus PVL|Drainage;Decolonisation|Spread to family > screen
Carbuncle|m M @w d2-4|Large painful lump with several heads;diabetic|Multiloculated abscess|Glucose: high|Incision and drainage;Flucloxacillin|Sepsis > review
Tinea pedis|y M @w d0-1|Itchy peeling between toes|Maceration|Scrapings: dermatophyte|Topical terbinafine|Cellulitis portal > treat
Tinea cruris|y M @w d0-1|Itchy rash in groin with clear edge|Annular plaque|Scrapings: dermatophyte|Topical terbinafine|Recurrence > dry area
Tinea incognito|y @w d0-1|Rash worse on steroid cream|Ill-defined scaly patch|Scrapings: dermatophyte|Stop steroid;Antifungal|Spread > review
Pityriasis rubra pilaris|m @w d3-7|Orange-red scaly skin with islands of sparing|Follicular papules|Biopsy|Retinoid|Erythroderma > review
Pityriasis lichenoides|y @w d0-1|Crops of scaly spots|Crusted papules|Biopsy|Phototherapy|Recurrence > review
Keratosis pilaris|t @w d0-1|Rough bumps on upper arms|Follicular papules|Clinical|Urea cream|None > reassure
Darier disease|y @w d1-3|Greasy warty papules worse in summer|Seborrhoeic papules|Biopsy;Genetic: ATP2A2|Retinoid|Infection > antiseptics
Hailey–Hailey disease|m @w d1-3|Painful cracked skin in folds|Erosions in flexures|Biopsy: acantholysis|Topical steroid|Infection > review
Pemphigus foliaceus|m @w d3-7|Crusted scaly erosions on scalp and chest|Superficial erosions|Biopsy;Desmoglein-1 antibodies|Prednisolone;Rituximab|Infection > review
Paraneoplastic pemphigus|m @w d7-14|Severe mouth ulcers with lymphoma|Painful stomatitis|Antibodies: plakin|Treat lymphoma;Immunosuppression|Bronchiolitis obliterans > review
Linear IgA disease|o @w d2-4|Blisters in a string of pearls after vancomycin|Annular blisters|Biopsy: linear IgA|Stop drug;Dapsone|Eye involvement > review
Mucous membrane pemphigoid|o F @w d3-7|Eye scarring and mouth ulcers|Symblepharon|Biopsy: linear IgG|Immunosuppression|Blindness > ophthalmology
Epidermolysis bullosa acquisita|m @w d3-7|Blisters on knuckles from minor trauma|Scarring blisters|Biopsy: anti-collagen VII|Immunosuppression|Scarring > review
Morbilliform drug eruption|a @w d1-2|Measles-like rash 9 days into an antibiotic|Widespread maculopapular rash|Eosinophils: mildly high;LFTs: normal|Stop drug;Steroid cream|DRESS > check bloods
Lichenoid drug eruption|o @w d0-1|Purple itchy rash on beta-blocker|Lichenoid papules|Biopsy|Stop drug|Persistent pigmentation > review
Phytophotodermatitis|y @w d0-1|Streaky blisters after making lime drinks in the sun|Linear blisters|Clinical|Cool compresses|Pigmentation > reassure
Solar urticaria|y F @w d0-1|Hives minutes after sun exposure|Wheals on exposed skin|Phototesting|Antihistamine;Sun protection|Anaphylaxis rarely > review
Dermographism|y @w d0-1|Lines of wheals where scratched|Linear wheals|Clinical|Antihistamine|None > reassure
Aquagenic pruritus|m @w d0-1|Intense itch after showering|Normal skin|Blood count: high haematocrit|Investigate for polycythaemia|Polycythaemia vera > test JAK2
Notalgia paraesthetica|m F @w d0-1|Itchy patch between shoulder blades|Pigmented patch|Clinical|Capsaicin cream|Persistence > review
Polymorphic eruption of pregnancy|w F @m d0-1|Itchy rash in stretch marks at 36 weeks|Urticarial papules in striae|Clinical|Emollients;Steroid cream|None > reassure
Atopic eruption of pregnancy|w F @m d0-1|Itchy eczema in second trimester|Eczematous papules|Clinical|Emollients;Steroid cream|None > reassure
Post-inflammatory hyperpigmentation|y F @w d0-1|Dark marks after acne|Hyperpigmented macules|Clinical|Sun protection;Azelaic acid|Distress > support
Giant congenital melanocytic naevus|n @p d1-3|Large dark hairy birthmark|Bathing-trunk naevus|MRI: neurocutaneous melanosis|Surveillance|Melanoma > review
Dysplastic naevus syndrome|y @w d0-1|Many atypical moles;family melanoma|Atypical naevi|Total body photography|Surveillance|Melanoma > review
Spitz naevus|c @p d0-1|Rapidly growing pink bump on cheek|Pink papule|Excision histology|Excision|Atypical Spitz > review
Naevus sebaceous|c @p d0-1|Yellow hairless plaque on scalp|Waxy plaque|Clinical|Consider excision|Tumours later > review
Glomus tumour|m F @w d0-1|Severe cold-triggered pain under a nail|Blue spot under nail|MRI: glomus|Excision|Recurrence > review
Lymphangioma circumscriptum|c @p d0-1|Frog-spawn blisters on the thigh|Clear vesicles|Ultrasound|Laser or excision|Infection > review
Purpura fulminans|c @i d14-28|Spreading dark patches with meningococcal sepsis|Necrotic purpura|Protein C: very low;DIC screen|Protein C concentrate;Sepsis care|Limb loss > surgery
Schamberg disease|m M @w d0-1|Cayenne-pepper spots on legs|Petechial patches|Clinical|Reassure|None > reassure
Pretibial myxoedema|m F @w d0-1|Thick orange-peel shins with Graves|Non-pitting plaques|TRAb: high|Potent steroid under occlusion|Elephantiasis > review
Eruptive xanthomas|m M @w d1-3|Crops of yellow bumps|Yellow papules|Triglycerides: 30|Treat triglycerides|Pancreatitis > review
Hypertrophic scar after burn|y @w d0-1|Raised red tight scar|Hypertrophic scar|Clinical|Pressure garments;Silicone|Contracture > surgery
Striae from topical steroids|t @w d0-1|Stretch marks in groin after steroid cream|Striae|Clinical|Stop steroid|Permanent > reassure
Chronic paronychia|m F @w d0-1|Swollen nail folds in a cleaner|Lost cuticles|Clinical|Keep dry;Topical steroid and antifungal|Nail dystrophy > review
Nail psoriasis|m @w d0-1|Pitted crumbling nails|Pitting;Onycholysis|Clinical|Topical or systemic therapy|Psoriatic arthritis > ask
Traction alopecia|y F @w d0-1|Hair loss at hairline from tight braids|Marginal loss|Clinical|Loosen hairstyles|Permanent > early change
Central centrifugal cicatricial alopecia|m F @w d0-1|Scarring hair loss at crown|Shiny scalp|Biopsy|Topical steroid;Doxycycline|Permanent loss > early treatment
Dissecting cellulitis of the scalp|y M @w d1-3|Boggy painful scalp nodules|Interconnected abscesses|Biopsy|Isotretinoin or biologic|Scarring alopecia > review
Primary hyperhidrosis|y @w d0-1|Dripping sweaty palms|Wet palms|Clinical|Aluminium chloride;Iontophoresis;Botulinum toxin|Social distress > support
Miliaria (heat rash)|i @p d0-1|Itchy pinpoint spots in hot weather|Tiny vesicles|Clinical|Cool clothing|Infection > review
Plantar warts|y @w d0-1|Painful lumps on the sole|Warts with black dots|Clinical|Salicylic acid;Cryotherapy|Spread > review
Herpes labialis (recurrent)|y @w d0-1|Cold sores every month|Vesicles on lip|Clinical|Aciclovir cream at prodrome|Eczema herpeticum > review
Milker's nodules|a @w d0-1|Lump on finger after milking cows|Nodule|Clinical|Reassure|None > reassure
# ENT and dental — further diagnoses
@sys skin
@age a
@los 0-2
@nurse Airway watch;Pain and hydration;Nasal, ear or mouth care;Hearing and communication support;Nutrition with soft diet
@teach How to care for the ear, nose or mouth at home;When to come back
@pri Protect airway and hearing; treat infection
@rx Paracetamol 1 g PO 6-hourly
Nasal vestibulitis|y @w d0-1|Sore crusty nostril|Red tender vestibule|Clinical|Topical antibiotic|Cavernous sinus spread > rare
Rhinitis medicamentosa|y @w d0-1|Blocked nose despite daily decongestant spray|Swollen turbinates|Clinical|Stop decongestant;Steroid spray|Relapse > review
Atrophic rhinitis|m @w d0-1|Foul crusting in a wide nasal cavity|Crusts|Clinical|Nasal douching|Persistence > review
Septal perforation|m @w d0-1|Whistling nose;cocaine use|Perforation|Bloods: ANCA negative|Stop cocaine;Button or repair|Collapse > review
CSF rhinorrhoea|m F @w d3-7|Clear salty drip from the nose|Clear drip|Beta-2 transferrin: positive|Endoscopic repair|Meningitis > vaccinate
Anosmia after viral infection|y @w d0-1|Lost sense of smell after a cold|Normal|Smell testing|Smell training|Safety (gas, food) > advice
Antrochoanal polyp|y @w d0-1|One-sided blocked nose|Single polyp|CT: maxillary origin|Endoscopic removal|Recurrence > review
Inverted papilloma|m M @w d1-2|One-sided nasal blockage and bleeding|Unilateral mass|Biopsy: inverted papilloma|Endoscopic resection|Malignant change > follow-up
Juvenile nasopharyngeal angiofibroma|t M @w d3-7|Recurrent heavy nosebleeds in a teenage boy|Nasopharyngeal mass|MRI: vascular mass (no biopsy)|Embolisation and resection|Massive bleed > review
Lemierre syndrome|t @i d14-28|Sore throat then neck swelling and coughing blood|Tender neck;Septic emboli|CT: internal jugular thrombosis;Cultures: Fusobacterium|IV antibiotics (penicillin with metronidazole)|Septic emboli > review
Parapharyngeal abscess|y @w d3-5|Neck swelling and trismus after sore throat|Medial tonsil displacement|CT: abscess|Drainage;IV antibiotics|Airway > review
Acute laryngitis|y @w d0-1|Lost voice after a cold|Hoarse|Clinical|Voice rest;Steam|Persistence > laryngoscopy
Spasmodic dysphonia|m F @w d0-1|Strangled broken voice|Voice breaks|Laryngoscopy|Botulinum toxin|Persistence > review
Muscle tension dysphonia|y F @w d0-1|Hoarse strained voice|Normal cords|Laryngoscopy|Voice therapy|Recurrence > review
Globus pharyngeus|m F @w d0-1|Lump in throat between meals|Normal|Nasendoscopy: normal|Reassure|Missed cancer > red flags
Ear canal furuncle|y @w d0-1|Very painful ear with swelling|Furuncle in canal|Clinical|Analgesia;Antibiotic|Spread > review
Otomycosis|y @w d0-1|Itchy blocked ear after drops|Fungal debris|Clinical|Aural toilet;Clotrimazole drops|Recurrence > keep dry
Traumatic eardrum perforation|y @w d0-1|Slapped on the ear|Perforated drum|Audiogram|Keep dry;Most heal|Persistent perforation > repair
Haemotympanum|y M @w d1-2|Blood behind drum after head injury|Purple drum|CT: temporal bone fracture|Observation|Hearing loss > audiology
Temporal bone fracture with facial palsy|y M @w d5-10|Head injury with facial weakness|Facial palsy;Battle sign|CT: transverse temporal bone fracture|Steroids;Decompression if complete|Permanent palsy > review
Vestibular migraine|y F @w d0-1|Episodes of vertigo with migraine|Normal|Clinical|Migraine prevention|Falls > advice
Persistent postural-perceptual dizziness|m F @w d0-1|Constant unsteadiness after vertigo attack|Normal|Clinical|Vestibular rehabilitation;SSRI|Avoidance > therapy
Bilateral vestibular failure after gentamicin|o @w d3-7|Unsteady in the dark with bouncing vision|Positive head impulse both sides|Caloric tests: absent|Vestibular rehabilitation|Falls > aids
Autoimmune inner ear disease|m @w d1-3|Rapid hearing loss in both ears|Normal drums|Audiogram: bilateral loss|Steroids|Deafness > implant
Petrous apicitis|c @p d7-14|Ear discharge, eye pain and double vision|Sixth nerve palsy|MRI: petrous apex inflammation|IV antibiotics;Surgery|Meningitis > review
Auditory neuropathy spectrum disorder|i @p d0-1|Failed newborn hearing screen;was jaundiced|Normal|OAE present, ABR absent|Hearing support|Speech delay > review
Peri-implantitis|m @w d0-1|Sore gum around a dental implant|Bleeding pocket|Dental X-ray: bone loss|Debridement|Implant loss > review
Dentine hypersensitivity|y @w d0-1|Sharp pain with cold drinks|Exposed dentine|Clinical|Desensitising toothpaste|None > reassure
Tooth erosion from reflux|y @w d0-1|Thin sensitive teeth|Erosion|Clinical|Treat reflux;Fluoride|Tooth loss > dental care
Bruxism with TMJ pain|y F @w d0-1|Jaw ache in the morning|Tender masseters|Clinical|Night splint|Tooth wear > dental care
Oral submucous fibrosis|m @w d0-1|Cannot open mouth fully;chews areca nut|Blanched fibrous bands|Biopsy|Stop areca nut;Physiotherapy|Oral cancer > surveillance
Herpetic gingivostomatitis|k @p d1-3|Fever with painful mouth ulcers, refusing to drink|Gingivitis with vesicles|Clinical|Fluids;Analgesia;Aciclovir if early|Dehydration > IV fluids
Dental caries with pulp exposure in a child|c @p d0-1|Toothache at night|Cavity|Dental X-ray|Pulpotomy or extraction|Abscess > review
`;
