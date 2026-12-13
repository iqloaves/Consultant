# Become A Consultant

A browser-based 3D clinical career simulator and exam-preparation game. You start as a **BNSc graduate (Intern Nurse)** on the **Nurse Plus** pathway and work up a unified international ladder to **Nurse Consultant**. Progress comes from caring for simulated patients in a full 3D hospital, catching medication errors, performing procedures and working through a bank of more than **24,500 original questions**.

> For education and exam preparation only. It does not replace clinical training, local protocols or current product information.

## Run it

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build in dist/
npm run bank:stats   # question-bank totals and trademark scan
```

URL options:

- `?q=low|medium|high|ultra` sets graphics quality.
- `?autostart=1` skips the menu for quick testing.

## What's inside

### Career pathways
- **Nurse Plus** (open): twelve unified ranks merged from Nigerian, US, Canadian and UK/Australian structures. They run from BNSc Graduate · Intern Nurse through RN/NO II and Charge Nurse to Advanced Practice Nurse, Director of Nursing and **Nurse Consultant**. Each rank shows its real-world equivalent for your chosen country, its scope and the typical real timeline.
- **Doctors**: prepared (House Officer → Consultant) but locked. Midwifery, Pharmacy, Physiotherapy, Medical Laboratory Science, Radiography and Public Health are marked "unlocks soon".
- **Promotion takes effort.** Each rank requires:
  - days worked and completed shifts
  - safe discharges and procedures performed
  - questions answered, a minimum rolling accuracy, and quotas of Advanced and Expert questions answered correctly
  - a pass on a **timed computer-adaptive promotion exam**

### The 3D world (three.js, procedural, no external assets)
- **Lakeview City**: streets with traffic lights, moving traffic, pedestrians, a park, shops, the City Medical Library and a pharmacy. It has a day/night cycle with a physically based sky, bloom, SMAA, ambient occlusion on high/ultra, and a light pool for street lamps.
- **Unity Teaching Hospital**: lobby and reception, staff room and lockers, an emergency department with sliding doors, a medical–surgical ward, the nurses' station with a live patient status board, a medication room, ICU with ventilators and live monitors, and a skills lab and exam hall. An elevator goes to Floor 2: Labour & Delivery and Paediatrics.
- **Harmony Court apartments**: glass lobby with double doors, mailboxes, elevator, corridor and Apartment 3B. The flat has a living room, kitchen, study desk, bookshelf and bedroom.
- Procedural characters act out walking, typing, talking, reaching, procedures, CPR and waving. Patients lie in beds, cots and stretchers with live bedside monitors.

### Patient care, acted out
- Patients with conditions picked at random (54 conditions across adult, maternal, paediatric, mental health and emergency care) are admitted into real beds. Each stays for a **realistic number of days**.
- **Admission**:
  1. SBAR handover
  2. Choose your clerking questions
  3. Examination
  4. "What is most likely?"
  5. Choose investigations and read the results
  6. Management plan and priority
  7. First medication
- **Daily reviews** combine trending observations, ward-round questions and plan decisions.
- **Medication rounds** include deliberate traps: allergy conflicts, ten-fold doses, wrong-patient wristbands, wrong routes, breached hold parameters and serious drug–drug interactions with the patient’s current medicines. You then do the specific pre-administration check and a draw-up calculation.
- **Procedures** are interactive mini-games:
  - manual BP with Korotkoff sounds
  - 12-lead electrode placement
  - IV cannulation (vein choice, angle, flashback timing)
  - injection site and angle
  - CPR rate training
  - oxygen device choice
  - capillary glucose with result interpretation
  - GCS scoring
  - step sequencing for catheterisation, NG tubes, transfusion, wound care and more
- **Complications** set off alarms and must be recognised and acted on. Some lead to CPR.
- **Discharge teaching** covers right and wrong statements and medicines counselling. If you reach the milestones faster than real life, the game **explains the normal timeline** and the reasons for it.

### The multidisciplinary team
The hospital is staffed by a full multidisciplinary team, men and women in every role: physiotherapists, a dietitian, a speech and language therapist, a ward pharmacist, a diabetes specialist nurse, a foundation doctor, a consultant anaesthetist, a radiographer, a paramedic, a mental health liaison nurse, a social worker, an occupational therapist, a clinical coder, an obstetrician, an obstetric anaesthetist, a paediatrician, a phlebotomist, a healthcare assistant, a porter, a housekeeper, a surgeon, a chaplain and a biomedical scientist. Walk up to any of them to hear what they are working on, learn their role in the team, and take a short drill in their field.

### The question bank (24,500+ original items)
- Styles mirror licensure, board-CBT and clinical-station exams without using any trademarked exam names:
  - single best answer
  - select all that apply
  - ordered steps
  - numeric entry
  - ECG strips
  - six-step unfolding case studies
- **Four tiers are interleaved in every session for every rank:** Beginner, Intermediate, Advanced and Expert.
- Domains:
  - pharmacology (340+ drugs): side effects of every drug, contraindications, uses in conditions, when to hold, continue or stop, and rationales
  - therapeutics: first-line and second-line treatments, what to avoid, drugs used in each condition
  - patient positioning for procedures and conditions
  - emergencies and resuscitation: recognition, first action, emergency drugs and doses, next steps and pitfalls
  - contraindications to procedures, positions, vaccines and drugs
  - nursing diagnosis and care planning (NANDA-I taxonomy style) with NIC/NOC-style interventions and outcomes, ICD-11 classification and SNOMED CT terminology
  - correcting medication and clinical errors, error-prone abbreviations, lab results in context (how each result contributes to the patient's condition) and drug–lab monitoring
  - nursing and medical school syllabus: anatomy, physiology, biochemistry, genetics, microbiology, pathology, pharmacokinetics, nutrition, community and public health, research, clinical signs, fractures, investigations, surgery and specialties
  - clinical reasoning and diagnosis, management and prioritisation, situational judgement, patient education
  - dosage calculation (20 families)
  - labs and ABGs, ECGs, clinical scores and formulas
  - infection prevention, leadership and delegation, ethics and law
  - maternal and newborn, paediatrics, mental health, adult health
  - clinical skills stations
- **Modules**:
  - Daily Work Prep
  - Home Reading
  - Promotional Exam Prep (adaptive)
  - Situational Demands
  - Pharmacology Lab
  - Rationale Drills
  - Dosage Calculation
  - ECG & Rhythms
  - Labs/ABGs/Scores
  - Clinical Skills Stations
  - Speciality Rotations
  - Unfolding Case Studies
  - Case Roulette
  - Review Missed (spaced repetition)
  - custom sessions

To grow the banks, see **[docs/EXPANDING_BANKS.md](docs/EXPANDING_BANKS.md)** ("expand banks" grows every bank together).

## Controls
WASD move · Shift run · click to capture the mouse · mouse wheel zoom · **E** interact · **Tab** tablet · **P** patients · **Q** practice · **M** guide · **Esc** close. Touch: left side of the screen is a joystick, right side looks around.

## Code map
```
src/world/   engine, textures, kit, props, characters, interiors, city, hospital, apartment, player
src/data/    drugs, conditions, labs/rhythms, procedures, questions/ (cores + generators + bank)
src/sim/     case manager, bedside encounters, procedure mini-games
src/core/    state/save, ranks, careers, audio
src/ui/      DOM kit, HUD/minimap, quiz runner, ECG renderer, tablet, screens
```
