// The station bank, loaded on demand (its own file in the build) so the game
// starts quickly. loadStations() resolves to { procs, stations, byId, cats }.
import { parseStations, toStations } from './build.js';

/** Unsafe actions an examiner would stop: offered beside the real next step. */
export const UNSAFE = [
  ['Re-sheath the used needle before walking it to the sharps bin', 'Re-sheathing is a leading cause of needlestick injury. Sharps go straight into a sharps bin at the point of use.'],
  ['Skip the identity check: you looked after this patient yesterday', 'Familiarity causes wrong-patient errors. Check identity against the wristband every time.'],
  ['Carry on without consent because the patient is busy on the phone', 'Consent must be informed and voluntary before any procedure. Wait, explain and ask.'],
  ['Keep the same gloves on from the previous patient to save time', 'Gloves carry organisms between patients. Change gloves and clean hands between patients and tasks.'],
  ['Touch the key parts of the sterile equipment with your fingers to line them up', 'Touching key parts contaminates them. Aseptic non-touch technique protects key parts and key sites.'],
  ['Write it up later from memory at the end of the shift', 'Records must be contemporaneous: late notes from memory are inaccurate and can harm continuity of care.'],
  ['Leave the bed raised and the rails down when you walk away', 'A raised bed with the patient left alone is a fall risk. Return the bed to its lowest height.'],
  ['Leave the patient half-way to fetch something you forgot', 'Leaving mid-procedure risks contamination and harm. Gather and check all equipment before you start.'],
  ['Ignore the abnormal finding because the patient says they feel fine', 'Abnormal findings need escalation whatever the patient says: deterioration is often silent at first.'],
  ['Hurry the patient and do it without explaining to save time', 'Explaining reduces anxiety, gains cooperation and is part of valid consent.'],
];

let loading = null;
export function loadStations() {
  return (loading ||= import('./files.js').then(({ SOURCES }) => {
    const procs = SOURCES.flatMap(parseStations);
    const stations = toStations(procs);
    const byId = new Map(stations.map((s) => [s.id, s]));
    const cats = [...new Set(procs.map((p) => p.cat))];
    return { procs, stations, byId, cats };
  }));
}
