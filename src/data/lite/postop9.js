// Further procedure care plans: skin and plastics, vessels and lines, blood and endoscopy; rare heart, lung and gut conditions (format in build.js).
export default `
# Skin, plastic and burns procedures — after care
@sys skin
@age a
@los 1-5
@nurse Wound, graft and flap observation;Pain control;Pressure care;Infection watch;Scar management
@teach Wound and dressing care;Report spreading redness, fever or flap colour change
@pri Protect the graft or flap and prevent infection
@rx Paracetamol 1 g PO 6-hourly
After temporal artery biopsy|o @w d1|Suspected giant cell arteritis|Small temple wound|Histology|Continue steroids|Bleeding > pressure ~ Facial nerve injury > review|Wound checks|Keep taking steroids while waiting for results
After lymph node excision biopsy|a @w d1|Enlarged node for diagnosis|Wound|Histology|Analgesia|Seroma > aspiration|Wound checks|Results guide treatment
After split-skin graft harvest|a @w d2-4|Donor site for a graft|Donor dressing|None|Leave dressing intact;Analgesia|Donor site infection > antibiotics|Pain and dressing checks|The donor site often hurts more than the graft
After full-thickness skin graft|o @w d1-3|Skin cancer defect grafted|Tie-over dressing|Histology|Leave dressing 5–7 days|Graft loss > review|Dressing checks|Keep the area still and dry
After pedicled flap reconstruction|a @w d5-10|Defect covered with an attached flap|Flap|None|Avoid pressure on pedicle|Flap congestion > review|Hourly flap checks|Don't lie on the flap
After tissue expander insertion|a @w d1|Planned skin expansion|Expander port|None|Expansion schedule|Extrusion > review|Wound checks|Fill sessions are weekly
After lymphaticovenous anastomosis|m F @w d1-2|Arm lymphoedema|Small wounds|None|Compression|Infection > antibiotics|Limb checks|Keep up compression
After excision of a sebaceous cyst|a @w d1|Recurrent infected cyst|Wound|None|Wound care|Infection > antibiotics|Wound checks|Recurrence is rare after full removal
After hidradenitis excision|y @w d2-5|Severe recurrent armpit or groin abscesses|Open wound|Histology|Dressings;Biologic if advised|Wound infection > antibiotics|Wound checks|Stop smoking and manage weight
After pilonidal flap closure|y M @w d2-4|Recurrent pilonidal sinus|Flap wound|None|Avoid sitting on the wound|Wound breakdown > dressing|Wound checks|Keep the area hair-free
After burns debridement|a @i d7-21|Deep burn removed before grafting|Dressings|FBC;Albumin|Nutrition;Analgesia before dressings|Sepsis > antibiotics|Temperature and wound checks|High-protein diet helps healing
After hand burn reconstruction|a @w d5-10|Burned hand grafted|Splint|None|Splint;Hand therapy|Contracture > therapy|Finger checks|Hand therapy prevents stiffness
After face burn grafting|a @w d7-14|Facial burn grafted|Facial dressings|None|Pressure mask later|Eye exposure > lubricants|Eye and graft checks|Psychological support helps
After scar contracture release|a @w d2-4|Tight burn scar|Graft|None|Splinting;Pressure garment|Recurrence > therapy|Graft checks|Wear pressure garments
After laser for port-wine stain|c @w d1|Birthmark treated|Bruised skin|None|Cooling;Sun protection|Blistering > dressing|Skin checks|Several sessions are needed
After sclerotherapy for venous malformation|y @w d1-2|Painful venous malformation|Swelling|None|Compression|Skin necrosis > review|Swelling checks|Swelling peaks then settles

# Vessels, lines and blood treatments — after care
@sys heme
@age a
@los 1-3
@nurse Site and limb checks;Observations during and after the procedure;Bleeding watch;Line care;Patient education
@teach Line or site care at home;Report bleeding, swelling, fever or breathlessness
@pri Detect bleeding, clot, infection and reactions early
@rx Paracetamol 1 g PO 6-hourly
After endovenous laser ablation|m @w d1|Varicose veins treated|Leg bandage|None|Compression;Walking|DVT > duplex|Leg checks|Walk daily
After phlebectomy|m @w d1|Varicose branches removed|Small wounds|None|Compression|Bruising > review|Leg checks|Bruising is expected
After venous stenting|y @w d1-2|Iliac vein compression|Groin site|Duplex|Anticoagulation|Stent thrombosis > review|Leg swelling checks|Take anticoagulants as prescribed
After pulmonary embolectomy|m @i d5-10|Massive PE removed surgically|Sternotomy|Echocardiogram|Anticoagulation|Right heart failure > ICU|Oxygen and BP checks|Lifelong follow-up for pulmonary pressures
After mesenteric artery stenting|o @w d1-2|Chronic mesenteric ischaemia|Groin site|Duplex|Dual antiplatelet|Stent occlusion > review|Abdominal pain checks|Report pain after eating
After renal artery stenting|o @w d1|Renal artery stenosis|Groin site|Creatinine|Antiplatelet;BP review|Contrast nephropathy > fluids|BP and urine checks|BP medicines may change
After fistuloplasty|m @w d1|Narrowed dialysis fistula|Access site|Access flow|Check thrill|Fistula thrombosis > review|Thrill checks|Feel the buzz daily
After arteriovenous graft insertion|m @w d1-2|Dialysis access graft|Arm wound|None|Arm elevation|Graft infection > antibiotics|Thrill checks|No BP cuffs on that arm
After carotid body tumour excision|m @w d2-3|Neck paraganglioma removed|Neck wound|Histology;Genetic test|Analgesia|Cranial nerve palsy > review|Swallow and voice checks|Family genetic testing is offered
After vascular access port insertion|a @w d1|Long-term chemotherapy access|Chest wound|Chest X-ray|Heparin lock|Infection > antibiotics|Wound checks|Port is flushed monthly
After PICC line insertion|a @w d1|Long IV treatment|Arm site|Chest X-ray: tip|Line care|Thrombosis > duplex|Arm swelling checks|Keep the line dry
After central venous catheter insertion|a @i d1|Central access in a sick patient|Neck site|Chest X-ray|Line care bundle|Pneumothorax > drain ~ Line infection > removal|Site checks|Report fever or chest pain
After arterial line insertion|a @i d1|Continuous BP monitoring|Wrist site|None|Flush system|Limb ischaemia > removal|Hand colour checks|Report cold or pale fingers
After bone marrow harvest for donation|a @w d1|Healthy donor|Hip sites|Haemoglobin|Analgesia;Iron|Anaemia > iron|Pain checks|Recovery in days
After peripheral stem cell collection|a @w d1|Donor after growth factor|Line sites|Calcium|Calcium for tingling|Hypocalcaemia > calcium|Tingling checks|Bone aches from growth factor settle
After CAR T-cell infusion|a @w d14-28|Relapsed lymphoma treated with engineered T cells|Normal|CRP;Ferritin;ICE score|Tocilizumab ready|Cytokine release syndrome > tocilizumab ~ Neurotoxicity > steroids|Temperature and neuro checks|Stay near the hospital for 4 weeks; no driving for 8 weeks
After intrathecal chemotherapy|a @w d1|CNS prophylaxis|Back site|CSF cytology|Lie flat briefly|Headache > fluids|Neuro checks|Report severe headache or weakness
After plasma exchange|a @w d1|Plasma removed and replaced|Line site|Calcium;Fibrinogen|Calcium replacement|Hypocalcaemia > calcium ~ Allergic reaction > antihistamine|Observation during exchange|Tingling lips means low calcium
After red cell exchange|y @w d1|Sickle cell crisis treatment|Line site|HbS percentage|Fluids|Line problems > review|Observation|Exchange lowers the sickle percentage
After leucapheresis|a @w d1|Very high white count|Line site|White count|Hydration;Cytoreduction|Bleeding > platelets|Observation|Treatment of the leukaemia follows
After therapeutic venesection|m @w d1|Haemochromatosis or polycythaemia|Arm site|Haemoglobin;Ferritin|Fluids|Faintness > lie down|Observation|Eat and drink before sessions
After iron infusion|a @w d1|Iron deficiency anaemia|Normal|Phosphate if repeated|Observe 30 minutes|Hypersensitivity > stop infusion ~ Hypophosphataemia > replacement|Observations during infusion|Skin staining if leaked
After blood transfusion|a @w d1|Symptomatic anaemia|Normal|Haemoglobin|Observations per policy|Transfusion reaction > stop and check ~ Fluid overload > diuretic|Observations at start, 15 minutes and end|Report rash, breathlessness or fever

# Endoscopy and chest procedures — after care
@sys gi
@age a
@los 1-2
@nurse Observations after sedation;Swallow before oral intake;Pain and bleeding watch;Site care;Discharge advice
@teach No driving for 24 hours after sedation;Report pain, bleeding or fever
@pri Detect bleeding, perforation and sedation problems
@rx Paracetamol 1 g PO 6-hourly
After ERCP stent exchange|m @w d1|Blocked biliary stent|Normal|LFT|Antibiotics if cholangitis|Pancreatitis > fluids|Pain and temperature checks|Report fever or jaundice
After capsule endoscopy|a @w d1|Small bowel bleeding|Normal|None|Normal diet after 4 hours|Capsule retention > imaging|Check capsule passage|Avoid MRI until capsule has passed
After double-balloon enteroscopy|a @w d1|Small bowel lesion|Normal|None|Observation|Perforation > CT ~ Pancreatitis > review|Pain checks|Report severe pain
After flexible sigmoidoscopy|a @w d1|Rectal bleeding investigation|Normal|Histology|Normal diet|Perforation > CT|Pain checks|Some bloating is normal
After colonic stent insertion|o @w d1-3|Obstructing colon cancer|Abdomen settling|X-ray|Stool softeners|Perforation > surgery ~ Stent migration > review|Bowel checks|Soft stools help
After argon plasma coagulation|o @w d1|Bleeding vascular lesions|Normal|Haemoglobin|Iron|Rebleeding > repeat|Haemoglobin checks|Repeat sessions may be needed
After radiofrequency ablation for Barrett oesophagus|m M @w d1|Dysplastic Barrett treated|Chest discomfort|None|High-dose PPI;Liquids|Stricture > dilatation|Swallow checks|Keep taking PPI
After gastric balloon tamponade for varices|m @i d1-2|Uncontrolled variceal bleeding|Tube|Haemoglobin|Traction care;Definitive treatment within 24 hours|Oesophageal rupture > review ~ Aspiration > airway protection|Airway and traction checks|Scissors kept at the bedside
After nasojejunal tube insertion|a @w d1|Feeding past the stomach|Tube|X-ray: position|Feed regimen|Displacement > recheck|Tube position checks|Do not use if displaced
After percutaneous gastrostomy replacement|a @w d1|Blocked or worn tube changed|Stoma|pH or X-ray|Feed restart|Misplacement > stop feed|Site checks|Check position before every use
After pleural catheter insertion (indwelling)|o @w d1|Recurrent malignant effusion|Catheter|Chest X-ray|Drainage schedule|Infection > antibiotics|Site checks|District nurses help with drainage
After medical thoracoscopy|m @w d1-3|Pleural biopsy and talc|Drain|Chest X-ray|Analgesia|Fever > review|Drain checks|Fever after talc is common
After bronchial artery embolisation|m @w d1-2|Massive haemoptysis|Groin site|None|Analgesia|Spinal ischaemia > urgent review|Leg checks|Report leg weakness
After whole lung lavage|y @i d1-3|Pulmonary alveolar proteinosis|Normal|Chest X-ray|Oxygen|Hypoxia > ventilation|Oxygen checks|Repeat lavage may be needed
After cryobiopsy of the lung|m @w d1|Interstitial lung disease diagnosis|Normal|Chest X-ray|Observation|Pneumothorax > drain ~ Bleeding > bronchoscopy|Breathing checks|Report breathlessness
After tracheostomy tube change|a @w d1|Routine tube change|Stoma|None|Spare tubes at bedside|Misplacement > emergency airway|Breathing checks|Keep spare tubes and suction ready

# Rare heart, lung and gut conditions
@sys cardio
@age a
@los 3-7
@nurse Cardiac and respiratory observations;Fluid balance;Nutrition;Pain control;Education
@teach The condition and its warning signs;Medicines and follow-up
@pri Confirm the diagnosis and treat with specialist input
@rx Paracetamol 1 g PO 6-hourly
Cardiac fibroma|c @w d3-7|Child with arrhythmia and a heart mass|Murmur|Echocardiogram;Cardiac MRI|Resection if symptomatic|Ventricular arrhythmia > monitoring|ECG monitoring|Often stable; surgery if arrhythmias
Cardiac angiosarcoma|m @w d5-10|Pericardial effusion with a right atrial mass|Signs of tamponade|Cardiac MRI;Biopsy|Chemotherapy;Palliative care|Tamponade > pericardiocentesis|BP and breathing checks|Prognosis is poor; palliative support is offered
Sinus venosus defect|a @w d3-5|Breathlessness with right heart enlargement|Fixed split S2|Cardiac MRI: anomalous pulmonary veins|Surgical repair|Atrial fibrillation > rate control|ECG monitoring|Surgery is curative
Double-chambered right ventricle|a @w d3-5|Exertional breathlessness with a murmur|Systolic murmur|Echocardiogram;MRI|Surgical resection of muscle bands|Progression > surgery|Exercise tolerance|Often linked to a VSD
Pulmonary vein stenosis|a @w d5-10|Breathlessness after atrial fibrillation ablation|Crackles|CT: narrowed veins|Angioplasty and stenting|Restenosis > repeat|Oxygen checks|Report breathlessness or coughing blood
Pulmonary capillaritis|a @i d5-10|Coughing blood with falling haemoglobin|Hypoxia|CT: alveolar haemorrhage;ANCA|Steroids;Cyclophosphamide|Respiratory failure > ventilation|Oxygen checks|Rapid treatment saves life
Upper airway resistance syndrome|y F @w d1|Daytime fatigue without apnoeas|Narrow airway|Sleep study: arousals|CPAP;Oral appliance|Depression > review|Sleep checks|Treatment improves energy
Tracheo-oesophageal fistula (acquired)|o @w d7-14|Cough on swallowing after prolonged intubation or cancer|Coughing with feeds|CT;Bronchoscopy|Nil by mouth;Stenting|Aspiration pneumonia > antibiotics|Aspiration checks|Feeding via tube until repaired
Oesophageal web (Plummer–Vinson)|m F @w d2-3|Difficulty swallowing with iron deficiency|Koilonychia|Barium swallow;Ferritin|Iron replacement;Dilatation|Squamous cancer > surveillance|Swallow checks|Iron and dilatation help
Collagenous sprue|o @w d3-5|Severe diarrhoea not responding to gluten-free diet|Weight loss|Biopsy: subepithelial collagen|Budesonide;Nutrition|Malnutrition > dietitian|Weight checks|Steroid therapy helps
Autoimmune enteropathy|a @w d5-10|Severe diarrhoea with gut antibodies|Weight loss|Anti-enterocyte antibodies;Biopsy|Steroids;Immunosuppression|Dehydration > fluids|Fluid balance|Long-term immunosuppression may be needed
Cronkhite–Canada syndrome|o @w d5-10|Diarrhoea, hair loss and nail changes|Alopecia;Nail dystrophy|Endoscopy: polyposis|Steroids;Nutrition|Protein loss > albumin|Weight checks|Steroids often bring remission
Gardner syndrome|y @w d3-5|Bowel polyps with bone lumps and cysts|Osteomas;Epidermoid cysts|Colonoscopy;APC test|Colectomy plan|Desmoid tumour > review|Bowel checks|Family testing is advised
Turcot syndrome|t @w d3-5|Bowel polyps with a brain tumour|Neurological signs|MRI;Genetic test|Neurosurgery;Colonoscopy surveillance|Seizures > drugs|Neuro checks|Family screening is advised
`;
