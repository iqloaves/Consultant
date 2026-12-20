# Expanding the question banks

When the instruction is **"expand banks"**, grow *every* bank together — the
hand-written cores, the knowledge bases the generators draw from, and the
generators themselves — so all domains and all four difficulty tiers grow in
step. Item styles mirror the main international licensure, computer-based board and
clinical-station formats. **No trademarked exam names appear anywhere in the
game.** Use only the generic labels: *Licensure-style*, *Board CBT-style* and
*Clinical Station-style*.

Run `npm run bank:stats` before and after. It prints totals by category and
tier, and it fails the trademark scan if a banned name slips in.

## Where the questions come from

| Source | File | What to add |
| --- | --- | --- |
| Core: fundamentals, safety, infection prevention, leadership and delegation, ethics and law | `src/data/questions/core1.js` | Hand-written items: `q(cat, d, stem, opts, ans, rationale)` or ordering items `ord(cat, d, stem, steps, rationale)` |
| Core: maternal and newborn, paediatrics, mental health, adult health, clinical stations | `src/data/questions/core2.js` | Same format |
| Pharmacology (≈17 templates per drug) | `src/data/drugs.js` → `genPharm.js` | Add a drug object. Every field becomes several items automatically. |
| Clinical reasoning, management, complications, teaching, timelines, unfolding cases | `src/data/conditions*.js` → `genClinical.js`, `genCases.js` | Add a condition object. It produces about 60 items, two 6-step case studies, and a playable bedside patient. |
| Dosage calculation (20 families) | `genCalc.js` | Add drugs and strengths to the tables (`TABS`, `LIQ`, `INJ`, `MGKG`, `DAILY`, `TITRATE`, `RECON`) or add a family |
| Labs, ABGs, ECG, scores, isolation, milestones | `src/data/labs.js` → `genInterp.js` | Add lab rows, rhythms, isolation pairs or milestones |
| Bedside procedures | `src/data/procedures.js` | Steps, pose, mini-game and knowledge check |
| Skills stations, delegation, "who first", infection control, safety, ethics/law, immediate actions | `genCore.js` (stations are built from `procedures.js`) | Add rows to `UAP`/`EN`/`RN`, `PTS` (with acuity 1–4), `ISO`, `PRESSURE`, `POSITIONS`, `ETHS`, `LAW`, `SITU` |
| Mental health, maternal & newborn, paediatrics | `genSpecialty.js` | Add rows to `TC`, `DEFENCE`, `MHFACTS`, `CTG`, `MATFACTS`, `AGES`, `PLAY`, `PEDFACTS` |
| Ethics & law, leadership, fundamentals, infection, mental health, patient education | `genProfessional.js` | Add rows to `ETHLAW`, `LEAD`, `FUND`, `INFX`, `MHQ`, `EDQ` (and their `*_SATA` lists), `PRINC` × `SETTINGS`, `CONCERNS` |
| More drugs, side effects of every drug, when to hold/stop/continue | `src/data/drugs2.js` (new drugs) and `src/data/drugExtra.js` (side effects, `stop`, `cont` for the original drugs) → `genPharm2.js` | Add a drug with `se: 'a\|b\|c'`, `stop` and `cont`. Each drug gives side-effect, discontinuation, continuation, uses-in-conditions and reverse-contraindication items. |
| First-line treatment, what to avoid, second line, positions, hold/continue/stop decisions, drugs used in conditions | `src/data/therapeutics.js` → `genTherapeutics.js` | Add rows to `FIRST_LINE`, `POSITIONS`, `DECISIONS` or `COND_DRUGS` |
| Nursing and medical school syllabus: anatomy, physiology, biochemistry, genetics, microbiology, pathology, pharmacokinetics, nutrition, community health, research, clinical signs, fractures, investigations, specialties | `src/data/syllabus.js` → `genSyllabus.js` | Add rows to the tables (`CRANIAL`, `NERVES`, `HORMONES`, `MICROBES`, `PATH`, `SIGNS`, `FRACTURES`, …) |
| Emergencies (recognition, first action, drug/dose, next step, pitfalls) and contraindications to procedures, positions and drugs | `src/data/emergencies.js` → `genEmergency.js` | Add rows to `EMERG` or `CONTRA` |
| Nursing diagnosis and care planning (NANDA-I taxonomy style), ICD-11 codes and chapters, SNOMED CT hierarchies and concept IDs | `src/data/coding.js` → `genCoding.js` | Add rows to `NDX`, `NDX_FACTS`, `ICD11`, `CODING_FACTS`, `SNOMED_TAGS`, `SNOMED_IDS` |
| Correcting medication and clinical errors, error-prone abbreviations, lab results in context (contribution to the condition, cause, action), drug–lab monitoring, NIC/NOC-style interventions and outcomes | `src/data/clinical2.js` → `genErrorsLabs.js` | Add rows to `ERRORS`, `ABBREV`, `LAB_CASES`, `DRUG_LAB`, `NIC_NOC`, `NOC_FACTS` |
| Conditions and care plans: features, vital signs, confirming test, expected test results with normal ranges, ruling out differentials, nursing diagnoses, interventions, first-line management, condition-specific sudden events, complications, teaching, unfolding case | `src/data/careplans/*.js` (by system) and `NORMS` in `src/data/careplans/index.js` → `genCarePlans.js` | Add a `C(name, system, unit, features, vitals, [confirm test, finding], [[test, expected]], [[differential, how to rule it out]], [nursing diagnoses], [interventions], [management], [[event, what to do]], 'complications, comma separated', [teaching])` row. Add a test's normal range to `NORMS` (or an alias in `ALIAS`). Rule-out text must be a finding that makes the differential *less* likely. |
| Multidisciplinary team drills (talk to staff in the hospital) | `src/world/world.js` → `spawnMDT()` | Add a staff member with `role`, `line`, `about` and either `cats` or a regex `re` to pick related questions |
| Adaptive exam blueprint | `bank.js` → `EXAM_BLUEPRINT` | Category weights used by promotion and mock exams |

## Rules for every new item

1. **Write it yourself.** Model the *style* of real exam items (priority,
   delegation, select-all, ordered steps, calculations, "most likely",
   "requires further teaching", unfolding cases). Never copy real past papers.
2. **Give a rationale** that explains why the answer is right and, where
   useful, why each distractor is wrong (the `why` array).
3. **Set the difficulty honestly**:
   - 1, Beginner: recall.
   - 2, Intermediate: application.
   - 3, Advanced: analysis or prioritisation.
   - 4, Expert: synthesis, multi-step reasoning, rare traps.

   Every domain needs all four tiers, because sessions interleave them for
   every rank.
4. **Use distractors from another body system or class** so they are
   unambiguously wrong. The `GENERIC` filter in `common.js` keeps
   universally correct actions (monitoring, analgesia, escalation) out of
   distractor pools.
5. **Keep IDs stable.** Generated IDs come from the data keys, so saved
   progress stays valid. Add to lists; don't reorder them.

## Checklist for an "expand banks" pass

- [ ] At least 10 new hand-written items in each core domain, spread across tiers 1–4
- [ ] At least 10 new drugs, especially high-alert drugs, paediatric and obstetric drugs, and region-relevant anti-infectives and antimalarials
- [ ] At least 4 new conditions, with full `hx`, `exam`, `ix`, `ddx`, `mx`, `orders`, `comps`, `teach`, `wrongTeach`, `proc` and `timeline`
- [ ] New calculation table entries
- [ ] New lab rows and rhythms where relevant
- [ ] `npm run bank:stats` shows growth in every category and a clean trademark scan
- [ ] `npm run build` succeeds
