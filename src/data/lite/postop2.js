// Further post-operative ward patients after specific operations (format in build.js).
export default `
# Surgery — post-operative general, colorectal and endocrine
@sys gi
@age m
@los 2-6
@nurse Post-operative observations to the early-warning schedule;Pain score and analgesia plan;Wound and drain care;Fluid balance and early oral intake;Early mobilisation and VTE prophylaxis
@teach Wound care and when stitches or clips come out;Signs of infection, leak or clot to report
@pri Safe recovery: pain control, early warning of bleeding, leak, infection and clot
@rx Paracetamol 1 g IV 6-hourly;Enoxaparin 40 mg SC daily
After laparoscopic appendicectomy|y @w d1-2|Keyhole removal of an inflamed appendix|Port sites clean|CRP: falling|Diet as tolerated;Mobilise|Pelvic abscess > fever day 5 > CT
After Hartmann procedure|o @w d7-10|End colostomy after perforated diverticulitis|Stoma healthy|Clinical|Stoma education;IV antibiotics|Stoma necrosis > dusky stoma > review
After reversal of Hartmann procedure|o @w d5-7|Colostomy closed and bowel rejoined|Wound clean|Clinical|Enhanced recovery|Anastomotic leak > tachycardia > CT
After ileostomy reversal|m @w d3-5|Loop ileostomy closed|Wound clean|Clinical|Diet as tolerated|Ileus > vomiting > NG tube
After laparoscopic left hemicolectomy|o @w d3-5|Bowel cancer resection|Port sites clean|Haemoglobin: 112|Enhanced recovery|Leak > fever > CT
After subtotal colectomy for colitis|y @w d7-10|Emergency colectomy for severe ulcerative colitis|Ileostomy|Clinical|Stoma teaching;Taper steroids|Adrenal insufficiency > steroid cover
After restorative proctocolectomy (ileal pouch)|y @w d7-10|Pouch surgery for ulcerative colitis|Defunctioning stoma|Clinical|Stoma care|Pouchitis later > review
After haemorrhoidectomy|m @w d1-2|Haemorrhoids removed|Perianal wounds|Clinical|Laxatives;Sitz baths;Metronidazole|Urinary retention > bladder scan
After fistula-in-ano surgery with seton|y M @w d0-1|Seton placed for anal fistula|Seton in place|Clinical|Wound care|Abscess recurrence > review
After pilonidal sinus excision|y M @w d1-2|Open wound at natal cleft|Packed wound|Clinical|Dressings;Hair removal|Non-healing > review
After open umbilical hernia repair|m @w d0-1|Day case hernia repair|Wound clean|Clinical|Mobilise;Avoid lifting|Seroma > reassure
After laparoscopic ventral hernia repair with mesh|m @w d1-3|Mesh repair of incisional hernia|Port sites clean|Clinical|Abdominal binder|Mesh infection > review
After splenectomy for trauma|y M @w d5-7|Spleen removed after car crash|Midline wound|Platelets: 700|Vaccines;Penicillin prophylaxis|Subphrenic abscess > CT
After laparoscopic adjustable gastric band|m F @w d1-2|Gastric band placed|Port sites clean|Clinical|Liquid diet stage|Slippage > vomiting > X-ray
After oesophageal stent insertion|o @w d1-3|Stent for malignant dysphagia|Normal|CXR: stent position|Soft diet;Fizzy drinks after meals|Stent blockage > review
After percutaneous endoscopic gastrostomy|o @w d1-2|Feeding tube placed|Site clean|Clinical|Tube care;Rotate after 2 weeks|Buried bumper > review
After ERCP with sphincterotomy|m F @w d1-2|Bile duct stones cleared|Normal|Lipase: normal|Observe;Diet|Pancreatitis > pain > lipase
After liver transplant|m @i d14-21|New liver for cirrhosis|Long wound;Drains|LFTs: improving|Tacrolimus;Steroids|Hepatic artery thrombosis > Doppler
After pancreas–kidney transplant|m @i d10-14|Combined transplant for type 1 diabetes|Wound|Glucose: normal|Immunosuppression|Graft thrombosis > Doppler
After laparoscopic splenectomy for ITP|y F @w d2-3|Spleen removed for low platelets|Port sites|Platelets: 250|Vaccines|Portal vein thrombosis > review
After retroperitoneoscopic adrenalectomy for Conn|m @w d1-2|Adrenal adenoma removed|Port sites|Potassium: normal|Stop spironolactone|Hyperkalaemia > review
After transsphenoidal pituitary surgery|m @w d3-5|Pituitary adenoma removed via nose|Nasal packs|Sodium and urine output|Hydrocortisone cover;No nose blowing|Diabetes insipidus > fluid balance
After wide local excision with sentinel node biopsy|m F @w d0-1|Breast-conserving cancer surgery|Wound clean|Clinical|Arm exercises|Seroma > aspiration
After axillary lymph node dissection|m F @w d1-2|Axillary clearance|Drain|Clinical|Arm exercises;Drain care|Lymphoedema > education
After diagnostic laparoscopy|y F @w d0-1|Keyhole look for pelvic pain|Port sites|Clinical|Analgesia|Shoulder tip pain > reassure
# Surgery — post-operative orthopaedic, spinal and neurosurgical
@sys msk
@age o
@los 2-6
@nurse Post-operative observations;Neurovascular limb checks;Pain score and analgesia plan;Early mobilisation with physiotherapy;VTE prophylaxis and pressure care
@teach Exercises and weight-bearing plan;Signs of infection or clot to report
@pri Safe recovery, early mobility and prevention of complications
@rx Paracetamol 1 g PO 6-hourly;Enoxaparin 40 mg SC daily
After hemiarthroplasty for hip fracture|e F @w d7-14|Hip fracture repair in an older woman|Wound clean|Haemoglobin: 92|Orthogeriatric review;Bone health|Delirium > review
After dynamic hip screw fixation|e F @w d5-10|Intertrochanteric fracture fixed|Wound clean|Clinical|Full weight-bearing|Cut-out > review
After intramedullary nailing of the femur|y M @w d3-5|Femoral shaft fracture nailed|Wound|Clinical|Weight-bearing as tolerated|Fat embolism > hypoxia
After ankle open reduction and internal fixation|y @w d1-3|Ankle fracture plated|Backslab|Clinical|Non-weight-bearing;Elevation|Wound breakdown > review
After distal radius plating|m F @w d0-1|Wrist fracture plated|Dressing|Clinical|Finger exercises|Tendon rupture > review
After shoulder arthroscopic rotator cuff repair|m @w d0-1|Cuff tendon repaired|Sling|Clinical|Sling 6 weeks|Stiffness > physiotherapy
After knee arthroscopy with meniscectomy|y M @w d0-1|Torn meniscus trimmed|Port sites|Clinical|Exercises|Effusion > review
After lumbar microdiscectomy|y @w d1-2|Disc removed for sciatica|Small wound|Clinical|Mobilise same day|Dural leak > headache
After lumbar decompression for spinal stenosis|o @w d2-3|Laminectomy|Wound|Clinical|Mobilise|Cauda equina from haematoma > urgent
After scoliosis correction surgery|t F @w d5-7|Spinal fusion for scoliosis|Long wound|Clinical|PCA;Mobilise|Neurological deficit > checks
After kyphoplasty for vertebral fracture|e F @w d1-2|Cement injected into fracture|Small wounds|Clinical|Bone protection|Cement leak > review
After above-knee amputation|o M @w d14-21|Amputation for unsalvageable limb|Stump|Clinical|Stump care;Rehabilitation|Phantom pain > review
After external fixator application|y M @w d5-10|Frame for open tibial fracture|Pin sites|Clinical|Pin site care|Pin site infection > swab
After fasciotomy for compartment syndrome|y M @w d5-10|Open fasciotomy wounds|Open wounds|CK|Dressing changes;Delayed closure|Infection > review
After tendon repair of the hand|y @w d0-1|Flexor tendon repaired|Splint|Clinical|Hand therapy protocol|Rupture > review
After craniotomy for meningioma|m F @w d3-5|Benign brain tumour removed|Head wound|CT: post-op|Dexamethasone;Seizure prophylaxis|Haematoma > drowsy > CT
After craniotomy for glioblastoma|m M @w d3-7|Brain tumour debulked|Head wound|MRI|Steroids;Oncology referral|Seizures > review
After burr holes for chronic subdural haematoma|e M @w d3-5|Subdural drained|Head drains|CT|Lie flat;Fluids|Recurrence > CT
After aneurysm coiling|m F @i d7-14|Subarachnoid bleed treated by coiling|Groin site|Transcranial Doppler|Nimodipine;Fluids|Vasospasm > new deficit
After deep brain stimulation|m M @w d2-3|Electrodes placed for Parkinson disease|Head wounds|CT|Medicine review|Infection > review
After spinal cord stimulator insertion|m @w d1-2|Stimulator for chronic pain|Wound|Clinical|Programming|Lead migration > review
# Surgery — post-operative cardiothoracic, head and neck and other
@sys cardio
@age o
@los 2-6
@nurse Post-operative observations;Pain score and analgesia plan;Wound, drain and line care;Fluid balance;Early mobilisation and VTE prophylaxis
@teach Wound care and activity plan;Signs of infection or clot to report
@pri Safe recovery: pain control, early warning of bleeding, infection and clot
@rx Paracetamol 1 g PO 6-hourly
After mitral valve replacement|o F @w d5-7|Mechanical mitral valve|Sternotomy|INR target|Warfarin;Chest physiotherapy|Valve thrombosis > review
After aortic root replacement|m M @w d5-7|Root replaced for aneurysm|Sternotomy|Echo|BP control|Bleeding > review
After surgical ablation (maze procedure)|m @w d5-7|Surgery for atrial fibrillation|Sternotomy|ECG|Anticoagulation|Pacemaker need > review
After left atrial appendage occlusion|o @w d1-2|Device to prevent stroke|Groin|Echo|Antiplatelet|Device embolisation > echo
After percutaneous mitral valve repair|o @w d1-3|Clip for mitral regurgitation|Groin|Echo|Heart failure medicines|Clip detachment > echo
After heart transplant|m M @i d14-21|New heart for heart failure|Sternotomy|Biopsy schedule|Immunosuppression|Rejection > biopsy
After left ventricular assist device implant|m M @i d14-28|Pump for advanced heart failure|Driveline|INR|Warfarin;Driveline care|Pump thrombosis > LDH
After pericardial window|m @w d2-4|Drainage of recurrent effusion|Drain|Echo|Drain care|Recurrence > echo
After oesophageal myotomy (POEM)|m @w d1-3|Endoscopic myotomy for achalasia|Normal|Contrast swallow|Liquid diet|Reflux > PPI
After lung volume reduction|o @w d5-7|Surgery for emphysema|Chest drains|CXR|Physiotherapy|Air leak > drain
After thymectomy|y F @w d3-5|Thymus removed for myasthenia|Sternotomy|Clinical|Continue pyridostigmine|Myasthenic crisis > monitor
After thyroid lobectomy for nodule|m F @w d0-1|Half thyroid removed|Neck wound|Clinical|Voice check|Haematoma > airway
After tracheal resection|m @i d7-10|Stenosis resected|Chin stitch|Bronchoscopy|Neck flexion|Anastomotic dehiscence > review
After free flap reconstruction of the mouth|m M @i d10-14|Oral cancer resection with free flap|Flap|Flap observations|Hourly flap checks|Flap failure > urgent return
After stapedectomy|m F @w d0-1|Surgery for otosclerosis|Ear packing|Hearing test|Avoid flying and nose blowing|Vertigo > review
After dacryocystorhinostomy|m F @w d0-1|Tear duct bypass|Nasal pack|Clinical|Nasal care|Bleeding > review
After strabismus surgery in a child|c @p d0-1|Squint correction|Red eye|Clinical|Eye drops|Infection > review
After orchidopexy|k M @p d0-1|Undescended testis brought down|Groin wound|Clinical|Analgesia|Testicular atrophy > follow-up
After hypospadias repair|k M @p d2-5|Urethra reconstructed|Catheter|Clinical|Catheter care|Fistula > review
After pyeloplasty|c @p d2-4|Kidney drainage repaired|Stent|Ultrasound|Stent removal later|Leak > review
After laparoscopic sacrocolpopexy|o F @w d1-3|Vault prolapse repaired|Port sites|Clinical|Avoid heavy lifting|Mesh exposure > review
After mid-urethral sling|m F @w d0-1|Surgery for stress incontinence|Vaginal wound|Bladder scan|Void trial|Retention > catheter
After myomectomy|y F @w d2-4|Fibroids removed|Wound|Haemoglobin|Advise on future birth|Bleeding > review
After uterine artery embolisation|m F @w d1-2|Fibroids embolised|Groin|Clinical|PCA|Post-embolisation syndrome > analgesia
After loop excision of the cervix|y F @w d0-1|Abnormal cervix treated|Normal|Histology|Avoid tampons|Bleeding > review
After evacuation of retained products|y F @w d0-1|Surgical management of miscarriage|Normal|Clinical|Anti-D if needed;Support|Infection > review
After caesarean section (elective)|w F @m d2-3|Planned caesarean birth|Wound|Haemoglobin|Thromboprophylaxis;Feeding support|Wound infection > review
After manual removal of placenta|w F @m d1-2|Retained placenta removed in theatre|Normal|Haemoglobin|Antibiotics|Endometritis > review
After third-degree perineal tear repair|w F @m d1-3|Anal sphincter repaired|Perineal wound|Clinical|Laxatives;Antibiotics;Physiotherapy|Incontinence > follow-up
`;
