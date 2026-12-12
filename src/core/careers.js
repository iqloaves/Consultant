import { NURSE_RANKS, DOCTOR_RANKS } from './ranks.js';

export const CAREERS = [
  { id: 'nurse', name: 'Nurse Plus', icon: '🩺', open: true, color: '#2bb3a3', tagline: 'BNSc Graduate → Nurse Consultant', desc: 'Twelve unified ranks merged from international nursing structures. Clinical knowledge equal to a physician’s — clerk, diagnose, manage, administer, teach and lead.', ranks: NURSE_RANKS.map((r) => r.title) },
  { id: 'doctor', name: 'Doctors', icon: '⚕️', open: false, color: '#3d7bd9', tagline: 'House Officer → Consultant', desc: 'Prepared — opening soon. Clerking, diagnostics, prescribing and on-call decision making.', ranks: DOCTOR_RANKS },
  { id: 'midwife', name: 'Midwifery', icon: '🤱', open: false, color: '#d0679a', tagline: 'Opening soon', desc: 'Antenatal, intrapartum and postnatal pathways.', ranks: [] },
  { id: 'pharm', name: 'Pharmacy', icon: '💊', open: false, color: '#e0883a', tagline: 'Opening soon', desc: 'Dispensing, clinical pharmacy and medicines optimisation.', ranks: [] },
  { id: 'physio', name: 'Physiotherapy', icon: '🦴', open: false, color: '#7d9a3a', tagline: 'Opening soon', desc: 'Rehabilitation, respiratory and musculoskeletal therapy.', ranks: [] },
  { id: 'mls', name: 'Medical Laboratory Science', icon: '🧫', open: false, color: '#5c6bc0', tagline: 'Opening soon', desc: 'Haematology, microbiology, chemistry and transfusion science.', ranks: [] },
  { id: 'radio', name: 'Radiography', icon: '🩻', open: false, color: '#607d8b', tagline: 'Opening soon', desc: 'Imaging, radiation safety and interpretation.', ranks: [] },
  { id: 'ph', name: 'Public Health', icon: '🌍', open: false, color: '#26a69a', tagline: 'Opening soon', desc: 'Epidemiology, outbreaks and community health.', ranks: [] },
];
