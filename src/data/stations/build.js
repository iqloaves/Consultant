// Clinical skills stations: the practical-exam style procedure bank.
//
// Each source file is a template string in this compact format:
//
//   # Category                        starts a category
//   ## Title | minutes | equipment; equipment; …
//   ? The candidate brief (the scenario read before entering the station)
//   @intro @hh @ppe @priv @tray @sharps @close @comfort @doc   standard steps
//   - Step the candidate performs >> the scientific rationale
//   ! A critical step (missing it fails the station) >> rationale
//   v Variation name >> what changes and why | extra equipment; …
//
// Every procedure is a station in its standard form, and each variation is a
// station of its own (different equipment, setting or patient), so the bank
// counts procedure + variations.

const MACROS = {
  intro: ['Introduce yourself, check identity against the wristband (full name, date of birth, hospital number), explain the procedure and gain consent', 'Checking identity against the wristband prevents wrong-patient errors; informed, voluntary consent is a legal and ethical requirement before any procedure', true],
  hh: ['Clean your hands with alcohol rub or soap and water', 'Hands are the main route of cross-infection in hospital; hand hygiene before patient contact and before a clean or aseptic task breaks the chain of infection', true],
  ppe: ['Put on a disposable apron and non-sterile gloves', 'Standard precautions: a barrier against blood and body fluids protects both the patient and you'],
  priv: ['Close the curtains, keep the patient covered and position them comfortably', 'Privacy protects dignity; good positioning gives access, comfort and cooperation'],
  tray: ['Clean the tray or trolley and gather the equipment, checking expiry dates and that sterile packs are intact', 'A clean surface and in-date, intact sterile items reduce infection risk and prevent leaving the patient mid-procedure'],
  sharps: ['Discard sharps straight into the sharps bin at the point of use; never re-sheath a used needle', 'Immediate disposal at the point of use prevents needlestick injury and transmission of blood-borne viruses', true],
  close: ['Remove gloves and apron, dispose of waste in the correct stream and clean your hands', 'Removing PPE before touching clean surfaces and correct waste segregation stop the spread of organisms; hand hygiene after body fluid exposure is mandatory'],
  comfort: ['Leave the patient comfortable, with the call bell and belongings in reach', 'Patients who can reach the call bell call for help instead of getting up alone, which reduces falls'],
  doc: ['Document what was done and the findings, and report anything abnormal', 'The record is a legal document that supports continuity of care; abnormal findings need timely escalation'],
};

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const splitList = (s) => (s || '').split(';').map((x) => x.trim()).filter(Boolean);

/** Parse one source into procedures. */
export function parseStations(src) {
  const out = []; let cat = 'Clinical skills'; let cur = null;
  for (const raw of src.split('\n')) {
    const line = raw.trim(); if (!line) continue;
    if (line.startsWith('## ')) {
      const [title, mins, eq] = line.slice(3).split('|').map((x) => x.trim());
      cur = { id: slug(title), title, cat, mins: +mins || 10, eq: splitList(eq), brief: '', steps: [], variants: [] }; out.push(cur); continue;
    }
    if (line.startsWith('# ')) { cat = line.slice(2).trim(); continue; }
    if (!cur) continue;
    if (line.startsWith('? ')) { cur.brief = line.slice(2).trim(); continue; }
    if (line === '@noctx') { cur.noctx = true; continue; }
    if (line.startsWith('@')) {
      for (const m of line.split(/\s+/)) { const k = MACROS[m.slice(1)]; if (k) cur.steps.push({ t: k[0], r: k[1], crit: !!k[2], std: true }); }
      continue;
    }
    if (line.startsWith('- ') || line.startsWith('! ')) {
      const [t, r] = line.slice(2).split('>>').map((x) => x.trim());
      cur.steps.push({ t, r: r || '', crit: line[0] === '!' }); continue;
    }
    if (line.startsWith('v ')) {
      const [main, eq] = line.slice(2).split('|');
      const [name, change] = main.split('>>').map((x) => x.trim());
      cur.variants.push({ name, change: change || '', eq: splitList(eq) }); continue;
    }
  }
  return out;
}

// Patient and setting contexts that genuinely change how a bedside procedure
// is done. An examiner varies a station this way; each is a station of its
// own where the category says it applies. A procedure can opt out with @noctx.
export const CONTEXTS = {
  isolation: { name: 'Patient in contact isolation (resistant organism)', change: 'Put on apron and gloves before entering, use dedicated or single-use equipment, remove PPE inside the room and clean hands on leaving; shared equipment is cleaned with detergent and disinfectant before it leaves the room', eq: ['Isolation sign', 'Detergent wipes'] },
  latex: { name: 'Patient with a latex allergy', change: 'Confirm the allergy on the wristband and chart, use latex-free gloves and equipment throughout and keep the anaphylaxis kit nearby; latex proteins can cause anaphylaxis', eq: ['Latex-free gloves'] },
  interpreter: { name: 'Patient who does not speak the local language', change: 'Book a professional interpreter (in person or by phone) before explaining and gaining consent; family members, especially children, should not interpret clinical information', eq: [] },
  capacity: { name: 'Patient with advanced dementia who lacks capacity for this decision', change: 'Assess capacity for this specific decision; if lacking, act in the patient’s best interests, involve family or a legal proxy, use simple words and calm reassurance, and stop if the patient shows distress', eq: [] },
  community: { name: 'Community setting in the patient’s home', change: 'Risk-assess the environment first, bring your own hand rub and PPE, carry a portable sharps bin and take clinical waste away according to community policy', eq: ['Alcohol hand rub', 'Portable sharps bin'] },
  ld: { name: 'Adult with a learning disability', change: 'Make reasonable adjustments: read their hospital passport, involve the carer, use easy-read or pictures, allow extra time and check understanding before consent', eq: [] },
  bariatric: { name: 'Patient with severe obesity (BMI over 40)', change: 'Use bariatric equipment of the correct weight limit, extra staff for moving, and larger sizes of cuffs, gowns and devices; skin folds need careful inspection', eq: ['Bariatric equipment'] },
  sensory: { name: 'Patient with severe hearing and sight loss', change: 'Gain attention by gentle touch, face the patient in good light, use hearing aids, written or tactile communication, and describe each step before you do it', eq: [] },
};
// Which contexts apply to each category (procedures can still opt out).
const CAT_CTX = {
  'Infection prevention': ['latex', 'community'],
  'Personal care': ['isolation', 'capacity', 'bariatric', 'sensory', 'ld', 'interpreter'],
  'Observations and assessment': ['isolation', 'capacity', 'bariatric', 'sensory', 'interpreter', 'community'],
  'Medicines administration': ['latex', 'capacity', 'interpreter', 'community', 'ld'],
  'Intravenous therapy and specimens': ['isolation', 'latex', 'capacity', 'interpreter', 'community'],
  'Respiratory care': ['isolation', 'capacity', 'interpreter', 'community'],
  'Elimination and nutrition': ['isolation', 'latex', 'capacity', 'interpreter', 'community', 'bariatric'],
  'Wound and tissue care': ['isolation', 'latex', 'capacity', 'community', 'bariatric', 'interpreter'],
  'Moving, handling and mobility': ['capacity', 'bariatric', 'sensory', 'ld'],
  'Maternal and newborn care': ['interpreter', 'community', 'latex'],
  'Children and young people': ['interpreter', 'ld', 'latex'],
  'Communication and mental health': ['interpreter', 'sensory', 'ld'],
  'Perioperative care': ['latex', 'interpreter', 'capacity', 'bariatric'],
};

/** Procedures → stations: the standard form, one per variation and one per
 *  context that applies to its category. */
export function toStations(procs) {
  const st = [];
  for (const p of procs) {
    st.push({ id: `${p.id}~0`, proc: p, variant: null });
    p.variants.forEach((v, i) => st.push({ id: `${p.id}~${i + 1}`, proc: p, variant: v }));
    if (p.noctx) continue;
    for (const k of CAT_CTX[p.cat] || []) st.push({ id: `${p.id}~c-${k}`, proc: p, variant: { ...CONTEXTS[k], ctx: k } });
  }
  return st;
}
