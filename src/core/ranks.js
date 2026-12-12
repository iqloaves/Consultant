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
    scope: 'Expert practice, leadership, education and research — the summit of the Nurse Plus pathway.',
    real: 'Real world: consultant posts combine expert clinical practice, research and strategic leadership.',
    req: { days: 185, shifts: 148, answered: 8800, accuracy: 0.82, adv: 2100, exp: 960, discharged: 165, procedures: 390, exam: { n: 80, pass: 0.82 } },
  },
];

export const DOCTOR_RANKS = ['House Officer (Intern)', 'Medical Officer / Junior Resident', 'Registrar / Senior Resident', 'Senior Registrar / Fellow', 'Consultant Physician / Surgeon'];

export const REQ_LABELS = {
  days: ['In-game days worked', (v) => v], shifts: ['Completed shifts', (v) => v], answered: ['Questions answered', (v) => v],
  accuracy: ['Rolling accuracy (last 200)', (v) => Math.round(v * 100) + '%'], adv: ['Advanced questions correct', (v) => v], exp: ['Expert questions correct', (v) => v],
  discharged: ['Patients safely discharged', (v) => v], procedures: ['Procedures performed', (v) => v], exam: ['Promotion exam passed', () => 'Pass'],
};

/** Progress toward the next rank. Returns {next, items:[{key,label,have,need,ok}], ready} */
export function rankProgress(state) {
  const next = NURSE_RANKS[state.rank + 1];
  if (!next) return { next: null, items: [], ready: false };
  const s = state.stats;
  const recent = s.recent || [];
  const acc = recent.length ? recent.filter(Boolean).length / recent.length : 0;
  const procs = Object.values(s.procedures || {}).reduce((a, b) => a + b, 0);
  const have = { days: s.daysWorked || 0, shifts: s.shifts, answered: s.answered, accuracy: acc, adv: s.advCorrect, exp: s.expCorrect, discharged: s.discharged, procedures: procs };
  const items = [];
  for (const [k, need] of Object.entries(next.req)) {
    if (k === 'exam') continue;
    const h = have[k] ?? 0;
    items.push({ key: k, label: REQ_LABELS[k][0], have: k === 'accuracy' ? REQ_LABELS[k][1](h) : Math.floor(h), need: k === 'accuracy' ? REQ_LABELS[k][1](need) : need, ok: h >= need, frac: Math.min(1, need ? h / need : 1) });
  }
  if (recent.length < 50) { const a = items.find((i) => i.key === 'accuracy'); if (a) { a.ok = false; a.have += ` (${recent.length}/50 answered)`; } }
  const ready = items.every((i) => i.ok);
  items.push({ key: 'exam', label: `Promotion exam — ${next.req.exam.n} questions, pass mark ${Math.round(next.req.exam.pass * 100)}%`, have: ready ? 'Unlocked' : 'Locked', need: 'Pass', ok: false, frac: ready ? 0.5 : 0 });
  return { next, items, ready };
}
