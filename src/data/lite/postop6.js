// Further post-operative care plans: heart, chest, children's surgery, gut and trauma (format in build.js).
export default `
# Heart and chest surgery — post-operative
@sys cardio
@age m
@los 4-8
@nurse Cardiac monitoring;Chest drain and wound care;Fluid balance;Early mobilisation;Pain assessment
@teach Wound care and activity limits;Signs of infection or heart rhythm problems
@pri Monitor rhythm, bleeding and perfusion and mobilise early
@rx Paracetamol 1 g PO 6-hourly;Enoxaparin 40 mg SC daily
After Bentall procedure|m @w d6-10|Aortic root aneurysm with valve disease replaced with a valved conduit|Sternotomy;Mechanical valve click|Echocardiogram;INR|Warfarin with INR target;Blood pressure control|Coronary button problems > ECG and troponin ~ Bleeding > return to theatre|INR and chest drain checks|Lifelong warfarin with INR checks; dental care protects the valve
After aortic arch replacement|m @i d8-14|Arch aneurysm replaced under circulatory arrest|Sternotomy|CT;Neuro observations|Blood pressure control;Rehabilitation|Stroke > neuro review ~ Recurrent laryngeal nerve palsy > voice review|Neuro observations hourly at first|Report weakness or voice change
After David valve-sparing root replacement|y @w d5-8|Marfan aortic root dilatation with own valve kept|Sternotomy|Echocardiogram: competent valve|Beta-blocker or ARB;No lifelong warfarin|Valve regurgitation > follow-up echo|Blood pressure checks|Yearly imaging and blood pressure control protect the aorta
After minimally invasive mitral valve surgery|m @w d3-6|Mitral repair through a small right chest incision|Right chest wound;Drain|Echocardiogram;Chest X-ray|Early mobilisation;Anticoagulation as advised|Unilateral pulmonary oedema > oxygen and diuretic|Oxygen and drain checks|Faster recovery but the same valve care rules apply
After off-pump coronary bypass|m @w d5-7|Bypass grafts on a beating heart|Sternotomy;Leg wound|ECG;Troponin|Aspirin and statin;Cardiac rehabilitation|Graft occlusion > angiography ~ Atrial fibrillation > rate control|Continuous ECG|Cardiac rehabilitation and stopping smoking protect the grafts
After redo sternotomy|o @w d7-12|Second heart operation through old scar|Sternotomy|Haemoglobin;Clotting|Transfusion as needed;Physiotherapy|Bleeding > return to theatre ~ Sternal wound infection > debridement|Chest drain output hourly|Recovery can be slower after a repeat operation
After septal alcohol ablation|m @w d3-5|Hypertrophic cardiomyopathy septum reduced through a catheter|Groin site|ECG;Echocardiogram: reduced gradient|Temporary pacing wire;Telemetry|Complete heart block > permanent pacemaker|Continuous ECG for 48–72 hours|Heart block can be delayed so monitoring continues for days
After ventricular tachycardia ablation|m @w d1-3|Recurrent shocks from ventricular tachycardia|Groin sites|ECG;Device check|Antiarrhythmic review|Tamponade > echocardiogram ~ Stroke > neuro review|Rhythm and groin checks|Report shocks or chest pain
After pericardiocentesis|a @w d1-3|Pericardial effusion with tamponade drained|Drain site|Echocardiogram: effusion resolved;Fluid analysis|Drain care;Treat the cause|Reaccumulation > repeat echo ~ Ventricular puncture > surgical review|Drain output and blood pressure|Report breathlessness or dizziness
After balloon mitral valvotomy|y F @w d1-2|Rheumatic mitral stenosis opened with a balloon|Groin site|Echocardiogram: valve area and regurgitation|Penicillin prophylaxis;Anticoagulation if AF|Severe mitral regurgitation > surgery ~ Tamponade > echo|Groin and breathing checks|Keep taking penicillin to prevent rheumatic fever
After arterial switch operation|n @p d10-21|Newborn with transposition of the great arteries repaired|Sternotomy|Echocardiogram;ECG: ischaemia|Inotropes;Ventilation weaning|Coronary ischaemia > ECG and echo|Continuous ECG and perfusion|Most children lead normal lives; follow-up is lifelong
After Norwood procedure|n @p d21-42|Newborn with hypoplastic left heart|Sternotomy;Shunt murmur|Echocardiogram;Saturations target 75–85%|Home monitoring of weight and saturations|Shunt blockage > urgent review ~ Interstage death > home monitoring programme|Oxygen saturation and feeds|Daily weights and saturations at home; call early if worse
After Glenn shunt|i @p d5-10|Second stage of single ventricle palliation|Sternotomy;Facial puffiness|Echocardiogram;Saturations|Head-up positioning;Diuretics|Superior vena cava syndrome > review ~ Pleural effusion > drain|Saturation and head swelling checks|Saturations stay in the 80s; this is expected
After Blalock–Taussig shunt|n @p d7-14|Newborn with reduced lung blood flow given a shunt|Thoracotomy;Shunt murmur|Echocardiogram;Saturations|Aspirin;Fluids to avoid dehydration|Shunt thrombosis > urgent review|Listen for shunt murmur each shift|Dehydration can block the shunt; seek help early if unwell
After patent ductus arteriosus ligation|n @p d5-10|Preterm baby with a large duct tied off|Thoracotomy|Echocardiogram;Chest X-ray|Ventilation weaning|Recurrent laryngeal nerve palsy > feeding review ~ Chylothorax > diet|Breathing and feeding checks|Hoarse cry may mean nerve irritation
After pectus excavatum repair (Nuss)|t @w d3-5|Sunken chest corrected with a metal bar|Side wounds|Chest X-ray|Epidural or nerve block;Physiotherapy|Bar displacement > X-ray ~ Pneumothorax > drain|Pain and breathing checks|No contact sports while the bar is in; it is removed after 2–3 years
After lobectomy by thoracotomy|o @w d5-8|Lung cancer lobe removed through open incision|Thoracotomy;Chest drains|Chest X-ray;Histology|Epidural;Physiotherapy|Air leak > suction ~ Chest infection > antibiotics|Drain and breathing checks|Breathing exercises and walking speed recovery
After sleeve lobectomy|o @w d6-10|Central lung tumour removed with bronchial rejoin|Thoracotomy;Drains|Bronchoscopy;Chest X-ray|Physiotherapy;Humidified oxygen|Anastomotic leak > bronchoscopy|Air leak checks|Report coughing up blood or new breathlessness
After segmentectomy|o @w d3-5|Small lung cancer removed with lung-sparing surgery|Port sites;Drain|Chest X-ray;Histology|Physiotherapy|Air leak > suction|Drain checks|Lung-sparing surgery preserves breathing capacity
After video-assisted thoracoscopic bullectomy|y M @w d3-5|Recurrent pneumothorax from blebs|Port sites;Drains|Chest X-ray|Physiotherapy;Analgesia|Recurrence > review|Drain checks|Never dive with scuba equipment; stop smoking
After thoracic sympathectomy|y @w d1|Severe hand sweating|Small chest wounds|Chest X-ray|Analgesia|Compensatory sweating elsewhere > counselling ~ Horner syndrome > review|Breathing checks|Sweating elsewhere on the body is common afterwards
After pleurectomy|m @w d5-7|Recurrent pneumothorax or mesothelioma|Thoracotomy or ports|Chest X-ray|Physiotherapy;Analgesia|Air leak > suction|Drain checks|Expect chest discomfort for weeks
After tracheal stent insertion|o @w d1-3|Central airway obstruction from tumour|Stridor improved|Bronchoscopy|Saline nebulisers|Stent migration or mucus plugging > bronchoscopy|Breathing and stridor checks|Saline nebulisers keep the stent clear

# Children's surgery — post-operative
@sys gi
@age i
@los 3-10
@nurse Feeding and fluid balance;Pain assessment with age-appropriate scale;Wound care;Temperature control;Family-centred care
@teach Wound care at home;When to seek help: fever, vomiting, poor feeding
@pri Safe pain relief, hydration and early feeding
@rx Paracetamol 15 mg/kg PO 6-hourly
After oesophageal atresia repair|n @p d14-28|Newborn with oesophageal atresia and fistula repaired|Thoracotomy;Transanastomotic tube|Contrast study at day 5–7|Feeds via tube;Acid suppression|Anastomotic leak > chest drain ~ Stricture > dilatation|Suction of secretions and feeding tolerance|Stricture can cause feeding trouble later; tracheomalacia is common
After Ladd procedure for malrotation|n @p d5-10|Bilious vomiting from malrotation with volvulus|Laparotomy|Lactate;Contrast study|Gradual feeds;Antibiotics|Short bowel > nutrition support|Feeding tolerance|Green vomit in a baby is always urgent
After inguinal herniotomy in an infant|i @p d1|Infant inguinal hernia repaired|Groin wound|None|Paracetamol;Feed when awake|Apnoea in preterm > monitoring ~ Recurrence > review|Apnoea monitoring if born early|Preterm babies may need overnight monitoring
After ureteric reimplantation|c @p d2-4|Vesicoureteric reflux with infections|Catheter|Urine culture|Antibiotics;Catheter care|Bladder spasms > antispasmodic|Urine output checks|Bladder spasms are common for a few days
After craniosynostosis repair|i @p d3-5|Skull suture fusion corrected|Scalp wound;Facial swelling|Haemoglobin|Transfusion as needed;Head elevation|Bleeding > transfusion|Haemoglobin and eye swelling checks|Eyes may swell shut for a few days
After myelomeningocele closure|n @p d10-21|Newborn spina bifida closed|Back wound|Head ultrasound|Prone positioning;Head circumference checks|Hydrocephalus > shunt ~ Wound leak > review|Daily head circumference|Bladder and bowel care will be needed
After selective dorsal rhizotomy|c @p d5-10|Spastic cerebral palsy|Back wound|None|Intensive physiotherapy|Sensory change > monitoring|Pain and sensation checks|Physiotherapy for months is essential
After hip adductor release in cerebral palsy|c @p d2-4|Hip subluxation in cerebral palsy|Groin wounds;Abduction brace|X-ray|Brace;Physiotherapy|Pressure sores > skin care|Skin checks under brace|Brace use keeps hips in joint
After multilevel orthopaedic surgery in cerebral palsy|c @p d5-10|Several leg operations in one sitting|Casts|X-ray|Pain control;Physiotherapy|Compartment syndrome > urgent review|Neurovascular checks|Rehabilitation lasts many months
After supracondylar fracture pinning|c @p d1|Displaced elbow fracture in a child|Above-elbow backslab|X-ray|Elevation;Analgesia|Compartment syndrome > fasciotomy ~ Nerve injury > review|Hourly hand circulation and nerve checks|Report pain on finger movement
After forearm fracture manipulation and plaster|c @p d1|Displaced forearm fracture reduced|Plaster|X-ray: position|Elevation;Analgesia|Tight plaster > split cast|Finger colour checks|Keep the arm raised and fingers moving
After femoral fracture in a spica cast|k @p d2-4|Toddler with femoral shaft fracture|Hip spica|X-ray|Cast care;Car seat review|Pressure sores > skin checks|Cast edges and skin checks|Keep the cast dry and check skin daily
After open hip reduction for dysplasia|i @p d3-5|Hip dysplasia not reduced by bracing|Spica cast|X-ray or MRI|Spica care|Avascular necrosis > follow-up|Cast checks|Long-term follow-up checks hip growth
After scoliosis growing rods|c @w d3-5|Early-onset scoliosis|Back wound|X-ray|Physiotherapy;Lengthening plan|Rod breakage > review|Neuro checks of the legs|Regular lengthening procedures are planned

# Gut and liver surgery — post-operative
@sys gi
@age a
@los 3-8
@nurse Wound and drain care;Fluid balance;Bowel function;Pain and nausea control;VTE prevention
@teach Wound care and activity;Signs of leak or infection
@pri Watch for leak, bleeding and infection and restart diet safely
@rx Paracetamol 1 g PO 6-hourly;Enoxaparin 40 mg SC daily
After small bowel transplant|y @i d21-42|Intestinal failure treated with transplant|Stoma;Lines|Tacrolimus level;Stoma output|Immunosuppression;Nutrition support|Rejection > endoscopy and biopsy ~ Infection > antibiotics|Stoma output and colour checks|Lifelong immunosuppression and stoma care
After total pancreatectomy with islet autotransplant|a @w d10-14|Chronic painful pancreatitis|Laparotomy|Glucose;C-peptide|Insulin;Pancreatic enzyme replacement|Diabetes > insulin education|Glucose monitoring|Take enzymes with meals; insulin may be needed
After endoscopic ultrasound-guided cyst gastrostomy|m @w d2-4|Walled-off necrosis drained into stomach|Normal|CT;CRP|Antibiotics;Repeat CT|Bleeding > endoscopy ~ Stent migration > review|Pain and fever checks|Follow-up scans check drainage
After bile duct injury repair|m @w d7-14|Bile duct damaged at gallbladder surgery|Laparotomy;Drains|LFT|Antibiotics;Drain care|Stricture > long-term follow-up ~ Cholangitis > antibiotics|Jaundice and fever checks|Report yellow skin or fever for years afterwards
After right hepatectomy for living donation|y @w d6-10|Healthy donor giving part of liver|Laparotomy|LFT;INR|Analgesia;Mobilisation|Bile leak > drain ~ Liver insufficiency > monitoring|LFT and drain checks|Liver regrows within weeks
After adrenalectomy for Cushing syndrome|m @w d3-5|Cortisol-producing adrenal tumour removed|Port sites|Morning cortisol|Hydrocortisone replacement;Sick day rules|Adrenal crisis > IV hydrocortisone|Blood pressure and glucose checks|Steroid tablets needed until the other gland recovers; never stop suddenly
After neck exploration for bleeding|m @w d1-2|Neck haematoma after thyroid surgery|Neck wound|Haemoglobin|Airway monitoring|Airway obstruction > open wound and call for help|Neck swelling and breathing checks|Stitch cutters at the bedside until review
After thyroid surgery with recurrent laryngeal nerve palsy|m @w d2-4|Hoarse voice after thyroidectomy|Weak voice|Laryngoscopy: cord palsy|Speech therapy;Swallow assessment|Aspiration > modified diet|Swallow screening|Most palsies recover in months
After gastric bypass revision|m @w d3-5|Complications after previous bypass|Port sites|Contrast study|Liquid diet;Vitamins|Leak > CT|Heart rate and pain checks|Lifelong vitamins and follow-up
After duodenal switch|m @w d4-6|Severe obesity treated with malabsorptive surgery|Port sites|Vitamins;Albumin|Vitamins A,D,E,K;Protein intake|Protein malnutrition > dietitian|Diet and vitamin adherence|Lifelong vitamins and blood tests
After endoscopic sleeve gastroplasty|m @w d1|Obesity treated with stomach stitching|Normal|None|Liquid diet;Antiemetics|Bleeding > endoscopy|Nausea checks|Diet progression over weeks
After intragastric balloon insertion|m @w d1|Weight loss balloon|Normal|None|Antiemetics;Liquids|Balloon deflation and obstruction > review|Vomiting checks|Balloon removed by 6–12 months
After anti-reflux magnetic sphincter|m @w d1|Reflux treated with magnetic ring|Port sites|None|Frequent small meals|Dysphagia > dilatation|Swallow checks|Eat little and often to keep the ring moving
After sacral tumour resection|a @w d10-21|Chordoma of the sacrum|Large wound|Histology|Bladder and bowel care;Rehabilitation|Wound breakdown > flap|Wound and bladder checks|Bladder and bowel training may be needed
After anal cancer chemoradiotherapy|m @w d5-10|Anal squamous cancer treated|Perianal skin|FBC|Skin care;Analgesia|Neutropenic sepsis > antibiotics ~ Radiation skin breakdown > dressings|Skin and temperature checks|Use dilators as advised afterwards
After stapled haemorrhoidopexy|a @w d1|Prolapsing piles|Normal|None|Laxatives;Analgesia|Bleeding > review ~ Urinary retention > catheter|Voiding checks|Report heavy bleeding
After rubber band ligation of haemorrhoids|a @w d1|Bleeding piles banded|Normal|None|Laxatives|Delayed bleeding > review ~ Pelvic sepsis > urgent review|Pain checks|Severe pain with fever or retention is urgent
After rectal advancement flap|a @w d2-4|Complex anal fistula|Perianal wound|None|Stool softeners;Wound care|Flap failure > review|Wound checks|Avoid straining
After fistulotomy|a @w d1|Simple anal fistula|Perianal wound|None|Baths;Stool softeners|Incontinence > review|Wound checks|Wash after bowel opening
After percutaneous drainage of a liver abscess|m @w d5-10|Pyogenic liver abscess|Drain|Culture;CRP|IV antibiotics;Drain care|Drain blockage > flush|Drain output checks|Weeks of antibiotics are needed
After percutaneous drainage of a diverticular abscess|o @w d4-7|Diverticular abscess|Drain|CT|IV antibiotics;Drain care|Fistula > review|Drain checks|Colonoscopy later
After stoma reversal|m @w d4-7|Ileostomy or colostomy closed|Wound|Electrolytes|Diet;Bowel care|Anastomotic leak > CT ~ Frequent stools > loperamide|Bowel frequency checks|Bowel habit settles over months
After parastomal hernia repair|o @w d3-5|Hernia beside a stoma|Wound|None|Stoma care;Support belt|Recurrence > review|Stoma checks|Avoid heavy lifting
After component separation hernia repair|m @w d5-8|Large incisional hernia|Wound;Drains|None|Binder;Drain care|Wound breakdown > review|Wound checks|Wear the binder as advised
After open repair of a perforated diverticulum|o @w d7-10|Perforated diverticulitis with peritonitis|Laparotomy;Stoma|CRP;Lactate|IV antibiotics;Stoma care|Abscess > drainage|Stoma and fever checks|Stoma reversal may follow later

# Trauma surgery — post-operative
@sys msk
@age y
@los 5-14
@nurse Trauma observations;Pain control;Wound and drain care;Pressure care;Psychological support
@teach Rehabilitation goals;Report breathlessness, bleeding or fever
@pri Watch for bleeding, infection and missed injuries
@rx Paracetamol 1 g PO 6-hourly;Enoxaparin 40 mg SC daily
After laparostomy (open abdomen)|a @i d14-28|Abdomen left open after damage control surgery|Negative pressure dressing|Lactate;Bladder pressure|Planned re-look;Nutrition|Fistula > specialist care|Bladder pressure and dressing checks|Further operations are planned to close it
After damage control laparotomy|y @i d7-21|Major abdominal bleeding controlled|Packs;Open abdomen|Lactate;Clotting|Rewarming;Blood products|Coagulopathy > products ~ Abdominal compartment syndrome > decompression|Temperature and lactate checks|Staged surgery is expected
After repair of a diaphragmatic rupture|y @w d5-8|Blunt trauma with torn diaphragm|Laparotomy or thoracotomy|Chest X-ray|Physiotherapy|Pneumonia > antibiotics|Breathing checks|Report breathlessness
After rib fracture fixation|m @w d4-7|Flail chest fixed with plates|Chest wound;Drain|Chest X-ray|Physiotherapy;Analgesia|Pneumonia > antibiotics|Incentive spirometry|Deep breathing prevents pneumonia
After thoracotomy for penetrating chest trauma|y M @i d7-10|Stab wound with bleeding into chest|Thoracotomy;Drains|Chest X-ray;Haemoglobin|Drains;Analgesia|Empyema > drainage|Drain output checks|Report fever or breathlessness
After resuscitative thoracotomy|y M @i d10-21|Emergency chest opening for cardiac arrest from trauma|Clamshell wound|Lactate;CT|ICU;Rehabilitation|Infection > antibiotics ~ Neurological injury > assessment|Neuro observations|Psychological support for survivor and family
After pelvic packing for haemorrhage|a @i d5-10|Unstable pelvic fracture|Packs;External fixator|Haemoglobin|Planned pack removal|Rebleeding > angioembolisation|Haemoglobin checks|Further surgery planned
After angioembolisation for pelvic fracture|a @i d3-7|Pelvic bleeding controlled by radiology|Groin site|Haemoglobin|Bed rest;Fixation plan|Buttock ischaemia > review|Groin and buttock checks|Further surgery may follow
`;
