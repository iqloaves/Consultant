// Further post-operative and post-procedure care plans: bones, brain, head and neck, skin, bedside procedures (format in build.js).
export default `
# Orthopaedic procedures — post-operative
@sys msk
@age a
@los 2-6
@nurse Neurovascular observations;Pain control;Early mobilisation with physiotherapy;Wound care;VTE prevention
@teach Weight-bearing instructions;Report increasing pain, numbness or wound ooze
@pri Check limb circulation and nerves, control pain and mobilise safely
@rx Paracetamol 1 g PO 6-hourly;Enoxaparin 40 mg SC daily
After triple arthrodesis|m @w d2-4|Rigid flatfoot deformity fused|Cast|X-ray: fusion position|Elevation;Non-weight-bearing|Non-union > CT and review|Toe circulation checks|No weight on the foot until the surgeon allows
After pelvic ring fixation|a @w d7-14|High-energy pelvic fracture|Wounds;Catheter|Haemoglobin;X-ray|Thromboprophylaxis;Physiotherapy|DVT > duplex ~ Bladder injury > urology|Leg neurovascular checks|Rehabilitation takes months
After tibial plateau fixation|a @w d3-5|Knee fracture plated|Knee wound|X-ray|Range-of-motion brace;Touch weight-bearing|Compartment syndrome > fasciotomy|Hourly compartment checks at first|Pain out of proportion must be reported
After proximal humerus fixation|o @w d2-4|Shoulder fracture plated|Sling|X-ray|Pendulum exercises|Avascular necrosis > review ~ Axillary nerve injury > EMG|Deltoid sensation check|Early gentle exercises prevent stiffness
After olecranon tension band wiring|a @w d1-2|Elbow fracture fixed with wires|Elbow wound|X-ray|Early movement|Prominent metalwork > later removal|Wound check|Wires may need removing later
After scaphoid screw fixation|y @w d1|Displaced scaphoid fracture|Small wrist wound|X-ray;CT at 6 weeks|Splint;Hand therapy|Non-union > bone graft|Hand circulation check|Avoid impact and smoking to help healing
After limb lengthening with a frame|t @w d5-10|Leg length difference|Ring fixator|X-ray: distraction gap|Pin site care;Daily distraction|Pin site infection > antibiotics ~ Joint contracture > physiotherapy|Pin sites daily|Clean pin sites daily; turn the struts as taught
After pinning of slipped upper femoral epiphysis|t @w d1-2|Hip pain with slipped epiphysis|Small hip wound|X-ray: screw position|Crutches|Avascular necrosis > review ~ Slip of the other hip > review|Hip pain checks|Report pain in the other hip early
After Ponseti casting and Achilles tenotomy|i @p d1|Clubfoot corrected|Long leg cast|Clinical|Foot abduction brace after casts|Relapse > recasting|Toe colour checks|The brace must be worn as advised or the foot relapses
After bone tumour resection with endoprosthesis|t @w d7-14|Osteosarcoma resected with metal replacement|Large wound|X-ray;Histology|Antibiotics;Rehabilitation;Chemotherapy|Prosthesis infection > washout|Wound checks and neutropenia watch|Report wound redness or fever
After digit replantation|a @w d7-10|Amputated finger reattached|Finger colour|Clinical: capillary refill|Warmth;Antiplatelet;No smoking|Venous congestion > leeches|Hourly finger colour checks|No smoking or caffeine; keep warm
After washout of an infected joint replacement|o @w d10-21|Infected knee replacement|Wound;Drains|Cultures;CRP|IV antibiotics;PICC line|Relapse > two-stage revision|Temperature and wound checks|Long antibiotic course is essential

# Neurosurgery and neurointervention — post-operative
@sys neuro
@age a
@los 3-8
@nurse Neurological observations with GCS and pupils;Wound and drain care;Seizure watch;Sodium and fluid balance;Early mobilisation
@teach Report headache, drowsiness or wound leak;Driving rules after brain surgery
@pri Detect neurological deterioration early with regular observations
@rx Paracetamol 1 g PO 6-hourly;Levetiracetam 500 mg PO 12-hourly
After clipping of a cerebral aneurysm|m @i d7-14|Ruptured aneurysm clipped|Craniotomy wound|CT;Sodium|Nimodipine;Euvolaemia|Vasospasm > imaging and treatment ~ Hyponatraemia > review|Hourly neuro observations|New confusion or weakness needs urgent review
After decompressive craniectomy|y @i d10-21|Severe brain swelling|Skull defect|CT;Sodium|Helmet when mobilising;Rehabilitation|Sinking flap syndrome > cranioplasty|Protect the skull defect|Wear the helmet until the bone is replaced
After cranioplasty|a @w d3-5|Skull defect repaired|Wound|CT|Antibiotics|Infection > removal ~ Seizures > antiseizure drugs|Neuro observations|Report wound redness
After awake craniotomy|a @w d2-4|Tumour near language area removed|Wound|MRI|Speech therapy|Speech deficit > therapy|Speech assessment|Speech often improves
After posterior fossa decompression for Chiari malformation|y @w d3-5|Headaches and syrinx|Neck wound|MRI|Analgesia|CSF leak > review|Wound checks|Avoid heavy straining
After microvascular decompression|m @w d3-5|Trigeminal neuralgia|Behind-ear wound|CT|Analgesia|Hearing loss > audiology|Facial and hearing check|Pain often goes immediately
After temporal lobectomy for epilepsy|y @w d4-7|Drug-resistant epilepsy|Wound|MRI;EEG|Continue antiseizure drugs|Visual field loss > review ~ Low mood > support|Seizure watch|Keep taking medicines until told otherwise
After vagus nerve stimulator insertion|y @w d1|Drug-resistant epilepsy|Neck and chest wounds|None|Device programming|Hoarse voice > adjust settings|Wound check|Swipe the magnet at seizure onset
After endoscopic third ventriculostomy|c @p d2-4|Obstructive hydrocephalus|Small scalp wound|MRI flow study|Monitor head symptoms|Failure > shunt|Neuro observations|Headache and vomiting suggest failure
After spinal cord tumour resection|a @w d5-10|Intradural tumour|Back wound|MRI|Rehabilitation;Bladder care|Weakness > rehabilitation ~ CSF leak > review|Limb power checks|Rehabilitation continues for months
After intrathecal baclofen pump insertion|y @w d2-4|Severe spasticity|Abdominal and back wounds|Pump check|Dose titration|Baclofen withdrawal > urgent refill|Watch for fever and agitation|Never miss a refill appointment
After lumbar drain insertion|a @w d2-5|CSF leak or after aortic surgery|Drain|CSF sample|Drain care at set height|Over-drainage > clamp ~ Meningitis > culture|Drain height and output hourly|Keep the drain at the set level
After mechanical thrombectomy for stroke|o @i d3-7|Large vessel occlusion treated|Groin site|CT at 24 hours|Blood pressure control;Antiplatelet after CT|Haemorrhagic transformation > CT ~ Groin bleed > pressure|Neuro and groin checks|Rehabilitation starts early

# Ear, nose, throat, eye and face — post-operative
@sys neuro
@age a
@los 1-3
@nurse Airway and bleeding watch;Pain control;Nausea control;Wound and pack care;Discharge teaching
@teach Avoid nose blowing and straining as advised;Report bleeding or fever
@pri Protect the airway and watch for bleeding
@rx Paracetamol 1 g PO 6-hourly
After adenoidectomy|k @p d1|Snoring and glue ear|Normal|None|Analgesia|Bleeding > ENT review|Bleeding checks|Keep away from sick contacts for a week
After grommet insertion|k @p d1|Glue ear with hearing loss|Normal|Hearing test later|Water precautions if advised|Discharge from ear > drops|Ear checks|Discharge can be treated with drops
After tympanoplasty|a @w d1|Perforated eardrum repaired|Ear pack|Hearing test later|Keep ear dry;No nose blowing|Graft failure > review|Ear pack check|Keep the ear dry until reviewed
After microlaryngoscopy|a @w d1|Vocal cord lesion biopsied|Hoarse voice|Histology|Voice rest|Airway swelling > steroids|Breathing and voice checks|Voice rest helps healing
After uvulopalatopharyngoplasty|m @w d2|Snoring and sleep apnoea|Sore throat|Oximetry|Analgesia;Soft diet|Bleeding > ENT review ~ Airway swelling > monitoring|Overnight oximetry|Expect severe sore throat for a week
After endoscopic nasal polypectomy|a @w d1|Nasal polyps|Packs|Histology|Saline rinses;Steroid spray|Bleeding > packing|Bleeding checks|Keep using steroid spray to prevent regrowth
After glaucoma drainage tube surgery|o @w d1|Uncontrolled glaucoma|Eye shield|Eye pressure|Steroid and antibiotic drops|Low pressure > review|Eye pressure check|Use the drops exactly as prescribed
After enucleation of the eye|o @w d1-2|Blind painful eye or tumour|Eye pad|Histology|Analgesia;Artificial eye later|Infection > antibiotics|Socket check|An artificial eye is fitted later
After orbital decompression|m @w d1-2|Thyroid eye disease|Eye swelling|Vision check|Steroids;Cold compresses|Double vision > review|Vision checks|Report sudden vision loss
After ptosis repair|o @w d1|Droopy eyelid|Lid swelling|None|Lubricants|Exposure keratitis > lubricants|Eye check|Use the lubricants at night
After mandible fracture fixation|y @w d1-3|Jaw fracture plated|Facial swelling|X-ray|Soft diet;Mouthwash|Infection > antibiotics|Airway and wound checks|Soft diet for 6 weeks
After zygomatic fracture fixation|y @w d1-2|Cheekbone fracture|Facial swelling|CT|No nose blowing|Orbital haematoma > urgent review|Vision checks|Avoid nose blowing for 2 weeks

# Plastic and skin surgery — post-operative
@sys skin
@age a
@los 1-5
@nurse Wound and flap observation;Pain control;Pressure care;Drain care;Infection watch
@teach Wound care and dressings;Report spreading redness or fever
@pri Monitor wound or flap viability and prevent infection
@rx Paracetamol 1 g PO 6-hourly
After liposuction|a @w d1|Cosmetic liposuction|Compression garment|Haemoglobin|Compression;Mobilise|Fat embolism > urgent review ~ DVT > duplex|Breathing checks|Report breathlessness straight away
After facelift|m @w d1|Cosmetic facelift|Facial swelling;Drains|None|Head elevation|Haematoma > urgent drainage|Face and neck checks|Report sudden swelling
After pressure ulcer flap closure|a @w d14-28|Sacral pressure ulcer closed with a flap|Flap|Wound swab|Pressure-relieving mattress;Strict positioning|Flap breakdown > review|Pressure relief and flap check|Avoid sitting on the flap until allowed
After escharotomy|a @i d7-21|Circumferential burn released|Open wounds|Compartment pressures|Dressings;Fluids|Bleeding > haemostasis|Limb circulation checks|Part of burn care
After Mohs micrographic surgery|o @w d1|Facial skin cancer removed|Wound or flap|Histology|Wound care|Bleeding > pressure|Wound check|Sun protection is vital
After keloid excision|y @w d1|Large keloid|Wound|Histology|Steroid injections;Pressure|Recurrence > radiotherapy|Wound check|Recurrence is common; follow-up injections help

# Transplant, biopsy and bedside procedures — post-procedure
@sys heme
@age a
@los 1-3
@nurse Observations after the procedure;Site checks;Pain control;Bleeding watch;Patient education
@teach Activity limits after the procedure;Report bleeding, fever or breathlessness
@pri Watch for bleeding and procedure-specific complications
@rx Paracetamol 1 g PO 6-hourly
After islet cell transplant|m @w d3-7|Type 1 diabetes with severe hypoglycaemia|Liver puncture site|Glucose;C-peptide|Immunosuppression|Bleeding > imaging ~ Portal vein thrombosis > anticoagulation|Glucose monitoring|Take immunosuppressants daily
After allogeneic stem cell transplant|a @w d21-42|Blood cancer transplant|Central line|FBC;Cyclosporin level|Protective isolation;Immunosuppression|Graft-versus-host disease > steroids ~ Neutropenic sepsis > antibiotics|Daily skin, gut and liver checks|Handwashing and food safety are vital
After CT-guided lung biopsy|m @w d1|Lung nodule sampled|Puncture site|Chest X-ray: pneumothorax check|Lie on biopsy side|Pneumothorax > chest drain|Breathing checks|Report breathlessness
After renal biopsy|a @w d1|Unexplained kidney failure|Back puncture site|Haemoglobin;Urine|Bed rest|Bleeding > embolisation|Blood in urine checks|No heavy lifting for 2 weeks
After bone marrow biopsy|a @w d1|Blood count abnormality|Hip site|Histology|Pressure dressing|Bleeding > pressure|Site check|Keep the dressing dry for a day
After cardiac catheterisation via the femoral artery|o @w d1|Angiography for chest pain|Groin site|None|Bed rest|Groin haematoma > pressure ~ Pseudoaneurysm > ultrasound|Groin and foot pulse checks|No heavy lifting for a week
After lumbar puncture|a @w d1|Suspected meningitis or bleed|Back site|CSF results|Fluids|Post-dural puncture headache > blood patch|Headache checks|Report severe headache when upright
After pleural aspiration|a @w d1|Pleural effusion drained|Puncture site|Chest X-ray|Analgesia|Pneumothorax > drain|Breathing checks|Report breathlessness
After tunnelled dialysis catheter insertion|m @w d1|Kidney failure|Neck site|Chest X-ray: tip position|Line care|Infection > antibiotics|Line site checks|Keep the line dry and covered
After peritoneal dialysis catheter insertion|m @w d1-2|Kidney failure starting PD|Abdominal site|None|Flushes|Leak > delay dialysis ~ Peritonitis > antibiotics|Exit site checks|Keep the exit site clean
After endobronchial ultrasound biopsy|m @w d1|Lymph node staging|Sore throat|Histology|Nil by mouth until swallow returns|Bleeding > review|Swallow and breathing checks|Wait before eating
After implantable loop recorder insertion|a @w d1|Unexplained blackouts|Chest site|None|Wound care|Infection > review|Wound check|Press the activator after symptoms
After cardiac resynchronisation device insertion|o @w d1-2|Heart failure with broad QRS|Chest site|Chest X-ray;Device check|Arm restrictions|Pneumothorax > drain ~ Lead displacement > review|Wound and rhythm checks|Avoid raising the arm high for a few weeks
After electrical cardioversion|o @w d1|Atrial fibrillation restored to sinus|Normal|ECG|Anticoagulation for at least 4 weeks|Stroke > neuro review|ECG and recovery checks|Keep taking anticoagulant
After transoesophageal echocardiogram|o @w d1|Valve or clot assessment|Sore throat|None|Nil by mouth until throat sensation returns|Aspiration > review|Swallow check|Wait an hour before drinking

# Environmental, occupational and tropical
@sys infect
@age a
@los 2-6
@nurse Observations and early warning score;Hydration;Infection control;Pain control;Occupational and travel history
@teach Prevention at work or when travelling;Report worsening symptoms
@pri Identify the exposure, treat and protect others
@rx Paracetamol 1 g PO 6-hourly
Hot tub lung|m @w d3-5|Cough and breathlessness after using an indoor hot tub|Crackles|CT: centrilobular nodules;Culture: Mycobacterium avium complex|Stop exposure;Steroids if severe|Hypoxia > oxygen|Oxygen saturation checks|Avoid the hot tub; it is an allergic and infective reaction
Polymer fume fever|y @w d1|Fever after heating non-stick pans|Fever|Chest X-ray|Supportive|Pneumonitis > oxygen|Temperature checks|Avoid overheating non-stick cookware
Arterial gas embolism from diving|y @i d1-3|Collapse after rapid ascent while diving|Confusion;Hemiparesis|CT;ABG|100% oxygen;Hyperbaric oxygen|Stroke > hyperbaric therapy|Neuro observations|Never hold your breath while ascending
Chronic solvent encephalopathy|m @w d2-4|Painter with memory problems|Cognitive impairment|Neuropsychology tests|Stop exposure|Mood disorder > support|Cognitive checks|Use ventilation and masks at work
Cadmium poisoning|m @w d3-7|Welder with breathlessness after cutting cadmium-plated metal|Crackles|Urine cadmium;Chest X-ray|Supportive;Oxygen|Kidney injury > monitoring|Oxygen and renal checks|Protective equipment at work
Manganism|m M @w d2-4|Welder with parkinsonism|Rigidity;Gait problems|Blood manganese;MRI: pallidal signal|Stop exposure|Falls > physiotherapy|Falls checks|Exposure control prevents progression
Chromium ulceration|a @w d1-2|Chrome plater with painless holes in skin|Ulcers;Nasal septum ulcer|Clinical|Wound care;Stop exposure|Nasal septum perforation > ENT|Wound checks|Use gloves and masks at work
Phenol burn|a @w d2-4|Chemical burn from phenol|White painless skin|Urine colour;ECG|Polyethylene glycol wash|Arrhythmia > monitoring|ECG monitoring|Wash skin quickly in an emergency
Heat cramps|y @w d1|Painful cramps after heavy sweating|Muscle spasm|Sodium|Oral rehydration|Heat exhaustion > cooling|Hydration checks|Drink salt-containing fluids during heat work
Barotrauma of the middle ear|y @w d1|Ear pain after flying or diving|Haemotympanum|Clinical|Analgesia;Decongestants|Perforation > review|Ear check|Equalise pressure while descending
Hydrogen sulphide poisoning|a @i d2-4|Collapse in a sewer worker|Coma;Rotten egg smell|ABG: lactate|Remove from source;Oxygen|Pulmonary oedema > ventilation|Neuro and breathing checks|Never enter confined spaces without gas detectors
Phosgene inhalation|a @i d2-5|Delayed breathlessness after chemical exposure|Crackles|Chest X-ray: pulmonary oedema|Oxygen;Rest|ARDS > ventilation|Observe 24 hours|Symptoms can be delayed
Radiation-induced fibrosis of the neck|o @w d2-4|Stiff neck years after radiotherapy|Woody skin|Imaging|Physiotherapy;Pentoxifylline|Swallow problems > assessment|Swallow screening|Exercises help movement
Hydatid lung cyst|y @w d5-10|Cough producing salty fluid|Reduced breath sounds|CT: cyst;Echinococcus serology|Surgery;Albendazole|Rupture anaphylaxis > adrenaline|Allergy watch|Deworm dogs and wash hands
Opisthorchiasis|m @w d3-5|Upper abdominal pain after eating raw fish|Tender liver|Stool: eggs|Praziquantel|Cholangiocarcinoma > screening|Abdominal checks|Avoid raw freshwater fish
Balantidiasis|a @w d2-4|Bloody diarrhoea after contact with pigs|Abdominal tenderness|Stool: trophozoites|Doxycycline|Perforation > surgery|Fluid balance|Handwashing after animal contact
Mucocutaneous leishmaniasis|a @w d5-10|Destroyed nasal septum years after a skin sore|Nasal ulceration|Biopsy;PCR|Liposomal amphotericin|Airway compromise > ENT|Breathing checks|Treatment needed to stop destruction
Blackwater fever|y @i d5-10|Dark urine with severe falciparum malaria|Jaundice|Haemoglobin;Urine haemoglobin|IV artesunate;Dialysis|Kidney failure > dialysis|Urine output monitoring|Antimalarials and bite prevention
Mediterranean spotted fever|a @w d3-5|Fever and rash after tick bite in the Mediterranean|Black eschar;Rash|Serology|Doxycycline|Severe disease > review|Temperature checks|Check for ticks after outdoor activity
Brucella spondylitis|m @w d7-14|Back pain and fever after drinking unpasteurised milk|Spinal tenderness|MRI;Blood culture|Doxycycline and rifampicin|Abscess > drainage|Pain checks|Avoid unpasteurised milk
Bartonellosis (Oroya fever)|y @w d5-10|Fever and anaemia after sandfly bite in the Andes|Pallor|Blood smear;Haemoglobin|Ciprofloxacin;Transfusion|Salmonella superinfection > antibiotics|Observation of anaemia|Insect protection
Trench fever|a @w d3-5|Relapsing fever in a homeless person with lice|Shin pain|Blood culture|Doxycycline;Delousing|Endocarditis > echo|Temperature checks|Body lice treatment prevents spread
Pasteurella wound infection|a @w d2-4|Rapid spreading infection after cat bite|Swelling|Wound culture|Co-amoxiclav|Septic arthritis > washout|Wound checks|Seek care early after a bite
Endemic syphilis (bejel)|c @w d2-4|Mouth sores in a child in an arid region|Oral patches|Serology|Benzathine penicillin|Bone lesions > review|Skin checks|Treat household contacts
Hepatosplenic candidiasis|a @w d14-28|Fever after neutropenia recovery|Hepatomegaly|CT: target lesions|Fluconazole|Relapse > long course|Temperature checks|Treatment is long
Podoconiosis|a @w d3-7|Swollen feet in a barefoot farmer|Lymphoedema|Clinical|Foot hygiene;Compression|Cellulitis > antibiotics|Foot checks|Wearing shoes prevents it
Stonefish envenomation|a @w d1|Severe foot pain after stepping on a fish|Puncture wound|Clinical|Hot water immersion;Antivenom|Infection > antibiotics|Pain and wound checks|Wear shoes in shallow sea water
`;
