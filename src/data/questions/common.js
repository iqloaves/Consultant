// Shared helpers for deterministic question generation.
// Every generator is pure: same data in → same items (ids, order, options) out.

export function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
export function mulberry(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const rngFor = (key) => mulberry(hashStr(key));
export const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
export const randInt = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const randStep = (r, a, b, step) => a + Math.floor(r() * (Math.round((b - a) / step) + 1)) * step;
export function shuffle(r, a) {
  const arr = a.slice();
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  return arr;
}
const NORM_C = new Map();
export const norm = (s) => {
  let v = NORM_C.get(s);
  if (v === undefined) { v = String(s).toLowerCase().replace(/[^a-z0-9.]+/g, ' ').trim(); if (NORM_C.size < 200000) NORM_C.set(s, v); }
  return v;
};
const STOP = new Set(['which', 'their', 'there', 'about', 'after', 'before', 'with', 'within', 'patient', 'should', 'would', 'every', 'hours', 'minutes', 'other', 'until', 'from', 'into', 'than', 'that', 'this', 'when', 'where', 'while', 'these', 'those', 'being', 'using', 'under', 'above', 'below']);
const WORDS_C = new Map();
export function words(s) {
  let v = WORDS_C.get(s);
  if (!v) { v = new Set(norm(s).split(' ').filter((w) => w.length >= 5 && !STOP.has(w))); if (WORDS_C.size < 200000) WORDS_C.set(s, v); }
  return v;
}
export function similar(a, b, th = 0.34) {
  const A = words(a), B = words(b);
  if (!A.size || !B.size) return norm(a) === norm(b);
  let inter = 0; for (const w of A) if (B.has(w)) inter++;
  return inter / Math.min(A.size, B.size) >= th;
}

/** Choose n distinct distractors from pool (strings or {t, why}) that do not
 * duplicate or closely resemble any string in `avoid`. */
export function distract(r, pool, avoid, n, th = 0.34) {
  const out = [];
  const used = avoid.map(norm);
  const cand = shuffle(r, pool);
  for (const c of cand) {
    const t = typeof c === 'string' ? c : c.t;
    if (!t) continue;
    const nt = norm(t);
    if (used.includes(nt)) continue;
    if (avoid.some((a) => similar(a, t, th))) continue;
    if (out.some((o) => similar(typeof o === 'string' ? o : o.t, t, 0.8))) continue;
    out.push(c); used.push(nt);
    if (out.length >= n) break;
  }
  return out.length >= n ? out : null;
}

/** Build a single-best-answer item. correct and distractors may be strings
 * or {t, why}. Options are shuffled deterministically by id. */
export function sba(id, meta, stem, correct, distractors, rat) {
  if (!distractors) return null;
  const r = rngFor(id + '#o');
  const all = [typeof correct === 'string' ? { t: correct } : correct, ...distractors.map((d) => (typeof d === 'string' ? { t: d } : d))];
  const order = shuffle(r, all.map((_, i) => i));
  return {
    id, type: 'sba', stem, opts: order.map((i) => all[i].t), ans: order.indexOf(0), rat,
    why: order.map((i) => all[i].why || null), ...meta,
  };
}
export function sata(id, meta, stem, corrects, wrongs, rat) {
  if (!wrongs || corrects.length < 2) return null;
  const r = rngFor(id + '#o');
  const all = [...corrects.map((c) => ({ t: typeof c === 'string' ? c : c.t, ok: true, why: c.why })), ...wrongs.map((w) => ({ t: typeof w === 'string' ? w : w.t, ok: false, why: w.why }))];
  const sh = shuffle(r, all);
  return {
    id, type: 'sata', stem: stem + ' (Select all that apply.)', opts: sh.map((a) => a.t),
    ans: sh.map((a, i) => (a.ok ? i : -1)).filter((i) => i >= 0), rat, why: sh.map((a) => a.why || null), ...meta,
  };
}
/** Numeric-entry item. Also carries plausible-error options so the UI can
 * present it as a choice question in "quick" mode. */
export function num(id, meta, stem, value, unit, dp, errors, rat) {
  const fmt = (v) => fmtNum(v, dp) + (unit ? ' ' + unit : '');
  const seen = new Set([fmtNum(value, dp)]);
  const errs = [];
  for (const e of errors) {
    if (!isFinite(e) || e <= 0 && value > 0) continue;
    const k = fmtNum(e, dp);
    if (seen.has(k)) continue;
    seen.add(k); errs.push(fmt(e));
    if (errs.length === 3) break;
  }
  let bump = 1;
  while (errs.length < 3) {
    const v = value === 0 ? bump * (bump % 2 ? 1 : -1) * 5 : value * (1 + 0.25 * bump * (bump % 2 ? 1 : -1)); bump++;
    if (bump > 40) break;
    const k = fmtNum(v, dp); if (seen.has(k) || (value > 0 && v <= 0)) continue; seen.add(k); errs.push(fmt(v));
  }
  const base = sba(id, meta, stem, fmt(value), errs, rat);
  return { ...base, type: 'num', value: +fmtNum(value, dp), unit, dp, tol: dp === 0 ? 0.5 : Math.pow(10, -dp) * 0.6 };
}
export function fmtNum(v, dp) {
  const x = Math.round(v * Math.pow(10, dp)) / Math.pow(10, dp);
  // Never a trailing zero (7.5 mg, not 7.50 mg): a misread decimal is a 10-fold dose error.
  return dp === 0 ? String(Math.round(x)) : x.toFixed(dp).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
}
export const clampD = (d) => Math.max(1, Math.min(4, d));

// Diverse, invented patient names for vignettes.
export const FIRST_F = ['Amaka', 'Grace', 'Fatima', 'Maria', 'Aisha', 'Chloe', 'Priya', 'Ngozi', 'Emily', 'Sofia', 'Hannah', 'Mei', 'Zainab', 'Olivia', 'Bisi', 'Isabel', 'Leah', 'Funmi', 'Ama', 'Yetunde', 'Ruth', 'Siobhan', 'Lucy', 'Adaeze', 'Kemi', 'Rosa', 'Ayesha', 'Hope', 'Tara', 'Esther'];
export const FIRST_M = ['Chidi', 'James', 'Ahmed', 'Tunde', 'Daniel', 'Kwame', 'Liam', 'Raj', 'Emeka', 'Lucas', 'Musa', 'Noah', 'Ifeanyi', 'Mateo', 'Kofi', 'Ben', 'Segun', 'Omar', 'Wei', 'Samuel', 'Arjun', 'David', 'Obinna', 'Joseph', 'Hassan', 'Tom', 'Jide', 'Ethan', 'Sipho', 'Felix'];
export const LAST = ['Okafor', 'Smith', 'Bello', 'Adeyemi', 'Garcia', 'Mensah', 'Patel', 'Nwosu', 'Brown', 'Ibrahim', 'Wilson', 'Chen', 'Eze', 'Martin', 'Ogunleye', 'Taylor', 'Abubakar', 'Silva', 'Osei', 'Campbell', 'Afolabi', 'Nguyen', 'Kaur', 'Obi', 'Murphy', 'Danjuma', 'Lopez', 'Thompson', 'Balogun', 'Ali'];

// Interventions that are appropriate for almost any acutely unwell patient;
// never use these as "wrong" options in cross-condition distractor pools.
export const GENERIC = /monitor|observ|oxygen|\biv\b|access|cannul|analges|fluid balance|vital|intake|output|escalat|assess|reassur|pain|document|hand hygiene|safety|bed rest|position|nil by mouth|vte|thrombo|mobilis|nutrition|hydration|glucose|daily weight/i;
export const notGeneric = (o) => !GENERIC.test(typeof o === 'string' ? o : o.t);
