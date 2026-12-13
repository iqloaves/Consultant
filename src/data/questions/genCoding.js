// Nursing diagnosis & care planning (taxonomy-style), ICD-11 classification
// and SNOMED CT terminology.
import { NDX, NDX_DOMAINS, NDX_FACTS, ICD11, ICD11_CHAPTERS, CODING_FACTS, SNOMED_TAGS, SNOMED_IDS } from '../coding.js';
import { rngFor, sba, sata, clampD, shuffle } from './common.js';

const ND = 'Nursing Diagnosis & Care Planning', CD = 'Clinical Coding & Terminology';
const lc = (s) => (s && !/^([A-Z0-9]{2}|[A-Z]\. )/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const TYPE = { P: 'Problem-focused (actual)', R: 'Risk', H: 'Health promotion', S: 'Syndrome' };

const chapterOf = (code) => {
  const c = code[0];
  if (/[1-9]/.test(c)) return ICD11_CHAPTERS[+c - 1];
  const map = { A: 10, B: 11, C: 12, D: 13, E: 14, F: 15, G: 16, H: 17, J: 18, K: 19, L: 20, M: 21, N: 22, P: 23, Q: 24, R: 25, S: 26 };
  return ICD11_CHAPTERS[map[c] - 1];
};

export function genCoding() {
  const out = [];
  const push = (x) => x && out.push(x);

  NDX.forEach(([label, type, dom, cue, rel, aeb, med, iv, outc, lvl], i) => {
    const r = rngFor('ndx' + i);
    const m = (sub, d, style = 'licensure') => ({ cat: ND, sub, d: clampD(d), style });
    const diff = NDX.filter((x, j) => j !== i && x[2] !== dom && x[6] !== med);
    const pk = (c) => shuffle(r, diff).slice(0, 3).map((x) => ({ t: x[c], why: `This fits "${x[0]}".` }));
    push(sba(`ndc-${i}`, m('Identifying nursing diagnoses', lvl), `${cue}. Which nursing diagnosis is most appropriate?`, label, pk(0),
      `${label} (${TYPE[type].toLowerCase()} diagnosis)${type === 'R' ? ` — risk factors: ${rel}` : ` related to ${rel}${aeb ? ` as evidenced by ${aeb}` : ''}`}.`));
    push(sba(`ndi-${i}`, m('Nursing interventions', lvl + 1), `Nursing diagnosis: ${label}. Which nursing intervention is the priority?`, iv, pk(7), `${iv}.`));
    push(sba(`ndo-${i}`, m('Expected outcomes & evaluation', lvl + 1, 'board'), `Which is the most appropriate expected outcome for the nursing diagnosis "${lc(label)}"?`, outc, pk(8), `${outc}.`));
    push(sba(`ndd-${i}`, m('Taxonomy domains', Math.max(3, lvl + 1), 'board'), `In the NANDA-I taxonomy, "${label}" is classified under which domain?`, NDX_DOMAINS[dom],
      shuffle(r, NDX_DOMAINS.filter((_, j) => j !== dom)).slice(0, 3), `${label} → Domain ${dom + 1}: ${NDX_DOMAINS[dom]}.`));
    push(sba(`ndt-${i}`, m('Types of nursing diagnosis', 2), `"${label}" is which type of nursing diagnosis?`, TYPE[type],
      Object.entries(TYPE).filter(([k]) => k !== type).map(([, v]) => v), `${TYPE[type]}. Risk diagnoses describe vulnerability (no signs yet); health-promotion diagnoses show readiness to improve; syndromes are clusters.`));
    if (type === 'P' && aeb && !['Post-operative', 'Procedural', 'Admission', 'Labour', 'Postnatal', 'Bereavement'].includes(med)) {
      push(sba(`nds-${i}`, m('Writing diagnosis statements', lvl + 1, 'board'), `Which nursing diagnosis statement is correctly written for this patient: ${lc(cue)}?`,
        `${label} related to ${rel} as evidenced by ${aeb}`,
        [{ t: `${med} related to ${rel} as evidenced by ${aeb}`, why: 'A medical diagnosis is not a nursing diagnosis label.' },
         { t: `${label} related to ${aeb} as evidenced by ${rel}`, why: 'Etiology and signs are reversed.' },
         { t: `${label} related to ${lc(med)}`, why: 'Medical diagnosis used as etiology and no evidence given.' }],
        'PES: Problem related to Etiology as evidenced by Signs/symptoms.'));
    }
    if (type === 'R') push(sba(`ndr-${i}`, m('Writing diagnosis statements', lvl + 1), `Why is "${lc(label)}" written as a RISK diagnosis for this patient: ${lc(cue)}?`,
      'Risk factors are present but the problem has not yet occurred, so there are no defining characteristics', [
        'The patient has already developed the problem', 'Risk diagnoses are used only for children', 'A doctor has diagnosed the condition'],
      `Risk factors: ${rel}.`));
  });
  NDX_FACTS.forEach(([stem, ans, ds, rat, lvl], i) => push(sba(`ndf-${i}`, { cat: ND, sub: 'Nursing process', d: clampD(lvl), style: 'licensure' }, stem, ans, ds, rat)));
  // SATA: which are risk diagnoses
  for (let k = 0; k < 8; k++) {
    const r = rngFor('ndsata' + k);
    const risks = shuffle(r, NDX.filter((x) => x[1] === 'R')).slice(0, 3).map((x) => x[0]);
    const nonr = shuffle(r, NDX.filter((x) => x[1] !== 'R')).slice(0, 3).map((x) => x[0]);
    push(sata(`ndrs-${k}`, { cat: ND, sub: 'Types of nursing diagnosis', d: 2, style: 'licensure' }, 'Which of the following are RISK nursing diagnoses?', risks, nonr, 'Risk diagnoses begin "Risk for…" and have risk factors only.'));
  }

  ICD11.forEach(([code, cond], i) => {
    const r = rngFor('icd' + i);
    const ch = chapterOf(code);
    const same = ICD11.filter((x, j) => j !== i && chapterOf(x[0])[0] === ch[0]);
    const near = shuffle(r, same).concat(shuffle(r, ICD11.filter((x, j) => j !== i && chapterOf(x[0])[0] !== ch[0])));
    push(sba(`icd-${i}`, { cat: CD, sub: 'ICD-11 codes', d: 3 + (same.length >= 3 ? 1 : 0), style: 'board' }, `Which condition has the ICD-11 code ${code}?`, cond,
      near.slice(0, 3).map((x) => ({ t: x[1], why: `${x[1]} = ${x[0]}.` })), `${code} = ${cond} (Chapter ${ch[0]}: ${ch[1]}).`));
    push(sba(`icdr-${i}`, { cat: CD, sub: 'ICD-11 codes', d: 3, style: 'board' }, `What is the ICD-11 code for ${lc(cond)}?`, code,
      near.slice(0, 3).map((x) => ({ t: x[0], why: `${x[0]} = ${x[1]}.` })), `${cond} = ${code}.`));
    push(sba(`icdc-${i}`, { cat: CD, sub: 'ICD-11 chapters', d: 2, style: 'licensure' }, `In ICD-11, ${lc(cond)} is classified in which chapter?`, `Chapter ${ch[0]}: ${ch[1]}`,
      shuffle(r, ICD11_CHAPTERS.filter((x) => x[0] !== ch[0])).slice(0, 3).map((x) => `Chapter ${x[0]}: ${x[1]}`), `${cond} (${code}) → chapter ${ch[0]} (${ch[2]}).`));
  });
  ICD11_CHAPTERS.forEach(([n, title, pre], i) => {
    const r = rngFor('icdch' + i);
    push(sba(`icdp-${i}`, { cat: CD, sub: 'ICD-11 chapters', d: 3, style: 'board' }, `ICD-11 codes in the range ${pre} belong to which chapter?`, `${n}. ${title}`,
      shuffle(r, ICD11_CHAPTERS.filter((x) => x[0] !== n)).slice(0, 3).map((x) => `${x[0]}. ${x[1]}`), `${pre} → chapter ${n}: ${title}.`));
  });
  CODING_FACTS.forEach(([stem, ans, ds, rat, lvl], i) => push(sba(`cdf-${i}`, { cat: CD, sub: 'Terminologies & classifications', d: clampD(lvl), style: 'licensure' }, stem, ans, ds, rat)));

  const TAGS = [...new Set(SNOMED_TAGS.map((x) => x[1]))];
  SNOMED_TAGS.forEach(([term, tag], i) => {
    const r = rngFor('sct' + i);
    push(sba(`sctt-${i}`, { cat: CD, sub: 'SNOMED CT hierarchies', d: 3, style: 'board' }, `In SNOMED CT, the concept "${term}" belongs to which semantic tag/hierarchy?`, tag,
      shuffle(r, TAGS.filter((t) => t !== tag)).slice(0, 3), `${term} (${tag}). Disorders and findings sit under Clinical finding; procedures under Procedure; anatomy under Body structure.`));
  });
  SNOMED_IDS.forEach(([id, term], i) => {
    const r = rngFor('sctid' + i);
    push(sba(`scti-${i}`, { cat: CD, sub: 'SNOMED CT concepts', d: 4, style: 'board' }, `SNOMED CT concept ID ${id} represents which concept?`, term,
      shuffle(r, SNOMED_IDS.filter((_, j) => j !== i)).slice(0, 3).map((x) => ({ t: x[1], why: `${x[1]} = ${x[0]}.` })), `${id} | ${term} |.`));
  });
  // Terminology vs classification SATA
  for (let k = 0; k < 4; k++) {
    const r = rngFor('sctsata' + k);
    const finds = shuffle(r, SNOMED_TAGS.filter((x) => x[1] === 'finding' || x[1] === 'disorder')).slice(0, 3).map((x) => x[0]);
    const nonf = shuffle(r, SNOMED_TAGS.filter((x) => !['finding', 'disorder'].includes(x[1]))).slice(0, 3).map((x) => x[0]);
    push(sata(`scts-${k}`, { cat: CD, sub: 'SNOMED CT hierarchies', d: 3, style: 'board' }, 'Which of these SNOMED CT concepts sit in the Clinical finding hierarchy (findings and disorders)?', finds, nonf, 'Clinical finding includes (finding) and (disorder) concepts.'));
  }
  return out;
}
