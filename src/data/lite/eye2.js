// Further ophthalmology (format in build.js).
export default `
# Ophthalmology — lids, surface and cornea
@sys skin
@age a
@los 0-2
@nurse Visual acuity each eye before treatment;Drop and ointment technique;Eye protection and hygiene;Pain and nausea control;Falls safety with reduced vision
@teach How to put drops in and how often;Return urgently for pain, worse vision or a red eye that is spreading
@pri Protect sight and treat the cause
@rx Chloramphenicol 1% eye ointment 1 application EYE 8-hourly for 7 days
Hordeolum (stye)|y @w d0-1|Painful lump on the eyelid margin|Tender pointing lump|Clinical|Warm compresses;Lid hygiene|Preseptal cellulitis > antibiotics
Ectropion|e @w d0-1|Watery sore eye with drooping lower lid|Everted lower lid|Clinical|Lubricants;Lid surgery|Exposure keratopathy > review
Involutional ptosis|e @w d0-1|Drooping eyelids blocking vision|Ptosis with good levator function|Visual fields: superior loss|Ptosis surgery|Corneal exposure after surgery > lubricate
Dermatochalasis|o @w d0-1|Heavy upper eyelid skin blocking vision|Excess skin|Visual fields|Blepharoplasty|None > routine
Xanthelasma|m F @w d0-1|Yellow plaques on eyelids|Plaques|Lipids: high|Treat lipids;Excision|Cardiovascular risk > assess
Pterygium|m M @w d0-1|Fleshy growth onto the cornea;outdoor worker|Triangular growth|Clinical|Lubricants;Excision with graft|Visual axis involvement > surgery
Pinguecula (inflamed)|y @w d0-1|Yellow bump on the white of the eye, now red|Inflamed nodule|Clinical|Lubricants|Recurrence > review
Vernal keratoconjunctivitis|c M @p d0-1|Very itchy eyes in spring with thick discharge|Giant papillae;Shield ulcer|Clinical|Mast-cell stabiliser;Ciclosporin drops|Corneal scarring > review
Atopic keratoconjunctivitis|y @w d0-1|Chronically itchy eyes with eczema|Lid thickening|Clinical|Antihistamine drops;Steroid short course|Keratoconus > review
Giant papillary conjunctivitis|y F @w d0-1|Itchy eyes with contact lens use|Upper lid papillae|Clinical|Stop lenses;Mast-cell stabiliser|Lens intolerance > glasses
Chlamydial conjunctivitis in an adult|y @w d0-1|Sticky eye for weeks not responding to drops|Follicles|Swab NAAT: chlamydia|Doxycycline;Sexual health referral|Partner infection > treat
Gonococcal conjunctivitis in an adult|y M @w d2-4|Hyperacute purulent conjunctivitis|Copious pus;Lid swelling|Gram stain: diplococci|Ceftriaxone IM;Irrigation|Corneal perforation > urgent
Recurrent corneal erosion|y F @w d0-1|Sharp eye pain on waking|Epithelial defect|Fluorescein|Lubricating ointment at night|Recurrence > laser
Fuchs endothelial dystrophy|o F @w d0-1|Blurred vision worse in the morning|Corneal guttata|Pachymetry: thick cornea|Hypertonic saline drops;Endothelial keratoplasty|Corneal decompensation > graft
Band keratopathy|o @w d0-1|Grey band across the cornea|Calcium band|Calcium: check|EDTA chelation|Pain > review
Corneal graft rejection|m @w d1-3|Red painful eye months after corneal transplant|Endothelial rejection line|Clinical|Intensive steroid drops|Graft failure > regraft
Superior limbic keratoconjunctivitis|m F @w d0-1|Burning eyes with thyroid disease|Upper bulbar redness|Clinical|Lubricants|Persistence > review
Filamentary keratitis|o @w d0-1|Gritty painful eyes|Corneal filaments|Fluorescein|Remove filaments;Acetylcysteine drops|Persistence > review
Canaliculitis|o F @w d0-1|Sticky eye and swollen tear duct|Pouting punctum|Culture: Actinomyces|Curettage;Antibiotics|Recurrence > review
Punctal stenosis|o @w d0-1|Watery eye|Tiny punctum|Clinical|Punctoplasty|Persistence > review
Lagophthalmos after facial palsy|m @w d1-2|Eye won't close after Bell palsy|Incomplete closure|Fluorescein: staining|Lubricants;Taping;Gold weight|Corneal ulcer > review
Thyroid eye disease (mild)|m F @w d0-1|Gritty bulging eyes with Graves|Lid retraction|Clinical activity score: 2|Lubricants;Selenium;Stop smoking|Optic neuropathy > urgent
# Ophthalmology — lens, glaucoma, retina and neuro-ophthalmology
@sys skin
@age o
@los 0-3
@nurse Visual acuity each eye;Pressure-lowering drop schedule;Posturing instructions after surgery;Falls safety;Diabetes and BP control
@teach Use drops exactly as prescribed even when the eye feels fine;Return urgently for flashes, floaters, a curtain or sudden vision loss
@pri Save vision: lower pressure, protect the macula and optic nerve
@rx Latanoprost 0.005% eye drops 1 drop EYE at night
Pseudoexfoliation glaucoma|e @w d0-1|High eye pressure found at optician|Flaky material on lens|Pressure: 32 mmHg;Field loss|Pressure-lowering drops;Laser or surgery|Lens dislocation at cataract surgery > plan
Pigment dispersion glaucoma|y M @w d0-1|Blurring after exercise;myopic|Krukenberg spindle|Gonioscopy: pigmented angle|Drops;Laser iridotomy|Pressure spikes > review
Neovascular glaucoma|o @w d1-3|Painful red eye with diabetes|Iris new vessels|Pressure: 50 mmHg|Anti-VEGF;Laser;Pressure control|Blind painful eye > review
Normal tension glaucoma|o F @w d0-1|Field loss with normal pressure|Cupped discs|Visual fields: loss;Pressure: 15 mmHg|Lower pressure further;Check BP at night|Progression > review
Ocular hypertension|m @w d0-1|High pressure without damage|Normal discs|Pressure: 26 mmHg;Fields: normal|Monitor or treat by risk|Glaucoma > surveillance
Malignant glaucoma|o F @w d1-3|Painful eye after glaucoma surgery|Flat anterior chamber|Pressure: high|Cycloplegic drops;Vitrectomy|Vision loss > urgent
Phacomorphic angle closure|e @w d1-2|Painful red eye with a dense cataract|Swollen lens|Pressure: 55 mmHg|Pressure-lowering then cataract surgery|Vision loss > urgent
Lens dislocation (Marfan)|t @w d0-1|Blurred vision in a tall teenager|Iridodonesis|Slit lamp: upward lens subluxation|Glasses;Lens surgery|Glaucoma > review
Posterior capsule opacification|o @w d0-1|Vision cloudy again after cataract surgery|Capsule haze|Clinical|YAG laser capsulotomy|Raised pressure > check
Central serous chorioretinopathy|y M @w d0-1|Distorted central vision after stress;on steroids|Serous macular detachment|OCT: subretinal fluid|Stop steroids;Observe|Chronic form > laser
Epiretinal membrane|o @w d0-1|Distorted vision|Macular wrinkling|OCT: membrane|Vitrectomy with peel|Progression > review
Stargardt disease|t @w d0-1|Gradual central vision loss in a teenager|Yellow flecks|Genetic: ABCA4|Low vision support;Avoid vitamin A supplements|Blindness > support
Retinal artery macroaneurysm|e F @w d0-1|Sudden blurring with high BP|Macroaneurysm with bleed|Fluorescein angiography|BP control;Laser if leaking|Vision loss > review
Sickle cell retinopathy|y @w d0-1|Floaters with HbSC disease|Sea-fan neovascularisation|Fluorescein angiography|Laser|Vitreous haemorrhage > review
Radiation retinopathy|m @w d0-1|Vision loss after eye plaque therapy|Cotton wool spots|OCT: macular oedema|Anti-VEGF|Vision loss > review
Coats disease|c M @p d1-3|White pupil in a boy|Leukocoria|Fundus: telangiectasia with exudates|Laser or cryotherapy|Retinal detachment > review
Myopic choroidal neovascularisation|y F @w d0-1|Sudden distortion in a highly short-sighted eye|Macular bleed|OCT: CNV|Anti-VEGF|Scarring > review
Retinoschisis|o @w d0-1|Field defect found on testing|Smooth dome|OCT: splitting|Observe|Detachment > review
Endogenous endophthalmitis|m @i d7-14|Painful red eye with Klebsiella liver abscess|Hypopyon|Vitreous tap: Klebsiella|Intravitreal antibiotics;IV antibiotics|Blindness > urgent
Birdshot chorioretinopathy|m @w d1-3|Floaters and night vision problems|Cream spots|HLA-A29: positive|Immunosuppression|Vision loss > review
Vogt–Koyanagi–Harada disease|y F @w d3-7|Bilateral blurred vision with headache and tinnitus|Exudative detachments|OCT: subretinal fluid;CSF: lymphocytes|High-dose steroids|Sunset glow fundus > review
Intermediate uveitis|y @w d0-1|Floaters in both eyes|Snowballs in vitreous|MRI brain: check for MS|Steroid injection or drops|Macular oedema > review
Leber hereditary optic neuropathy|y M @w d1-3|Painless loss of vision in one then the other eye|Disc swelling without leakage|Mitochondrial DNA: 11778|Idebenone;Avoid smoking and alcohol|Blindness > support
Toxic optic neuropathy (tobacco–alcohol)|m M @w d1-3|Gradual loss of colour vision|Central scotoma|B12 and folate: low|Stop alcohol and tobacco;Vitamins|Permanent loss > early treatment
Optic disc drusen|y @w d0-1|Swollen-looking discs at an eye test|Lumpy discs|Ultrasound: calcified drusen|Reassure;Monitor fields|Misdiagnosed papilloedema > avoid
Internuclear ophthalmoplegia|y F @w d1-3|Double vision on looking sideways|Failure of adduction with nystagmus|MRI: MLF lesion|Treat cause (MS or stroke)|Further relapse > neurology
Fourth nerve palsy|m M @w d0-1|Vertical double vision after head injury|Head tilt|Clinical|Prisms;Surgery|Persistence > review
Third nerve palsy (microvascular)|o M @w d1-3|Drooping eyelid and double vision;diabetic|Pupil-sparing palsy|MRI: normal|Control vascular risk|Pupil involvement > urgent scan
Adie tonic pupil|y F @w d0-1|One pupil larger than the other|Poorly reactive large pupil|Dilute pilocarpine: constricts|Reassure|None > reassure
Convergence insufficiency|t @w d0-1|Eye strain reading|Remote near point of convergence|Clinical|Orthoptic exercises|Persistence > review
Duane retraction syndrome|c @p d0-1|Cannot move one eye outwards|Globe retraction|Clinical|Observe;Surgery if head turn|Amblyopia > check
Congenital nystagmus|i @p d0-1|Wobbly eyes since birth|Horizontal nystagmus|ERG;MRI|Low vision support|Amblyopia > review
Orbital cavernous haemangioma|m F @w d1-3|Slowly bulging eye|Axial proptosis|MRI: well-defined orbital mass|Surgical excision|Optic compression > review
Orbital dermoid cyst|c @p d0-1|Lump at outer eyebrow|Smooth lump|Ultrasound|Excision|Rupture > inflammation
Lacrimal gland pleomorphic adenoma|m @w d1-3|Painless swelling of upper outer eyelid|S-shaped lid|CT: lacrimal fossa mass|Excision intact|Malignant change > review

Non-accidental injury retinal haemorrhages|i @p d3-7|Irritable infant with bleeding at the back of the eyes|Multilayered retinal haemorrhages|CT head: subdural|Safeguarding|Vision loss > review
Chronic progressive external ophthalmoplegia|m @w d1-3|Slowly drooping eyes without diplopia|Symmetric ptosis|Muscle biopsy: ragged red fibres|Ptosis props|Heart block > ECG
`;
