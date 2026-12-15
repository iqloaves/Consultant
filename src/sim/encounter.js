// Bedside encounters — the heart of the simulation. The camera frames the
// bed, the nurse and patient characters act, and the player works through
// clerking, examination, "what is most likely?", investigations, plans,
// medication administration with deliberate safety traps, procedures,
// complications and discharge teaching.
import * as THREE from 'three';
import { h, overlays, toast } from '../ui/dom.js';
import { audio } from '../core/audio.js';
import { condById } from './cases.js';
import { ALL_CONDITIONS, vitalsText } from '../data/questions/genClinical.js';
import { findDrug, DRUGS } from '../data/drugs.js';
import { PROCEDURES } from '../data/procedures.js';
import { getBank } from '../data/questions/bank.js';
import { bankWait } from '../ui/netwait.js';
import { mulberry, shuffle, pick, distract, notGeneric, fmtNum } from '../data/questions/common.js';
import * as MG from './minigames.js';
import { termsBox } from '../ui/terms.js';
import { WARD_EVENTS } from '../data/wardEvents.js';
import { PATHO } from '../data/patho.js';
import { simpleBox, dykAbout } from './mastery.js';
import { nextReading, readingEl, checkQuestion, gain, GAIN, pct, entry, summary, planForCond, dykBox, MASTER_READS } from './mastery.js';

const NORMAL = { hr: [60, 100], sbp: [95, 150], rr: [12, 20], t: [36, 37.9], spo2: [94, 100] };
const ageText = (p) => (p.age === 0 ? 'Newborn' : p.age < 1 ? 'Infant' : `${p.age} y`);
const emoji = (p) => (p.age < 1 ? '👶' : p.age < 13 ? (p.female ? '👧' : '👦') : p.age > 64 ? (p.female ? '👵' : '👴') : p.female ? '👩' : '👨');

export class Encounters {
  constructor(game) { this.g = game; this.active = null; this.mg = MG; }

  async open(p, taskId, opts = {}) {
    if (this.active) return;
    const g = this.g; const c = condById(p.condId); const slot = g.cases.slot(p.slotId);
    if (!c || !slot) return;
    this.active = { p, c, slot, taskId };
    // every visit is different: the time of the visit feeds the randomness
    this.r = mulberry(p.seed + p.hday * 101 + taskId.length * 7 + g.store.state.minutes + (Date.now() % 100000));
    // --- stage the 3D scene ---
    const pl = g.player; const ch = pl.char;
    const nurse = slot.nursePos.clone(); nurse.y = slot.y;
    pl.teleport(nurse, Math.atan2(slot.head.x - nurse.x, slot.head.z - nurse.z));
    // shoulder-height view from the nurse's side of the bed, beyond its foot:
    // the nurse's shoulder in the foreground, the patient in the middle. Several
    // spots are tried; the first with a clear line of sight wins.
    const sideSign = Math.sign(nurse.clone().sub(slot.head).dot(slot.side)) || 1;
    const look = slot.head.clone().addScaledVector(slot.fwd, 0.5).addScaledVector(slot.side, 0.35 * sideSign).setY(slot.y + 0.9);
    const clear = (cp) => { const dir = cp.clone().sub(look); const len = dir.length(); dir.normalize(); for (let d = 1.1; d <= len; d += 0.08) if (pl.pointBlocked(look.clone().addScaledVector(dir, d))) return d - 0.3; return len; };
    let camPos = null; let best = null;
    for (const [f, sd, y] of [[2.4, 0.95, 2.15], [2.1, 1.3, 2.2], [2.6, 0.4, 2.2], [1.6, 1.6, 2.3], [2.3, -0.6, 2.2], [1.4, 1.1, 2.5]]) {
      const cp = slot.head.clone().addScaledVector(slot.fwd, f).addScaledVector(slot.side, sd * sideSign); cp.y = slot.y + y;
      const len = cp.distanceTo(look); const free = clear(cp);
      if (free >= len - 0.01) { camPos = cp; break; }
      if (!best || free / len > best[1]) best = [cp, free / len, free];
    }
    if (!camPos) { const dir = best[0].clone().sub(look).normalize(); camPos = look.clone().addScaledVector(dir, Math.max(1.2, best[2])); }
    pl.focus = { pos: camPos, look };
    pl.enabled = false; ch.setPose('talk'); document.body.classList.add('in-enc');
    const pch = slot.patient?.ch; if (pch) pch.talking = true;
    // --- panel ---
    const steps = h('div.steps'); const body = h('div.enc-body'); const foot = h('div.enc-foot');
    const allergy = p.allergy ? h('span.allergy', `ALLERGY: ${p.allergy.toUpperCase()}`) : h('span.tag', 'NKDA');
    const el = h('div.enc', h('div.enc-head', h('div.pt', h('div.avatar', emoji(p)), h('div.grow', h('div', { style: { fontWeight: 800, fontSize: '16px' } }, p.name), h('div.small.mute', `${ageText(p)} · ${slot.label} · Hospital day ${p.hday}`)), allergy), steps), body, foot);
    this.ui = { el, body, foot, steps };
    this.close = overlays.push(el, { closable: false }); this.keys(true);
    let quality = 0;
    try {
      const flow = { admit: () => this.admission(), review: () => this.review(), meds: () => this.meds(), proc: () => this.procedure(), comp: () => this.complication(), discharge: () => this.discharge() }[taskId];
      quality = await flow();
      // successful care earns mastery of the plan, then a short reading to progress
      if (quality >= 0.6) await this.reading(quality);
    } catch (e) { console.error(e); }
    // --- wrap up --- (the encounter ends before the panel closes, so the
    // overlay listener sees nothing in progress and hands movement back)
    if (pch) pch.talking = false;
    this.active = null; this.keys(false);
    ch.setPose('idle'); pl.focus = null; document.body.classList.remove('in-enc');
    this.close(); pl.enabled = !overlays.open;
    if (taskId !== 'discharge') {
      const delta = g.cases.complete(p, taskId, quality, !!opts.extra);
      toast(`${p.name}: ${taskId === 'comp' ? (quality >= 0.6 ? 'stabilised' : 'still unstable — reassess') : opts.extra ? 'extra care round done' : 'care delivered'} · recovery ${Math.round(p.progress)}%${delta > 0 ? ` (+${Math.round(delta)})` : ''}`, quality >= 0.7 ? 'good' : 'warn');
      if (p.status === 'ready') toast(`${p.name} meets discharge criteria — complete discharge teaching.`, 'good', 4500);
    }
    g.afterEncounter?.(p, taskId, quality);
  }

  /** Read to progress: after every successful care, a plan to read through
   *  (this patient's own until it is well known, then others), a "did you
   *  know?", and one question on it. Builds mastery of every plan in the game. */
  async reading(quality) {
    const { c } = this.active; const r = this.r; const S = this.g.store.state;
    const own = planForCond(c.id); if (own) gain(S, own.key, GAIN.care, 'care');
    const plan = nextReading(S, c.id, r); if (!plan) return;
    this.setSteps(2, 0); this.clear();
    const body = this.ui.body;
    body.append(h('h3', `📖 Read to progress — ${plan.name}`),
      h('div.small.mute', `Care ${quality >= 0.9 ? 'excellent' : 'done well'}. Read this plan through to earn mastery (${pct(S, plan.key)}% mastered · ${entry(S, plan.key).reads}/${MASTER_READS} readings), then answer one question on it.`),
      dykBox(r), readingEl(plan));
    const btn = h('button.btn.primary', { disabled: true }, 'Keep reading…');
    this.ui.foot.innerHTML = ''; this.ui.foot.append(btn);
    const t0 = performance.now(); const MIN = 6000;
    await new Promise((res) => {
      const iv = setInterval(() => {
        const end = body.scrollTop + body.clientHeight >= body.scrollHeight - 60;
        const left = Math.ceil((MIN - (performance.now() - t0)) / 1000);
        const ready = end && left <= 0;
        btn.disabled = !ready;
        btn.textContent = ready ? '✓ I have read it' : !end ? 'Scroll to the end to finish reading ↓' : `Keep reading… ${left}s`;
      }, 250);
      btn.onclick = () => { clearInterval(iv); res(); };
    });
    audio.pageTurn();
    const g1 = gain(S, plan.key, GAIN.read, 'read');
    this.setSteps(2, 1); this.clear();
    const q = checkQuestion(plan, r);
    const sc = await this.ask({ stem: q.stem, correct: q.correct, wrong: q.wrong, rat: q.rat, d: 2, cat: 'Conditions & Care Plans' });
    const g2 = sc >= 1 ? gain(S, plan.key, GAIN.check, 'check') : g1;
    const sum = summary(S);
    toast(g2.mastered || g1.mastered ? `🏅 Plan mastered: ${plan.name}! ${sum.mastered}/${sum.total} plans mastered.` : `📘 ${plan.name}: ${pct(S, plan.key)}% mastered · ${sum.mastered}/${sum.total} plans mastered`, 'good', 5000);
    this.g.store.addXP(10 + (sc >= 1 ? 10 : 0));
  }

  // ----------------------------------------------------------------- helpers
  setSteps(n, i) { const s = this.ui.steps; s.innerHTML = ''; for (let k = 0; k < n; k++) s.append(h(`i${k < i ? '.done' : k === i ? '.cur' : ''}`)); }
  // each new page slides in gently, its parts appearing one after another
  clear() { const b = this.ui.body; b.innerHTML = ''; this.ui.foot.innerHTML = ''; b.scrollTop = 0; b.classList.remove('turn'); void b.offsetWidth; b.classList.add('turn'); this._dyk = false; }
  /** a "Did you know?" between steps, about this patient's condition most of the time */
  dyk() { if (this._dyk || !this.active) return; this._dyk = true; this.ui.body.append(dykAbout(this.active.c, this.r)); }
  say(text, who = 'patient') { this.ui.body.append(h(`div.speech${who === 'nurse' ? '.nurse' : ''}`, text)); }
  next(label = 'Continue') { this.dyk(); return new Promise((res) => { this.ui.foot.innerHTML = ''; const b = h('button.btn.primary', { onclick: () => { this.ui.foot.innerHTML = ''; res(); } }, label, h('span.kbd.k-enter', '↵')); this.ui.foot.append(b); setTimeout(() => b.focus({ preventScroll: true }), 30); }); }
  /** Keyboard: 1–8 or A–H pick an option, Enter presses the main button. */
  keys(on) {
    if (this._keys) { removeEventListener('keydown', this._keys); this._keys = null; }
    if (on) { this._keys = (e) => { if (e.repeat || e.target.closest?.('input,textarea')) return; const k = e.key.toUpperCase(); const i = /^[1-8]$/.test(k) ? +k - 1 : 'ABCDEFGH'.indexOf(k.length === 1 ? k : '#'); const all = this.ui?.body.querySelectorAll('.opts'); const btns = all?.[all.length - 1]?.querySelectorAll('.opt:not(.locked)'); if (i >= 0 && btns?.[i]) { btns[i].click(); e.preventDefault(); } else if (k === 'ENTER') { const b = this.ui?.foot.querySelector('.btn.primary:not([disabled])'); if (b && document.activeElement !== b) { b.click(); e.preventDefault(); } } }; addEventListener('keydown', this._keys); }
  }
  tick(mins) { this.g.store.advance(mins); }
  vitalsBox(v) {
    const ab = (k, val) => NORMAL[k] && (val < NORMAL[k][0] || val > NORMAL[k][1]);
    return h('div.vitals', [['HR', 'hr', '/min'], ['BP', 'sbp', ''], ['RR', 'rr', '/min'], ['SpO₂', 'spo2', '%'], ['Temp', 't', '°C'], ['MAP', 'map', '']].map(([l, k, u]) => {
      const val = k === 'map' ? Math.round((v.sbp + 2 * v.dbp) / 3) : v[k];
      const txt = k === 'sbp' ? `${v.sbp}/${v.dbp}` : `${val}${u}`;
      return h(`div${ab(k, val) || (k === 'map' && val < 65) ? '.abn' : ''}`, l, h('b', txt));
    }));
  }
  record(correct, d, cat = 'Clinical Reasoning & Diagnosis', partial) { return this.g.store.recordAnswer({ id: null, d, cat }, correct, partial ?? (correct ? 1 : 0)); }

  /** Inline question in the encounter panel. type sba|sata. Returns partial score 0–1. */
  ask({ stem, correct, wrong, rat, d = 2, cat, multi = false, n = 3 }) {
    return new Promise((resolve) => {
      const r = this.r; const body = this.ui.body;
      const corr = multi ? correct : [correct];
      const wr = wrong.slice(0, multi ? Math.max(2, 6 - corr.length) : n);
      const all = shuffle(r, [...corr.map((t) => ({ t, ok: true })), ...wr.map((t) => ({ t, ok: false }))]);
      const box = h('div', { style: { marginTop: '8px' } }, h('div.q-meta', h(`span.tag.d${d}`, ['', 'Beginner', 'Intermediate', 'Advanced', 'Expert'][d]), multi ? h('span.tag', 'Select all that apply') : null), h('div.q-stem', { style: { fontSize: '15px' } }, stem));
      const opts = h('div.opts'); box.append(opts); body.append(box);
      const sel = new Set();
      const btns = all.map((o, i) => { const b = h('button.opt', h('span.key', 'ABCDEFGH'[i]), o.t); b.onclick = () => { if (locked) return; audio.click(); if (multi) { sel.has(i) ? sel.delete(i) : sel.add(i); } else { sel.clear(); sel.add(i); } btns.forEach((x, j) => x.classList.toggle('sel', sel.has(j))); go.disabled = !sel.size; }; opts.append(b); return b; });
      let locked = false;
      const go = h('button.btn.primary', { disabled: true }, 'Confirm');
      this.ui.foot.innerHTML = ''; this.ui.foot.append(go);
      setTimeout(() => box.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30);
      go.onclick = () => {
        locked = true;
        let plus = 0, minus = 0;
        all.forEach((o, i) => { const picked = sel.has(i); btns[i].classList.add('locked'); if (o.ok && picked) { btns[i].classList.add('ok'); plus++; } else if (picked) { btns[i].classList.add('no'); minus++; } else if (o.ok) btns[i].classList.add('ok', 'missed'); });
        const partial = Math.max(0, (plus - minus) / corr.length); const ok = plus === corr.length && minus === 0;
        ok ? audio.correct() : audio.wrong();
        const xp = this.record(ok, d, cat, partial);
        box.append(h(`div.rationale${ok ? '' : '.bad'}`, h('b', ok ? `✓ Correct  +${xp} XP` : partial > 0 ? `Partially correct (${Math.round(partial * 100)}%)` : '✗ Not quite'), ok ? '' : h('div.ans-line', h('b', 'Answer: '), corr.join('; ')), h('div', rat)), ...[simpleBox(rat), termsBox(stem, rat, corr.join(' '))].filter(Boolean));
        if (this.r() < 0.5) { this._dyk = false; this.dyk(); }
        setTimeout(() => box.lastChild.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 30);
        this.ui.foot.innerHTML = ''; this.ui.foot.append(h('button.btn.primary', { onclick: () => resolve(partial) }, 'Continue'));
      };
    });
  }
  async act(pose, ms = 1500, sound) {
    const ch = this.g.player.char; ch.setPose(pose); if (sound) audio[sound]?.();
    await new Promise((r) => setTimeout(r, ms)); ch.setPose('talk');
  }
  otherSys(c) { return ALL_CONDITIONS.filter((o) => o.sys !== c.sys); }

  // ---------------------------------------------------------------- admission
  async admission() {
    const { p, c, slot } = this.active; const r = this.r; let q = []; const N = 8;
    // 1. Handover (SBAR)
    this.setSteps(N, 0); this.clear();
    this.ui.body.append(h('h3', 'Handover — new admission'), h('div.card', { style: { margin: '10px 0', lineHeight: 1.6, fontSize: '14px' } },
      h('div', h('b', 'S: '), `${p.name}, ${ageText(p)}, arrived on ${slot.label}: "${c.cc}"`), h('div', h('b', 'B: '), c.pmh || 'No significant history recorded.'), h('div', h('b', 'A: '), `Observations — ${vitalsText(p.vit)}. ${p.allergy ? 'Allergy: ' + p.allergy + '.' : 'No known drug allergies.'}`), h('div', h('b', 'R: '), 'Please clerk, examine, agree a working diagnosis and start the plan.')),
      this.vitalsBox(p.vit));
    this.say(c.cc);
    await this.next('Begin clerking');
    // 2. Clerking — choose your questions
    this.setSteps(N, 1); this.clear(); this.tick(3);
    this.ui.body.append(h('h3', 'Clerking — take a focused history'), h('p.small.mute', 'Choose up to 5 questions. Relevant questions reveal key clues; irrelevant ones waste time.'));
    const relevant = c.hx.map(([t, a]) => ({ t, a, rel: true }));
    const irr = shuffle(r, this.otherSys(c).flatMap((o) => o.hx.map(([t, a]) => ({ t, a: pick(r, ['Not really, no.', 'No, nothing like that.', 'I don’t think that’s relevant…', 'No.']), rel: false })))).filter((x) => !relevant.some((y) => y.t.toLowerCase() === x.t.toLowerCase()))
      .filter((x) => !/^(symptoms|history|other)$/i.test(x.t))
      .filter((x) => (p.female && p.age >= 13 && p.age <= 52) || !/pregnan|gestation|lmp|deliver|contraction|lochia|breast/i.test(x.t))
      .filter((x) => p.age >= 13 || !/alcohol|last drink|substance|smok|sexual|dialysis/i.test(x.t))
      .filter((x, i, a) => a.findIndex((y) => y.t.toLowerCase() === x.t.toLowerCase()) === i).slice(0, 4);
    const list = shuffle(r, [...relevant, ...irr]); let asked = 0, good = 0;
    const qbox = h('div.hx-q'); const found = h('div', { style: { marginTop: '12px' } });
    this.ui.body.append(qbox, found);
    await new Promise((res) => {
      list.forEach((it) => {
        const b = h('button.btn', { onclick: async () => {
          if (asked >= 5) return; asked++; b.disabled = true; good += it.rel ? 1 : 0; this.tick(2);
          found.append(h('div.speech.nurse', `Can you tell me about: ${it.t.replace(/\b[A-Z][a-z]+\b/g, (w) => w.toLowerCase())}?`), h(`div.speech`, it.a));
          found.lastChild.scrollIntoView({ behavior: 'smooth' }); audio.click();
          // after the fifth question stay here so the answer can be read; the player moves on
          if (asked >= 5 || asked >= list.length) { qbox.querySelectorAll('button').forEach((x) => (x.disabled = true)); fin.textContent = 'Continue — review what you learned'; fin.classList.add('primary'); found.append(h('div.small.mute', { style: { marginTop: '8px' } }, 'You have asked your 5 questions. Read the answers, then continue.')); }
        } }, it.t);
        qbox.append(b);
      });
      const fin = h('button.btn', { onclick: res }, 'Finish history');
      this.ui.foot.innerHTML = ''; this.ui.foot.append(fin);
    });
    const hxScore = Math.min(1, good / Math.min(5, relevant.length)); q.push(hxScore);
    this.record(hxScore >= 0.7, 2, 'Clinical Reasoning & Diagnosis', hxScore);
    // learning break: what the history showed, and the difficult words in it
    this.clear();
    const clues = relevant.slice(0, 5);
    this.ui.body.append(h('h3', '📖 What the history tells you'),
      h('p.small.mute', `You asked ${good} relevant question(s) out of ${asked}. These are the key points a full history should capture:`),
      h('div.col', { style: { gap: '6px' } }, clues.map((x) => h('div.found', h('b', x.t + ': '), x.a))),
      termsBox(c.cc, clues.map((x) => x.a).join(' '), c.pmh) || h('div.small.mute', 'No difficult words in this history.'),
      h('div.explain', h('b', 'Why history matters: '), 'Most diagnoses are suggested by the history alone. Onset, character, timing, triggers, associated symptoms and risk factors narrow the possibilities before any test.'));
    await this.next('Examine the patient');
    // 3. Examination
    this.setSteps(N, 2); this.clear(); this.tick(6);
    this.ui.body.append(h('h3', 'Examination'), h('p.small.mute', 'Hand hygiene, consent, privacy, then a systematic examination.'));
    await this.act('reach', 1400);
    for (const [sys, f] of c.exam) { this.ui.body.append(h('div.found', h('b', sys + ': '), f)); await new Promise((r2) => setTimeout(r2, 280)); }
    this.ui.body.append(this.vitalsBox(p.vit));
    await this.next('Formulate impression');
    // 4. Most likely
    this.setSteps(N, 3); this.clear();
    this.ui.body.append(h('div.small.mute', `Summary: ${c.cc} · ${c.exam.map((e) => e[1]).slice(0, 2).join('; ')} · ${vitalsText(p.vit)}`));
    q.push(await this.ask({ stem: 'Given this presentation, what is the MOST likely diagnosis?', correct: c.name, wrong: shuffle(r, c.ddx), d: 3, rat: `Most likely ${c.name}. Key clue: ${c.clue}. Differentials considered: ${c.ddx.join(', ')}.` }));
    await this.next('Understand the condition');
    this.understand(c);
    await this.next('Request investigations');
    // 5. Investigations
    this.setSteps(N, 4); this.clear(); this.tick(4);
    const ixNames = c.ix.map((x) => x[0]);
    const ixWrong = distract(r, this.otherSys(c).flatMap((o) => o.ix.map((x) => x[0])), ixNames, 3, 0.5) || [];
    q.push(await this.ask({ stem: 'Which investigations should be requested now?', correct: shuffle(r, ixNames).slice(0, Math.min(4, ixNames.length)), wrong: ixWrong, multi: true, d: 3, rat: `Key investigations: ${ixNames.join('; ')}.` }));
    this.clear(); this.ui.body.append(h('h3', 'Results'));
    await this.act('type', 900, 'keys');
    for (const [n, res] of c.ix) this.ui.body.append(h('div.found', h('b', n + ': '), res));
    await this.next('Agree the plan');
    // 6. Plan
    this.setSteps(N, 5); this.clear(); this.tick(5);
    const planRight = shuffle(r, [...c.mx.slice(0, 4), ...c.nursing.slice(0, 2)]).slice(0, 4);
    const planWrong = distract(r, this.otherSys(c).flatMap((o) => [...o.mx, ...o.nursing]).filter(notGeneric), [...c.mx, ...c.nursing], 3, 0.25) || [];
    q.push(await this.ask({ stem: `Working diagnosis: ${c.name}. Which belong in the initial management plan?`, correct: planRight, wrong: planWrong, multi: true, d: 3, cat: 'Management & Prioritisation', rat: `Management: ${c.mx.join('; ')}. Nursing: ${c.nursing.join('; ')}.` }));
    this.clear();
    q.push(await this.ask({ stem: 'What is your FIRST nursing priority?', correct: c.priority, wrong: distract(r, this.otherSys(c).map((o) => o.priority), [c.priority, ...c.nursing], 3, 0.3) || [], d: 3, cat: 'Management & Prioritisation', rat: c.priority }));
    // 7. First medication
    this.setSteps(N, 6);
    q.push(await this.meds(true));
    // 8. Summary + expected course
    this.setSteps(N, 7); this.clear();
    const avg = q.reduce((a, b) => a + b, 0) / q.length;
    this.ui.body.append(h('h3', 'Admission complete'), h('div.explain', h('b', 'Expected course: '), c.timeline), h('div.explain', h('b', `Normal length of stay: ${c.los[0]}–${c.los[1]} days. `), 'Return each day for reviews, medication rounds and procedures. Complications can occur — call bells and monitor alarms will alert you.'),
      h('p', `Admission performance: ${Math.round(avg * 100)}%`));
    await this.next('Finish');
    return avg;
  }

  // ------------------------------------------------------------------ review
  async review() {
    const { p, c } = this.active; const r = this.r; const q = [];
    // something may have happened since the last check: a complication of the
    // condition itself, or an everyday ward problem — you have to care for it
    const roll = r();
    const compAvail = c.comps.map((x, i) => i).filter((i) => !p.compsSeen.includes(i));
    const happen = p.comp ? null : roll < 0.22 && compAvail.length && p.status !== 'ready' ? 'comp' : roll < 0.62 ? 'event' : null;
    const N = happen ? 5 : 4; let si = 0;
    this.setSteps(N, si++); this.clear(); this.tick(5);
    const feel = pick(r, p.progress > 70 ? ['I feel much better today — almost back to normal.', 'Much better, thank you. I even walked to the window.', 'I slept well and I am hungry for the first time!'] : p.progress > 35 ? ['A bit better than yesterday, but still not right.', 'Some improvement, but I tire quickly.', 'Better in the morning, worse in the evening.'] : ['I still feel quite unwell.', 'Not much better, nurse. I am worried.', 'I feel weak and I could not sleep.']);
    this.ui.body.append(h('h3', `Daily review — hospital day ${p.hday}`), h('div.small.mute', 'Overnight report: observations stable on the ward chart. Fluid balance and drug chart reviewed.'));
    this.say(feel); this.ui.body.append(this.vitalsBox(p.vit));
    await this.act('reach', 1000);
    if (happen === 'comp') {
      await this.next('Check the patient');
      this.setSteps(N, si++);
      const i = compAvail[Math.floor(r() * compAvail.length)];
      p.comp = { i, rhythm: /fibrillation|cardiac arrest/i.test(c.comps[i][0]) ? 'vf' : /tachycardia/i.test(c.comps[i][0]) ? 'vt' : null };
      this.g.cases.trend(p);
      this.clear(); this.ui.body.append(h('div.explain', h('b', 'During your review the picture changes. '), 'Complications can appear at any time — recognise them early and act.'));
      const cq = await this.complication(true);
      if (cq >= 0.6) { p.compsSeen.push(p.comp.i); p.comp = null; } else toast(`${p.name} is still unstable — the call bell stays on. Return and reassess.`, 'bad', 5000);
      this.g.cases.trend(p); q.push(cq);
    } else if (happen === 'event') {
      await this.next('Check the patient');
      this.setSteps(N, si++); q.push(await this.wardEvent());
    }
    await this.next('Ward-round questions');
    // bank items tied to this condition (unseen first)
    const seen = this.g.store.seenSet;
    await bankWait();
    const pool = shuffle(r, getBank().items.filter((x) => x.cond === c.id && x.type === 'sba'));
    const picks = [...pool.filter((x) => !seen.has(x.id)), ...pool].slice(0, 2);
    for (let i = 0; i < picks.length; i++) {
      this.setSteps(N, si++); this.clear(); this.tick(3);
      const it = picks[i];
      const res = await this.askBank(it);
      q.push(res);
    }
    // plan decision
    this.setSteps(N, si++); this.clear();
    const ready = p.progress >= 65 && !p.comp;
    const optsTxt = ['Continue current management and monitoring; review tomorrow', 'Begin discharge planning: teaching, medicines reconciliation and follow-up', 'Escalate urgently to the medical emergency team', 'Stop all treatment as the patient feels better'];
    q.push(await this.ask({ stem: `Hospital day ${p.hday}, observations: ${vitalsText(p.vit)}. Patient says: "${feel}" What is the most appropriate plan?`, correct: ready ? optsTxt[1] : optsTxt[0], wrong: [ready ? optsTxt[0] : optsTxt[1], optsTxt[2], optsTxt[3]], d: 2, cat: 'Management & Prioritisation', rat: ready ? 'Clinical improvement and stable observations support starting discharge planning early (it takes time).' : `Recovery is still in progress (normal stay ${c.los[0]}–${c.los[1]} days). Continue, monitor and reassess. ${c.timeline}` }));
    return q.reduce((a, b) => a + b, 0) / q.length;
  }
  /** Pathology and pathophysiology made simple, with the key words. */
  understand(c) {
    const P = PATHO[c.id]; this.clear();
    if (!P) { this.ui.body.append(h('div.explain', c.timeline)); return; }
    this.ui.body.append(...[h("h3", `📖 Understanding ${c.name}`),
      h('div.dx-sum', h('b', 'Pathology (what is wrong): '), P.s),
      h('div', h('b', 'Pathophysiology (how it happens), step by step:')),
      h('div.chain', P.chain.map((x, i) => h('div.chain-step', h('span.n', i + 1), h('span', x)))),
      h('div.explain', h('b', 'Why this patient looks like this: '), P.signs),
      h('div.explain', h('b', 'So the nursing care is: '), P.care),
      termsBox(P.s, P.chain.join(' '), P.signs, c.clue)].filter(Boolean));
  }

  /** An everyday ward problem found during a review. Returns 0–1. */
  async wardEvent() {
    const { p } = this.active; const r = this.r;
    const pool = WARD_EVENTS.filter((e) => !(p.age < 13 && /fall|constipation|anxiety|feeding/.test(e.id)) && !(p.events || []).slice(-4).includes(e.id));
    const e = pick(r, pool.length ? pool : WARD_EVENTS);
    (p.events ||= []).push(e.id); if (p.events.length > 12) p.events.shift();
    this.clear(); this.tick(4); audio.notify?.();
    this.ui.body.append(h('div.alert-banner', { style: { position: 'static', transform: 'none', marginBottom: '10px', animation: 'none', background: 'rgba(240,160,32,.18)' } }, '⚠ Since the last check…'), h('div.found', e.find));
    await this.act('reach', 900);
    const q1 = await this.ask({ stem: 'What is happening?', correct: e.name, wrong: shuffle(r, WARD_EVENTS.filter((x) => x !== e).map((x) => x.name)).slice(0, 3), d: 2, cat: 'Situational Judgement', rat: e.rat });
    this.clear(); this.ui.body.append(h('div.found', e.find));
    const q2 = await this.ask({ stem: `${e.name}. What is the most appropriate nursing action?`, correct: e.act, wrong: e.wrong, d: 3, cat: 'Management & Prioritisation', rat: e.rat });
    p.notes.push(`Day ${p.hday}: ${e.name.toLowerCase()} — ${q2 >= 1 ? 'managed appropriately' : 'needed help'}.`);
    return (q1 + q2 * 2) / 3;
  }
  askBank(it) {
    // render a bank item inline
    const corr = it.opts[it.ans]; const wrong = it.opts.filter((_, i) => i !== it.ans);
    return this.ask({ stem: it.stem, correct: corr, wrong, d: it.d, cat: it.cat, rat: it.rat }).then((res) => { this.g.store.seenSet.add(it.id); return res; });
  }

  // ------------------------------------------------------------- medications
  /** A medication round: every medicine due now for this patient (the
   *  condition's prescriptions plus a regular medicine when the chart would
   *  otherwise hold one drug), each checked and given or withheld. */
  async meds(inAdmission = false) {
    const { p, c } = this.active; const r = this.r; const st = this.g.store.state.stats;
    const orders = c.orders.filter((o) => findDrug(o[0]));
    if (!orders.length) return 1;
    const interacts = (a, b) => (a.int || []).some(([x]) => x.toLowerCase() === b.n.toLowerCase()) || (b.int || []).some(([x]) => x.toLowerCase() === a.n.toLowerCase());
    // a different set of prescriptions each round where possible
    const fresh = [...shuffle(r, orders.filter((o) => o[0] !== p.lastMed)), ...orders.filter((o) => o[0] === p.lastMed)];
    const want = inAdmission ? Math.min(2, orders.length) : Math.min(orders.length, 2 + (r() < 0.45 ? 1 : 0));
    const due = (inAdmission ? orders : fresh).slice(0, want).map((o) => ({ o, d: findDrug(o[0]), regular: false }));
    p.lastMed = due[0].o[0];
    // one drug only when that is all the patient needs (newborns); otherwise a
    // regular medicine is also due on the same round
    const REG = p.age < 1 ? [] : p.age < 16 ? [['Paracetamol', '15 mg/kg', 'PO', '6-hourly (regular)'], ['Ferrous sulfate', '3 mg/kg', 'PO', 'daily (regular)']]
      : [['Amlodipine', '5 mg', 'PO', 'daily (regular)'], ['Metformin', '500 mg', 'PO', 'twice daily (regular)'], ['Atorvastatin', '20 mg', 'PO', 'at night (regular)'], ['Omeprazole', '20 mg', 'PO', 'daily (regular)'], ['Levothyroxine', '50 mcg', 'PO', 'daily before breakfast (regular)'], ['Paracetamol', '1 g', 'PO', '6-hourly (regular)'], ['Folic acid', '5 mg', 'PO', 'daily (regular)'], ['Lisinopril', '10 mg', 'PO', 'daily (regular)'], ['Allopurinol', '100 mg', 'PO', 'daily (regular)'], ['Sertraline', '50 mg', 'PO', 'daily (regular)'], ['Ferrous sulfate', '200 mg', 'PO', 'daily (regular)']];
    const regOk = shuffle(r, REG.map((o) => ({ o, d: findDrug(o[0]), regular: true })).filter((x) => x.d && !due.some((y) => y.d === x.d || interacts(y.d, x.d))));
    if (due.length < 2 && regOk.length && !inAdmission) due.push(regOk.shift());
    // other regular medicines on the chart (not due now) — read them every time
    const LONG_TERM = p.age < 16 ? ['Salbutamol', 'Folic acid'] : ['Amlodipine', 'Metformin', 'Atorvastatin', 'Omeprazole', 'Levothyroxine', 'Salbutamol', 'Losartan', 'Tiotropium', 'Allopurinol'];
    const current = shuffle(r, LONG_TERM.map(findDrug).filter((x) => x && !due.some((y) => y.d === x || interacts(y.d, x)))).slice(0, p.age < 1 ? 0 : p.age < 16 ? 1 : 2).map((x) => x.n);
    // safety traps: an allergy always counts; otherwise sometimes one (rarely two) unsafe orders
    const allergyMatch = (d) => p.allergy && (d.n.toLowerCase().includes(p.allergy.toLowerCase().slice(0, 5)) || (p.allergy === 'Penicillin' && /cillin|penem|amoxiclav/i.test(d.n)) || (p.allergy === 'NSAIDs' && /NSAID/i.test(d.c)) || (p.allergy === 'Morphine' && /morphine/i.test(d.n)) || (p.allergy === 'Sulfonamides' && /sulfa|trimoxazole/i.test(d.n)));
    for (const x of due) if (allergyMatch(x.d)) x.trap = 'allergy';
    const roundId = !due.some((x) => x.trap) && r() < 0.1; // wrong wristband: nothing may be given
    if (!roundId && !due.some((x) => x.trap)) {
      const nT = r() < 0.55 ? (r() < 0.25 && due.length > 2 ? 2 : 1) : 0;
      for (const x of shuffle(r, due).slice(0, nT)) {
        const ints = (x.d.int || []).filter(([y]) => findDrug(y) && !due.some((z) => z.d.n.toLowerCase() === y.toLowerCase()));
        x.trap = pick(r, ints.length ? ['dose', 'hold', 'route', 'interaction', 'interaction'] : ['dose', 'hold', 'route']);
        if (x.trap === 'interaction') { x.ix = pick(r, ints); current.push(x.ix[0]); }
      }
    }
    for (const x of due) {
      x.dose = x.trap === 'dose' ? tenfold(x.o[1]) : x.o[1]; x.route = x.trap === 'route' ? wrongRoute(x.o[2]) : x.o[2];
      x.hold = x.trap === 'hold' ? holdFinding(x.d, r) : null;
      x.reason = { allergy: `Documented allergy to ${p.allergy} — ${x.d.n} may cause a reaction`, dose: `The prescribed dose of ${x.d.n} is about ten times the usual dose (possible decimal-point error)`, hold: x.hold?.reason, route: `The route is not appropriate for ${x.d.n}`, interaction: x.ix ? `Serious interaction: ${x.d.n} with ${x.ix[0]} (${x.ix[1]}) — clarify with the prescriber or pharmacist first` : '' }[x.trap] || '';
    }
    // ---- the chart
    const N = inAdmission ? null : 4;
    if (N) this.setSteps(N, 0);
    this.clear(); this.tick(3 + due.length * 2);
    const idShown = roundId ? `${p.name.split(' ')[0]} ${pick(r, ['Adeyemi', 'Okoro', 'Smith', 'Mensah'])}` : p.name;
    const choice = new Map();
    const sign = h('button.btn.primary', { disabled: true }, `Sign the round (0/${due.length})`);
    const upd = () => { sign.disabled = choice.size < due.length; sign.textContent = `Sign the round (${choice.size}/${due.length})`; };
    const rows = due.map((x, i) => {
      const give = h('button.btn.small', 'Give'); const hold = h('button.btn.small.danger', 'Withhold');
      const set = (v) => { audio.click(); choice.set(i, v); give.classList.toggle('primary', v === 'give'); hold.classList.toggle('on', v === 'hold'); card.classList.toggle('mc-give', v === 'give'); card.classList.toggle('mc-hold', v === 'hold'); upd(); };
      give.onclick = () => set('give'); hold.onclick = () => set('hold');
      const card = h('div.medcard', h('div.mh', h('span', `${i + 1}. ${x.d.n}${x.regular ? ' · regular' : ''}`), h('span', x.o[3])),
        h('div.mb', h('div', h('b', x.d.n), ` ${x.dose} ${x.route}`), h('div.mute', `Indication: ${x.regular ? 'long-term medicine' : c.name} · usual dose ${x.d.dose} (${x.d.route})`),
          x.hold ? h('div', h('b', 'Latest check: '), x.hold.text) : null, h('div.row', { style: { gap: '8px', marginTop: '6px' } }, give, hold)));
      return card;
    });
    this.ui.body.append(h('h3', `Medication round — ${due.length} medicine${due.length > 1 ? 's' : ''} due`), h('div.small.mute', 'Check each prescription against the wristband, allergies, the latest checks and the other medicines. Give what is safe; withhold anything unsafe.'),
      h('div.medcard', h('div.mh', { style: { background: 'rgba(255,255,255,.08)' } }, h('span', 'PATIENT WRISTBAND')), h('div.mb', h('div', h('b', idShown), ` · Hosp. no. ${100000 + p.pid * 37}`), h('div', p.allergy ? h('span.allergy', `ALLERGY: ${p.allergy}`) : 'Allergies: none known'))),
      h('div.found', h('b', 'Other regular medicines (not due now): '), current.join(', ') || 'none'),
      h('div.found', h('b', 'Latest observations: '), vitalsText(p.vit)), ...rows,
      h('div.small.mute', `Prescriber: Dr ${pick(r, ['Okafor', 'Adeyemi', 'Musa', 'Chen'])} · signed`));
    this.ui.foot.innerHTML = ''; this.ui.foot.append(sign);
    await new Promise((res) => { sign.onclick = res; });
    // ---- evaluate each decision
    const scores = []; const caught = []; const missed = [];
    for (const [i, x] of due.entries()) {
      const v = choice.get(i); const unsafe = roundId || !!x.trap;
      if (unsafe && v === 'hold') caught.push(x);
      else if (unsafe) { missed.push(x); st.errorsMissed++; this.record(false, 3, 'Fundamentals & Safety'); scores.push(0); }
      else if (v === 'hold') { this.record(false, 2, 'Fundamentals & Safety'); scores.push(0.3); x.needless = true; }
      else scores.push(1);
    }
    if (missed.length || due.some((x) => x.needless)) {
      this.clear();
      if (missed.length) { audio.wrong(); this.ui.body.append(h('div.rationale.bad', h('b', '⚠ Unsafe administration'), ...missed.map((x) => h('div', `• ${x.d.n}: ${roundId ? 'the wristband name does not match the chart — wrong-patient risk' : x.reason}.`)), h('div', 'In practice: stop, assess the patient, inform the prescriber, monitor closely and complete an incident report (duty of candour).'))); }
      for (const x of due.filter((y) => y.needless)) this.ui.body.append(h('div.rationale.bad', h('b', `${x.d.n} was safe to give`), `Right patient, ${x.d.n} ${x.o[1]} ${x.o[2]}, no allergy, no interaction and safe observations. Withholding without a reason delays treatment. Check: ${x.d.pre}.`));
      await this.next('Understood');
    }
    if (roundId && caught.length === due.length) {
      this.clear();
      const ok = await this.ask({ stem: 'Why are you withholding every medicine on this round?', correct: 'The wristband name does not match the prescription chart — wrong-patient risk', wrong: ['The patient might prefer them later', 'The medicines are not on the formulary', 'The observations are outside safe limits'], d: 3, cat: 'Fundamentals & Safety', rat: 'Identity is checked with two identifiers before every medicine. A mismatch stops the whole round until it is resolved.' });
      scores.push(...due.map(() => 0.5 + ok * 0.5)); st.errorsCaught++; toast('🛡️ Wrong-patient error intercepted', 'good');
    } else for (const x of caught) {
      this.clear();
      const pool = shuffle(r, [`The patient may prefer to take ${x.d.n} later`, `${x.d.n} must always be given with food`, 'The prescription is in a different colour of ink', 'The next dose of another medicine is due soon', 'The observations are within normal limits'].filter((t) => t !== x.reason)).slice(0, 3);
      const ok = await this.ask({ stem: `Why are you withholding ${x.d.n}?`, correct: x.reason, wrong: pool, d: 3, cat: 'Fundamentals & Safety', rat: `Error caught: ${x.reason}. Withhold, inform the prescriber, document, and complete an incident report if it reached the chart.` });
      scores.push(0.5 + ok * 0.5); st.errorsCaught++; toast(`🛡️ Medication error intercepted — ${x.d.n}`, 'good');
    }
    const given = due.filter((x, i) => choice.get(i) === 'give' && !x.trap && !roundId);
    if (given.length) {
      // pre-administration check for one of the medicines given
      if (N) this.setSteps(N, 1);
      this.clear();
      const g1 = pick(r, given);
      const preWrong = distract(r, DRUGS.filter((x) => x !== g1.d && x.c !== g1.d.c).map((x) => x.pre), [g1.d.pre], 3, 0.3) || [];
      scores.push(await this.ask({ stem: `Before giving ${g1.d.n}, which specific check is required?`, correct: g1.d.pre, wrong: preWrong, d: 2, cat: 'Pharmacology', rat: `${g1.d.pre}. Reason: ${g1.d.ae}.` }));
      // calculation for the first parenteral medicine
      const inj = given.find((x) => /([\d.]+)\s*(mg|mcg|g|units)\b/i.test(x.o[1]) && /IV|IM|SC|inj/i.test(x.o[2]));
      if (inj) {
        if (N) this.setSteps(N, 2);
        this.clear();
        const m = /([\d.]+)\s*(mg|mcg|g|units)\b/i.exec(inj.o[1]);
        const dose = +m[1]; const unit = m[2]; const vol = pick(r, [1, 2, 5, 10]); const factor = pick(r, [1, 2, 2.5, 4, 5]); const avail = +(dose * factor).toPrecision(4); const ans = vol / factor;
        const box = h('div', h('h3', `Prepare the dose — ${inj.d.n}`), h('p', `Available: ${fmtNum(avail, 3)} ${unit} in ${vol} mL. Prescribed: ${fmtNum(dose, 3)} ${unit}. How many mL will you draw up?`));
        const inp = h('input.input', { inputmode: 'decimal', placeholder: 'mL', style: { maxWidth: '160px', fontSize: '20px' } });
        box.append(h('div.numrow', inp, h('b', 'mL'))); this.ui.body.append(box); setTimeout(() => inp.focus(), 50);
        scores.push(await new Promise((res) => {
          const go = () => { const v = parseFloat(inp.value); const ok = Math.abs(v - ans) <= Math.max(0.05, ans * 0.01); ok ? audio.correct() : audio.wrong(); const xp = this.record(ok, 2, 'Dosage Calculation'); box.append(h(`div.rationale${ok ? '' : '.bad'}`, h('b', ok ? `✓ Correct +${xp} XP` : '✗ Incorrect'), `(${fmtNum(dose, 3)} ÷ ${fmtNum(avail, 3)}) × ${vol} mL = ${fmtNum(ans, 2)} mL.`)); this.ui.foot.innerHTML = ''; this.ui.foot.append(h('button.btn.primary', { onclick: () => res(ok ? 1 : 0) }, 'Continue')); };
          inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
          this.ui.foot.innerHTML = ''; this.ui.foot.append(h('button.btn.primary', { onclick: go }, 'Check'));
        }));
      }
      // administer — acted out
      if (N) this.setSteps(N, 3);
      this.clear(); this.ui.body.append(h('h3', `Administering ${given.map((x) => x.d.n).join(', ')}`), h('div.small.mute', 'Explain each medicine, final identity check, administer, stay with the patient and observe.'));
      for (const x of given) this.say(`This is ${x.d.n}${x.regular ? ', your usual medicine' : ` for your ${c.name.toLowerCase().split(' (')[0]}`}. ${x.d.teach}.`, 'nurse');
      await this.act('procedure', 1500 + given.length * 300);
      this.say(pick(r, ['Thank you, nurse.', 'Okay. Will any of these make me drowsy?', 'Thank you for explaining.', 'That is a lot of tablets — what is each one for again?']));
      await this.next('Sign the chart');
      audio.pageTurn();
    }
    // know your drugs: a card for every medicine on the round, then a question
    const learn = await this.drugLesson(due.map((x) => x.d), inAdmission || !given.length);
    if (learn != null) scores.push(learn);
    return scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
  }

  /** A drug card covering class, use, dose, route, checks, monitoring, side
   *  effects, contraindications, interactions and teaching, then a question. */
  async drugLesson(ds, brief = false) {
    const r = this.r; this.clear(); ds = Array.isArray(ds) ? ds : [ds];
    const row = (k, v) => (v ? h('div.found', h('b', k + ': '), v) : null);
    this.ui.body.append(h('h3', ds.length > 1 ? `💊 Know your drugs — ${ds.length} on this round` : `💊 Know your drug — ${ds[0].n}`));
    for (const d of ds) this.ui.body.append(...[ds.length > 1 ? h('h4', { style: { margin: '14px 0 4px' } }, d.n) : null, d.ha ? h('div.allergy', { style: { display: 'inline-block', marginBottom: '6px' } }, 'HIGH-ALERT MEDICINE — independent double check') : null,
      row('Class', d.c), row('Used for', d.ind), row('Usual dose', d.dose), row('Route', d.route), row('Check before giving', d.pre), row('Monitor', d.mon),
      row('Side effects', d.ae), row('Do not give / caution', d.ci),
      d.int?.length ? h('div.found', h('b', 'Interactions: '), d.int.map(([x, why]) => `${x} — ${why}`).join('; ')) : null,
      row('Teach the patient', d.teach), termsBox(d.c, d.ind, d.ae, d.ci, d.mon)].filter(Boolean));
    const d = pick(r, ds);
    if (brief) { await this.next('Continue'); return null; }
    await this.next('Test yourself');
    this.clear();
    const others = DRUGS.filter((x) => x !== d && x.c !== d.c);
    const kinds = [
      d.ae && ['What is a key adverse effect of ' + d.n + '?', d.ae, others.map((x) => x.ae)],
      d.mon && ['What should be monitored for a patient on ' + d.n + '?', d.mon, others.map((x) => x.mon)],
      d.ci && ['Which is a contraindication or major caution for ' + d.n + '?', d.ci, others.map((x) => x.ci)],
      d.dose && ['What is the usual dose of ' + d.n + '?', d.dose, others.filter((x) => x.s === d.s).concat(others).map((x) => x.dose)],
      d.int?.length && (() => { const [x, why] = pick(r, d.int); return [`${d.n} with ${x}: what is the risk?`, why, others.flatMap((o) => (o.int || []).map((i) => i[1]))]; })(),
      d.c && ['Which drug class does ' + d.n + ' belong to?', d.c, others.map((x) => x.c)],
    ].filter(Boolean);
    const [stem, correct, pool] = pick(r, kinds);
    const wrong = distract(r, pool.filter(Boolean), [correct], 3, 0.3) || shuffle(r, pool.filter((x) => x && x !== correct)).slice(0, 3);
    return this.ask({ stem, correct, wrong, d: 3, cat: 'Pharmacology', rat: `${d.n} (${d.c}). Used for ${d.ind}. Dose ${d.dose} ${d.route}. Side effects: ${d.ae}. Monitor: ${d.mon}. Caution: ${d.ci}.${d.int?.length ? ' Interactions: ' + d.int.map(([x, w]) => `${x} (${w})`).join('; ') + '.' : ''}` });
  }

  // -------------------------------------------------------------- procedures
  async procedure() {
    const { p, c } = this.active; const r = this.r;
    // a different procedure on each visit: the condition's own procedures plus
    // everyday nursing skills, never the same one twice in a row
    const general = p.age < 1 ? ['vitals', 'weight', 'glucose'] : p.age < 13 ? ['vitals', 'weight', 'glucose', 'neuro', 'injection'] : ['vitals', 'pressure', 'weight', 'glucose', 'iv', 'injection', 'ecg', 'neuro', 'bloodculture', 'wound'];
    const own = (c.proc || []).filter((x) => PROCEDURES[x]);
    const ids = [...new Set([...own, ...own, ...general])].filter((x) => PROCEDURES[x] && x !== 'cpr');
    const choices = [...own, ...own, ...general.filter((x) => PROCEDURES[x])].filter((x) => x !== p.lastProc && x !== 'cpr');
    const id = pick(r, choices.length ? choices : ids) || 'vitals'; p.lastProc = id;
    const proc = PROCEDURES[id];
    this.setSteps(3, 0); this.clear(); this.tick(proc.mins);
    this.ui.body.append(h('h3', proc.name), h('div.small.mute', 'Prepare: hand hygiene, explain, consent, privacy, gather equipment.'));
    this.say(`I need to do ${proc.name.toLowerCase().replace(/\s*\(.*\)/, '')} for you. Is that alright?`, 'nurse'); this.say(pick(r, ['Yes, go ahead.', 'Okay, will it hurt?', 'Alright.']));
    await this.next('Start');
    this.g.player.char.setPose(proc.pose);
    this.ui.el.style.opacity = '0.25'; this.ui.el.style.pointerEvents = 'none';
    let res;
    const infant = p.age < 1;
    switch (proc.game) {
      case 'bp': res = await MG.bpGame({ sbp: p.vit.sbp, dbp: p.vit.dbp }); break;
      case 'ecg': res = await MG.ecgGame(); break;
      case 'cannula': res = await MG.cannulaGame(); break;
      case 'inject': res = await MG.injectGame(/enoxaparin|heparin|insulin/i.test(c.orders.map((o) => o[0]).join(' ')) ? 'SC' : 'IM', infant); break;
      case 'cpr': res = await MG.cprGame(); break;
      case 'o2': res = await MG.o2Game(c.id === 'copd' ? 'copd' : infant || p.age < 6 ? 'child' : p.vit.spo2 < 88 ? 'severe' : 'mild'); break;
      case 'glucose': res = await MG.glucoseGame(c.id === 'hypoglycaemia' ? 2.6 : c.id === 'dka' ? 24.5 : undefined); break;
      case 'count': res = await MG.gcsGame(); break;
      default: res = await MG.stepsGame(proc);
    }
    this.ui.el.style.opacity = ''; this.ui.el.style.pointerEvents = '';
    this.g.player.char.setPose('talk');
    this.g.store.addProcedure(id);
    this.record(res.quality >= 0.7, 2, 'Clinical Skills Stations', res.quality);
    this.setSteps(3, 1); this.clear();
    this.ui.body.append(h('h3', `${proc.name} — ${Math.round(res.quality * 100)}%`), ...(res.notes || []).map((n) => h('div.found', n)));
    if (proc.game !== 'steps' && r() < 0.6) {
      await this.next('Sequence check');
      const sres = await MG.stepsGame(proc, 5); res.quality = (res.quality * 2 + sres.quality) / 3;
      this.clear();
    }
    this.setSteps(3, 2);
    const [stem, opts, ans, rat] = proc.check;
    const k = await this.ask({ stem, correct: opts[ans], wrong: opts.filter((_, i) => i !== ans), d: 2, cat: 'Clinical Skills Stations', rat });
    return (res.quality * 2 + k) / 3;
  }

  // ----------------------------------------------------------- complications
  async complication(inReview = false) {
    const { p, c } = this.active; const r = this.r;
    if (!p.comp) return 1;
    const [name, pres, action] = c.comps[p.comp.i];
    this.setSteps(3, 0); this.clear(); this.tick(4);
    audio.alarm();
    this.ui.body.append(h('div.alert-banner', { style: { position: 'static', transform: 'none', marginBottom: '12px', animation: 'none' } }, '⚠ Patient deteriorating'), h('div.found', pres), this.vitalsBox(p.vit));
    const allComps = ALL_CONDITIONS.flatMap((o) => o.comps.map((x) => x[0]));
    const q1 = await this.ask({ stem: 'What is most likely happening?', correct: name, wrong: distract(r, allComps, [name], 3, 0.6) || [], d: 4, cat: 'Situational Judgement', rat: `${name}: ${pres}` });
    this.setSteps(3, 1); this.clear();
    const allActs = ALL_CONDITIONS.filter((o) => o !== c).flatMap((o) => o.comps.map((x) => x[2]));
    const q2 = await this.ask({ stem: `${name}. What is your immediate action?`, correct: action, wrong: distract(r, allActs, [action], 3, 0.3) || [], d: 4, cat: 'Situational Judgement', rat: action });
    let q3 = 1;
    if (p.comp.rhythm === 'vf' || /cardiac arrest|unresponsive/i.test(pres)) {
      this.setSteps(3, 2); this.clear(); this.ui.body.append(h('h3', 'Start CPR now'), h('div.small.mute', 'The arrest team is on the way. Begin high-quality compressions.'));
      this.g.player.char.setPose('cpr'); this.ui.el.style.opacity = '0.25';
      const res = await MG.cprGame(); q3 = res.quality; this.ui.el.style.opacity = '';
      this.g.store.addProcedure('cpr');
      this.ui.body.append(...res.notes.map((n) => h('div.found', n)));
      await this.next('Hand over to the arrest team');
    }
    const qual = (q1 + q2 * 2 + q3) / 4;
    this.clear(); this.ui.body.append(h('div.explain', h('b', qual >= 0.6 ? 'Stabilised. ' : 'Still unstable. '), qual >= 0.6 ? 'Document using SBAR, increase observation frequency and inform the team.' : 'The patient needs reassessment — return and act again (the call bell stays active).'));
    if (!inReview) await this.next('Continue');
    return qual;
  }

  // --------------------------------------------------------------- discharge
  async discharge() {
    const { p, c } = this.active; const r = this.r; const g = this.g;
    this.setSteps(3, 0); this.clear(); this.tick(10);
    this.ui.body.append(h('h3', 'Discharge planning & teaching'));
    this.say('Am I going home today?');
    const right = shuffle(r, c.teach).slice(0, Math.min(3, c.teach.length));
    const wrong = shuffle(r, c.wrongTeach).slice(0, 3);
    const q1 = await this.ask({ stem: 'Which points should be included in this patient’s discharge teaching?', correct: right, wrong, multi: true, d: 2, cat: 'Patient Education', rat: `Correct teaching: ${c.teach.join('; ')}.` });
    this.setSteps(3, 1); this.clear();
    const orderDrugs = c.orders.map((o) => findDrug(o[0])).filter(Boolean);
    let q2 = 1;
    if (orderDrugs.length) {
      const d = pick(r, orderDrugs);
      q2 = await this.ask({ stem: `Medicines teaching — which instruction about ${d.n} is correct?`, correct: d.teach, wrong: distract(r, DRUGS.filter((x) => x !== d).map((x) => x.teach), [d.teach], 3, 0.3) || [], d: 2, cat: 'Patient Education', rat: d.teach });
    }
    this.setSteps(3, 2); this.clear();
    const out = g.cases.discharge(p);
    this.ui.body.append(h('h3', `${p.name} discharged home`), h('div.explain', g.cases.timelineNote(p)), h('p.small.mute', `Total care quality: ${p.score.total ? Math.round((p.score.ok / p.score.total) * 100) : 100}% across ${p.score.total} episodes.`));
    this.say('Thank you so much for everything, nurse!');
    await this.act('wave', 1200);
    g.store.addXP(40 + p.hday * 5);
    await this.next('Finish');
    return (q1 + q2) / 2;
  }
}

// ---------------------------------------------------------------- trap helpers
function tenfold(dose) { return dose.replace(/([\d.]+)/, (m) => String(+(+m * 10).toPrecision(4))); }
function wrongRoute(route) { return /IV/i.test(route) ? 'intrathecal' : /PO|oral/i.test(route) ? 'IV push (undiluted)' : 'PO'; }
function holdFinding(d, r) {
  const n = d.n.toLowerCase(), c = d.c.toLowerCase();
  if (/digoxin/.test(n)) return { text: 'Apical pulse counted for 1 minute: 52/min.', reason: 'Apical pulse below 60/min — withhold digoxin and report' };
  if (/beta|olol/.test(c + n)) return { text: 'Apical pulse 51/min, BP 92/58 mmHg.', reason: 'Bradycardia and low BP — beta-blocker hold parameters met' };
  if (/opioid|morphine|fentanyl|codeine|tramadol/.test(c + n)) return { text: 'Respiratory rate 9/min, difficult to rouse (sedation score 3).', reason: 'Respiratory depression and over-sedation — withhold the opioid and assess for naloxone' };
  if (/insulin|sulfonylurea|gliclazide/.test(c + n)) return { text: 'Capillary glucose 3.4 mmol/L (61 mg/dL), patient not eating.', reason: 'Hypoglycaemia — treat first and withhold/clarify the hypoglycaemic agent' };
  if (/warfarin/.test(n)) return { text: 'Today’s INR 5.8.', reason: 'INR above the therapeutic range — withhold warfarin and inform the prescriber' };
  if (/heparin|enoxaparin|anticoag/.test(n + c)) return { text: 'Platelet count 42 × 10⁹/L (was 210 on admission).', reason: 'Thrombocytopenia — possible heparin-induced thrombocytopenia; withhold and report' };
  if (/ace|lisinopril|losartan|arb|amlodipine|antihypert|nitrate|diuretic|furosemide/.test(c + n)) return { text: 'BP 86/50 mmHg, dizzy on sitting.', reason: 'Hypotension — withhold the antihypertensive/diuretic and inform the prescriber' };
  if (/potassium/.test(n)) return { text: 'Serum potassium 5.9 mmol/L.', reason: 'Hyperkalaemia — potassium must be withheld' };
  if (/gentamicin|vancomycin|aminoglycoside/.test(n + c)) return { text: 'Trough level above target; creatinine doubled since yesterday.', reason: 'Raised trough level and worsening renal function — withhold and discuss dosing' };
  if (/magnesium/.test(n)) return { text: 'Patellar reflexes absent, RR 10/min.', reason: 'Signs of magnesium toxicity — stop and give calcium gluconate as prescribed' };
  return { text: `Patient reports a new widespread itchy rash and lip swelling after yesterday’s dose of ${d.n}.`, reason: 'Possible hypersensitivity reaction to this drug — withhold and report' };
}
