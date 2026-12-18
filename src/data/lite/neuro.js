// Neurology and neurosurgery: distinct conditions (format in build.js).
export default `
# Neurology — stroke and vascular
@sys neuro
@age o
@los 4-10
@nurse Neurological observations and GCS;Swallow screen before anything by mouth;Positioning and pressure-area care;BP within the prescribed target;Early rehabilitation (physio, OT, speech)
@teach Take antiplatelet and statin every day;Know FAST and call an ambulance immediately;Stop smoking, control BP and diabetes
@pri Protect the brain: time-critical treatment, swallow safety and BP within target
Posterior circulation stroke|o @w|Sudden vertigo, vomiting and unsteadiness|Nystagmus;Ataxia;Dysarthria|MRI with diffusion: cerebellar infarct|Aspirin 300 mg PO daily for 2 weeks (after haemorrhage excluded);Thrombolysis or thrombectomy if within window|Cerebellar swelling with hydrocephalus > drowsy, vomiting > urgent CT, neurosurgery
Lacunar stroke|o @w d3-5|Weakness of the right face, arm and leg without speech problems|Pure motor hemiparesis|MRI: small deep infarct in the internal capsule|Aspirin 300 mg PO daily for 2 weeks then clopidogrel 75 mg daily;Atorvastatin 80 mg PO at night|Aspiration pneumonia > fever, crackles > antibiotics, swallow review
Transient ischaemic attack|o @w d1-2|Brief loss of speech that resolved in 20 minutes|Normal examination|MRI: no infarct;Carotid duplex: 40% stenosis|Aspirin 300 mg PO stat then clopidogrel;Atorvastatin 80 mg PO at night;Specialist review within 24 hours|Completed stroke > persistent deficit > stroke call
Intracerebral haemorrhage (hypertensive)|o M @i d10-21|Sudden headache and left-sided weakness|BP 210/110;Left hemiparesis|CT head: right basal ganglia haematoma|Lower systolic BP to 140 within an hour;Reverse anticoagulants;Neurosurgical review|Haematoma expansion > falling GCS > repeat CT
Cerebral amyloid angiopathy haemorrhage|e @w d7-14|Sudden confusion and visual loss|Hemianopia|CT: lobar haemorrhage;MRI: multiple cortical microbleeds|Avoid antithrombotics where possible;BP control|Recurrent haemorrhage > new deficit > CT head
Cerebral venous sinus thrombosis|y F @w d7-14|Worsening headache over days;on the combined pill|Papilloedema|MR venography: superior sagittal sinus thrombosis|Low molecular weight heparin then oral anticoagulation;Stop the pill|Seizures > fit > levetiracetam
Carotid artery dissection|y @w d5-10|Neck pain and drooping eyelid after a sports injury|Horner syndrome|CT angiography: internal carotid dissection|Antiplatelet therapy|Stroke > new weakness > stroke call
Vertebral artery dissection|y @w d5-10|Neck pain and vertigo after neck manipulation|Ataxia|CT angiography: vertebral artery dissection|Antiplatelet therapy|Posterior circulation stroke > vomiting, ataxia > imaging
Locked-in syndrome (basilar artery occlusion)|m @i d21-42|Suddenly unable to move or speak, eyes open|Quadriplegia with preserved vertical eye movements|CT angiography: basilar artery occlusion|Emergency thrombectomy;Communication by eye movement;Intensive care|Aspiration > pneumonia > airway protection
Malignant middle cerebral artery infarction|m @i d14-28|Large stroke with worsening drowsiness on day 2|Dense hemiplegia;Gaze deviation|CT: large MCA infarct with midline shift|Decompressive hemicraniectomy within 48 hours if eligible|Herniation > fixed dilated pupil > emergency neurosurgery
Stroke with dysphagia|o @w d10-21|Coughing on drinks after a stroke|Wet voice after swallowing|Bedside swallow screen: failed;Videofluoroscopy: aspiration|Nil by mouth;NG feeding;Speech and language therapy|Aspiration pneumonia > fever > antibiotics
CADASIL|m @w d3-6|Migraines with aura then strokes at 45|Cognitive decline|MRI: anterior temporal white-matter changes;NOTCH3 mutation|Supportive care;Stroke risk control|Recurrent stroke > new deficit > supportive care
Moyamoya disease|c @p d5-10|Recurrent episodes of weakness when crying|Hemiparesis|MR angiography: puff-of-smoke collaterals|Revascularisation surgery;Aspirin|Stroke > persistent weakness > rehabilitation
Reversible cerebral vasoconstriction syndrome|y F @w d4-8|Repeated thunderclap headaches after giving birth|Normal examination|CT angiography: multifocal arterial narrowing|Nimodipine 60 mg PO 4-hourly;Stop vasoactive drugs|Haemorrhage or infarct > new deficit > imaging

# Neurology — subarachnoid and neurosurgery
@age m
@los 7-14
@nurse Neurological observations hourly;Strict BP control;Fluid balance and sodium;Head of bed 30 degrees;Seizure precautions
@teach Report new headache, vomiting or confusion immediately;Do not drive until cleared
@pri Prevent rebleeding and secondary brain injury
Aneurysmal subarachnoid haemorrhage|m F @i d14-21|Sudden worst-ever headache while lifting|Neck stiffness;Photophobia|CT head: subarachnoid blood;CT angiography: posterior communicating artery aneurysm|Nimodipine 60 mg PO 4-hourly for 21 days;Endovascular coiling;Keep euvolaemic|Delayed cerebral ischaemia > new weakness day 7 > imaging, maintain volume
Extradural haematoma|y M @i d5-10|Hit head, lucid then drowsy|Fixed dilated pupil on the side of injury|CT head: lens-shaped haematoma|Emergency craniotomy|Brain herniation > Cushing response > theatre
Chronic subdural haematoma|e M @w d5-10|Confused and falling for 3 weeks;on apixaban|Mild hemiparesis|CT head: crescent-shaped hypodense collection|Reverse anticoagulation;Burr-hole drainage|Recurrence > worsening confusion > repeat CT
Diffuse axonal injury|y M @i d21-42|Unconscious after a high-speed crash|GCS 6|MRI: multiple small haemorrhages at grey–white junction|Intensive care;Intracranial pressure management|Raised ICP > rising ICP readings > osmotherapy
Normal pressure hydrocephalus|e M @w d3-6|Unsteady walking, urine leaks and memory problems|Magnetic gait|CT: enlarged ventricles;Lumbar tap test: gait improves|Ventriculoperitoneal shunt|Shunt infection > fever, headache > shunt review
Blocked ventriculoperitoneal shunt|c @p d3-6|Headache, vomiting and drowsiness;has a shunt|Bulging pump;Sun-setting eyes|CT: enlarged ventricles;Shunt series X-ray|Emergency neurosurgical revision|Coning > falling GCS, bradycardia > emergency
Idiopathic intracranial hypertension|y F @w d2-4|Daily headache and brief visual blackouts;obese|Papilloedema|MRI: normal;Lumbar puncture: opening pressure 38 cmH2O|Acetazolamide 250 mg PO twice daily;Weight loss|Visual loss > shrinking fields > urgent optic nerve sheath fenestration or shunt
Spontaneous intracranial hypotension|y F @w d3-6|Headache when upright that eases lying down|Normal examination|MRI: pachymeningeal enhancement and brain sag|Bed rest, fluids, caffeine;Epidural blood patch|Subdural collections > worsening headache > imaging
Post-dural puncture headache|y F @w d1-3|Headache on sitting up after an epidural|Normal examination|Clinical diagnosis|Simple analgesia and fluids;Epidural blood patch if persistent|Subdural haematoma > new confusion > CT
Glioblastoma|m M @w d7-14|Personality change and headaches|Papilloedema;Mild hemiparesis|MRI: ring-enhancing mass with oedema|Dexamethasone 8 mg PO twice daily;Surgery, radiotherapy and temozolomide|Seizure > fit > levetiracetam
Meningioma|m F @w d5-10|Slowly worsening headaches and a seizure|Normal or subtle signs|MRI: extra-axial dural-based enhancing mass|Surgical resection|Post-operative bleeding > falling GCS > CT
Brain metastases|o @w d5-10|Headache and confusion;lung cancer|Hemiparesis|MRI: multiple enhancing lesions|Dexamethasone 8 mg PO twice daily;Stereotactic radiotherapy|Steroid side effects > high glucose > monitor
Vestibular schwannoma|m @w d4-8|Hearing loss and ringing in one ear|Reduced corneal reflex|MRI: cerebellopontine angle mass|Observation, radiosurgery or surgery|Facial nerve palsy after surgery > eye care
Cervical spondylotic myelopathy|o M @w d5-10|Clumsy hands and unsteady walking|Brisk reflexes;Hoffmann sign|MRI: cord compression at C5–C6|Surgical decompression|Acute cord injury after a fall > weakness > urgent MRI
Cauda equina syndrome|m @w d5-10|Back pain with saddle numbness and difficulty passing urine|Reduced anal tone;Saddle anaesthesia|MRI lumbar spine: large central disc prolapse|Emergency surgical decompression|Permanent sphincter loss > delayed surgery
Spinal epidural abscess|m @w d14-42|Back pain, fever and leg weakness;injects drugs|Spinal tenderness|MRI: epidural collection;Blood cultures: Staphylococcus aureus|Flucloxacillin 2 g IV 6-hourly;Surgical decompression if neurological signs|Paraplegia > rapid weakness > emergency surgery
Traumatic spinal cord injury|y M @i d21-60|Cannot move legs after diving into shallow water|Flaccid paralysis;Sensory level|MRI: cord contusion at C6|Spinal immobilisation;MAP above 85 for 7 days;Bladder and bowel care|Autonomic dysreflexia > BP 210/120 with headache > sit up, empty bladder
Syringomyelia|y @w d3-6|Painless burns on the hands|Cape-like loss of pain sensation|MRI: cervical syrinx with Chiari malformation|Foramen magnum decompression|Progression > worsening weakness > review
Chiari I malformation|y F @w d3-6|Headache at the back of the head on coughing|Downbeat nystagmus|MRI: cerebellar tonsils 8 mm below the foramen magnum|Decompression if symptomatic|Syrinx > sensory loss > imaging

# Neurology — epilepsy, headache and functional
@age y
@los 1-4
@nurse Seizure chart with timings and description;Airway safety and recovery position;Oxygen and suction available;Rescue medication prescribed and timed
@teach Take antiseizure medicine every day without stopping suddenly;No driving until legally allowed;Avoid swimming or bathing alone
@pri Keep the airway safe and stop seizures early
Convulsive status epilepticus|y @i d3-6|Continuous seizure for 10 minutes|Generalised tonic-clonic activity|Glucose: 6.2 mmol/L;Antiseizure drug levels: low|Lorazepam 4 mg IV, repeat once after 5 minutes;Levetiracetam 60 mg/kg IV (max 4.5 g);Anaesthesia if refractory|Aspiration > SpO2 falls > airway, suction
Juvenile myoclonic epilepsy|t F @w d1-2|Morning jerks and a convulsion after a late night|Normal examination|EEG: generalised polyspike-and-wave|Levetiracetam 500 mg PO twice daily (avoid valproate in girls of childbearing potential)|Seizure from sleep deprivation > fit > sleep advice
Focal impaired-awareness seizures (temporal lobe)|y @w d1-3|Strange rising feeling then lip-smacking and unresponsive|Normal examination|MRI: hippocampal sclerosis;EEG: temporal discharges|Lamotrigine titrated slowly;Epilepsy surgery assessment|Status epilepticus > prolonged seizure > benzodiazepine
Alcohol withdrawal seizure|m M @w d2-4|Fit 24 hours after stopping drinking|Tremor|Glucose: normal;CT: normal|Chlordiazepoxide by withdrawal scale;Pabrinex IV|Delirium tremens > hallucinations, fever > intensive care
Non-epileptic attack disorder|y F @w d1-2|Recurrent attacks with eyes closed and side-to-side movements|Normal between attacks|Video EEG: no epileptic activity during attacks|Explain the diagnosis;Psychological therapy;Taper unnecessary antiseizure drugs|Iatrogenic harm > repeated intubation > care plan
Sudden unexpected death in epilepsy risk counselling|y M @w d1-2|Frequent night-time convulsions;misses tablets|Normal examination|EEG: generalised discharges|Improve adherence;Night monitoring;Reduce seizure frequency|Fatal seizure > nocturnal convulsion > safety planning
Thunderclap headache from pituitary or vascular cause|m @w d2-4|Sudden severe headache reaching peak within a minute|Normal examination|CT head within 6 hours: normal;CT angiography: normal|Analgesia;Exclude subarachnoid haemorrhage|Missed SAH > deterioration > imaging
Chronic migraine with medication overuse|y F @w d1-2|Headache 20 days a month;painkillers most days|Normal examination|Clinical diagnosis|Withdraw overused analgesics;Topiramate or propranolol prophylaxis|Withdrawal headache > worsening at first > supportive care
Cluster headache|m M @e d0-1|Excruciating headache around one eye with tearing at night|Ipsilateral ptosis and tearing|Clinical diagnosis|High-flow oxygen 12–15 L/min for 15 minutes;Sumatriptan 6 mg SC;Verapamil prophylaxis|Suicidal thoughts during clusters > assess mood
Trigeminal neuralgia|o F @w d1-2|Electric-shock face pain on chewing|Normal examination|MRI: vascular loop on the trigeminal nerve|Carbamazepine 100 mg PO twice daily, titrate|Hyponatraemia on carbamazepine > confusion > check sodium
Giant cell arteritis|o F @w d2-4|New temple headache and jaw pain on chewing|Tender thickened temporal artery|ESR: 98 mm/h;Temporal artery ultrasound: halo sign|Prednisolone 60 mg PO daily immediately;Aspirin;Bone protection|Visual loss > sudden blindness in one eye > IV methylprednisolone
Hemiplegic migraine|y F @w d2-4|Weakness on one side with a headache|Hemiparesis that resolves|MRI: normal;Genetic test: CACNA1A|Avoid triptans;Verapamil prophylaxis|Mimicked stroke > treat as stroke until proven otherwise
Functional neurological disorder (limb weakness)|y F @w d3-7|Sudden right leg weakness after stress|Hoover sign positive|MRI brain and spine: normal|Explain the diagnosis positively;Specialist physiotherapy|Deconditioning > immobility > mobilise
Narcolepsy with cataplexy|y @w d1-2|Falls asleep in the day and legs give way when laughing|Normal examination|Sleep study: sleep-onset REM periods;CSF orexin: low|Modafinil;Sodium oxybate;Scheduled naps|Road accident > drowsy driving > stop driving

# Neurology — neuromuscular and demyelinating
@age y
@los 5-12
@nurse Forced vital capacity monitoring as prescribed;Swallow assessment;Pressure-area care;Bowel and bladder care;Fatigue management
@teach Report breathing or swallowing difficulty at once;Pace activities to manage fatigue
@pri Monitor breathing (FVC) and swallowing and escalate before respiratory failure
Myasthenic crisis|m F @i d7-14|Worsening double vision, weak swallow and breathlessness|Fatigable weakness;Weak cough|FVC: 14 mL/kg;Acetylcholine receptor antibodies: positive|Intravenous immunoglobulin 2 g/kg over 5 days or plasma exchange;Stop aggravating drugs (aminoglycosides, magnesium)|Respiratory failure > FVC under 15 mL/kg > intubation
Generalised myasthenia gravis|y F @w d2-4|Drooping eyelids by evening and tired arms|Fatigable ptosis|AChR antibodies: positive;CT: thymus|Pyridostigmine 60 mg PO 4-hourly;Prednisolone slowly increased|Cholinergic crisis > salivation, cramps > review dose
Lambert–Eaton myasthenic syndrome|o M @w d3-6|Weak thighs improving with effort and dry mouth;smoker|Reduced reflexes that return after exercise|Voltage-gated calcium channel antibodies: positive;CT: small cell lung cancer|Amifampridine;Treat the tumour|Respiratory weakness > breathless > FVC monitoring
Relapsing-remitting multiple sclerosis relapse|y F @w d3-6|Numb legs and blurred vision in one eye|Relative afferent pupillary defect|MRI: new enhancing lesions;CSF: oligoclonal bands|Methylprednisolone 500 mg PO daily for 5 days;Disease-modifying therapy review|Bladder retention > painful bladder > catheter
Optic neuritis|y F @w d1-3|Painful eye movements and blurred central vision|Reduced colour vision;RAPD|MRI: optic nerve enhancement|Methylprednisolone for severe cases;Ophthalmology follow-up|Multiple sclerosis > future relapse > neurology follow-up
Neuromyelitis optica spectrum disorder|y F @w d7-14|Leg weakness and vomiting that will not stop|Paraparesis|Aquaporin-4 antibody: positive;MRI: longitudinally extensive myelitis|Methylprednisolone 1 g IV daily for 5 days;Plasma exchange|Respiratory failure > high cord lesion > ventilation
Transverse myelitis|y @w d7-14|Leg weakness and numbness rising to the waist over 2 days|Sensory level at T10|MRI spine: cord inflammation|Methylprednisolone 1 g IV daily for 5 days|Urinary retention > painful bladder > catheter
Acute disseminated encephalomyelitis|c @p d7-14|Drowsy and unsteady 2 weeks after a viral illness|Ataxia;Encephalopathy|MRI: widespread white-matter lesions|Methylprednisolone IV;IVIG if no response|Seizures > fit > anticonvulsants
Motor neurone disease|m M @w d5-10|Weak hands, cramps and slurred speech|Fasciculations;Brisk reflexes with wasting|EMG: widespread denervation|Riluzole 50 mg PO twice daily;Non-invasive ventilation;Gastrostomy;Palliative care|Respiratory failure > morning headaches, breathless > NIV
Chronic inflammatory demyelinating polyneuropathy|m M @w d5-10|Weak legs and arms over 3 months|Areflexia|Nerve conduction: demyelination;CSF: high protein|IVIG or prednisolone|Relapse > worsening weakness > retreat
Critical illness polyneuromyopathy|m @i d14-42|Failure to wean from the ventilator after sepsis|Flaccid weakness|Nerve conduction: axonal neuropathy;CK: normal|Rehabilitation;Glucose control|Pressure injury > sacral sore > repositioning
Duchenne muscular dystrophy|c M @p d3-6|Clumsy, falls often and rises using hands on thighs|Gowers sign;Calf pseudohypertrophy|CK: 15,000 U/L;Genetic test: dystrophin deletion|Prednisolone daily;Physiotherapy;Cardiac and respiratory surveillance|Cardiomyopathy > breathlessness > cardiology
Myotonic dystrophy type 1|y @w d2-4|Cannot release grip and drooping eyelids|Frontal balding;Grip myotonia|Genetic test: CTG repeat expansion|Cardiac monitoring;Anaesthetic precautions|Heart block > collapse > pacemaker
Polymyositis|m F @w d5-10|Weak thighs and shoulders over weeks|Proximal weakness|CK: 6,000 U/L;Muscle biopsy: inflammatory myopathy|Prednisolone 1 mg/kg PO daily;Steroid-sparing agent|Aspiration > weak swallow > swallow assessment
Dermatomyositis|m F @w d5-10|Weak shoulders and a purple rash on the eyelids|Heliotrope rash;Gottron papules|CK: raised;Myositis antibodies;Screen for cancer|Prednisolone 1 mg/kg PO daily|Interstitial lung disease > breathlessness > CT
Inclusion body myositis|o M @w d3-6|Weak grip and falls|Finger flexor and quadriceps weakness|Biopsy: rimmed vacuoles|Physiotherapy;Swallow assessment|Aspiration > choking > dietary changes
Periodic paralysis (hypokalaemic)|y M @e d1-2|Woke up unable to move after a big carbohydrate meal|Flaccid weakness|Potassium: 2.1 mmol/L|Oral potassium chloride (IV if severe);Cardiac monitoring|Rebound hyperkalaemia > over-replacement > recheck
Botulism|a @i d21-42|Double vision, dry mouth and descending weakness after home-canned food|Ptosis;Fixed pupils|Clinical;Toxin assay: positive|Botulinum antitoxin;Intensive care monitoring of FVC;Notify public health|Respiratory failure > FVC falling > ventilation
Tetanus|a @i d21-42|Jaw stiffness after a garden wound|Trismus;Risus sardonicus;Spasms|Clinical diagnosis|Human tetanus immunoglobulin;Metronidazole 500 mg IV 8-hourly;Wound debridement;Quiet dark room;Magnesium for spasms|Autonomic storm > labile BP and HR > intensive care
Bell palsy|a @w d0-1|Woke with drooping of one side of the face|Lower motor neurone facial weakness including the forehead|Clinical diagnosis|Prednisolone 50 mg PO daily for 10 days within 72 hours;Eye protection with lubricants and taping|Corneal ulcer > painful red eye > ophthalmology
Ramsay Hunt syndrome|m @w d2-4|Ear pain and blisters then facial weakness|Vesicles in the ear canal;Facial palsy|Clinical;Swab PCR: varicella zoster|Aciclovir 800 mg PO five times daily;Prednisolone|Hearing loss > reduced hearing > audiology
Carpal tunnel syndrome|m F @w d0-1|Tingling of thumb and fingers at night|Positive Phalen test;Thenar wasting|Nerve conduction: slowed median nerve at the wrist|Wrist splint at night;Steroid injection;Surgical release|Permanent weakness > thenar wasting > surgery
Ulnar neuropathy at the elbow|m M @w d0-1|Numb little finger and clumsy hand|Weak finger abduction|Nerve conduction: slowing across the elbow|Avoid leaning on the elbow;Surgical decompression|Claw hand > progressive weakness > surgery
Common peroneal nerve palsy|a @w d1-2|Foot drop after sitting cross-legged for hours|Weak ankle dorsiflexion and eversion|Nerve conduction: block at the fibular head|Ankle-foot orthosis;Avoid compression|Falls > tripping > physiotherapy
Meralgia paraesthetica|m @w d0-1|Burning outer thigh;tight belt and weight gain|Sensory loss on the lateral thigh|Clinical diagnosis|Loosen tight clothing;Weight loss|Persistent pain > nerve block
Diabetic amyotrophy|m M @w d3-6|Severe thigh pain then weakness and weight loss|Quadriceps wasting|Nerve conduction: lumbosacral radiculoplexopathy|Pain control;Glucose control;Physiotherapy|Falls > knee gives way > walking aid
Brachial neuritis|y M @w d2-4|Severe shoulder pain then arm weakness|Winged scapula|EMG: patchy denervation|Analgesia;Physiotherapy|Prolonged weakness > slow recovery > rehabilitation
Charcot–Marie–Tooth disease|y @w d1-2|High arches and frequent ankle sprains|Pes cavus;Distal wasting|Nerve conduction: demyelinating;Genetic test: PMP22 duplication|Orthotics;Physiotherapy|Falls > injury > orthotics review
Vitamin B12 subacute combined degeneration|o @w d4-8|Tingling feet and unsteady in the dark|Romberg positive;Absent ankle reflexes with extensor plantars|B12: 80 ng/L;Intrinsic factor antibody: positive|Hydroxocobalamin 1 mg IM on alternate days|Permanent neurological damage > delay in treatment
Copper deficiency myelopathy|m @w d4-8|Unsteady walking after gastric bypass|Sensory ataxia|Copper: low;Caeruloplasmin: low|Copper replacement|Anaemia > tired > FBC

# Neurology — movement disorders and dementia
@age o
@los 3-7
@nurse Falls risk assessment;Time-critical Parkinson medicines given on time;Swallow screen;Delirium screening (4AT);Orientation and sleep support
@teach Take Parkinson medicines at exactly the prescribed times;Keep active and safe at home
@pri Keep patients safe from falls and give time-critical medicines on time
Parkinson disease with missed medication|o M @w d3-6|Rigid and unable to move after nil by mouth for surgery|Severe rigidity;Bradykinesia|Clinical|Restart levodopa via NG tube or use rotigotine patch;Never stop Parkinson medicines abruptly|Parkinsonism-hyperpyrexia syndrome > fever, rigidity, high CK > intensive care
Drug-induced parkinsonism|o F @w d1-3|Shuffling and tremor after starting metoclopramide|Symmetrical rigidity|Clinical|Stop the causative drug|Falls > fall with injury > falls assessment
Progressive supranuclear palsy|o @w d3-6|Falls backwards and trouble looking down|Vertical gaze palsy|MRI: midbrain atrophy (hummingbird sign)|Supportive care;Falls prevention|Aspiration pneumonia > fever > antibiotics
Multiple system atrophy|m @w d3-6|Fainting on standing and stiffness|Postural hypotension;Parkinsonism|MRI: hot cross bun sign|Fludrocortisone;Compression stockings|Stridor at night > noisy breathing > ENT review
Dementia with Lewy bodies|o M @w d3-6|Fluctuating confusion and seeing people who are not there|Parkinsonism|DaT scan: reduced uptake|Rivastigmine;Avoid antipsychotics (severe sensitivity)|Neuroleptic sensitivity reaction > rigidity after haloperidol > stop and review
Alzheimer disease with behavioural symptoms|e F @w d7-14|Increasing forgetfulness and agitation at night|Disoriented|MRI: hippocampal atrophy|Donepezil 5 mg PO at night;Person-centred care;Avoid antipsychotics where possible|Delirium on top > sudden worsening > look for infection
Frontotemporal dementia|m @w d5-10|Disinhibited behaviour and overeating|Frontal release signs|MRI: frontal and temporal atrophy|Supportive care;Carer support|Safeguarding concerns > risky behaviour > assessment
Vascular dementia|o M @w d5-10|Stepwise memory decline after small strokes|Brisk reflexes|MRI: extensive small-vessel disease|Vascular risk control|Falls > injury > assessment
Huntington disease|m @w d5-10|Jerky movements and mood change;father had it|Chorea|Genetic test: CAG repeat expansion|Tetrabenazine;Genetic counselling|Suicide risk > low mood > mental health review
Essential tremor|o @w d0-1|Shaky hands when holding a cup;better with alcohol|Postural tremor|Clinical diagnosis|Propranolol 40 mg PO twice daily|Social isolation > embarrassment > support
Wilson disease (neurological)|y @w d5-10|Tremor and slurred speech at 20|Kayser–Fleischer rings|Caeruloplasmin: low;Urine copper: high|Chelation therapy|Liver failure > jaundice > specialist care
Creutzfeldt–Jakob disease|o @w d14-28|Rapid dementia with jerks over weeks|Myoclonus|MRI: cortical ribboning;CSF: RT-QuIC positive|Supportive and palliative care;Infection control for surgical instruments|Death within months > family support
Tardive dyskinesia|m F @w d1-2|Repetitive lip-smacking after years of antipsychotics|Orofacial dyskinesia|Clinical|Review antipsychotic;Consider tetrabenazine|Distress > embarrassment > support
Acute dystonic reaction|y M @e d0-1|Neck twisted and eyes rolled up after haloperidol|Oculogyric crisis|Clinical|Procyclidine 5 mg IV stat|Laryngeal dystonia > stridor > airway support
Restless legs syndrome|m F @w d0-1|Urge to move the legs at night|Normal examination|Ferritin: 30 µg/L|Iron replacement if ferritin under 75;Dopamine agonist at low dose|Augmentation > symptoms earlier in the day > specialist review
Wernicke encephalopathy|m M @i d7-14|Confused, unsteady and double vision;heavy drinker|Nystagmus;Ophthalmoplegia;Ataxia|Clinical diagnosis|Pabrinex IV three times daily for 3–5 days before glucose|Korsakoff syndrome > permanent memory loss > early treatment
Autoimmune (anti-NMDA receptor) encephalitis|y F @i d21-42|Psychosis, seizures and abnormal movements|Orofacial dyskinesia|CSF: anti-NMDA receptor antibodies;Pelvic MRI: ovarian teratoma|Methylprednisolone and IVIG;Remove the teratoma|Autonomic instability > labile BP > intensive care
Herpes simplex encephalitis|m @i d14-21|Fever, confusion and strange smells|Reduced GCS|CSF PCR: HSV-1;MRI: temporal lobe changes|Aciclovir 10 mg/kg IV 8-hourly for 14–21 days|Seizures > fit > anticonvulsants
Posterior reversible encephalopathy syndrome|m F @w d4-8|Headache, seizure and blurred vision after starting tacrolimus|BP 190/110|MRI: posterior white-matter oedema|BP control;Stop or reduce the drug|Recurrent seizures > status > benzodiazepines
`;
