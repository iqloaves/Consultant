# Become A Consultant

A browser-based 3D clinical career simulator and exam-preparation game. You start as a **BNSc graduate (Intern Nurse)** on the **Nurse Plus** pathway and work up a unified international ladder to **Nurse Consultant**. Progress comes from caring for simulated patients in a full 3D hospital, catching medication errors, performing procedures and working through a bank of more than **24,500 original questions**.

> For education and exam preparation only. It does not replace clinical training, local protocols or current product information.

## Run it

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build in dist/
npm run bank:stats   # question-bank totals and trademark scan
npm run verify       # content verification (structure + known clinical errors)
```

URL options:

- `?q=low|medium|high|ultra` sets graphics quality.
- `?autostart=1` skips the menu for quick testing.

## What's inside

### Main menu
- No statistics: a welcome message instead. Everyone starts from the barest minimum, a student on day one with nothing, and rises only through what they learn and do. It is a game for everyone, whatever their background or starting point.

### Career pathways
- **Nurse Plus** (open): everything a medical doctor studies plus all of nursing — basic medical sciences, pathology and microbiology, diagnosis, first-line therapeutics, surgery and specialties and coding, at every tier up to Expert. Promotion requires mastery of all 31 domains, and promotion exams weight the medical-doctor domains more heavily.
- **Nurse Lite** (closed): unavailable; try Nurse Plus for faster growth. Existing Nurse Lite players are moved to Nurse Plus automatically when they next open the game, keeping their rank, XP, statistics and mastery.
- Nurse Plus climbs ten unified ranks merged from Nigerian, US, Canadian and UK/Australian structures. A BNSc graduate who completes internship goes **straight to Senior Nursing Officer**, then on through Principal Nursing Officer and Charge Nurse to Advanced Practice Nurse, Director of Nursing and **Nurse Consultant**. Each rank shows its real-world equivalent for your chosen country, its scope and the typical real timeline.
- **Doctors**: prepared (House Officer → Consultant) but locked. Midwifery, Pharmacy, Physiotherapy, Medical Laboratory Science, Radiography and Public Health are marked "unlocks soon".
- **Game clock:** every game day is a full 24 hours, and by default **4 game days pass in one real day** (1 game hour = 15 real minutes of walking around). Questions, procedures, meals and sleep add their own time on top. Settings offers 12 or 60 game days per real day. The clock pauses while the tablet or a question is open.
- **Landscape only:** on a phone or tablet held upright the game is shown turned sideways, so it is always in landscape — just turn the device. Where the browser allows, the first tap also goes fullscreen and locks landscape, and installing it to the home screen opens it in landscape fullscreen.
- **Promotion is earned, never given.** Until every requirement is met and the exam is passed, you stay at your current rank. Each rank requires:
  - days worked and completed shifts
  - safe discharges and procedures performed
  - questions answered, a minimum accuracy over the last 200 answers, and rising quotas of Advanced and Expert questions answered correctly
  - **domain mastery**: a minimum number of questions and a minimum accuracy in each domain of your pathway (70% of the domains for the first promotion to Senior Nursing Officer, all of them from Chief Nursing Officer upward)
  - a **safety record**: medication errors caught on shift, with a minimum catch rate
  - a pass on a **timed computer-adaptive promotion exam**: a minimum score AND a final ability estimate that rises with rank (about 2.8 of 4 for Senior Nursing Officer, close to Expert for Nurse Consultant)
  - after a failed exam, a **retake cooldown** (2 in-game days and 120 more questions; 4 days and 200 questions after three fails in a row)

### The 3D world (three.js, procedural, no external assets)
- **Lakeview City**: streets with traffic lights, moving traffic, pedestrians, a park, shops, the City Medical Library and a pharmacy. It has a day/night cycle with a physically based sky, bloom, SMAA, ambient occlusion on high/ultra, and a light pool for street lamps.
- **Unity Teaching Hospital**: lobby and reception, staff room and lockers, an emergency department with sliding doors, a medical–surgical ward, the nurses' station with a live patient status board, a medication room, ICU with ventilators and live monitors, and a skills lab and exam hall. An elevator goes to Floor 2: Labour & Delivery and Paediatrics.
- **Harmony Court apartments**: glass lobby with double doors, mailboxes, elevator, corridor and Apartment 3B. The flat has a living room, kitchen, study desk, bookshelf and bedroom.
- Procedural characters act out walking, typing, talking, reaching, procedures, CPR and waving. Patients lie in beds, cots and stretchers with live bedside monitors.

### Patient care, acted out
- Patients with conditions picked at random (5,000+ distinct conditions across every specialty: adult, surgical and post-operative, maternal, paediatric, mental health and emergency care) are admitted into real beds. **Every patient is their own case**: a severity (mild, moderate or severe) sets how far their observations are from normal and how long they need in hospital, and each has their own weight, long-term medicines and allergy.
- **Realistic discharge.** A patient goes home only once they have had the days their illness and severity need (within the condition's usual stay) and recovery is on target with no active complication. Extra care cannot turn a six-day stay into two days, even at 4 game days per real day. If a patient is **not improving**, the stay is extended with the reason (a complication still active, patchy care, or slower recovery than expected), a senior review is asked for, and the review teaches how to find the reason. If they still do not improve, or a complication is left untreated for two days, they are **moved to intensive care** (or a high-dependency team) and leave your list.
- **Constant observations.** A patient's observations are set once per hospital day and are the same on the monitor, the chart, the medicine round and every question until the next day. Only a complication changes them, and then to the numbers its own description gives. Hold-parameter checks on the medicine round agree with the charted numbers, and the patient's long-term medicines, weight, date of birth and hospital number never change.
- **Admission**:
  1. SBAR handover
  2. **Clerking to an international standard** (the structured history used in nursing and medical admissions worldwide):
     1. Opening (introduce yourself, confirm identity, consent, privacy)
     2. Presenting complaint, in the patient's own words
     3. History of presenting complaint: choose the questions that matter, then the right structure (SOCRATES for pain, onset–course–severity–triggers otherwise)
     4. Past medical and surgical history
     5. Drug history and allergies (with the reaction)
     6. Family history
     7. Social history, with pack-years or alcohol units worked out (or the birth, feeding, development and immunisation history for a child)
     8. Ideas, concerns and expectations
     9. Systems review
     10. Nursing admission risk assessments (falls, pressure, nutrition, VTE, moving and handling)
     11. A one-line summary, then the full clerking record to compare with
  3. Examination
  4. "What is most likely?"
  5. Choose investigations and read the results
  6. Management plan and priority
  7. First medication
- **Daily reviews** are a ward round for that one patient. They open with **today at a glance**: hospital day of the expected stay with a progress bar (on track, behind, or ready), each observation against yesterday with an arrow and better/worse, **👀 Watch out for today** (complications likely at this point in the stay, and cautions for the patient's own medicines) and **💡 Tips for today** (nursing care and what the illness means for it). A review may then find that something has happened since the last check: a complication of the patient's own condition, or a ward problem such as phlebitis, a fall, urinary retention or constipation. **Two ward-round questions are built from this patient** (their red-flag observation, their medicine's check, their complications, their priority, their test results), then the plan with a reason (continue, start discharge planning, escalate, or ask for a senior review when recovery has stalled), and a **ward-round summary**: expected home day, the next 24 hours, and what to escalate.
- **Care never runs out.** Once a patient's planned care for the day is done, you can keep caring: extra bedside reviews, medication rounds and procedures (or "Surprise me"). Extra rounds count as shift work, give XP and raise recovery a little, so you can take a patient all the way to discharge. After a 12-hour shift, late at night, or when exhausted, the game advises you to clock out and go home; you may still carry on.
- **Every shift is a fresh allocation.** Each time you clock in, and each time you come back to the game, your patients are handed over to colleagues and a new random mix is allocated: wards (ICU, emergency, medical-surgical ward, maternity, paediatrics), illnesses, severities and points in the stay (new admissions, mid-stay handovers, some slower than expected, some due home today). Care you miss during a shift is covered by a colleague, but recovery is slower.
- **Clerking every third patient.** After every two patients allocated, the next one is always a new admission for you to clerk from scratch; the mix stays random otherwise.
- **No care without the story.** Before you care for a patient you did not clerk (a handover, or one a colleague admitted) — even just to discharge them — a **📋 Handover** page tells you why they are here: SBAR, the history taken on admission, examination, investigations, treatment started, and the course so far. Then one question checks you know why they were admitted.
- **Finish what you started.** If you leave the game in the middle of caring for a patient and come back the same day, that patient stays on your list and you must finish their care before anything else ("Finish what you started" takes you to the bedside). Come back on a later day and a colleague will have finished it for you.
- **Medication rounds call you** at 08:00, 12:00, 18:00 and 22:00. Every admitted patient on medicines shows "Medicines due now", their call bell lights, and the guide takes you there.
- **Clerking** stays on screen after your fifth question so you can read the answer. It then shows **"What the history tells you"**: the key points a full history captures and the difficult words explained. After you name the most likely diagnosis, **"Understanding …"** explains the pathology (what is wrong) and the pathophysiology (step by step), why the patient looks that way, what it means for nursing care, and the key words.
- **Every visit is different.** Procedures are picked at random each visit from the condition's own skills plus everyday nursing skills, never the same one twice in a row. Medication rounds rotate through the prescriptions, conversations vary, and new admissions bring new faces and cases.
- Patients lie under a hospital sheet and wear a gown with hospital pyjama trousers.
- **Medication rounds are quick: tick to give.** One screen lists every medicine due: usually two or three of the condition's prescriptions, plus a regular medicine (such as amlodipine) when the chart would otherwise hold only one. Newborns can have a single medicine when that is all they need. A **real identity check** sits above the list: the prescription chart and the patient's wristband side by side, each with name, date of birth and hospital number, so you compare them like on a ward. The allergy, other medicines and observations are there too. **Tick the box beside each medicine that is safe to give** (keys 1–8 also tick), leave unsafe ones unticked, and confirm. Traps include allergy conflicts, ten-fold doses, a wristband that does not match the chart (a transposed hospital number, a different date of birth, or the same first name with a different surname; nothing may be given), wrong routes, breached hold parameters and serious interactions with the patient's other medicines. One results page then explains every decision. For a medicine given it shows why it is given, the check before, what to monitor, what to tell the patient and the side effects. For one rightly withheld it gives the reason and the action. For a mistake it shows what was wrong and what to do now. An "In simple words" retelling and the key words follow.
- **Procedures** are interactive mini-games:
  - manual BP with Korotkoff sounds
  - 12-lead electrode placement
  - IV cannulation (vein choice, angle, flashback timing)
  - injection site and angle
  - CPR rate training
  - oxygen device choice
  - capillary glucose with result interpretation
  - GCS scoring
  - step sequencing for catheterisation, NG tubes, transfusion, wound care and more. **Tap the steps in the order you would do them**, and each drops into the next numbered slot. Or **drag and drop** them into place. Tap a placed step to take it back. There are no arrow buttons.
- **Complications** set off alarms and must be recognised and acted on. Some lead to CPR.
- **Discharge teaching** covers right and wrong statements and medicines counselling. If you reach the milestones faster than real life, the game **explains the normal timeline** and the reasons for it.

### Learning in every answer
- Every rationale is followed by **"Key words explained"**: a plain-language breakdown of the difficult words in the question, answer and rationale. This comes from a glossary of 140+ terms, such as ischaemia, oliguria and asterixis.
- **Condition of the day** (Tablet → Today's condition): every game day brings one condition, which is four a day at the default clock. Each comes with its pathophysiology shown as a numbered chain of events, why the patient looks the way they do, what it means for nursing care, the key words, and a quiz. Reading it gives +15 XP once a day.
- The bank includes **pathophysiology questions** for every bedside condition family: the summary, the chain of events in order, "what happens next?", why the signs appear, and the nursing care that follows. It also has "what does this word mean?" questions for every glossary term.

### Learning that flows
- Bedside pages **slide in smoothly**, their parts appearing one after another (Calm mode turns this off).
- **"Did you know?"** cards appear between steps at the bedside and are **only about that patient**: their condition's chain of events and signs, their complications and what to do, cautions for their own medicines (checks before each dose, side effects, antidotes, interactions between their medicines), their allergy and their discharge teaching. While on shift, the occasional tip while walking is about one of your own patients.
- **"In simple words"** retells each rationale in plain language, with the meaning of hard words in brackets, before the "Key words explained" box.

### Equipment & Machines (2,063 items in 81 groups)
A tablet tab (also opened from the Skills Lab) covering everything from a tongue depressor to an MRI scanner, a ventilator, a dialysis machine and the surgical tray. Every item has an original drawing (no copyrighted photographs) and four parts: **what it is used for**, **why** (the rationale), **how to use it** and **safety points**. Generic names only.
- **Library**: search or browse by group; practise any single item.
- **Practice**: rounds of 10, 20 or 30 questions (what is it for, why is it used, which item fits a task, safety), weighted towards items you have not met or got wrong. Every answer shows the full rationale, and wrong answers go to the mistakes notebook.
- **Progress**: right and asked per group.

### Procedure Practice Rooms (997 clinical skills stations)
In the Skills Lab: 137 nursing procedures drawn from the practical-exam standards used in the UK, Australia, the US, Canada and Nigeria, plus everyday ward procedures, across 14 categories (infection prevention, personal care, observations, medicines, IV therapy and specimens, respiratory, elimination and nutrition, wounds, moving and handling, emergencies, maternal and newborn, children, communication and mental health, perioperative). Each procedure is a standard station plus its variations (different materials, devices or patients, e.g. a cavity wound, a urostomy, an infant) and real-practice contexts (isolation, latex allergy, interpreter, lack of capacity, community, learning disability, severe obesity, sensory loss), 997 stations in all. A station runs like the real thing: read the brief, pick your equipment from a tray of original drawings, perform the steps in order (wrong choices include unsafe actions, each explained), say what changes in the variation, answer the examiner on a rationale, then get a mark sheet with every step and its rationale. Pass is 70% with no critical error.
- **Before each day's duty**: two random stations must be done before you can clock in (pass or fail; never-tried and failed stations come first).
- **Seven minutes into every session**: one skills check appears as soon as no window or patient encounter is open.
- Practise any station, any time, from the Skills Lab; your best score on each is kept.

### Hold a word to look it up
- **Press and hold any word** in the game's text (a question, rationale, care plan, the care panel or a toast). A **look-up panel** opens over the game, without leaving it. It shows the game's own definition, the dictionary meaning and the matching encyclopedia articles, drawn by the game itself, so there is no cookie-consent page to click through each time (Wiktionary and Wikipedia, open sources). Tap an article to read its summary there. A Google tab and a "Google ↗" link are one tap away; Google inside a frame may still ask for consent, because a browser never lets one site click inside another site's frame.
- ✕, Esc or a tap outside closes the panel, and the care panel underneath stays where it was.
- The game's own definition, if it has one, shows above the results.
- The search box can be edited to search for something else. "Open in browser" opens the same search in a new tab.
- No AI service is used.

### Please wait (slow or lost network)
- A **loading screen appears the moment the page arrives**, before the game has downloaded. If the network is slow it says so and asks you to wait. If you are offline it says the game will keep loading when you are back. After a long stall, or if the download fails, it offers **Try again**.
- In the game, a banner says when you are **offline or on a very slow connection**. Progress is saved on the device and play continues.
- If you open practice before the question bank has finished building, a **Please wait** card (with a "Did you know?") shows while it finishes, instead of the screen freezing.

### Conditions (5,000+ distinct diseases and care plans)
Every patient has one of 5,000+ distinct conditions. Each is a separate disease or post-operative care plan, never an age or population variant of another. They span every specialty, rare diseases and syndromes included, and each has its own history, examination, tests, treatment, complications, nursing priority and teaching (`src/data/lite/`). The diagnosis is shown with the results after clerking, with details such as:
- the organism grown and its resistance
- the cause, stage or grade, and scores (CURB-65, NIHSS, Forrest, Child–Pugh, CHA₂DS₂-VASc and others)
- the site, the complication and the treatment given
- the nutrition screen

Each detail has its own teaching point (`src/data/diagnoses.js`). Details never contradict the case's fixed findings.

### Prescribing, fluids, IV plans and ward-round decisions
- **After clerking**, every new patient needs:
  - an admission drug chart, with each medicine's mechanism as the reason
  - a fluid plan matched to the condition (maintenance, resuscitation, DKA, heart failure, burns (Parkland), children (Holliday–Segar) and others), with the calculation for the patient's weight
  - an IV plan: cannula care, when each IV medicine changes to oral or stops, and the IV-to-oral switch criteria (`src/data/wardplans.js`)
- **Ward rounds** add technical decisions:
  - discontinue one medicine and commence another, with the reason
  - refer to the right team with a written SBAR consult, knowing what that team will do and which medicines they may start
  - review the IV fluids
  - decide whether an IV medicine can switch to oral today

### Medicines to know (every return)
Every return to the game (including after a reload) runs a drug session after the values session:
- **Study**: three medicines on full cards — what each does, indications and why, contraindications, dose and route, interactions, side effects, monitoring, when to withhold, and what to teach the patient.
- **Test**: six questions, all of which must be answered correctly.
- **Repetition**: spaced repetition decides which medicines return and when. Mistakes go to the notebook.
- Mechanisms come from `src/data/pharmacology.js`.

### Learning comes first
Every part of the game teaches, and every answer has a reason.
- **Mistakes notebook** (tablet → Mistakes): every wrong answer is written down with the right answer, what you chose and why. This covers practice, exams, bedside questions and medication rounds. Re-test the entries: one answered right twice is learnt and leaves the notebook. A repeat mistake goes back to the top.
- **Lock it in**: a bedside question answered wrongly is shown with "You chose", the answer and why. You then answer it again at once with the options reshuffled, for no XP.
- **End-of-shift debrief** (on clocking out):
  - questions answered and accuracy
  - your weakest and strongest areas
  - every mistake from the shift, with its reason
  - a reflection prompt (Gibbs cycle) and a re-test
- **Morning recall**: after sleeping, re-test a few mistakes. Recall the next day makes memories last.
- **Procedures**: after each one, the full procedure is listed step by step, with why each step matters (hand hygiene, identity, consent, sharps and so on).
- **Idle moments teach too**:
  - walking automatically to a bed shows a fact about that patient
  - meals give a nutrition pearl with its reason
  - the loading screen rotates clinical pearls
  - "Did you know?" now also draws on the values bank and the formulary

### Ward scenarios (6,400,000+ realistic combinations)
Each new patient has one of the 5,000+ distinct conditions plus a scenario (`src/sim/scenarios.js`):
- **What started it**: matched to the body system, and fixed where the history already names the cause. For example, sepsis after bowel surgery, a hip fracture from a night-time fall, a burn from a house fire.
- **Background**: other long-term conditions and the medicines that go with them. Backgrounds that would repeat the condition itself are left out.
- **Circumstances**: living alone, caring for someone, needing an interpreter, and so on.

Newborns, children and maternity patients have their own lists. The menu counts the distinct combinations (× 3 severities).

The scenario appears in clerking, in the handover, on the tablet patient card and in the ward round's watch list. It can also add days to the stay.

### Formulary (1,732 generic medicines, 4,404 preparations)
In the tablet's Clinical Library, **Formulary** lists every generic medicine. Each entry shows:
- its class and body system
- a nursing point for the class
- its indication and dose, where a full drug lesson exists
- its forms and strengths

Only generic names are used. Real national formularies hold about 1,700–2,000 generics, so the game counts preparations (form × strength) rather than inventing drugs.

### Values to memorise (1,334 values with their authorities)
Every time you enter the game, before you can play, a compulsory memorisation session runs:
1. **Summary**: you get 10 values to study. Each one shows the value and the authority that sets or publishes it, for example NEWS2 bands (Royal College of Physicians), KDIGO stages for acute kidney injury, BTS oxygen targets, WHO anaemia and BMI cut-offs, Resuscitation Council UK doses, JBDS criteria for diabetic ketoacidosis, and NICE thresholds.
2. **Test**: six questions. Five ask for a value and one asks which authority it comes from. Every question must be answered correctly. If you miss one, you see the right answer and the question comes back before the end.

The session uses spaced repetition. A value you answer right first time moves up a level and returns after a longer gap. A value you miss drops back to level 0 and returns at the next session. A value counts as mastered at level 4.

The bank (`src/data/values.js`) covers:
- laboratory reference ranges
- vital signs and NEWS2
- ECG conventions
- resuscitation and emergency doses
- scores and scales
- respiratory, cardiovascular, renal and fluid, diabetes and endocrine, haematology and transfusion, sepsis and infection, obstetric and neonatal, paediatric and public-health values
- drug levels
- nursing practice values
- Mental Health Act time limits
- unit conversions
- the usual adult dose of every medicine in the formulary

You can search and browse the whole bank in the tablet's **Values** tab. The main menu shows how many values are in the bank, and your career card shows how many you have mastered. Laboratory ranges are typical adult ranges and are labelled as such. In practice, local ranges and the current edition of each guideline take precedence.

### Mastery: read to progress
- **The goal is to master every care plan in the game** (238: the bedside condition families and the care-plan catalogue). Tablet → **Mastery** shows plans mastered, plans started and overall mastery, with a search and filters. The Career tab and the objective panel show the goal too.
- **Read to progress:** after every successful care (60% or better), the bedside panel shows a plan to read: the patient's own plan until it is mastered, then a care plan about the same problem (for example, aspiration pneumonia after community-acquired pneumonia), never an unrelated one. Read it through (scroll to the end), then answer one question on it. Other plans can be read any time from the Mastery tab.
- **How mastery grows:** reading a plan +20, its check question +15, caring well for a patient who has it +15, and each correct bank answer about it +3. A plan is mastered at 100% with at least two full readings. Any plan can also be read from the Mastery tab.
- **Did you know?** A short fact (a key word explained, an antidote, drug teaching, why signs appear, a normal range or "if this happens, do this") appears on every reading, in the Mastery tab, and every few minutes while you walk about.

### The multidisciplinary team
The hospital is staffed by a full multidisciplinary team, men and women in every role: physiotherapists, a dietitian, a speech and language therapist, a ward pharmacist, a diabetes specialist nurse, a foundation doctor, a consultant anaesthetist, a radiographer, a paramedic, a mental health liaison nurse, a social worker, an occupational therapist, a clinical coder, an obstetrician, an obstetric anaesthetist, a paediatrician, a phlebotomist, a healthcare assistant, a porter, a housekeeper, a surgeon, a chaplain and a biomedical scientist. Walk up to any of them to hear what they are working on, learn their role in the team, and take a short drill in their field.

### The question bank (101,000+ original items)
- Styles mirror licensure, computer-based board and clinical-station exams without using any trademarked exam names:
  - single best answer
  - select all that apply
  - ordered steps
  - numeric entry
  - ECG strips
  - six-step unfolding case studies (5,800+: every bedside condition and every catalogue plan appears as many different patients, each with its own observations, clues and route through the six steps)
- **Four tiers for every rank:** Beginner, Intermediate, Advanced and Expert. Each question's tier is drawn at random, and its answer options are reshuffled every time it is shown.
- **Practice difficulty** (Practice tab or Settings): Easy only, Lean easy, Random (default), Lean hard or Hard only. Promotion exams and adaptive mocks ignore it, and promotion still needs Advanced and Expert answers.
- Domains:
  - pharmacology (340+ drugs): side effects of every drug, contraindications, uses in conditions, when to hold, continue or stop, and rationales
  - therapeutics: first-line and second-line treatments, what to avoid, drugs used in each condition
  - patient positioning for procedures and conditions
  - emergencies and resuscitation: recognition, first action, emergency drugs and doses, next steps and pitfalls
  - contraindications to procedures, positions, vaccines and drugs
  - nursing diagnosis and care planning (NANDA-I taxonomy style) with NIC/NOC-style interventions and outcomes, ICD-11 classification and SNOMED CT terminology
  - conditions and care plans: the tablet's care plan catalogue holds 5,200+ plans (every one of the 5,000+ ward conditions is also a plan to master, plus 184 written-out catalogue plans). The bank's written-out questions cover 238 of them across every body system: key features, typical vital signs, the confirming test, each test's expected abnormal result next to its normal range, ruling out differentials, nursing diagnoses, interventions, first-line management, condition-specific "if this happens, do this" events (the patient starts gasping, bleeds, seizes, becomes hypotensive…), complications and discharge teaching, plus an unfolding case for each condition
  - correcting medication and clinical errors, error-prone abbreviations, lab results in context (how each result contributes to the patient's condition) and drug–lab monitoring
  - nursing and medical school syllabus: anatomy, physiology, biochemistry, genetics, microbiology, pathology, pharmacokinetics, nutrition, community and public health, research, clinical signs, fractures, investigations, surgery and specialties
  - clinical reasoning and diagnosis, management and prioritisation, situational judgement, patient education
  - dosage calculation (20 families)
  - labs and ABGs, ECGs, clinical scores and formulas
  - infection prevention, leadership and delegation, ethics and law
  - maternal and newborn, paediatrics, mental health, adult health
  - clinical skills stations
  - licensure-style and board-CBT-style exam families (66,000+ fresh, non-repeated items), each with a rationale:
    - prioritisation: who to see first, and which patient can safely wait (airway, breathing, circulation, then safety)
    - delegation: what can and cannot go to a healthcare assistant, across 20 care settings
    - arterial blood gas interpretation with compensation, built on the Henderson–Hasselbalch equation
    - aggregate early warning scores and the response each score needs
    - IV rates, drip rates, weight-based paediatric doses with maximums, maintenance fluids (Holliday–Segar), burns fluids (Parkland), BMI, MAP, fluid balance, GCS and APGAR
    - lab values: normal ranges, and what an abnormal value means
    - select-all-that-apply items for every simulated condition (expected findings, interventions, teaching, monitoring)
    - drug safety: contraindications, monitoring and interactions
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
  - Conditions & Care Plans
  - Case Roulette
  - Review Missed (spaced repetition)
  - custom sessions

The tablet's Clinical Library has a **Care Plans** tab: every condition's full plan, with a table of tests showing the expected result beside the normal value.

To grow the banks, see **[docs/EXPANDING_BANKS.md](docs/EXPANDING_BANKS.md)** ("expand banks" grows every bank together).

### Content verification (`npm run verify`)
`scripts/verify-content.mjs` checks every question, case, station, equipment item and condition, and exits with an error if anything fails:
- **Structure**: every question has a stem, distinct options, a valid answer and a rationale; numeric answers are finite; no dose is written with a trailing zero (7.5 mg, never 7.50 mg); every station step has an action and a rationale; every equipment item has its use, rationale, method and safety points; every condition has plausible observations, a management plan and nursing care.
- **Known clinical errors**: 50+ rules for statements that contradict current guidance (e.g. IM adrenaline strength, potassium never by IV push, antidote pairs, potassium ECG changes, shockable rhythms, compression rate, burns formulas, live vaccines, isolation precautions, anticoagulant monitoring, COPD oxygen targets, aspirin in children, Cushing's triad, SIADH, newborn resuscitation ratio). It reads rationales, correct answers and all reference data, and skips negated statements that teach the rule ("never give potassium IV push").

## Controls
WASD move · Shift run · click to capture the mouse to look around · mouse wheel zoom · **E** interact · **Tab** tablet · **P** patients · **Q** practice · **M** guide · **Esc** close. Touch: put your thumb anywhere on the left side and a joystick appears under it (push fully to run); the right side looks around. The glowing **PRESS E / TAP** button at the bottom shows what you can use; click or tap it, or the round TAP button. In bedside questions, keys **1–8 / A–H** pick an answer and **Enter** confirms or continues. Settings has **Text size** (Normal, Large, Extra large) and **Calm mode**, which turns off pulsing and flashing; calm mode is also on automatically if your device asks for reduced motion.

## Code map
```
src/world/   engine, textures, kit, props, characters, interiors, city, hospital, apartment, player
src/data/    drugs, formulary/ (generic medicines and preparations), conditions, labs/rhythms, values (memorisation bank), procedures, questions/ (cores + generators + bank)
src/sim/     case manager, scenarios (precipitant × background × circumstances), bedside encounters, procedure mini-games
src/core/    state/save, notebook (mistakes), ranks, careers, audio
src/ui/      DOM kit, HUD/minimap, quiz runner, ECG renderer, tablet, screens, memo (values session)
```

## Finding your way

- **Click to visit a patient:** a large, glowing **🚶 Go there** button sits in the middle of the screen while you are on shift, naming the next patient and bed (also **🚶 Go to bedside** in Tablet → Patients, or tap the red deterioration alert). One press and the nurse walks there **fully automatically**: the route is planned around walls and furniture, doors open on the way and the lift is taken between floors (also from home). The journey cannot be stopped or steered — movement keys, the joystick, looking around and E are ignored until you arrive — and a "Walking to… · automatic" chip shows the destination. On arrival the patient's care opens.

- A **compass at the top of the screen** always points to where you should go next, with the place and the distance. A glowing **arrow at your feet** points the same way and a **beacon of light** marks the spot. When the destination is on another floor or in another building, it first sends you to the right elevator or entrance.
- When you reach something you can use, a pulsing prompt says **Press E to use** (keyboard) or **TAP to use** (touch), and phones show a large **TAP** button.
- The joystick on phones is labelled **MOVE**; drag on the right side to turn the view.
- **Shoulder camera:** the camera follows just above and behind the nurse's shoulder, close enough to see what the nurse sees. At the bedside it frames the nurse and the patient from the nurse's side of the bed, choosing a spot with a clear view (walls, curtains and passers-by never block it).
- **Movement is never left locked.** When care ends, you can walk again at once. If the stick or the movement keys do nothing, a note says why, for example that a bedside panel or another window is still open.

- Outside, the pointer leads to whichever hospital entrance (main doors or the Emergency Department) makes the shorter walk. Inside, it leads to the nearest exit for where you are going.
- The nurse moves in small sub-steps, so walls, doors, parked cars and moving traffic are solid, even at low frame rates.

## Performance

- **Fast loading:** the menu appears as soon as the 3D world is built; the 100,000+ question bank finishes building in the background. Painted scenery textures are saved in the browser after the first visit, so later visits skip the slowest part of loading. Phones and Low quality paint textures at half resolution.
- **Split download, kept on the device:** the game downloads as five pieces in parallel: the 3D engine, the world, the data, the question bank and the game code. Each piece has its own cache name, so after an update you only download the pieces that changed. The 3D engine rarely changes. A service worker (`public/sw.js`) keeps these files on the device, so later visits start without downloading them again and still open when the network is down. The page itself always comes from the network first, so updates arrive straight away.
- **Full screen in landscape:** on phones and tablets, the first tap anywhere switches the game to full screen and locks it to landscape. If you leave full screen (back button or swipe), the next tap restores it. Until then, the game is already turned sideways. Browsers only allow full screen after a tap, so the game cannot switch before you touch the screen. iPhone Safari has no full-screen mode for web pages, so on iPhone a one-time tip suggests Add to Home Screen. The app icon then opens the game full screen in landscape.
- **Auto graphics:** unless you pick a level, graphics quality is chosen from your network (connection type, speed, data saver) and device (memory, CPU cores), and changes automatically if the connection changes. Settings → Graphics quality → Auto.
- **Smooth play:** characters on other floors, or far away, are not drawn, and distant characters drop their small details. Only bedside monitors within reading distance animate. If frames run slow, the game lowers its render resolution automatically (down to 55%) and raises it again when there is headroom. If it is still slow at the lowest resolution, it drops ambient occlusion and then glow for that session. Shadows redraw every other frame. While a full-screen window (quiz, station, tablet) covers the world, the 3D scene behind it is drawn about 10 times a second and the minimap pauses, so the window itself stays smooth.
- **Game speed:** movement, animation and the world run at 1.75x. The in-game clock keeps its own rate (Settings → Game clock speed).

## Updates and saves

- **Background updates:** the game checks for a fresher version every few minutes and whenever you come back to the tab. A new version downloads quietly in the background, then installs itself at a safe moment (while the tab is hidden, or after 45 seconds of no input with nothing open), saving your progress first. You see a short "Updated to the latest version" note.
- **Saves are protected:** progress is stored in your browser with a backup copy (refreshed on every save) and a daily snapshot. If the main save is ever missing or damaged, the game restores it from the backup automatically and tells you.

## Hosting and protection (Vercel)

The game is hosted on **Vercel**. `vercel.json` builds with `npm run build` (Vite) and serves `dist/`, with these security headers on every response:
- **Content-Security-Policy**: scripts and styles only from the site's own files (no inline scripts, no inline style blocks or attributes, no `eval`); no plugins, form posts or `<base>` changes; the only frame allowed is Google search (hold a word), and the only outside requests are the look-up panel's Wikipedia and Wiktionary queries (and Wikipedia images); never framed by another site; every request upgraded to HTTPS.
- **HSTS** for two years (`includeSubDomains`). Add `preload` only once every subdomain serves HTTPS and you mean to submit the domain to the browser preload list.
- **Permissions-Policy** switches off what the game never uses: camera, microphone, location, payment, USB, serial, HID, MIDI, screen capture, sensors, VR, wake lock, picture-in-picture, passkey prompts, ad-topic tracking, idle detection, local fonts, one-time codes, window management, clipboard reading and protected media. Only fullscreen and sound (own site) are allowed.
- **Isolation and leak protection**: `Cross-Origin-Opener-Policy` and `Cross-Origin-Resource-Policy` same-origin, `Origin-Agent-Cluster`, `X-Frame-Options: DENY`, `nosniff`, `strict-origin-when-cross-origin` referrers, no cross-domain policy files, no DNS prefetching, `noarchive`.
- **Caching**: built files under `/assets` for a year; `index.html` and `version.json` are always re-checked so updates are seen.

Node 20.19 or newer is needed (`engines` in `package.json`). The boot screen's styles live in `public/boot.css` so the policy needs no inline styles.

**Vercel dashboard settings worth turning on** (they cannot be set from the repository):
- *Deployment Protection → Vercel Authentication* for preview deployments, so only your team can open previews.
- *Firewall*: the managed bot protection rule set, and *Attack Challenge Mode* if the site is ever flooded with traffic.
- *Git → fork protection* (on by default) so pull requests from forks cannot run builds with your settings.
- Two-factor sign-in on the Vercel and GitHub accounts.

`netlify.toml` holds the same settings, so the game can still be deployed on Netlify too.

Copy deterrents:
- The production build only runs on the hosts it was deployed to. On Vercel, the production domain, `<project>.vercel.app`, and preview addresses that end in your own team's name are baked in at build time (from `VERCEL_PROJECT_PRODUCTION_URL`, `VERCEL_URL` and `VERCEL_BRANCH_URL`), so a look-alike project on another team's account is refused; on Netlify, `URL` / `DEPLOY_PRIME_URL` and the site's deploy previews. Add any other custom domains with the `ALLOWED_HOSTS` environment variable (comma-separated) in the project settings. A copied build re-hosted elsewhere shows "not authorised" instead of the game.
- No source maps; code is minified with comments stripped.
- Right-click, text selection and the usual save, view-source and developer-tool shortcuts are switched off.

Anything a browser runs can still be captured by a determined person, so these raise the effort rather than make copying impossible. The code is not licensed for reuse: see `LICENSE`.
