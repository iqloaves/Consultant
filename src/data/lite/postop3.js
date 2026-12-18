// Further post-operative and post-procedure ward patients (format in build.js).
export default `
# Post-operative — hepatobiliary, upper GI and endoscopic procedures
@sys gi
@age m
@los 1-5
@nurse Post-procedure observations to the early-warning schedule;Pain score and analgesia plan;Wound, drain and puncture-site care;Fluid balance and diet progression;VTE prophylaxis and mobilisation
@teach Wound or puncture-site care;Bleeding, fever or worsening pain to report
@pri Safe recovery with early warning of bleeding, leak and infection
@rx Paracetamol 1 g PO 6-hourly;Enoxaparin 40 mg SC daily
After open cholecystectomy|o F @w d3-5|Gallbladder removed through a right subcostal incision|Subcostal wound|Bilirubin|Analgesia;Chest physiotherapy|Bile leak > drain output
After laparoscopic common bile duct exploration|m F @w d2-4|Bile duct stones removed at surgery|T-tube or stent|LFTs|Drain care|Bile leak > review
After hepaticojejunostomy|m @w d7-10|Bile duct reconstruction after injury|Drains|LFTs|Drain care|Anastomotic stricture > cholangitis
After radiofrequency ablation of a liver tumour|o M @w d1-2|Liver tumour ablated through the skin|Puncture site|LFTs|Analgesia|Post-ablation syndrome > fever
After transarterial chemoembolisation (TACE)|o M @w d2-3|Liver cancer treated through the groin|Groin site|LFTs|Antiemetic;Analgesia|Post-embolisation syndrome > supportive
After TIPS insertion|m M @w d2-4|Shunt placed for refractory ascites|Neck puncture|Doppler shunt flow|Lactulose;Monitor confusion|Hepatic encephalopathy > review
After liver biopsy|m @w d0-1|Percutaneous liver biopsy|Biopsy site|Observations schedule|Lie on right side;Bed rest|Bleeding > tachycardia > ultrasound
After percutaneous transhepatic biliary drainage|o @w d2-4|External biliary drain placed for obstruction|Drain|Bilirubin falling|Drain care and flushing|Bile leak and sepsis > review
After endoscopic ultrasound-guided cyst drainage|m @w d1-3|Pancreatic collection drained into the stomach|Normal|CT|Antibiotics|Stent migration > review
After pancreatic necrosectomy|m M @i d14-28|Endoscopic removal of infected necrosis|Drains|CRP|Antibiotics;Nutrition|Bleeding > urgent
After small bowel resection for Crohn disease|y @w d5-7|Diseased segment removed|Midline wound|CRP|Enhanced recovery;Restart Crohn treatment|Short bowel > monitor output
After strictureplasty|y @w d3-5|Crohn stricture widened without resection|Wound|Clinical|Diet progression|Leak > review
After ileocaecal resection|y F @w d3-5|Terminal ileum and caecum removed|Port sites|Clinical|Enhanced recovery|Bile acid diarrhoea > review
After laparoscopic sigmoid colectomy|o @w d3-5|Sigmoid removed for recurrent diverticulitis|Port sites|Clinical|Enhanced recovery|Leak > CT
After transanal total mesorectal excision|o M @w d5-7|Low rectal cancer resected|Stoma|Clinical|Stoma teaching|Urethral injury > review
After pelvic exenteration|m @i d14-21|Extensive pelvic surgery for recurrent cancer|Two stomas|Haemoglobin|Intensive nursing;Stoma care|Sepsis > CT
After cytoreductive surgery with HIPEC|m F @i d10-14|Peritoneal cancer surgery with heated chemotherapy|Long wound|Bloods daily|Fluid balance;Nutrition|Leak and neutropenia > review
After laparotomy for perforated duodenal ulcer|o M @w d5-7|Omental patch repair|Midline wound|H. pylori test|IV PPI;Eradication|Leak > fever > CT
After gastrojejunostomy|o @w d3-5|Bypass for gastric outlet obstruction|Wound|Clinical|Diet progression|Delayed emptying > NG tube
After radiologically inserted gastrostomy|o @w d1-2|Feeding tube placed in radiology|Site|Clinical|Tube care;Start feeds slowly|Peritonitis > pain on feeding
After feeding jejunostomy|m @w d2-4|Jejunal tube placed during upper GI surgery|Tube site|Clinical|Flush regularly;Feed plan|Tube blockage > flush
After large hiatus hernia repair|o F @w d2-4|Paraoesophageal hernia repaired|Port sites|Contrast swallow|Soft diet|Dysphagia > review
After oesophageal dilatation|m @w d0-1|Stricture stretched at endoscopy|Normal|Clinical|Soft diet|Perforation > chest pain > CT
After endoscopic mucosal resection|o @w d0-1|Large colon polyp removed endoscopically|Normal|Clinical|Observe|Delayed bleeding > review
After endoscopic submucosal dissection|o @w d1-3|Early gastric cancer removed endoscopically|Normal|Clinical|PPI;Diet|Perforation > review
After variceal band ligation|m M @w d1-2|Oesophageal varices banded|Normal|Haemoglobin|Soft diet;PPI|Post-banding ulcer bleed > review
After large-volume paracentesis|m M @w d0-1|8 litres of ascites drained|Puncture site|Creatinine|Albumin replacement|Leak from site > stoma bag
# Post-operative — plastic, breast and soft-tissue surgery
@sys skin
@age m
@los 0-4
@nurse Flap or wound observations;Drain care and output;Pain score and analgesia;Positioning and pressure care;Body image support
@teach Wound and drain care;Signs of infection or flap problems to report
@pri Protect the wound or flap and support recovery
@rx Paracetamol 1 g PO 6-hourly
After abdominoplasty|m F @w d1-3|Excess abdominal skin removed|Long wound;Drains|Clinical|Flexed position;Binder|Seroma > aspiration
After breast reduction|y F @w d1-2|Breast reduction for back pain|Wounds|Clinical|Supportive bra|Nipple necrosis > review
After breast augmentation|y F @w d0-1|Cosmetic implants placed|Wounds|Clinical|Supportive bra|Haematoma > urgent return
After nipple-sparing mastectomy|y F @w d2-3|Risk-reducing mastectomy with implant|Wounds|Clinical|Drain care|Nipple necrosis > review
After DIEP flap breast reconstruction|m F @i d5-7|Abdominal tissue used to rebuild the breast|Flap|Hourly flap checks|Warmth;Fluids;No pressure on pedicle|Flap failure > urgent theatre
After latissimus dorsi flap reconstruction|m F @w d3-5|Back muscle used to rebuild the breast|Flap;Back wound|Flap checks|Drain care|Seroma > aspiration
After lymph node transfer for lymphoedema|m F @w d3-5|Lymph nodes transferred to the arm|Flap|Flap checks|Elevation;Compression later|Flap failure > review
After blepharoplasty|o F @w d0-1|Eyelid skin removed|Eyelid wounds|Visual acuity|Cold compresses|Retrobulbar haemorrhage > urgent
After rhinoplasty|y F @w d0-1|Nose reshaped|Splint|Clinical|Head up;No nose blowing|Septal haematoma > review
After otoplasty in a child|c @p d0-1|Prominent ears pinned back|Head bandage|Clinical|Keep bandage on|Haematoma > severe pain
After cleft alveolar bone graft|c @p d1-3|Bone graft from hip to gum cleft|Mouth and hip wounds|Clinical|Soft diet;Mouth care|Graft loss > review
After orthognathic jaw surgery|y @w d2-3|Jaws realigned|Swollen face|Clinical|Liquid diet;Elastics|Airway swelling > monitor
After orbital floor repair|y M @w d1-2|Blow-out fracture repaired|Eye observations|Visual acuity|Head up;No nose blowing|Retrobulbar bleed > urgent
After skin cancer excision with local flap|e @w d0-1|Facial skin cancer removed and flap closed|Flap|Clinical|Wound care|Flap necrosis > review
After wide local excision of melanoma|m @w d0-1|Wider margin taken after melanoma diagnosis|Wound|Histology|Wound care|Infection > review
After inguinal lymph node dissection|m @w d5-7|Groin nodes removed for melanoma|Drain|Clinical|Drain care;Leg elevation|Lymphocele and lymphoedema > review
After excision of a soft tissue sarcoma|m @w d3-5|Thigh sarcoma removed|Drain|Histology|Drain care|Wound breakdown after radiotherapy > review
After limb salvage surgery for bone sarcoma|t @w d7-14|Bone tumour replaced with endoprosthesis|Long wound|X-ray|Physiotherapy|Infection > review
After forequarter amputation|m @w d7-14|Whole arm and shoulder girdle removed for tumour|Large wound|Clinical|Pain team;Psychological support|Phantom pain > review
After hindquarter amputation|m @i d14-21|Leg and half pelvis removed for sarcoma|Large wound|Clinical|Pressure care;Rehabilitation|Wound breakdown > review
After digit amputation|m M @w d0-1|Finger amputated after crush injury|Stump|Clinical|Hand therapy|Neuroma > review
After hand replantation|y M @i d7-14|Hand reattached after injury|Replant|Hourly colour and temperature|Warmth;No smoking;Anticoagulation|Venous congestion > leeches
After toe-to-thumb transfer|y M @w d7-10|Great toe moved to replace lost thumb|Flap|Flap checks|Warmth;Hand therapy|Flap failure > urgent
# Post-operative — orthopaedic and spinal procedures
@sys msk
@age m
@los 1-5
@nurse Post-operative observations;Neurovascular limb checks;Pain score and analgesia plan;Early mobilisation with physiotherapy;VTE prophylaxis and pressure care
@teach Exercises and weight-bearing plan;Signs of infection or clot to report
@pri Safe recovery, early mobility and prevention of complications
@rx Paracetamol 1 g PO 6-hourly;Enoxaparin 40 mg SC daily
After elbow replacement|o F @w d2-3|Elbow replaced for rheumatoid arthritis|Wound|X-ray|Splint;Physiotherapy|Ulnar nerve injury > review
After arthroscopic shoulder stabilisation|y M @w d0-1|Labrum repaired after dislocations|Sling|Clinical|Sling 4 weeks|Stiffness > physiotherapy
After acromioclavicular joint reconstruction|y M @w d1-2|AC joint reconstructed after rugby injury|Sling|X-ray|Sling|Loss of reduction > review
After clavicle plating|y M @w d0-1|Displaced clavicle fracture plated|Wound|X-ray|Sling;Early movement|Plate irritation > removal later
After hip arthroscopy|y F @w d0-1|Labral repair and impingement surgery|Port sites|Clinical|Protected weight-bearing|Nerve palsy > review
After periacetabular osteotomy|y F @w d4-6|Hip socket reoriented for dysplasia|Wound|X-ray|Protected weight-bearing|Nerve injury > review
After high tibial osteotomy|m M @w d2-3|Knee realigned for arthritis|Wound|X-ray|Protected weight-bearing|Compartment syndrome > checks
After unicompartmental knee replacement|m @w d1-2|Half knee replacement|Wound|X-ray|Mobilise day 0|Bearing dislocation > review
After revision hip replacement|o @w d5-10|Failed hip replacement revised|Long wound|Haemoglobin|Hip precautions;Transfusion if needed|Dislocation and infection > review
After revision knee replacement|o @w d4-7|Loose knee replacement revised|Wound|Haemoglobin|Physiotherapy|Infection > review
After patellar stabilisation|t F @w d1-2|MPFL reconstruction for dislocating kneecap|Brace|Clinical|Brace;Physiotherapy|Stiffness > review
After meniscal repair|y M @w d0-1|Torn meniscus repaired|Brace|Clinical|Restricted flexion and weight-bearing|Re-tear > follow protocol
After ankle replacement|m @w d2-3|Ankle replaced for arthritis|Backslab|X-ray|Elevation;Non-weight-bearing|Wound breakdown > review
After ankle fusion|m @w d2-3|Ankle fused for arthritis|Cast|X-ray|Non-weight-bearing|Non-union > smoking cessation
After Achilles tendon repair|y M @w d0-1|Ruptured Achilles repaired|Equinus cast|Clinical|Boot protocol|Re-rupture > review
After hammer toe correction|m F @w d0-1|Toe straightened with wire|Wire|Clinical|Heel-weight-bearing shoe|Pin infection > review
After Charcot foot reconstruction|m @w d7-14|Collapsed Charcot foot reconstructed|Frame or cast|X-ray|Non-weight-bearing;Glucose control|Infection > review
After spinal decompression for metastatic cord compression|o @w d7-14|Emergency decompression and fixation|Long wound|MRI|Rehabilitation;Radiotherapy plan|Wound breakdown > review
After cervical laminoplasty|o M @w d3-5|Posterior surgery for cervical myelopathy|Neck wound|Clinical|Collar;Mobilise|C5 palsy > review
After thoracic discectomy|m @w d3-5|Thoracic disc removed|Wound;Chest drain|CXR|Chest drain care|Dural leak > review
After intrathecal drug pump insertion|m @w d2-3|Pump placed for spasticity or pain|Abdominal and back wounds|Clinical|Pump programming|CSF leak > headache
`;
