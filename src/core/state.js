// Game state, persistence and the in-game clock.
import { noteBankItem } from './notebook.js';
export const SAVE_KEY = 'bac_save_v1';
const BAK_KEY = 'bac_save_v1_backup';
const SNAP_KEY = 'bac_save_v1_daily';
const BACKUP_KEYS = [SAVE_KEY, BAK_KEY, SNAP_KEY];

export function newState(profile) {
  return {
    v: 1, created: Date.now(), profile,
    career: 'nurse', rank: 0, ladder: 2, xp: 0,
    day: 1, minutes: 6 * 60 + 40, energy: 100,
    onShift: false, shiftStart: 0, shiftTasks: 0,
    stats: { answered: 0, correct: 0, advCorrect: 0, expCorrect: 0, byCat: {}, byDiff: [0, 0, 0, 0, 0], byDiffC: [0, 0, 0, 0, 0], recent: [], shifts: 0, daysWorked: 0, discharged: 0, earlyDischarges: 0, procedures: {}, studyMinutes: 0, streak: 0, bestStreak: 0, exams: [], deaths: 0, errorsCaught: 0, errorsMissed: 0, transfers: 0 },
    seen: [], missed: [], notebook: [],
    patients: [], nextPatientId: 1,
    log: [],
    flags: { tutorial: true, firstShift: true },
    settings: { quality: null, volume: 0.7, sensitivity: 1, quickNumeric: false, diffMix: 'random', clockSpeed: 4, textSize: 1, calm: false },
  };
}

// Saves from before the ladder change had Registered Nurse (1) and Nursing
// Officer I (2) between Intern and SNO. Anyone past internship becomes SNO and
// higher ranks shift down two places.
const mapRank = (r) => (r <= 0 ? 0 : r <= 2 ? 1 : r - 2);
function migrateLadder(s) {
  s.rank = mapRank(s.rank || 0);
  for (const e of s.stats.exams || []) e.rank = mapRank(e.rank);
  s.ladder = 2;
}

/** Game minutes that pass per real second while free-roaming: `clockSpeed`
 *  game days (each a full 24 hours) per real day. */
export const clockRate = (s) => ((s?.settings?.clockSpeed || 4) * 1440) / 86400;
export const CLOCK_SPEEDS = [[4, '4 days per real day (1 game hour = 15 real min)'], [12, '12 days per real day (1 game hour = 5 real min)'], [60, '60 days per real day (1 game hour = 1 real min)']];

export class Store {
  constructor() { this.state = null; this.listeners = new Set(); this.seenSet = new Set(); this.restored = null; }
  // Saves live in this browser. Every save also refreshes a backup copy, and a
  // daily snapshot is kept, so a missing or damaged save is restored
  // automatically instead of the player starting over.
  has() { try { return BACKUP_KEYS.some((k) => !!localStorage.getItem(k)); } catch { return false; } }
  load() {
    for (const key of BACKUP_KEYS) {
      let s = null;
      try { const raw = localStorage.getItem(key); if (raw) s = JSON.parse(raw); } catch (e) { console.warn('save unreadable', key, e); }
      if (!s || !s.profile || (s.v != null && s.v !== 1)) continue;
      const base = newState(s.profile);
      this.state = { ...base, ...s, v: 1, stats: { ...base.stats, ...s.stats }, settings: { ...base.settings, ...s.settings }, flags: { ...base.flags, ...s.flags } };
      if (s.ladder !== 2) migrateLadder(this.state);
      // Nurse Lite has closed: its players continue on Nurse Plus with every
      // rank, XP point, statistic and mastery record kept as it was
      if (this.state.career === 'nurselite') { this.state.career = 'nurse'; this.state.flags.fromLite = true; }
      this.seenSet = new Set(this.state.seen || []);
      if (key !== SAVE_KEY) { this.restored = key; this.save(); }
      return this.state;
    }
    return null;
  }
  create(profile) { this.state = newState(profile); this.seenSet = new Set(); this.save(); return this.state; }
  save() {
    if (!this.state) return;
    this.state.seen = [...this.seenSet]; this.state.savedAt = Date.now();
    let json; try { json = JSON.stringify(this.state); } catch (e) { console.warn('save failed', e); return; }
    try { localStorage.setItem(SAVE_KEY, json); } catch (e) { console.warn('save failed', e); }
    try { localStorage.setItem(BAK_KEY, json); } catch { /* storage full: main save still written */ }
    try {
      const snap = JSON.parse(localStorage.getItem(SNAP_KEY) || 'null');
      if (!snap || Date.now() - (snap.savedAt || 0) > 864e5) localStorage.setItem(SNAP_KEY, json);
    } catch { /* ignore */ }
  }
  wipe() { try { BACKUP_KEYS.forEach((k) => localStorage.removeItem(k)); } catch { /* ignore */ } this.state = null; }
  on(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); }
  emit(type, data) { for (const fn of this.listeners) fn(type, data); }
  log(text, kind = 'info') {
    const s = this.state; s.log.unshift({ day: s.day, t: s.minutes, text, kind }); s.log.length = Math.min(s.log.length, 120);
    this.emit('log', { text, kind });
  }

  /** Record an answered question and award XP. */
  recordAnswer(q, correct, partial = correct ? 1 : 0) {
    const st = this.state.stats;
    st.answered++; if (correct) st.correct++;
    st.byDiff[q.d]++; if (correct) st.byDiffC[q.d]++;
    if (correct && q.d === 3) st.advCorrect++;
    if (correct && q.d === 4) st.expCorrect++;
    const c = (st.byCat[q.cat] = st.byCat[q.cat] || [0, 0]); c[0]++; if (correct) c[1]++;
    st.recent.push(correct ? 1 : 0); if (st.recent.length > 200) st.recent.shift();
    st.streak = correct ? st.streak + 1 : 0; st.bestStreak = Math.max(st.bestStreak, st.streak);
    if (q.id) {
      this.seenSet.add(q.id);
      const m = this.state.missed; const i = m.indexOf(q.id);
      if (!correct && i < 0) { m.push(q.id); if (m.length > 600) m.shift(); }
      if (correct && i >= 0) m.splice(i, 1);
    }
    // every wrong answer goes into the mistakes notebook, with its rationale
    if (!correct && q.stem) noteBankItem(this.state, q, q.src || 'Practice');
    this.emit('answer', { q, correct });
    const xp = Math.round((correct ? 6 + q.d * 5 : partial * (4 + q.d * 2)) * (1 + Math.min(st.streak, 10) * 0.03));
    this.addXP(xp);
    return xp;
  }
  addXP(n) { this.state.xp += n; this.emit('xp', n); }
  addProcedure(id) { const p = this.state.stats.procedures; p[id] = (p[id] || 0) + 1; }

  // ---- clock ----
  advance(mins) {
    const s = this.state; s.minutes += mins;
    s.energy = Math.max(0, s.energy - mins * (s.onShift ? 0.06 : 0.035));
    while (s.minutes >= 1440) { s.minutes -= 1440; s.day++; this.emit('newday', s.day); }
    this.emit('time', s.minutes);
  }
  get hours() { return this.state.minutes / 60; }
}

export const fmtClock = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(Math.floor(m % 60)).padStart(2, '0')}`;
export const store = new Store();
