import { NURSE_RANKS, DOCTOR_RANKS } from './ranks.js';

export const CAREERS = [
  { id: 'nurse', name: 'Nurse Plus', icon: '🩺', open: true, color: '#2bb3a3', tagline: 'BNSc Graduate → Nurse Consultant · full medical depth', desc: 'Everything a medical doctor studies, plus all of nursing: basic medical sciences, pathology and microbiology, diagnosis, first-line therapeutics, surgery and specialties, coding — at every tier up to Expert. Promotion requires mastery of all 31 domains.', ranks: NURSE_RANKS.map((r) => r.title) },
  { id: 'nurselite', name: 'Nurse Lite', icon: '🧑‍⚕️', open: false, lockMsg: 'Nurse Lite is unavailable. Try Nurse Plus for faster growth.', color: '#4aa3df', tagline: 'Unavailable · try Nurse Plus for faster growth', desc: 'Closed. Nurse Plus now covers all of it and more, and climbs the same ladder faster. Earlier: Covers everything any licensure, board or promotion exam tests across 25 domains, without the deepest medical-school material (Expert-tier basic science, pathology, specialties and therapeutics; memorising code numbers). The same demanding ladder to Nurse Consultant.', ranks: NURSE_RANKS.map((r) => r.title) },
  { id: 'doctor', name: 'Doctors', icon: '⚕️', open: false, color: '#3d7bd9', tagline: 'House Officer → Consultant', desc: 'Prepared — opening soon. Clerking, diagnostics, prescribing and on-call decision making.', ranks: DOCTOR_RANKS },
  { id: 'midwife', name: 'Midwifery', icon: '🤱', open: false, color: '#d0679a', tagline: 'Opening soon', desc: 'Antenatal, intrapartum and postnatal pathways.', ranks: [] },
  { id: 'pharm', name: 'Pharmacy', icon: '💊', open: false, color: '#e0883a', tagline: 'Opening soon', desc: 'Dispensing, clinical pharmacy and medicines optimisation.', ranks: [] },
  { id: 'physio', name: 'Physiotherapy', icon: '🦴', open: false, color: '#7d9a3a', tagline: 'Opening soon', desc: 'Rehabilitation, respiratory and musculoskeletal therapy.', ranks: [] },
  { id: 'mls', name: 'Medical Laboratory Science', icon: '🧫', open: false, color: '#5c6bc0', tagline: 'Opening soon', desc: 'Haematology, microbiology, chemistry and transfusion science.', ranks: [] },
  { id: 'radio', name: 'Radiography', icon: '🩻', open: false, color: '#607d8b', tagline: 'Opening soon', desc: 'Imaging, radiation safety and interpretation.', ranks: [] },
  { id: 'ph', name: 'Public Health', icon: '🌍', open: false, color: '#26a69a', tagline: 'Opening soon', desc: 'Epidemiology, outbreaks and community health.', ranks: [] },
];
