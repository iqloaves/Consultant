// Nursing-degree + medical-school syllabus generator: anatomy, physiology,
// biochemistry, genetics, microbiology, pathology, pharmacokinetics,
// nutrition, community health, research methods, surgery and specialties.
// Every table yields forward and reverse items across all four tiers.
import * as S from '../syllabus.js';
import { rngFor, sba, sata, clampD, shuffle } from './common.js';

const BMS = 'Basic Medical Sciences', PM = 'Pathology & Microbiology', CPH = 'Community & Public Health', SURG = 'Surgery & Medical Specialties', PAED = 'Paediatrics';
const uniq = (a) => [...new Set(a)];
const lc = (s) => (s && !/^[A-Z0-9]{2}/.test(s) && !/^[A-Z][a-z]+'s|^[A-Z][a-z]+ [A-Z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);

// generic: table → "stem(row)" with answer col a; distractors from other rows' col a (≠ answer)
function fwd(out, id, rows, cat, sub, stem, a, rat, lvl, style) {
  rows.forEach((row, i) => {
    const ans = row[a];
    if (!ans || ans === '—') return;
    const r = rngFor(`${id}-${i}`);
    const pool = uniq(rows.filter((x, j) => j !== i && x[a] && x[a] !== '—' && x[a] !== ans).map((x) => x[a]));
    const ds = shuffle(r, pool).slice(0, 3);
    if (ds.length < 3) return;
    out.push(sba(`${id}-${i}`, { cat, sub, d: clampD(typeof lvl === 'function' ? lvl(i, row) : lvl), style: style || (i % 3 === 0 ? 'board' : 'licensure') }, stem(row), ans, ds, rat(row)));
  });
}
function facts(out, id, rows, cat, sub) {
  rows.forEach(([stem, c, d, rat, lvl], i) => out.push(sba(`${id}-${i}`, { cat, sub, d: clampD(lvl), style: i % 3 === 1 ? 'board' : 'licensure' }, stem, c, d, rat)));
}

export function genSyllabus() {
  const out = [];
  // ---------------- anatomy
  const C = S.CRANIAL;
  fwd(out, 'cn-name', C, BMS, 'Neuroanatomy', (r) => `Cranial nerve ${r[0]} is the:`, 1, (r) => `CN ${r[0]} = ${r[1]} (${r[2].toLowerCase()}): ${r[3]}.`, (i) => 1 + (i % 2));
  fwd(out, 'cn-num', C, BMS, 'Neuroanatomy', (r) => `What is the number of the ${r[1].toLowerCase()} nerve?`, 0, (r) => `${r[1]} = CN ${r[0]}.`, (i) => 1 + (i % 3));
  fwd(out, 'cn-fn', C, BMS, 'Neuroanatomy', (r) => `What is the main function of the ${r[1].toLowerCase()} nerve (CN ${r[0]})?`, 3, (r) => `${r[1]}: ${r[3]}. Tested by: ${lc(r[4])}.`, (i) => 2 + (i % 2));
  fwd(out, 'cn-test', C, BMS, 'Neuroanatomy', (r) => `Which bedside test assesses the ${r[1].toLowerCase()} nerve (CN ${r[0]})?`, 4, (r) => `CN ${r[0]} test: ${r[4]}.`, (i) => 2 + (i % 3), 'station');
  fwd(out, 'cn-les', C, BMS, 'Neuroanatomy', (r) => `A lesion of which cranial nerve produces: ${lc(r[5])}?`, 1, (r) => `${r[5]} → CN ${r[0]} (${r[1]}).`, (i) => 3 + (i % 2));
  const N = S.NERVES;
  fwd(out, 'nv-sign', N, BMS, 'Peripheral nerves', (r) => `Which sign results from injury to the ${lc(r[0])}?`, 4, (r) => `${r[0]} (${r[1]}) supplies ${lc(r[2])}; injury → ${lc(r[4])}.`, (i) => 2 + (i % 2));
  fwd(out, 'nv-rev', N, BMS, 'Peripheral nerves', (r) => `A patient presents with ${lc(r[4])}. Which nerve is most likely injured?`, 0, (r) => `${r[4]} → ${r[0]}. Common cause: ${lc(r[3])}.`, (i) => 2 + (i % 3));
  fwd(out, 'nv-cause', N, BMS, 'Peripheral nerves', (r) => `Which nerve is at risk with: ${lc(r[3])}?`, 0, (r) => `${r[3]} → ${r[0]} → ${lc(r[4])}.`, (i) => 3 + (i % 2));
  fwd(out, 'nv-act', N, BMS, 'Peripheral nerves', (r) => `What is the main motor function of the ${lc(r[0])}?`, 2, (r) => `${r[0]}: ${r[2]}.`, 2);
  fwd(out, 'ar-terr', S.ARTERIES, BMS, 'Vascular anatomy', (r) => `Which area is supplied by the ${lc(r[0])}?`, 1, (r) => `${r[0]}: ${r[1]}. Occlusion → ${lc(r[2])}.`, (i) => 2 + (i % 3));
  fwd(out, 'ar-occ', S.ARTERIES, BMS, 'Vascular anatomy', (r) => `Occlusion or injury of which vessel causes: ${lc(r[2])}?`, 0, (r) => `${r[2]} → ${r[0]}.`, (i) => 3 + (i % 2));
  fwd(out, 'dm', S.DERMATOMES, BMS, 'Dermatomes & reflexes', (r) => `Which dermatome supplies the ${lc(r[1])}?`, 0, (r) => `${r[0]}: ${r[1]}.`, (i) => 2 + (i % 2));
  fwd(out, 'dmr', S.DERMATOMES, BMS, 'Dermatomes & reflexes', (r) => `The ${r[0]} dermatome is tested at the:`, 1, (r) => `${r[0]}: ${r[1]}.`, (i) => 2 + (i % 3));
  fwd(out, 'rf', S.REFLEXES, BMS, 'Dermatomes & reflexes', (r) => `Which nerve root(s) does the ${lc(r[0])} test?`, 1, (r) => `${r[0]}: ${r[1]}.`, (i) => 2 + (i % 2));

  // ---------------- physiology
  const Hm = S.HORMONES;
  fwd(out, 'hm-src', Hm, BMS, 'Endocrine physiology', (r) => `Where is ${r[0]} produced?`, 1, (r) => `${r[0]}: ${r[1]}. Action: ${lc(r[2])}.`, (i) => 1 + (i % 3));
  fwd(out, 'hm-act', Hm, BMS, 'Endocrine physiology', (r) => `What is the main action of ${r[0]}?`, 2, (r) => `${r[0]}: ${r[2]}.`, (i) => 1 + (i % 3));
  fwd(out, 'hm-def', Hm, BMS, 'Endocrine physiology', (r) => `Deficiency of ${r[0]} causes which condition?`, 3, (r) => `${r[0]} deficiency → ${lc(r[3])}; excess → ${lc(r[4])}.`, (i) => 2 + (i % 3));
  fwd(out, 'hm-exc', Hm, BMS, 'Endocrine physiology', (r) => `Excess ${r[0]} is associated with which condition?`, 4, (r) => `${r[0]} excess → ${lc(r[4])}.`, (i) => 2 + (i % 3));
  fwd(out, 'hm-rev', Hm, BMS, 'Endocrine physiology', (r) => `Which hormone ${lc(r[2])}?`, 0, (r) => `${r[0]}: ${r[2]} (from ${lc(r[1])}).`, (i) => 2 + (i % 2));
  fwd(out, 'nv', S.NORMALS, BMS, 'Normal values', (r) => `What is the normal value/range for: ${lc(r[0])}?`, 1, (r) => `${r[0]}: ${r[1]}.`, (i) => 1 + (i % 3));
  facts(out, 'phy', S.PHYSIO, BMS, 'Physiology');

  // ---------------- biochemistry & genetics
  const V = S.VITAMINS;
  fwd(out, 'vt-def', V, BMS, 'Biochemistry & nutrition', (r) => `Deficiency of ${r[0]} causes:`, 1, (r) => `${r[0]} deficiency → ${lc(r[1])}. Role: ${lc(r[2])}.`, (i) => 1 + (i % 3));
  fwd(out, 'vt-rev', V, BMS, 'Biochemistry & nutrition', (r) => `${r[1]} results from deficiency of:`, 0, (r) => `${r[1]} → ${r[0]}.`, (i) => 2 + (i % 2));
  fwd(out, 'vt-fn', V, BMS, 'Biochemistry & nutrition', (r) => `What is the main role of ${r[0]}?`, 2, (r) => `${r[0]}: ${r[2]}.`, (i) => 2 + (i % 3));
  const I = S.INHERIT, pats = uniq(I.map((x) => x[1]));
  I.forEach(([dis, pat], i) => {
    const r = rngFor('inh' + i);
    out.push(sba(`inh-${i}`, { cat: BMS, sub: 'Genetics', d: clampD(1 + (i % 4)), style: 'licensure' }, `What is the mode of inheritance (or genetic basis) of ${dis}?`, pat, shuffle(r, pats.filter((p) => p !== pat)).slice(0, 3), `${dis}: ${pat}.`));
    const ds = shuffle(r, I.filter((x) => x[1] !== pat).map((x) => x[0])).slice(0, 3);
    out.push(sba(`inhr-${i}`, { cat: BMS, sub: 'Genetics', d: clampD(2 + (i % 3)), style: 'board' }, `Which of these conditions is ${lc(pat)}?`, dis, ds, `${dis}: ${pat}. Others: ${ds.map((x) => x + ' (' + I.find((y) => y[0] === x)[1].toLowerCase() + ')').join('; ')}.`));
  });
  facts(out, 'bio', S.BIOCHEM, BMS, 'Biochemistry & nutrition');
  facts(out, 'pk', S.PK, BMS, 'Pharmacokinetics & pharmacodynamics');

  // ---------------- microbiology
  const M = S.MICROBES;
  fwd(out, 'mb-dis', M, PM, 'Microbiology', (r) => `${r[0]} classically causes:`, 2, (r) => `${r[0]} (${lc(r[1])}): ${lc(r[2])}. Treatment: ${lc(r[3])}.`, (i) => 1 + (i % 3));
  fwd(out, 'mb-org', M, PM, 'Microbiology', (r) => `Which organism is the classic cause of: ${lc(r[2])}?`, 0, (r) => `${r[2]} → ${r[0]}.`, (i) => 2 + (i % 3));
  fwd(out, 'mb-tx', M, PM, 'Microbiology', (r) => `What is the first-line treatment for infection with ${r[0]}?`, 3, (r) => `${r[0]}: ${r[3]}.`, (i) => 2 + (i % 3));
  fwd(out, 'mb-typ', M, PM, 'Microbiology', (r) => `How is ${r[0]} classified microbiologically?`, 1, (r) => `${r[0]}: ${r[1]}.`, (i) => 2 + (i % 3));
  fwd(out, 'mb-tr', M, PM, 'Microbiology', (r) => `What is the main mode of transmission of ${r[0]}?`, 4, (r) => `${r[0]}: ${lc(r[4])}. Prevention follows the route.`, (i) => 1 + (i % 3));
  const VX = S.VACCINES, vtypes = uniq(VX.map((x) => x[1]));
  VX.forEach(([v, t, route], i) => {
    const r = rngFor('vx' + i);
    out.push(sba(`vx-${i}`, { cat: CPH, sub: 'Immunisation', d: clampD(1 + (i % 3)), style: 'licensure' }, `What type of vaccine is the ${v.replace(/ vaccine$/i, "")} vaccine?`, t, shuffle(r, vtypes.filter((x) => x !== t)).slice(0, 3), `${v}: ${lc(t)}, given ${lc(route)}. Live vaccines are generally avoided in pregnancy and severe immunosuppression.`));
  });
  fwd(out, 'vxr', VX, CPH, 'Immunisation', (r) => `By which route is the ${r[0]} vaccine usually given?`, 2, (r) => `${r[0]}: ${r[2]}.`, (i) => 2 + (i % 2), 'station');
  const live = VX.filter((x) => /^Live/.test(x[1])), dead = VX.filter((x) => !/^Live/.test(x[1]));
  for (let k = 0; k < 4; k++) {
    const r = rngFor('vxs' + k);
    out.push(sata(`vxs-${k}`, { cat: CPH, sub: 'Immunisation', d: clampD(2 + (k % 3)), style: 'licensure' }, 'Which of these are LIVE attenuated vaccines (avoid in pregnancy/severe immunosuppression)?',
      shuffle(r, live).slice(0, 3).map((x) => ({ t: x[0], why: 'Live attenuated.' })), shuffle(r, dead).slice(0, 2).map((x) => ({ t: x[0], why: `${x[1]}.` })), `Live: ${live.map((x) => x[0]).join(', ')}.`));
  }
  fwd(out, 'tm', S.MARKERS, PM, 'Tumour markers', (r) => `${r[0]} is a tumour marker mainly associated with:`, 1, (r) => `${r[0]} → ${lc(r[1])}. Markers support diagnosis and monitoring; few are good screening tests.`, (i) => 2 + (i % 3));
  fwd(out, 'tmr', S.MARKERS, PM, 'Tumour markers', (r) => `Which tumour marker is used for ${lc(r[1])}?`, 0, (r) => `${r[1]} → ${r[0]}.`, (i) => 3 + (i % 2));

  // ---------------- pathology
  fwd(out, 'pa', S.PATH, PM, 'Histopathology & haematology', (r) => `"${r[0]}" is characteristic of:`, 1, (r) => `${r[0]} → ${r[1]}.`, (i) => 2 + (i % 3));
  fwd(out, 'par', S.PATH, PM, 'Histopathology & haematology', (r) => `Which pathological finding is characteristic of ${lc(r[1])}?`, 0, (r) => `${r[1]}: ${r[0]}.`, (i) => 3 + (i % 2));
  facts(out, 'pg', S.PATHGEN, PM, 'General pathology');

  // ---------------- nutrition, community health, research
  facts(out, 'nut', S.NUTRITION, CPH, 'Nutrition & diet therapy');
  facts(out, 'com', S.COMMUNITY, CPH, 'Epidemiology & community health');
  facts(out, 'res', S.RESEARCH, CPH, 'Research & evidence-based practice');

  // ---------------- surgery & specialties
  const SG = S.SIGNS;
  SG.forEach(([sign, cond], i) => {
    const r = rngFor('sg' + i);
    const pool = uniq(SG.filter((x) => x[1] !== cond).map((x) => x[1]));
    out.push(sba(`sg-${i}`, { cat: SURG, sub: 'Clinical signs & eponyms', d: clampD(1 + (i % 4)), style: i % 2 ? 'board' : 'licensure' }, `${sign} is associated with which condition?`, cond, shuffle(r, pool).slice(0, 3), `${sign} → ${lc(cond)}.`));
    const sp = SG.filter((x) => x[1] !== cond).map((x) => x[0]);
    out.push(sba(`sgr-${i}`, { cat: SURG, sub: 'Clinical signs & eponyms', d: clampD(2 + (i % 3)), style: 'board' }, `Which clinical sign is associated with ${lc(cond)}?`, sign, shuffle(r, sp).slice(0, 3), `${cond}: ${sign}.`));
  });
  fwd(out, 'fx', S.FRACTURES, SURG, 'Orthopaedics', (r) => `Which fracture is described: ${lc(r[1])}?`, 0, (r) => `${r[0]}: ${r[1]}.`, (i) => 2 + (i % 3));
  fwd(out, 'fxr', S.FRACTURES, SURG, 'Orthopaedics', (r) => `What is a ${r[0]}?`, 1, (r) => `${r[0]}: ${r[1]}.`, (i) => 2 + (i % 3));
  fwd(out, 'iv', S.INVESTIGATIONS, SURG, 'Investigation of choice', (r) => `What is the investigation of choice for: ${lc(r[0])}?`, 1, (r) => `${r[0]} → ${r[1]}.`, (i) => 2 + (i % 3));
  fwd(out, 'ivr', S.INVESTIGATIONS, SURG, 'Investigation of choice', (r) => `"${r[1]}" is the first-line investigation for which presentation?`, 0, (r) => `${r[1]} → ${lc(r[0])}.`, (i) => 3 + (i % 2));
  fwd(out, 'ms', S.MILESTONES, PAED, 'Developmental milestones', (r) => `At what age is the milestone "${lc(r[0])}" typically achieved?`, 1, (r) => `${r[0]}: ${r[1]}. Assess development across gross motor, fine motor, language and social domains.`, (i) => 1 + (i % 3));
  fwd(out, 'msr', S.MILESTONES, PAED, 'Developmental milestones', (r) => `Which milestone is typically achieved at ${r[1]}?`, 0, (r) => `${r[1]}: ${r[0]}.`, (i) => 2 + (i % 2));
  facts(out, 'sp', S.SPECIALTY, SURG, 'Surgery, O&G, ENT & ophthalmology');
  return out.filter(Boolean);
}
