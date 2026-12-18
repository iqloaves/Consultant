// Further injuries, wounds and burns (format in build.js).
export default `
# Trauma — further injuries
@sys msk
@age y
@los 1-5
@nurse Primary survey findings and repeated observations;Pain score and analgesia;Wound care and tetanus status;Neurovascular checks;Safeguarding and psychological support
@teach Wound care and signs of infection;When to return for review
@pri Find every injury, control bleeding and repair safely
@rx Paracetamol 1 g PO 6-hourly;Morphine 5 mg IV 4-hourly PRN
Traumatic oesophageal perforation|y M @i d10-21|Gunshot wound to the neck with chest pain|Surgical emphysema|Contrast swallow: leak|Nil by mouth;Surgical repair|Mediastinitis > urgent
Penetrating neck injury (zone II)|y M @i d3-7|Stab wound to the neck|Expanding haematoma|CT angiography|Theatre exploration|Airway compromise > urgent
Scrotal degloving injury|y M @w d7-14|Scrotal skin torn off in machinery|Exposed testes|Clinical|Debridement;Skin grafting|Infection > review
Open fracture of the tibia|y M @w d7-14|Bone through the skin after motorbike crash|Open wound with bone|X-ray|IV antibiotics within 1 hour;Debridement;Fixation|Osteomyelitis > review
Nasoethmoidal fracture|y M @w d3-5|Flattened nasal bridge after assault|Telecanthus|CT face|Surgical fixation|CSF leak > review
Frontal sinus fracture|y M @w d3-5|Forehead dent after a fall|Depressed forehead|CT|Surgery if posterior wall involved|Mucocele > follow-up
Spinal cord injury without radiographic abnormality|c @p d7-14|Arm tingling after a fall with normal X-rays|Weakness|MRI: cord oedema|Immobilisation|Delayed deficit > MRI
Compartment syndrome of the foot|y M @w d3-7|Severe foot pain after calcaneal fracture|Tense swollen foot|Compartment pressure|Fasciotomy|Claw toes > review
Gluteal compartment syndrome|y M @i d5-10|Buttock pain after long lie from overdose|Tense buttock|CK: 40000;Pressure|Fasciotomy|Sciatic nerve injury > review
Major burn (40% body surface area)|y M @i d28-56|Burns from a house fire|Deep partial and full-thickness burns|Lund and Browder chart|Fluid resuscitation by formula;Burns centre|Burn shock and sepsis > monitor
Perineal burn|y @w d7-14|Scald to perineum and buttocks|Partial-thickness burn|Clinical|Dressings;Catheter;Stool management|Infection > review
Friction burn from road rash|y M @w d3-5|Skin scraped off after motorbike fall|Deep abrasions with grit|Clinical|Scrub under anaesthesia|Tattooing > early cleaning
Bitumen (tar) burn|y M @w d3-5|Hot tar on forearm at work|Adherent tar|Clinical|Cool;Remove with paraffin-based ointment|Deep burn > review
Cement burn|y M @w d3-5|Kneeling in wet cement all day|Deep alkali burns on knees|Clinical|Irrigation;Dressings|Full-thickness loss > graft
White phosphorus burn|y M @i d7-14|Burning particles in skin after explosion|Smoking wounds|Clinical|Keep wet;Remove particles|Hypocalcaemia > monitor
Radiation skin injury|m @w d5-10|Skin breakdown after fluoroscopy-guided procedure|Ulcer on back|Dose history|Wound care;Plastic surgery|Necrosis > review
Taser (conducted energy device) injury|y M @w d0-1|Barbs in chest after police restraint|Puncture wounds|ECG;CK|Remove barbs;Assess for agitation causes|Arrhythmia > monitor
Non-fatal strangulation|y F @w d1-2|Hands around neck during domestic assault|Petechiae;Voice change|CT angiography of the neck|Safeguarding;Observation|Delayed carotid dissection > imaging
Ring avulsion (degloving) injury of the finger|y M @w d1-3|Ring caught on a fence when jumping|Degloved finger|X-ray|Microsurgical repair or amputation|Finger loss > review
Fishhook injury|m M @w d0-1|Fishhook embedded in thumb|Embedded hook|Clinical|Advance-and-cut or string removal|Infection > review
Traumatic arthrotomy of the knee|y M @w d2-4|Laceration over knee with fluid leaking|Wound communicating with joint|Saline load test;CT: intra-articular air|Washout;IV antibiotics|Septic arthritis > urgent
Scalp laceration with bleeding|m @w d0-1|Heavy bleeding scalp wound after fall|Gaping wound|Clinical|Haemostasis;Closure|Infection > review
Lip laceration through the vermilion border|c @p d0-1|Split lip after a fall|Vermilion breach|Clinical|Align vermilion first;Suture|Step deformity > careful repair
Ear laceration with exposed cartilage|y M @w d0-1|Ear torn in a fight|Exposed cartilage|Clinical|Repair;Pressure dressing|Haematoma > review
Eyelid laceration involving the canaliculus|y M @w d1-3|Dog bite to the inner eyelid|Medial lid laceration|Probe the canaliculus|Repair with stent within 48 hours|Watering eye > review
Tongue laceration|k @p d0-1|Bit tongue in a fall|Gaping laceration|Clinical|Suture if large|Bleeding > review
Facial nerve injury from facial laceration|y M @w d1-3|Cannot close eye after a cheek laceration|Facial weakness|Clinical|Primary nerve repair|Permanent palsy > early repair
Parotid duct injury|y M @w d1-3|Cheek laceration with clear fluid leak|Saliva in wound|Cannulate duct|Duct repair over stent|Sialocele > review
Spaghetti wrist (multiple volar wrist lacerations)|y @w d2-4|Hand through a glass window|Numb fingers;Weak grip|Clinical|Exploration and repair|Stiffness > hand therapy
Brachial artery injury|y M @w d3-5|Cold hand after elbow dislocation|Absent radial pulse|CT angiography|Vascular repair|Ischaemia > urgent
Femoral artery injury|y M @i d5-7|Stab to the groin with pulsatile bleeding|Haemorrhage|CT angiography|Direct pressure;Repair|Exsanguination > urgent
Traumatic arteriovenous fistula|y M @w d3-5|Thrill and swelling weeks after a stab wound|Machinery murmur|Duplex|Surgical or endovascular repair|Heart failure > review
Trauma in pregnancy|w F @m d1-3|Car crash at 30 weeks|Abdominal tenderness|Ultrasound;CTG;Kleihauer|Left lateral tilt;Anti-D if Rh negative|Placental abruption > CTG monitoring
Head injury on anticoagulation in an older adult|e @w d1-2|Fell and hit head;takes apixaban|Small scalp bruise|CT head within 8 hours|Observe;Reversal if bleed|Delayed bleed > neuro observations
`;
