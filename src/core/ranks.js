// Unified Nurse Plus ladder — merges common grade structures (e.g., Nigerian
// public-service nursing grades, US/Canadian clinical ladders, UK/Australian
// banding) into one progression starting at the BNSc graduate.
// Requirements are deliberately demanding: promotion takes sustained effort
// across shifts, real patient outcomes, hard questions and a formal exam.

export const NURSE_RANKS = [
  {
    title: 'BNSc Graduate · Intern Nurse', short: 'Intern', band: 'Entry',
    equiv: { Nigeria: 'Intern Nurse (1-year internship after BNSc)', USA: 'New graduate nurse awaiting licensure / nurse residency', Canada: 'Graduate nurse (GN) awaiting licensure', 'UK/Australia': 'Newly qualified nurse (preceptorship)' },
    scope: 'Supervised care of stable patients; vital signs, medication rounds under supervision, documentation, basic procedures.',
    real: 'Real world: about 12 months of internship or residency/preceptorship before full independent practice.',
    req: null,
  },
  {
    title: 'Registered Nurse · Nursing Officer II', short: 'RN / NO II', band: 'Registered',
    equiv: { Nigeria: 'Nursing Officer II (CONHESS 7)', USA: 'Registered Nurse (Clinical Nurse I)', Canada: 'Registered Nurse', 'UK/Australia': 'Staff Nurse (Band 5 / RN Level 1)' },
    scope: 'Independent care of an allocation of ward patients; admissions, clerking, IV therapy, escalation.',
    real: 'Real world: entry after passing the national licensure examination; typically 2–3 years before the next grade.',
    req: { days: 6, shifts: 4, answered: 200, accuracy: 0.65, adv: 30, exp: 8, discharged: 3, procedures: 8, exam: { n: 30, pass: 0.65 } },
  },
  {
    title: 'Nursing Officer I · Clinical Nurse II', short: 'NO I / CN II', band: 'Registered',
    equiv: { Nigeria: 'Nursing Officer I (CONHESS 8)', USA: 'Clinical Nurse II', Canada: 'RN with specialty orientation', 'UK/Australia': 'Senior Staff Nurse (Band 5–6)' },
    scope: 'Higher-acuity patients, ICU/ER rotations, precepting students.',
    real: 'Real world: about 3 years per grade in the Nigerian service structure; 2–4 years on US/Canadian clinical ladders.',
    req: { days: 14, shifts: 10, answered: 550, accuracy: 0.68, adv: 90, exp: 25, discharged: 8, procedures: 22, exam: { n: 35, pass: 0.68 } },
  },
  {
    title: 'Senior Nursing Officer · Clinical Nurse III', short: 'SNO / CN III', band: 'Senior',
    equiv: { Nigeria: 'Senior Nursing Officer (CONHESS 9)', USA: 'Clinical Nurse III', Canada: 'RN with specialty certification', 'UK/Australia': 'Charge Nurse / Deputy Sister (Band 6)' },
    scope: 'Shift coordination, complex cases, rapid-response first responder.',
    real: 'Real world: usually 6–8 years post-registration; often needs a specialty certificate.',
    req: { days: 24, shifts: 18, answered: 1000, accuracy: 0.70, adv: 180, exp: 55, discharged: 16, procedures: 40, exam: { n: 40, pass: 0.70 } },
  },
  {
    title: 'Principal Nursing Officer · Charge Nurse', short: 'PNO / Charge', band: 'Senior',
    equiv: { Nigeria: 'Principal Nursing Officer (CONHESS 10)', USA: 'Charge Nurse / Clinical Nurse IV', Canada: 'Charge Nurse', 'UK/Australia': 'Ward Sister / Charge Nurse (Band 6–7)' },
    scope: 'Ward leadership, allocation and delegation, incident management.',
    real: 'Real world: roughly 9–12 years of experience; leadership training expected.',
    req: { days: 36, shifts: 28, answered: 1600, accuracy: 0.72, adv: 300, exp: 100, discharged: 26, procedures: 65, exam: { n: 45, pass: 0.72 } },
  },
  {
    title: 'Assistant Chief Nursing Officer · Clinical Nurse Specialist', short: 'ACNO / CNS', band: 'Advanced',
    equiv: { Nigeria: 'Assistant Chief Nursing Officer (CONHESS 11)', USA: 'Clinical Nurse Specialist (master’s)', Canada: 'Clinical Nurse Specialist', 'UK/Australia': 'Clinical Nurse Specialist (Band 7)' },
    scope: 'Specialty expertise, protocols, teaching and complex-case consultation.',
    real: 'Real world: master’s-level preparation is common; ~12–15 years into a career.',
    req: { days: 50, shifts: 40, answered: 2300, accuracy: 0.74, adv: 450, exp: 160, discharged: 38, procedures: 95, exam: { n: 50, pass: 0.74 } },
  },
  {
    title: 'Chief Nursing Officer · Nurse Manager', short: 'CNO / Manager', band: 'Advanced',
    equiv: { Nigeria: 'Chief Nursing Officer (CONHESS 12)', USA: 'Nurse Manager', Canada: 'Patient Care Manager', 'UK/Australia': 'Matron / Nurse Unit Manager (Band 8a)' },
    scope: 'Unit management, staffing, quality and safety outcomes.',
    real: 'Real world: often 15+ years with management qualifications.',
    req: { days: 66, shifts: 54, answered: 3100, accuracy: 0.75, adv: 640, exp: 240, discharged: 52, procedures: 130, exam: { n: 55, pass: 0.75 } },
  },
  {
    title: 'Advanced Practice Nurse · Nurse Practitioner', short: 'APN / NP', band: 'Advanced Practice',
    equiv: { Nigeria: 'Advanced practice / Nurse Specialist roles (emerging)', USA: 'Nurse Practitioner (MSN/DNP, prescriptive authority)', Canada: 'Nurse Practitioner', 'UK/Australia': 'Advanced Nurse Practitioner / Nurse Practitioner' },
    scope: 'Diagnose, order investigations, prescribe within scope — the Nurse Plus knowledge standard equals a physician’s for clinical reasoning.',
    real: 'Real world: graduate degree plus supervised advanced-practice hours (typically 2–3 years of study after significant RN experience).',
    req: { days: 85, shifts: 70, answered: 4000, accuracy: 0.77, adv: 860, exp: 340, discharged: 70, procedures: 170, exam: { n: 60, pass: 0.77 } },
  },
  {
    title: 'Assistant Director of Nursing', short: 'ADN', band: 'Executive',
    equiv: { Nigeria: 'Assistant Director of Nursing Services (CONHESS 13)', USA: 'Assistant Director of Nursing', Canada: 'Associate Director', 'UK/Australia': 'Senior Matron / Assistant Director (Band 8b)' },
    scope: 'Multi-unit leadership, policy, workforce planning.',
    real: 'Real world: about 20 years of progressive leadership.',
    req: { days: 105, shifts: 86, answered: 5000, accuracy: 0.78, adv: 1100, exp: 460, discharged: 90, procedures: 215, exam: { n: 65, pass: 0.78 } },
  },
  {
    title: 'Deputy Director of Nursing', short: 'DDN', band: 'Executive',
    equiv: { Nigeria: 'Deputy Director of Nursing Services (CONHESS 14)', USA: 'Associate Chief Nursing Officer', Canada: 'Director of Patient Care', 'UK/Australia': 'Deputy Director of Nursing (Band 8c–8d)' },
    scope: 'Hospital-wide quality, safety, education and governance.',
    real: 'Real world: senior executive experience; often a doctoral or MBA-level qualification.',
    req: { days: 128, shifts: 104, answered: 6100, accuracy: 0.79, adv: 1380, exp: 600, discharged: 112, procedures: 265, exam: { n: 70, pass: 0.79 } },
  },
  {
    title: 'Director of Nursing Services · Chief Nurse Executive', short: 'DNS / CNE', band: 'Executive',
    equiv: { Nigeria: 'Director of Nursing Services (CONHESS 15)', USA: 'Chief Nursing Officer / Chief Nurse Executive', Canada: 'Chief Nursing Executive', 'UK/Australia': 'Director of Nursing / Chief Nurse (Band 9 / Executive)' },
    scope: 'Leads nursing across the institution; accountable for standards of care.',
    real: 'Real world: the top executive nursing post, typically 25+ years into a career.',
    req: { days: 154, shifts: 124, answered: 7300, accuracy: 0.80, adv: 1700, exp: 760, discharged: 136, procedures: 320, exam: { n: 75, pass: 0.80 } },
  },
  {
    title: 'Nurse Consultant', short: 'Consultant', band: 'Consultant',
    equiv: { Nigeria: 'Consultant Nurse / Clinical Professor of Nursing', USA: 'Doctor of Nursing Practice — clinical consultant', Canada: 'Clinical Nurse Consultant', 'UK/Australia': 'Consultant Nurse (Band 8c+)' },
    scope: 'Expert practice, leadership, education and research — the summit of both nursing pathways.',
    real: 'Real world: consultant posts combine expert clinical practice, research and strategic leadership.',
    req: { days: 185, shifts: 148, answered: 8800, accuracy: 0.82, adv: 2100, exp: 960, discharged: 165, procedures: 390, exam: { n: 80, pass: 0.82 } },
  },
];

export const DOCTOR_RANKS = ['House Officer (Intern)', 'Medical Officer / Junior Resident', 'Registrar / Senior Resident', 'Senior Registrar / Fellow', 'Consultant Physician / Surgeon'];

// ---- Promotion is earned, never given ---------------------------------------
// The base numbers above are hardened here: more questions, more hard and
// expert items answered correctly, higher accuracy over a full answer window,
// mastery in every domain of the pathway, a safety record (medication errors
// caught), and a harder promotion exam with a cooldown after a fail. If any
// requirement is not met, the nurse simply stays at the current rank.
const round = (v, k) => Math.round(v / k) * k;
NURSE_RANKS.forEach((r, i) => {
  if (!r.req) return;
  const q = r.req;
  q.answered = round(q.answered * 1.6, 50); q.adv = round(q.adv * 1.6, 5); q.exp = round(q.exp * 1.8, 5);
  q.days = Math.round(q.days * 1.3); q.shifts = Math.round(q.shifts * 1.3); q.discharged = Math.round(q.discharged * 1.3); q.procedures = Math.round(q.procedures * 1.3);
  q.accuracy = Math.min(0.88, +(q.accuracy + 0.04).toFixed(2));
  q.domains = { minN: 4 + 4 * i, acc: Math.min(0.8, +(0.6 + 0.02 * i).toFixed(2)), share: [0, 0.5, 0.6, 0.7, 0.8, 0.9][i] ?? 1 };
  q.safety = { caught: 2 * i + 1, rate: Math.min(0.85, +(0.7 + 0.015 * i).toFixed(3)) };
  q.window = i === 1 ? 100 : 200;
  // adaptive exams push difficulty up as you succeed, so a pass needs BOTH a raw
  // score and a final ability estimate that rises with rank (Expert ≈ 4)
  q.exam = { n: q.exam.n + 10, pass: Math.min(0.75, +(0.6 + 0.015 * i).toFixed(3)), theta: +(2.4 + 0.14 * i).toFixed(2) };
});

// Domains each pathway must master. Nurse Plus includes every medical-doctor
// domain; Nurse Lite covers every domain exams test, at less depth.
export const CORE_DOMAINS = ['Fundamentals & Safety', 'Infection Prevention', 'Leadership, Delegation & Prioritisation', 'Ethics, Law & Professional Practice', 'Maternal & Newborn', 'Paediatrics', 'Mental Health', 'Adult Health', 'Clinical Skills Stations', 'Pharmacology', 'Management & Prioritisation', 'Situational Judgement', 'Patient Education', 'Dosage Calculation', 'Laboratory & ABG Interpretation', 'ECG & Rhythm Recognition', 'Clinical Reasoning & Diagnosis', 'Emergencies & Resuscitation', 'Contraindications', 'Nursing Diagnosis & Care Planning', 'Medication & Clinical Error Correction', 'Patient Positioning', 'Community & Public Health', 'Therapeutics & First-Line Treatment', 'Clinical Scores & Formulas', 'Conditions & Care Plans'];
export const PLUS_DOMAINS = [...CORE_DOMAINS, 'Basic Medical Sciences', 'Pathology & Microbiology', 'Surgery & Medical Specialties', 'Clinical Coding & Terminology', 'Unfolding Case Studies', 'Rationales'];
export const domainsFor = (career) => (career === 'nurselite' ? CORE_DOMAINS : PLUS_DOMAINS);

export const REQ_LABELS = {
  days: ['In-game days worked', (v) => v], shifts: ['Completed shifts', (v) => v], answered: ['Questions answered', (v) => v],
  accuracy: ['Rolling accuracy (last 200)', (v) => Math.round(v * 100) + '%'], adv: ['Advanced questions correct', (v) => v], exp: ['Expert questions correct', (v) => v],
  discharged: ['Patients safely discharged', (v) => v], procedures: ['Procedures performed', (v) => v], exam: ['Promotion exam passed', () => 'Pass'],
  domains: ['Domains mastered', (v) => v], safety: ['Medication errors caught', (v) => v],
};

/** Progress toward the next rank. Returns {next, items:[{key,label,have,need,ok}], ready} */
export function rankProgress(state) {
  const next = NURSE_RANKS[state.rank + 1];
  if (!next) return { next: null, items: [], ready: false };
  const s = state.stats; const q = next.req;
  const recent = s.recent || [];
  const acc = recent.length ? recent.filter(Boolean).length / recent.length : 0;
  const procs = Object.values(s.procedures || {}).reduce((a, b) => a + b, 0);
  const have = { days: s.daysWorked || 0, shifts: s.shifts, answered: s.answered, accuracy: acc, adv: s.advCorrect, exp: s.expCorrect, discharged: s.discharged, procedures: procs };
  const items = [];
  for (const k of ['days', 'shifts', 'answered', 'accuracy', 'adv', 'exp', 'discharged', 'procedures']) {
    const need = q[k]; const hv = have[k] ?? 0;
    items.push({ key: k, label: REQ_LABELS[k][0], have: k === 'accuracy' ? REQ_LABELS[k][1](hv) : Math.floor(hv), need: k === 'accuracy' ? REQ_LABELS[k][1](need) : need, ok: hv >= need, frac: Math.min(1, need ? hv / need : 1) });
  }
  const a = items.find((i) => i.key === 'accuracy');
  a.label = `Rolling accuracy (last ${q.window} answers)`;
  if (recent.length < q.window) { a.ok = false; a.have += ` (${recent.length}/${q.window} answered)`; a.frac = Math.min(a.frac, recent.length / q.window); }
  // domain mastery
  const doms = domainsFor(state.career);
  const mastered = doms.filter((c) => { const v = s.byCat?.[c]; return v && v[0] >= q.domains.minN && v[1] / v[0] >= q.domains.acc; });
  const needD = Math.ceil(doms.length * q.domains.share);
  const weak = doms.filter((c) => !mastered.includes(c));
  items.push({ key: 'domains', label: `Domains mastered (≥ ${q.domains.minN} answered at ≥ ${Math.round(q.domains.acc * 100)}% each)`, have: `${mastered.length}/${doms.length}`, need: `${needD}/${doms.length}`, ok: mastered.length >= needD, frac: Math.min(1, mastered.length / needD), weak });
  // safety record
  const caught = s.errorsCaught || 0, missed = s.errorsMissed || 0; const rate = caught + missed ? caught / (caught + missed) : 0;
  items.push({ key: 'safety', label: `Medication errors caught on shift (catch rate ≥ ${Math.round(q.safety.rate * 100)}%)`, have: `${caught} · ${Math.round(rate * 100)}%`, need: `${q.safety.caught} · ${Math.round(q.safety.rate * 100)}%`, ok: caught >= q.safety.caught && rate >= q.safety.rate, frac: Math.min(1, caught / q.safety.caught) * (rate >= q.safety.rate ? 1 : 0.6) });
  // exam cooldown after a failed attempt at this rank
  const tries = (s.exams || []).filter((e) => e.rank === state.rank + 1);
  let fails = 0; for (let i = tries.length - 1; i >= 0 && !tries[i].passed; i--) fails++;
  const last = tries[tries.length - 1];
  let cooldown = null;
  if (last && !last.passed) {
    const waitDays = fails >= 3 ? 4 : 2; const moreQ = fails >= 3 ? 200 : 120;
    const dLeft = waitDays - (state.day - last.day); const qLeft = moreQ - (s.answered - (last.answered ?? s.answered));
    if (dLeft > 0 || qLeft > 0) cooldown = { dLeft: Math.max(0, dLeft), qLeft: Math.max(0, qLeft), fails };
    items.push({ key: 'retake', label: `Retake after a failed exam (${fails} consecutive fail${fails > 1 ? 's' : ''}): wait ${waitDays} days and answer ${moreQ} more questions`, have: cooldown ? `${cooldown.dLeft} day(s), ${cooldown.qLeft} questions to go` : 'Ready', need: 'Ready', ok: !cooldown, frac: cooldown ? 0.3 : 1 });
  }
  const ready = items.every((i) => i.ok);
  items.push({ key: 'exam', label: `Promotion exam — ${q.exam.n} adaptive questions: score ≥ ${Math.round(q.exam.pass * 100)}% AND final ability ≥ ${q.exam.theta.toFixed(2)} / 4`, have: ready ? 'Unlocked' : 'Locked', need: 'Pass', ok: false, frac: ready ? 0.5 : 0 });
  return { next, items, ready, weak, cooldown };
}
