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
import { mulberry, shuffle, pick, distract, notGeneric, fmtNum } from '../data/questions/common.js';
import * as MG from './minigames.js';
import { termsBox } from '../ui/terms.js';
import { WARD_EVENTS } from '../data/wardEvents.js';
import { PATHO } from '../data/patho.js';
import { simpleBox, dykFor, readingFor, patientDrugs } from './mastery.js';
import { readingEl, checkQuestion, gain, GAIN, pct, entry, summary, planForCond, MASTER_READS } from './mastery.js';
import { noteMistake } from '../core/notebook.js';
import { PLAN, FLUID_PLANS, CHANGES, CONSULTS, IVPO_GENERAL, IV_WRONG } from '../data/wardplans.js';
import { moaOf } from '../data/pharmacology.js';

const NORMAL = { hr: [60, 100], sbp: [95, 150], rr: [12, 20], t: [36, 37.9], spo2: [94, 100] };
const ageText = (p) => (p.age === 0 ? 'Newborn' : p.age < 1 ? 'Infant' : `${p.age} y`);
const emoji = (p) => (p.age < 1 ? '👶' : p.age < 13 ? (p.female ? '👧' : '👦') : p.age > 64 ? (p.female ? '👵' : '👴') : p.female ? '👩' : '👨');

// Why each common procedure step matters, matched by its wording.
const STEP_WHY = [
  [/hand hygiene|wash hands/i, 'hands are the commonest route of cross-infection'],
  [/identity|wristband|identif/i, 'prevents a wrong-patient error'],
  [/consent/i, 'a legal and ethical requirement; the patient decides'],
  [/explain|introduce/i, 'reduces anxiety and makes consent informed'],
  [/privacy|dignity|screen|curtain/i, 'protects dignity'],
  [/document|record/i, 'the legal record, and how the next nurse knows what was done'],
  [/sharps/i, 'prevents needlestick injury'],
  [/aseptic|sterile|non-touch/i, 'keeps micro-organisms out of a sterile site or line'],
  [/allerg/i, 'prevents a reaction to a known allergen'],
  [/chlorhexidine|clean (the )?skin|clean with/i, 'reduces skin bacteria at the site; letting it dry lets it work'],
  [/gloves|apron|PPE/i, 'protects you and the patient from contamination'],
  [/reassess|re-check|recheck/i, 'confirms the intervention worked'],
  [/escalat|inform|report/i, 'gets senior help before the patient deteriorates'],
  [/position/i, 'comfort, safety and accurate results'],
  [/flush/i, 'confirms the line works and is in the vein'],
  [/label/i, 'prevents samples or lines being mixed up'],
  [/dispose|discard/i, 'safe waste handling protects staff and others'],
  [/calculate|early warning|score/i, 'turns observations into a clear action trigger'],
  [/count respirations|respirat/i, 'the respiratory rate is often the earliest sign of deterioration'],
];
const stepWhy = (s) => STEP_WHY.find(([re]) => re.test(s))?.[1] || '';

export class Encounters {
  constructor(game) { this.g = game; this.active = null; this.mg = MG; }

  async open(p, taskId, opts = {}) {
    if (this.active) return;
    const g = this.g; const c = condById(p.condId); const slot = g.cases.slot(p.slotId);
    if (!c || !slot) return;
    this.active = { p, c, slot, taskId };
    // remembered in the save: come back the same day and you finish this care
    const S0 = g.store.state; S0.attending = { pid: p.pid, task: taskId, day: S0.day, date: new Date().toDateString(), extra: !!opts.extra }; g.store.save();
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
      // a patient you did not clerk: the full story of why they are here comes
      // first, whatever today's task is (even discharge)
      if (taskId === 'admit') p.clerkedByMe = true;
      else if (p.handover && !p.clerkedByMe && !p.briefed) { await this.handoverBrief(taskId); p.briefed = true; }
      const flow = { admit: () => this.admission(), review: () => this.review(), meds: () => this.meds(), proc: () => this.procedure(), comp: () => this.complication(), discharge: () => this.discharge() }[taskId];
      quality = await flow();
      // successful care earns mastery of the plan, then a short reading to progress
      if (quality >= 0.6) await this.reading(quality);
    } catch (e) { console.error(e); }
    // --- wrap up --- (the encounter ends before the panel closes, so the
    // overlay listener sees nothing in progress and hands movement back)
    if (pch) pch.talking = false;
    this.active = null; this.keys(false); delete g.store.state.attending;
    ch.setPose('idle'); pl.focus = null; document.body.classList.remove('in-enc');
    this.close(); pl.enabled = !overlays.open;
    if (taskId !== 'discharge') {
      const delta = g.cases.complete(p, taskId, quality, !!opts.extra);
      toast(`${p.name}: ${taskId === 'comp' ? (quality >= 0.6 ? 'stabilised' : 'still unstable — reassess') : opts.extra ? 'extra care round done' : 'care delivered'} · recovery ${Math.round(p.progress)}%${delta > 0 ? ` (+${Math.round(delta)})` : ''}`, quality >= 0.7 ? 'good' : 'warn');
      if (p.status === 'ready') toast(`${p.name} meets discharge criteria — complete discharge teaching.`, 'good', 4500);
    }
    g.afterEncounter?.(p, taskId, quality);
    g.store.save(); // the finished care is saved at once, so it is never asked for again
  }

  /** Read to progress: after every successful care, a plan to read through
   *  (this patient's own until it is well known, then others), a "did you
   *  know?", and one question on it. Builds mastery of every plan in the game. */
  async reading(quality) {
    const { c } = this.active; const r = this.r; const S = this.g.store.state;
    const own = planForCond(c.id); if (own) gain(S, own.key, GAIN.care, 'care');
    const plan = readingFor(S, c, r); if (!plan) return;
    this.setSteps(2, 0); this.clear();
    const body = this.ui.body;
    body.append(h('h3', `📖 Read to progress — ${plan.name}`),
      h('div.small.mute', `Care ${quality >= 0.9 ? 'excellent' : 'done well'}. ${plan.key === `w:${c.id}` ? `This is ${this.active.p.name.split(' ')[0]}'s own condition.` : `Related to ${this.active.p.name.split(' ')[0]}'s ${c.name.toLowerCase()}.`} Read this plan through to earn mastery (${pct(S, plan.key)}% mastered · ${entry(S, plan.key).reads}/${MASTER_READS} readings), then answer one question on it.`),
      dykFor(c, this.active.p, r), readingEl(plan));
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
  /** a "Did you know?" between steps — only ever about this patient: their
   *  condition, its complications, their medicines' cautions and teaching */
  dyk() { if (this._dyk || !this.active) return; this._dyk = true; this.ui.body.append(dykFor(this.active.c, this.active.p, this.r)); }
  say(text, who = 'patient') { this.ui.body.append(h(`div.speech${who === 'nurse' ? '.nurse' : ''}`, text)); }
  next(label = 'Continue') { this.dyk(); return new Promise((res) => { this.ui.foot.innerHTML = ''; const b = h('button.btn.primary', { onclick: () => { this.ui.foot.innerHTML = ''; res(); } }, label, h('span.kbd.k-enter', '↵')); this.ui.foot.append(b); setTimeout(() => b.focus({ preventScroll: true }), 30); }); }
  /** Keyboard: 1–8 or A–H pick an option, Enter presses the main button. */
  keys(on) {
    if (this._keys) { removeEventListener('keydown', this._keys); this._keys = null; }
    if (on) { this._keys = (e) => { if (e.repeat || e.target.closest?.('input,textarea') || document.querySelector('.askpop')) return; const k = e.key.toUpperCase(); const i = /^[1-8]$/.test(k) ? +k - 1 : 'ABCDEFGH'.indexOf(k.length === 1 ? k : '#'); const all = this.ui?.body.querySelectorAll('.opts'); const btns = all?.[all.length - 1]?.querySelectorAll('.opt:not(.locked)'); const mar = this.ui?.body.querySelectorAll('.mar input'); if (i >= 0 && btns?.[i]) { btns[i].click(); e.preventDefault(); } else if (i >= 0 && mar?.[i]) { mar[i].click(); e.preventDefault(); } else if (k === 'ENTER') { const b = this.ui?.foot.querySelector('.btn.primary:not([disabled])'); if (b && document.activeElement !== b) { b.click(); e.preventDefault(); } } }; addEventListener('keydown', this._keys); }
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
        const mine = all.filter((_, i) => sel.has(i)).map((o) => o.t);
        const wrongPicks = all.filter((o, i) => sel.has(i) && !o.ok).map((o) => o.t);
        box.append(h(`div.rationale${ok ? '' : '.bad'}`, h('b', ok ? `✓ Correct  +${xp} XP` : partial > 0 ? `Partially correct (${Math.round(partial * 100)}%)` : '✗ Not quite'),
          ok ? '' : h('div.ans-line', h('b', 'Answer: '), corr.join('; ')),
          !ok && wrongPicks.length ? h('div.ans-line', h('b', 'You chose: '), wrongPicks.join('; '), ' — compare it with the answer and the reason below.') : null,
          h('div', h('b', 'Why: '), rat)), ...[simpleBox(rat), termsBox(stem, rat, corr.join(' '))].filter(Boolean));
        if (!ok) noteMistake(this.g.store.state, { stem, correct: corr, wrong: wr, mine, rat, cat, d, src: 'Bedside' });
        if (this.r() < 0.5) { this._dyk = false; this.dyk(); }
        setTimeout(() => box.lastChild.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 30);
        this.ui.foot.innerHTML = '';
        // a wrong answer is answered again, right away, with the options
        // reshuffled: retrieving the right answer is what makes it stick (no XP)
        if (!ok) this.ui.foot.append(h('button.btn.primary', { onclick: () => this.lockIn({ stem, corr, wr, multi, box }).then(() => resolve(partial)) }, '🔁 Lock it in: answer again'));
        else this.ui.foot.append(h('button.btn.primary', { onclick: () => resolve(partial) }, 'Continue'));
      };
    });
  }
  /** Answer a missed question once more (options reshuffled, no XP), after
   *  reading why. Wrong again: the answer is shown and it stays in the notebook. */
  lockIn({ stem, corr, wr, multi, box }) {
    return new Promise((resolve) => {
      const all = shuffle(Math.random, [...corr.map((t) => ({ t, ok: true })), ...wr.map((t) => ({ t, ok: false }))]);
      const sel = new Set(); let locked = false;
      const again = h('div.lockin', h('div.q-meta', h('span.tag', '🔁 Lock it in'), h('span.small.mute', 'Same question, options reshuffled. No XP — this is for memory.')), h('div.q-stem', { style: { fontSize: '14.5px' } }, stem));
      const opts = h('div.opts'); again.append(opts); box.after(again);
      const go = h('button.btn.primary', { disabled: true }, 'Confirm');
      const btns = all.map((o, i) => { const b = h('button.opt', h('span.key', 'ABCDEFGH'[i]), o.t); b.onclick = () => { if (locked) return; audio.click(); if (multi) { sel.has(i) ? sel.delete(i) : sel.add(i); } else { sel.clear(); sel.add(i); } btns.forEach((x, j) => x.classList.toggle('sel', sel.has(j))); go.disabled = !sel.size; }; opts.append(b); return b; });
      this.ui.foot.innerHTML = ''; this.ui.foot.append(go);
      setTimeout(() => again.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30);
      go.onclick = () => {
        locked = true; let good = true;
        all.forEach((o, i) => { btns[i].classList.add('locked'); if (o.ok && sel.has(i)) btns[i].classList.add('ok'); else if (sel.has(i)) { btns[i].classList.add('no'); good = false; } else if (o.ok) { btns[i].classList.add('ok', 'missed'); good = false; } });
        good ? audio.correct() : audio.wrong();
        again.append(h(`div.rationale${good ? '' : '.bad'}`, good ? h('b', '✓ Locked in. It will come back in a re-test to make sure it stays.') : [h('b', 'Not yet. '), `The answer is: ${corr.join('; ')}. It is in your Mistakes notebook (tablet) and will come back until you know it.`]));
        this.ui.foot.innerHTML = ''; this.ui.foot.append(h('button.btn.primary', { onclick: resolve }, 'Continue'));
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
    const { p, c, slot } = this.active; const r = this.r; let q = []; const N = 9;
    // 1. Handover (SBAR)
    this.setSteps(N, 0); this.clear();
    this.ui.body.append(h('h3', 'Handover — new admission'), h('div.card', { style: { margin: '10px 0', lineHeight: 1.6, fontSize: '14px' } },
      h('div', h('b', 'S: '), `${p.name}, ${ageText(p)}, arrived on ${slot.label}: "${c.cc}"`), h('div', h('b', 'B: '), `${(c.pmh || 'No significant history recorded.').replace(/\.?$/, '.')} ${p.scn?.story || ''}${p.chronic?.length ? ` Long-term medicines: ${p.chronic.join(', ')}.` : ''}`), h('div', h('b', 'A: '), `Observations — ${vitalsText(p.vit)}. ${p.allergy ? 'Allergy: ' + p.allergy + '.' : 'No known drug allergies.'}`), h('div', h('b', 'R: '), 'Please clerk, examine, agree a working diagnosis and start the plan.')),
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
    if (p.dx) this.ui.body.append(this.dxBox(p));
    await this.next('Agree the plan');
    // 6. Plan
    this.setSteps(N, 5); this.clear(); this.tick(5);
    const planRight = shuffle(r, [...c.mx.slice(0, 4), ...c.nursing.slice(0, 2)]).slice(0, 4);
    const planWrong = distract(r, this.otherSys(c).flatMap((o) => [...o.mx, ...o.nursing]).filter(notGeneric), [...c.mx, ...c.nursing], 3, 0.25) || [];
    q.push(await this.ask({ stem: `Working diagnosis: ${c.name}. Which belong in the initial management plan?`, correct: planRight, wrong: planWrong, multi: true, d: 3, cat: 'Management & Prioritisation', rat: `Management: ${c.mx.join('; ')}. Nursing: ${c.nursing.join('; ')}.` }));
    this.clear();
    q.push(await this.ask({ stem: 'What is your FIRST nursing priority?', correct: c.priority, wrong: distract(r, this.otherSys(c).map((o) => o.priority), [c.priority, ...c.nursing], 3, 0.3) || [], d: 3, cat: 'Management & Prioritisation', rat: c.priority }));
    // 7. Prescribe: drug chart, fluid plan, IV plan and when to switch to oral
    await this.next('Prescribe and plan fluids');
    this.setSteps(N, 6);
    q.push(await this.prescribe());
    // 8. First medication
    this.setSteps(N, 7);
    q.push(await this.meds(true));
    // 9. Summary + expected course
    this.setSteps(N, 8); this.clear();
    const avg = q.reduce((a, b) => a + b, 0) / q.length;
    this.ui.body.append(h('h3', 'Admission complete'), h('div.explain', h('b', 'Expected course: '), c.timeline), h('div.explain', h('b', `Normal length of stay: ${c.los[0]}–${c.los[1]} days. `), 'Return each day for reviews, medication rounds and procedures. Complications can occur — call bells and monitor alarms will alert you.'),
      h('p', `Admission performance: ${Math.round(avg * 100)}%`));
    await this.next('Finish');
    return avg;
  }

  /** The specific (coded) diagnosis with a teaching point for each detail. */
  dxBox(p) {
    return h('div.explain', h('b', '🔬 Specific diagnosis on results: '), p.dx.label,
      h('ul', { style: { margin: '6px 0 0', paddingLeft: '18px' } }, p.dx.parts.map(([k, v, tip]) => h('li', h('b', `${k}: `), `${v} — ${tip}`))));
  }
  fluidKey(p, c) { const k = PLAN[c.id]?.[0] || 'maint'; return p.age < 16 && k === 'maint' ? 'paeds' : k; }
  ivpoApplies(c) { const pl = PLAN[c.id]?.[1]; return !!pl && (pl[2] === IVPO_GENERAL || /NO oral switch/.test(pl[1])); }

  /** After clerking: write the drug chart, the fluid plan (with the numbers)
   *  and the IV plan with when to switch to oral. Returns 0–1. */
  async prescribe() {
    const { p, c } = this.active; const r = this.r; const first = p.name.split(' ')[0]; const q = [];
    const wt = p.wt || 70; const fmt = (o) => o.filter(Boolean).join(' ');
    const head = () => { this.clear(); this.tick(3); this.ui.body.append(h('div.small.mute', `${first} · ${ageText(p)} · ${wt} kg · ${p.allergy ? `ALLERGY: ${p.allergy}` : 'no known allergies'} · ${vitalsText(p.vit)}`)); };
    // 1. the drug chart
    if (c.orders.length) {
      head(); this.ui.body.append(h('h3', '🖊️ Prescribe — the admission drug chart'));
      const right = shuffle(r, c.orders).slice(0, Math.min(4, c.orders.length)).map(fmt);
      const wrong = [...new Set(shuffle(r, this.otherSys(c).flatMap((o) => o.orders)).filter((o) => !c.orders.some((x) => x[0] === o[0])).map(fmt))].slice(0, 3);
      const why = c.orders.map((o) => { const d = findDrug(o[0]); return `${o[0]} (${fmt(o.slice(1))}): ${d ? `it ${moaOf(d)}` : 'part of the treatment for this condition'}`; }).join('. ');
      q.push(await this.ask({ stem: `Write ${first}’s admission prescription for ${c.name}. Which orders belong on the chart?`, correct: right, wrong, multi: true, d: 3, cat: 'Pharmacology', rat: `${why}. Every order needs the drug, dose, route, frequency, start date, signature — and an allergy check first.` }));
    }
    // 2. the fluid plan
    head(); this.ui.body.append(h('h3', '💧 Fluid plan'));
    const fk = this.fluidKey(p, c); const [fp, fwhy] = FLUID_PLANS[fk];
    const FAM = { maint: 'm', paeds: 'm', brain: 'm', oral: 'o', resus: 'r', sepsis: 'r', bleed: 'r', peripartum: 'r', addison: 'r', pancreatitis: 'r', paedsdehyd: 'r', dka: 'd', hf: 'h', hyperk: 'h', preeclampsia: 'h', malaria: 'h', sam: 'h', bronchiolitis: 'b', cirrhosis: 'c', sbo: 's', aki: 'a', burns: 'u', hypogly: 'g', neonate: 'n' };
    const fWrong = shuffle(r, Object.entries(FLUID_PLANS).filter(([k]) => FAM[k] !== FAM[fk]).map(([, v]) => v[0])).slice(0, 3);
    const calc = this.fluidCalc(fk, wt);
    q.push(await this.ask({ stem: `${first} (${wt} kg) — ${c.name}. What is the right fluid plan?`, correct: fp, wrong: fWrong, d: 3, cat: 'Management & Prioritisation', rat: `${fwhy}${calc ? ` For ${first}: ${calc.text}` : ''}` }));
    if (calc) { head(); this.ui.body.append(h('h3', '🧮 Fluid calculation')); q.push(await this.ask({ stem: calc.stem, correct: calc.ans, wrong: calc.wrong, d: 3, cat: 'Dosage Calculation', rat: calc.text })); }
    // 3. the IV plan and when to switch to oral
    const iv = PLAN[c.id]?.[1];
    if (iv) {
      head(); this.ui.body.append(h('h3', '🩸 IV plan'), h('div.explain', h('b', 'IV access: '), 'document the cannula, check the site every shift (phlebitis score), flush to keep it working, and remove it as soon as it is no longer needed — every cannula is an infection risk.'));
      const [ivd, step, why] = iv;
      q.push(await this.ask({ stem: `${ivd} is started. What is the plan for it — when does it change to oral or stop?`, correct: step, wrong: shuffle(r, ['Continue IV for the whole admission whatever the progress', 'Switch to oral straight after the first dose', 'Stop it when the cannula stops working and do not replace it', 'Double the IV dose daily until discharge']).slice(0, 3), d: 3, cat: 'Pharmacology', rat: why }));
      if (why === IVPO_GENERAL) { head(); q.push(await this.ask({ stem: 'Which criteria must be met before an IV antibiotic is switched to oral?', correct: IVPO_GENERAL, wrong: shuffle(r, IV_WRONG).slice(0, 3), d: 2, cat: 'Pharmacology', rat: 'Switching early (usually by 48–72 hours) when these are met is as effective, shortens the stay and removes the cannula risk. Some infections always need a full IV course.' })); }
    }
    // the plan, written down
    this.clear();
    this.ui.body.append(h('h3', `📝 ${first}’s plan`), h('div.kv',
      h('dt', 'Drug chart'), h('dd', c.orders.map(fmt).join('; ') || 'No regular medicines'),
      h('dt', 'Fluids'), h('dd', `${fp}${calc ? ` (${calc.text})` : ''}`),
      h('dt', 'IV plan'), h('dd', iv ? `${iv[0]}: ${iv[1]}` : 'No IV medicines'),
      h('dt', 'Review'), h('dd', 'Every IV medicine and fluid is reviewed daily on the ward round.')));
    p.notes.push(`Day ${p.hday}: drug chart, fluid plan and IV plan written.`);
    await this.next('Continue');
    return q.length ? q.reduce((a, b) => a + b, 0) / q.length : 1;
  }
  /** The numbers behind a fluid plan. */
  fluidCalc(fk, wt) {
    const o = (n) => `${Math.round(n)} mL/h`; const uniq = (ans, ws) => [...new Set(ws.filter((x) => x !== ans))].slice(0, 3);
    if (fk === 'maint') { const a = o((wt * 25) / 24); return { text: `25 mL/kg/day × ${wt} kg = ${Math.round(wt * 25)} mL/day ÷ 24 = ${a} (up to ${o((wt * 30) / 24)} at 30 mL/kg/day).`, stem: `Maintenance fluid at 25 mL/kg/day for ${wt} kg. What is the hourly rate?`, ans: a, wrong: uniq(a, [o((wt * 25) / 12), o((wt * 25) / 48), o(wt * 4)]) }; }
    if (fk === 'paeds') { const hs = wt <= 10 ? 4 * wt : wt <= 20 ? 40 + 2 * (wt - 10) : 60 + (wt - 20); const a = o(hs); return { text: `Holliday–Segar 4–2–1: ${wt <= 10 ? `4 × ${wt}` : wt <= 20 ? `40 + 2 × ${wt - 10}` : `60 + 1 × ${wt - 20}`} = ${a}.`, stem: `Holliday–Segar maintenance for a ${wt} kg child (4–2–1 rule). What is the hourly rate?`, ans: a, wrong: uniq(a, [o(4 * wt), o(hs * 2), o(hs / 2), o((100 * wt) / 24 + 7)]) }; }
    if (fk === 'burns') { const tot = 4 * wt * 30; const a = o(tot / 2 / 8); return { text: `Parkland: 4 × ${wt} kg × 30% = ${tot} mL in 24 h; half (${tot / 2} mL) in the first 8 h = ${a}.`, stem: `Parkland formula, ${wt} kg, 30% TBSA. What is the rate for the first 8 hours?`, ans: a, wrong: uniq(a, [o(tot / 24), o(tot / 8), o(tot / 2 / 16)]) }; }
    return null;
  }

  /** A technical ward-round decision. kind: change | consult | fluid | ivpo. Returns 0–1. */
  async roundDecision(kind) {
    const { p, c } = this.active; const r = this.r; const first = p.name.split(' ')[0];
    const head = (t) => { this.clear(); this.tick(4); this.ui.body.append(h('h3', t), h('div.small.mute', `${first} · day ${p.hday} · recovery ${Math.round(p.progress)}% · ${vitalsText(p.vit)}`)); };
    const sameSys = (src) => Object.entries(src).filter(([k]) => k !== c.id && condById(k)?.sys === c.sys).map(([, v]) => v[0]);
    const otherRows = (src) => Object.entries(src).filter(([k]) => k !== c.id).map(([, v]) => v[0]);
    if (kind === 'change') {
      const ch = CHANGES[c.id]?.[0]; if (!ch) return null;
      head('💊 Ward round — change the medicines');
      const correct = `Discontinue ${ch[0]}; commence ${ch[1]}`;
      const pool = [...shuffle(r, sameSys(CHANGES)), ...shuffle(r, otherRows(CHANGES))].map((x) => `Discontinue ${x[0]}; commence ${x[1]}`);
      const wrong = [...new Set([...pool.slice(0, 2), `Make no changes — continue every current medicine unchanged until discharge`])].filter((x) => x !== correct).slice(0, 3);
      const v = await this.ask({ stem: `The consultant asks you to rationalise ${first}’s chart today (${c.name}). Which change is right?`, correct, wrong, d: 3, cat: 'Pharmacology', rat: `${ch[2]} Cross off the old order with date, time and signature, write the new one, and tell the patient why it changed.` });
      p.notes.push(`Day ${p.hday}: ${correct}.`); return v;
    }
    if (kind === 'consult') {
      const cs = CONSULTS[c.id]?.[0]; if (!cs) return null;
      const [team, why, does, starts] = cs;
      head('📨 Ward round — refer to another team');
      const others = [...shuffle(r, otherRows(CONSULTS))].filter((x) => x[0] !== team);
      const a = await this.ask({ stem: `${first} needs a specialist opinion. Which referral is right?`, correct: `${team} — ${why}`, wrong: others.slice(0, 3).map((x) => `${x[0]} — ${x[1]}`), d: 3, cat: 'Management & Prioritisation', rat: `${team}: ${why}. Refer early, to the right team, with a clear question.` });
      head('📨 Write the consult (SBAR)');
      this.ui.body.append(h('div.card', { style: { margin: '8px 0', lineHeight: 1.6, fontSize: '13.5px' } },
        h('div', h('b', 'To: '), `${team} team`),
        h('div', h('b', 'S: '), `${first}, ${ageText(p)}, hospital day ${p.hday}, admitted with ${p.dx?.label || c.name}.`),
        h('div', h('b', 'B: '), `${c.pmh || 'No significant history'}. ${p.scn?.story || ''}`),
        h('div', h('b', 'A: '), `${vitalsText(p.vit)}. Recovery ${Math.round(p.progress)}%.`),
        h('div', h('b', 'R: '), `Please review for ${why}. Question for you: what further management do you advise?`)));
      const b = await this.ask({ stem: `What will the ${team} team most likely do, and what may they start?`, correct: `${does}; may start ${starts}`, wrong: others.slice(3, 6).map((x) => `${x[2]}; may start ${x[3]}`), d: 3, cat: 'Management & Prioritisation', rat: `Knowing what the team will do lets you prepare ${first} (fasting, consent, bloods, access) and explain what will happen next.` });
      p.notes.push(`Day ${p.hday}: referred to ${team} (${why}).`); return (a + b) / 2;
    }
    if (kind === 'fluid') {
      head('💧 Ward round — fluid review');
      const fk = this.fluidKey(p, c); const drinking = p.progress >= 50;
      const stopIV = 'Stop IV fluids — drinking enough; record oral intake and remove the cannula if no IV medicines need it';
      const correct = drinking && !['oral', 'hf', 'hyperk'].includes(fk) ? stopIV : FLUID_PLANS[fk][0];
      const wrong = shuffle(r, [stopIV, 'Run maintenance at double rate “to be safe”', 'Give 1 L of 5% glucose every 4 hours', 'Continue IV fluids until discharge whatever the intake', FLUID_PLANS.resus[0]]).filter((x) => x !== correct).slice(0, 3);
      return this.ask({ stem: `Fluid review: ${first} is ${drinking ? 'eating and drinking well' : 'drinking only small amounts'}. What is today’s fluid plan?`, correct, wrong, d: 2, cat: 'Management & Prioritisation', rat: correct === stopIV ? 'IV fluids are a prescription: once the patient drinks enough they are stopped — continuing risks overload, hyponatraemia and cannula infections.' : FLUID_PLANS[fk][1] });
    }
    if (kind === 'ivpo') {
      const [ivd, step, why] = PLAN[c.id][1];
      head('🔁 Ward round — IV to oral?');
      const never = /NO oral switch/.test(step);
      const ready = !never && p.vit.t < 37.8 && p.progress >= 40 && !p.comp;
      const yes = `Yes — switch today: ${step}`; const notYet = 'Not yet — the switch criteria are not met; continue IV and review tomorrow'; const no = never ? `No — ${step}` : 'No — this infection always needs a full IV course';
      const correct = never ? no : ready ? yes : notYet;
      const wrong = [yes, notYet, no, 'Stop antibiotics altogether — the patient feels better'].filter((x) => x !== correct).slice(0, 3);
      return this.ask({ stem: `${ivd} is still given IV. Temperature ${p.vit.t} °C, recovery ${Math.round(p.progress)}%, ${p.progress >= 40 ? 'eating and drinking' : 'eating little'}. Can it switch to oral today?`, correct, wrong, d: 3, cat: 'Pharmacology', rat: never ? why : `${ready ? 'The criteria are met. ' : 'Not all criteria are met yet. '}Criteria: ${IVPO_GENERAL}` });
    }
    return null;
  }

  // --------------------------------------------------------- handover brief
  /** Someone else admitted this patient: before any care, read why they were
   *  admitted — presenting complaint, history, examination, results,
   *  diagnosis, treatment started and the course so far — then show you know. */
  async handoverBrief(taskId) {
    const { p, c, slot } = this.active; const r = this.r; const first = p.name.split(' ')[0];
    this.setSteps(2, 0); this.clear();
    const li = (xs) => h('ul.read-ul', xs.map((x) => h('li', x)));
    const sec = (t, ...kids) => h('div.brief-sec', h('h4', t), ...kids);
    const day1 = p.admitDay ? `day ${Math.max(1, this.g.store.state.day - p.admitDay + 1)}` : `day ${p.hday}`;
    const course = [...(p.notes || []).filter((n) => !/^Handed over|^Handover/.test(n)).slice(-5)];
    if (p.comp) course.push(`Now: ${c.comps[p.comp.i][0]} — ${c.comps[p.comp.i][1].replace(/^Day \d+:\s*/i, '')}`);
    const todo = { review: 'daily review', meds: 'medicine round', proc: 'nursing procedure', comp: 'urgent assessment', discharge: 'discharge' }[taskId] || 'care';
    this.ui.body.append(h('h3', `📋 Handover — why ${first} is here`),
      h('div.small.mute', `You did not admit ${first}. Read the admission story before the ${todo}: you cannot care for (or send home) a patient whose illness you do not know.`),
      h('div.card', { style: { margin: '10px 0', lineHeight: 1.6, fontSize: '14px' } },
        h('div', h('b', 'S: '), `${p.name}, ${ageText(p)}, ${slot.label}, hospital ${day1} (expected stay about ${p.los} day${p.los === 1 ? '' : 's'}${p.sev ? `, ${p.sev}` : ''}). Came in saying: “${c.cc}”`),
        h('div', h('b', 'B: '), `${(c.pmh || 'No significant past history').replace(/\.?$/, '.')} ${p.scn?.story ? p.scn.story + ' ' : ''}${p.allergy ? `Allergy: ${p.allergy}.` : 'No known drug allergies.'}${p.chronic?.length ? ` Long-term medicines: ${p.chronic.join(', ')}.` : ''}`),
        h('div', h('b', 'A: '), `Working diagnosis: ${c.name}. ${c.clue}.`),
        h('div', h('b', 'R: '), `Today: ${todo}. ${p.status === 'ready' ? 'Meets discharge criteria — confirm, teach and reconcile medicines.' : 'Continue the plan and watch for complications.'}`)),
      sec('🗣️ History taken on admission', li(c.hx.map(([q2, a]) => h('span', h('b', `${q2}: `), a)))),
      sec('🩺 Examination on admission', li(c.exam.map(([sys, f]) => h('span', h('b', `${sys}: `), f))), h('div.small.mute', `Admission observations: ${vitalsText(p.vit0 || c.vit)}`)),
      sec('🧪 Investigations', li(c.ix.map(([t, f]) => h('span', h('b', `${t}: `), f)))),
      ...(p.dx ? [sec('🔬 Specific diagnosis', this.dxBox(p))] : []),
      sec('💊 Treatment started', li([...c.mx.slice(0, 4), ...c.orders.map((o) => `${o[0]} ${o[1]} ${o[2]} ${o[3]}`)])),
      sec('📈 Course so far', course.length ? li(course) : h('p.small', `Hospital ${day1}: progressing on the plan.`), h('div.small.mute', `Recovery ${Math.round(p.progress)}% · today: ${vitalsText(p.vit)}`)),
      ...[termsBox(c.cc, c.clue, c.exam.map((e) => e[1]).join(' '))].filter(Boolean));
    await this.next('I know the story — check me');
    this.setSteps(2, 1); this.clear();
    const wrong = shuffle(r, (c.ddx || []).filter((d) => d && d !== c.name)).slice(0, 3);
    if (wrong.length >= 2) await this.ask({ stem: `${first} came in saying: “${c.cc}” ${c.exam[0] ? `${c.exam[0][0]}: ${c.exam[0][1].toLowerCase()}.` : ''} Why was ${first} admitted?`, correct: c.name, wrong, d: 2, cat: 'Clinical Reasoning & Diagnosis', rat: `${c.name}: ${c.clue}. ${PATHO[c.id]?.s || ''}` });
  }

  // ------------------------------------------------------------------ review
  /** The daily ward round for THIS patient: how today compares with
   *  yesterday, what to watch for, tips, questions built from their own
   *  observations, medicines and condition, and the plan with a reason. */
  async review() {
    const { p, c } = this.active; const r = this.r; const q = []; const cases = this.g.cases;
    const first = p.name.split(' ')[0];
    // something may have happened since the last check: a complication of the
    // condition itself, or an everyday ward problem — you have to care for it
    const roll = r();
    const compAvail = c.comps.map((x, i) => i).filter((i) => !p.compsSeen.includes(i));
    const happen = p.comp ? null : roll < 0.2 && compAvail.length && p.status !== 'ready' ? 'comp' : roll < 0.5 ? 'event' : null;
    // the technical part of the round: change medicines, refer, review fluids, IV to oral
    const pool = ['change', 'consult', 'fluid', ...(p.hday >= 2 && this.ivpoApplies(c) ? ['ivpo', 'ivpo'] : [])];
    const kinds = [...new Set(shuffle(r, pool))].slice(0, happen ? 1 : 2);
    const N = (happen ? 6 : 5) + kinds.length; let si = 0;
    this.setSteps(N, si++); this.clear(); this.tick(5);
    const onTrack = p.progress >= Math.min(95, (100 * (p.hday - 1)) / Math.max(1, p.los) - 8);
    const feel = pick(r, p.progress > 70 ? ['I feel much better today — almost back to normal.', 'Much better, thank you. I even walked to the window.', 'I slept well and I am hungry for the first time!'] : p.progress > 35 ? ['A bit better than yesterday, but still not right.', 'Some improvement, but I tire quickly.', 'Better in the morning, worse in the evening.'] : ['I still feel quite unwell.', 'Not much better, nurse. I am worried.', 'I feel weak and I could not sleep.']);
    // --- 1. today at a glance: the course, the trend, and what to watch
    const prev = (p.vh || []).slice(-1)[0];
    // each number against yesterday: the arrow is the direction, the colour
    // says whether it moved toward normal (better) or away from it (worse)
    const MID = { hr: 80, sbp: 120, rr: 16, spo2: 100, t: 36.9 }; const TOL = { hr: 4, sbp: 5, rr: 2, spo2: 1, t: 0.3 };
    const now = p.base || p.vit;
    const trendRow = prev ? h('div.trend', [['HR', 'hr', '/min'], ['BP', 'sbp', ''], ['RR', 'rr', '/min'], ['SpO₂', 'spo2', '%'], ['T', 't', '°C']].map(([l, k, u]) => {
      const a = prev.v[k], b2 = now[k]; const moved = Math.abs(b2 - a) >= TOL[k];
      const better = moved && Math.abs(b2 - MID[k]) < Math.abs(a - MID[k]);
      return h(`span${moved ? (better ? '.up' : '.down') : ''}`, `${l} ${k === 'sbp' ? `${a}/${prev.v.dbp}` : `${a}${u}`} → `, h('b', k === 'sbp' ? `${b2}/${now.dbp}` : `${b2}${u}`), moved ? ` ${b2 > a ? '↑' : '↓'} ${better ? 'better' : 'worse'}` : ' steady');
    })) : null;
    const dayComps = c.comps.filter((x) => new RegExp(`^Day ${p.hday}\\b|^Day ${p.hday + 1}\\b`, 'i').test(x[1]));
    const watch = shuffle(r, dayComps.length ? dayComps : c.comps).slice(0, 2).map((x) => h('li', h('b', x[0]), ' — early sign: ', x[1].replace(/^Day \d+:\s*/i, '').split(/[.;]/)[0].toLowerCase(), '.'));
    const drugs = patientDrugs(c, p).filter((d) => d.pre || d.ae);
    const cautions = shuffle(r, drugs).slice(0, 2).map((d) => h('li', h('b', `${d.n}: `), d.pre ? `${d.pre}.` : `watch for ${d.ae}.`));
    const P = PATHO[c.id];
    const tips = shuffle(r, [...(c.nursing || []), ...(P ? [P.care] : [])]).slice(0, 2).map((t) => h('li', t));
    const expected = cases.expectedDay(p);
    this.ui.body.append(h('h3', `Daily review — ${first}, hospital day ${p.hday}`),
      h('div.course', h('div.row', h('b', `Day ${p.hday} of about ${expected}`), h('span.small.mute', `· usual stay for ${c.name.split(' (')[0].toLowerCase()}: ${c.los[0]}–${c.los[1]} days${p.sev ? ` · ${p.sev} case` : ''}`)),
        h('div.bar', h('i', { style: { width: `${Math.round(p.progress)}%` } })),
        h('div.small', p.status === 'ready' ? '✅ Meets discharge criteria today.' : p.slow ? `⚠ Behind the expected course — ${p.slow}.` : onTrack ? `✓ On track — home expected around day ${expected} if all goes well.` : `⚠ Recovery ${Math.round(p.progress)}% — a little behind where day ${p.hday} should be.`)),
      h('div.small.mute', { style: { margin: '6px 0' } }, prev ? `Overnight: compared with day ${prev.d}` : 'First review: today’s observations are the baseline for tomorrow.'),
      trendRow, this.vitalsBox(p.vit));
    this.say(feel);
    this.ui.body.append(h('div.watch', h('div', h('b', `👀 Watch out for today (${first})`)), h('ul', ...watch, ...cautions, ...(p.scn?.watch || []).slice(0, 2).map((t) => h('li', h('b', 'This patient: '), t)), ...(p.dx ? [pick(r, p.dx.parts)].map(([k, v, tip]) => h('li', h('b', `${k} (${v}): `), tip)) : []))),
      h('div.tips', h('div', h('b', '💡 Tips for today')), h('ul', ...tips)));
    if (p.slow) this.ui.body.append(h('div.explain', h('b', 'Not improving as expected? Think it through: '), '1) Is the diagnosis right? 2) Is the treatment working — cultures, drug levels, response to doses? 3) Were doses, fluids or reviews missed? 4) Is there a complication starting? 5) Escalate for senior review and agree a new plan.'));
    await this.act('reach', 1000);
    if (happen === 'comp') {
      await this.next('Check the patient');
      this.setSteps(N, si++);
      const i = compAvail[Math.floor(r() * compAvail.length)];
      p.comp = { i, rhythm: /fibrillation|cardiac arrest/i.test(c.comps[i][0]) ? 'vf' : /tachycardia/i.test(c.comps[i][0]) ? 'vt' : null, day: this.g.store.state.day }; p.compDays = 0;
      cases.refresh(p);
      this.clear(); this.ui.body.append(h('div.explain', h('b', 'During your review the picture changes. '), 'Complications can appear at any time — recognise them early and act.'));
      const cq = await this.complication(true);
      if (cq >= 0.6) { p.compsSeen.push(p.comp.i); p.comp = null; } else toast(`${p.name} is still unstable — the call bell stays on. Return and reassess.`, 'bad', 5000);
      cases.refresh(p); q.push(cq);
    } else if (happen === 'event') {
      await this.next('Check the patient');
      this.setSteps(N, si++); q.push(await this.wardEvent());
    }
    await this.next('Ward-round questions');
    // --- 2. two questions built from this patient: their numbers, their
    // medicines, their condition (never another patient's case)
    for (const item of this.patientQuestions(p, c, r).slice(0, 2)) {
      this.setSteps(N, si++); this.clear(); this.tick(3);
      this.ui.body.append(h('div.small.mute', `${first} · ${ageText(p)} · ${p.wt || '—'} kg · ${vitalsText(p.vit)}`));
      q.push(await this.ask(item));
    }
    // --- 3. technical ward-round decisions
    for (const k of kinds) { this.setSteps(N, si++); const v = await this.roundDecision(k); if (v != null) q.push(v); }
    // --- 4. the plan, with the reason
    this.setSteps(N, si++); this.clear();
    const ready = p.status === 'ready' || (p.hday >= p.los - 1 && p.progress >= 70 && !p.comp);
    const optsTxt = ['Continue current management and monitoring; review tomorrow', 'Begin discharge planning: teaching, medicines reconciliation and follow-up', 'Escalate urgently to the medical emergency team', 'Stop all treatment as the patient feels better'];
    const slowOpt = 'Request a senior review: re-check the diagnosis, response to treatment and missed care, and agree a new plan';
    const correct = p.comp ? optsTxt[2] : p.slow ? slowOpt : ready ? optsTxt[1] : optsTxt[0];
    q.push(await this.ask({ stem: `${first}, hospital day ${p.hday} of about ${p.los}. Observations: ${vitalsText(p.vit)}. ${first} says: "${feel}" What is the most appropriate plan?`, correct, wrong: shuffle(r, [...optsTxt, slowOpt].filter((x) => x !== correct)).slice(0, 3), d: 2, cat: 'Management & Prioritisation',
      rat: p.comp ? 'An active complication comes first — escalate now.' : p.slow ? `${first} should have been nearly ready by now. When recovery stalls, the safe plan is a senior review to find out why before simply waiting longer.` : ready ? 'Stable observations and recovery near the expected day support starting discharge planning now — it takes time to arrange.' : `Recovery is still in progress (expected stay about ${p.los} days; usual ${c.los[0]}–${c.los[1]}). Continue, monitor and reassess. ${c.timeline}` }));
    // --- 4. wrap-up: the plan until tomorrow
    this.clear();
    const avg = q.reduce((a, b2) => a + b2, 0) / q.length;
    const next24 = shuffle(r, c.nursing || []).slice(0, 2);
    this.ui.body.append(h('h3', '📝 Ward-round summary'),
      h('div.kv', h('dt', 'Patient'), h('dd', `${p.name}, ${ageText(p)}, ${c.name}`), h('dt', 'Today'), h('dd', `Hospital day ${p.hday} · recovery ${Math.round(p.progress)}% · ${vitalsText(p.vit)}`), h('dt', 'Expected home'), h('dd', p.status === 'ready' ? 'Today, after discharge teaching' : `Around hospital day ${p.los}${p.ext ? ` (extended by ${p.ext} day(s))` : ''}`), h('dt', 'Next 24 hours'), h('dd', next24.join('; ') || 'Continue the plan')),
      h('div.watch', h('b', `Before you leave ${first}: `), c.comps[0] ? `escalate at once if you see ${c.comps.map((x) => x[0].toLowerCase()).slice(0, 3).join(', ')}.` : 'escalate any change in observations.'));
    await this.next('Finish review');
    return avg;
  }
  /** Questions about THIS patient, from their own observations, medicines,
   *  condition, complications and tests. */
  patientQuestions(p, c, r) {
    const first = p.name.split(' ')[0]; const v = p.vit; const out = [];
    const others = ALL_CONDITIONS.filter((o) => o.sys !== c.sys);
    const take = (arr, n = 3) => shuffle(r, [...new Set(arr.filter(Boolean))]).slice(0, n);
    // their own red flag
    const abn = [['spo2', v.spo2 < 94, `SpO₂ ${v.spo2}%`], ['rr', v.rr > 20 || v.rr < 12, `Respiratory rate ${v.rr}/min`], ['hr', v.hr > 100 || v.hr < 60, `Heart rate ${v.hr}/min`], ['sbp', v.sbp < 100 || v.sbp > 160, `Blood pressure ${v.sbp}/${v.dbp} mmHg`], ['t', v.t >= 38 || v.t < 36, `Temperature ${v.t} °C`]].filter((x) => x[1]);
    if (abn.length) {
      const worst = abn[0];
      const normal = [`Blood glucose 6.1 mmol/L (110 mg/dL)`, `Pain score 2/10`, `Urine output 60 mL/h`, `Alert and oriented (AVPU: A)`, `Capillary refill 2 seconds`].filter(() => true);
      out.push({ stem: `${first}'s observations today: ${vitalsText(v)}. Which finding needs reporting and closer monitoring first?`, correct: worst[2], wrong: take(normal), d: 2, cat: 'Clinical Reasoning & Diagnosis', rat: `${worst[2]} is outside the normal range (${{ spo2: '94–100%', rr: '12–20/min', hr: '60–100/min', sbp: 'systolic 100–160 mmHg', t: '36–37.9 °C' }[worst[0]]}). In ${c.name.toLowerCase()}, it fits: ${c.clue.toLowerCase()}. Report it, increase observations and act on the cause.` });
    }
    // their medicine's caution
    const drugs = patientDrugs(c, p).filter((d) => d.pre);
    if (drugs.length) { const d = pick(r, drugs); out.push({ stem: `${first} is prescribed ${d.n}. What must you check before giving it?`, correct: d.pre, wrong: take(DRUGS.filter((x) => x.pre && x.s !== d.s).map((x) => x.pre)), d: 2, cat: 'Pharmacology', rat: `${d.n} (${d.c.toLowerCase()}): ${d.pre}. Watch for ${d.ae}.` }); }
    // their complications
    if (c.comps.length) { const x = pick(r, c.comps); out.push({ stem: `${first} has ${c.name.toLowerCase()}. ${x[1].replace(/^Day \d+:\s*/i, 'Later in the stay: ')} What is happening?`, correct: x[0], wrong: take(others.flatMap((o) => o.comps.map((y) => y[0]))), d: 3, cat: 'Situational Judgement', rat: `${x[0]} is a known complication of ${c.name.toLowerCase()}. Action: ${x[2]}.` }); }
    // the priority for their condition
    if (c.priority) out.push({ stem: `What is the nursing priority for ${first} (${c.name.toLowerCase()})?`, correct: c.priority, wrong: take(others.map((o) => o.priority)), d: 2, cat: 'Management & Prioritisation', rat: `${c.priority}. ${PATHO[c.id]?.care || ''}` });
    // their test results
    if (c.ix?.length) { const ix = pick(r, c.ix); out.push({ stem: `Which result belongs in ${first}'s notes (${c.name.toLowerCase()})?`, correct: `${ix[0]}: ${ix[1]}`, wrong: take(others.map((o) => o.ix[0] && `${o.ix[0][0]}: ${o.ix[0][1]}`)), d: 3, cat: 'Clinical Reasoning & Diagnosis', rat: `${ix[0]}: ${ix[1]} — typical of ${c.name.toLowerCase()} (${c.clue.toLowerCase()}).` }); }
    return shuffle(r, out);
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
    // only problems that fit this patient and leave their observations as charted
    const VITALS = /\b(BP|HR|RR|SpO|heart rate|Temperature)\b|\d+ ?\/min|°C/;
    const pool = WARD_EVENTS.filter((e) => !VITALS.test(e.find) && !(p.age < 13 && /fall|constipation|anxiety|feeding/.test(e.id)) && !(p.age < 1 && /delirium|nutrition|pressure/.test(e.id)) && !(p.events || []).slice(-4).includes(e.id));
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
    const REG_DOSE = { Paracetamol: p.age < 16 ? ['15 mg/kg', '6-hourly (regular)'] : ['1 g', '6-hourly (regular)'], 'Ferrous sulfate': p.age < 16 ? ['3 mg/kg', 'daily (regular)'] : ['200 mg', 'daily (regular)'], Amlodipine: ['5 mg', 'daily (regular)'], Metformin: ['500 mg', 'twice daily (regular)'], Atorvastatin: ['20 mg', 'at night (regular)'], Omeprazole: ['20 mg', 'daily (regular)'], Levothyroxine: ['50 mcg', 'daily before breakfast (regular)'], 'Folic acid': ['5 mg', 'daily (regular)'], Lisinopril: ['10 mg', 'daily (regular)'], Allopurinol: ['100 mg', 'daily (regular)'], Sertraline: ['50 mg', 'daily (regular)'], Losartan: ['50 mg', 'daily (regular)'], Salbutamol: ['2 puffs (200 mcg)', 'four times daily PRN'], Tiotropium: ['18 mcg', 'inhaled daily (regular)'] };
    // the patient's own long-term medicines — the same every round
    const mine = (p.chronic ||= []).map(findDrug).filter((d) => d && !due.some((y) => y.d === d));
    const regOk = mine.filter((d) => REG_DOSE[d.n] && !due.some((y) => interacts(y.d, d))).map((d) => ({ o: [d.n, REG_DOSE[d.n][0], /inhal|puff/i.test(REG_DOSE[d.n][0] + REG_DOSE[d.n][1]) ? 'INH' : 'PO', REG_DOSE[d.n][1]], d, regular: true }));
    const dueLong = regOk.length && !inAdmission && due.length < 3 && (due.length < 2 || p.hday % 2 === 0) ? [regOk[0]] : [];
    due.push(...dueLong);
    const current = mine.filter((d) => !due.some((y) => y.d === d)).map((d) => d.n);
    // safety traps: an allergy always counts; otherwise sometimes one (rarely two) unsafe orders
    const allergyMatch = (d) => p.allergy && (d.n.toLowerCase().includes(p.allergy.toLowerCase().slice(0, 5)) || (p.allergy === 'Penicillin' && /cillin|penem|amoxiclav/i.test(d.n)) || (p.allergy === 'NSAIDs' && /NSAID/i.test(d.c)) || (p.allergy === 'Morphine' && /morphine/i.test(d.n)) || (p.allergy === 'Sulfonamides' && /sulfa|trimoxazole/i.test(d.n)));
    for (const x of due) if (allergyMatch(x.d)) x.trap = 'allergy';
    const roundId = !due.some((x) => x.trap) && r() < 0.08; // wristband does not match the chart: nothing may be given
    if (!roundId && !due.some((x) => x.trap)) {
      const nT = r() < 0.55 ? (r() < 0.25 && due.length > 2 ? 2 : 1) : 0;
      for (const x of shuffle(r, due).slice(0, nT)) {
        const ints = (x.d.int || []).filter(([y]) => findDrug(y) && !due.some((z) => z.d.n.toLowerCase() === y.toLowerCase()));
        x.trap = pick(r, ints.length ? ['dose', 'hold', 'route', 'interaction', 'interaction'] : ['dose', 'hold', 'route']);
        if (x.trap === 'interaction') { x.ix = pick(r, ints); if (!p.chronic.includes(x.ix[0])) p.chronic.push(x.ix[0]); current.push(x.ix[0]); }
      }
    }
    for (const x of due) {
      x.dose = x.trap === 'dose' ? tenfold(x.o[1]) : x.o[1]; x.route = x.trap === 'route' ? wrongRoute(x.o[2]) : x.o[2];
      x.hold = x.trap === 'hold' ? holdFinding(x.d, r, p.vit) : null;
      x.reason = { allergy: `Documented allergy to ${p.allergy} — ${x.d.n} may cause a reaction`, dose: `The prescribed dose of ${x.d.n} is about ten times the usual dose (possible decimal-point error)`, hold: x.hold?.reason, route: `The route is not appropriate for ${x.d.n}`, interaction: x.ix ? `Serious interaction: ${x.d.n} with ${x.ix[0]} (${x.ix[1]}) — clarify with the prescriber or pharmacist first` : '' }[x.trap] || '';
    }
    // ---- the chart: one screen, tick the box for each medicine you will give
    if (!inAdmission) this.setSteps(2, 0);
    this.clear(); this.tick(2 + due.length);
    // identity check as on a real ward: the chart and the wristband, side by
    // side, compared on two identifiers (name + date of birth + hospital number)
    const yr = new Date().getFullYear(); const age = Math.max(0, Math.floor(p.age));
    const dd = 1 + (p.pid * 7) % 28, mm = 1 + (p.pid * 5) % 12;
    const dob = p.age < 1 ? `${String(dd).padStart(2, '0')}/${String(((mm + 5) % 12) + 1).padStart(2, '0')}/${yr}` : `${String(dd).padStart(2, '0')}/${String(mm).padStart(2, '0')}/${yr - age}`;
    const hosp = String(100000 + p.pid * 37);
    const chart = { name: p.name, dob, hosp };
    const band = { ...chart };
    let idWhat = '';
    if (roundId) {
      const k = Math.floor(r() * 3);
      if (k === 0) { band.hosp = hosp.slice(0, 3) + hosp[4] + hosp[3] + hosp.slice(5); if (band.hosp === hosp) band.hosp = String(+hosp + 9); idWhat = `the hospital number on the wristband (${band.hosp}) does not match the chart (${hosp})`; }
      else if (k === 1) { const [d1, m1, y1] = dob.split('/'); band.dob = `${d1}/${m1}/${+y1 - 1 - Math.floor(r() * 9)}`; idWhat = `the date of birth on the wristband (${band.dob}) does not match the chart (${dob})`; }
      else { band.name = `${p.name.split(' ')[0]} ${pick(r, ['Adeyemi', 'Okoro', 'Smith', 'Mensah', 'Okafor', 'Bello'].filter((x) => !p.name.endsWith(x)))}`; idWhat = `the surname on the wristband (${band.name}) does not match the chart (${p.name}) — same first name, different patient`; }
    }
    const idRow = (lbl, o, isBand) => h(`div.id-card${isBand ? '.band' : ''}`, h('div.id-lbl', lbl), h('div', h('b', o.name)), h('div.id-f', h('span', 'DOB ', h('b', o.dob)), h('span', 'No. ', h('b', o.hosp))), isBand ? h('div.barcode') : null);
    const boxes = due.map((x, i) => {
      const cb = h('input', { type: 'checkbox', id: `mar-${i}` });
      const card = h('label.mar', { for: `mar-${i}` }, cb, h('div.grow',
        h('div', h('b', x.d.n), ` ${x.dose} ${x.route} · ${x.o[3]}`),
        h('div.small.mute', `${x.regular ? 'Regular medicine' : `For ${c.name}`} · usual ${x.d.dose} (${x.d.route})`),
        x.hold ? h('div.small', { style: { color: '#ffd479' } }, `Latest check: ${x.hold.text}`) : null),
        h('span.mar-tick', 'Give'));
      cb.onchange = () => { audio.click(); card.classList.toggle('on', cb.checked); };
      return { cb, card };
    });
    this.ui.body.append(h('h3', `💊 Medicines due — ${due.length}`),
      h('div.small.mute', 'Tick each medicine that is safe to give. Leave unticked anything unsafe. Check the wristband, allergy, other medicines and the latest check.'),
      h('div.id-check', idRow('📋 Prescription chart', chart, false), idRow('🪪 Wristband', band, true)),
      h('div.small', { style: { margin: '6px 0 0' } }, p.allergy ? h('span.allergy', `ALLERGY: ${p.allergy}`) : h('span.tag', 'No known allergies'), ' Match name, date of birth and hospital number before anything is given.'),
      h('div.small', { style: { margin: '6px 0' } }, h('b', 'Other medicines: '), current.join(', ') || 'none', ' · ', h('b', 'Weight: '), `${p.wt || '—'} kg`, ' · ', h('b', 'Obs: '), vitalsText(p.vit)),
      ...boxes.map((x) => x.card));
    const go = h('button.btn.primary', 'Confirm round ✓', h('span.kbd.k-enter', '↵'));
    this.ui.foot.innerHTML = ''; this.ui.foot.append(go);
    await new Promise((res) => { go.onclick = res; });
    // ---- every decision explained at once
    if (!inAdmission) this.setSteps(2, 1);
    const scores = []; const res = [];
    for (const [i, x] of due.entries()) {
      const give = boxes[i].cb.checked; const unsafe = roundId || !!x.trap;
      const why = roundId ? `${idWhat} — wrong-patient risk, so nothing is given until identity is confirmed` : x.reason;
      if (unsafe && !give) { st.errorsCaught++; this.record(true, 3, 'Fundamentals & Safety'); scores.push(1); res.push([x, 'caught', why]); }
      else if (unsafe) { st.errorsMissed++; this.record(false, 3, 'Fundamentals & Safety'); scores.push(0); res.push([x, 'missed', why]); noteMistake(this.g.store.state, { stem: `Medication round for ${p.name}: ${x.d.n} ${x.d.dose} (${x.d.route}) is due. Give it or withhold it?`, correct: ['Withhold it and report'], wrong: ['Give it as charted'], mine: ['Give it as charted'], rat: `${why}.`, cat: 'Fundamentals & Safety', d: 3, src: 'Medication round' }); }
      else if (!give) { this.record(false, 2, 'Pharmacology'); scores.push(0.3); res.push([x, 'needless']); noteMistake(this.g.store.state, { stem: `Medication round for ${p.name}: ${x.d.n} ${x.d.dose} (${x.d.route}) is due, identity and checks are correct. Give it or withhold it?`, correct: ['Give it as charted'], wrong: ['Withhold it and report'], mine: ['Withhold it and report'], rat: `Nothing makes ${x.d.n} unsafe here. Withholding a needed medicine without a reason is also an error — it delays treatment${x.d.teach ? `. ${x.d.teach}` : ''}.`, cat: 'Pharmacology', d: 2, src: 'Medication round' }); }
      else { this.record(true, 2, 'Pharmacology'); scores.push(1); res.push([x, 'given']); }
    }
    const given = res.filter((y) => y[1] === 'given').map((y) => y[0]);
    if (given.length) { this.g.player.char.setPose('procedure'); setTimeout(() => this.g.player.char.setPose('talk'), 1400); }
    res.some((y) => y[1] === 'missed') ? audio.wrong() : audio.correct();
    this.clear();
    const head = { given: ['✓ Given safely', ''], caught: ['🛡️ Rightly withheld', ''], missed: ['✗ Unsafe — should not have been given', '.bad'], needless: ['✗ Safe — should have been given', '.bad'] };
    this.ui.body.append(h('h3', `Round result — ${res.filter((y) => y[1] === 'given' || y[1] === 'caught').length}/${due.length} right`));
    for (const [x, k, why] of res) {
      const d = x.d; const [t, cls] = head[k];
      const lines = k === 'given' ? [`Why it is given: ${x.regular ? (d.ind || 'long-term treatment') : `${c.name} — ${d.c.toLowerCase()}`}.`, `Check before: ${d.pre}.`, `Monitor: ${d.mon}.`, `Tell the patient: ${d.teach}.`]
        : k === 'caught' ? [`Reason: ${why}.`, 'Action: withhold, tell the prescriber, document why, and report the error.']
        : k === 'missed' ? [`Problem: ${why}.`, 'Action now: stay with the patient, check observations, tell the prescriber, monitor closely and complete an incident report.']
        : ['Right patient, right drug, right dose and route, no allergy or interaction, safe observations — withholding it delays treatment.', `Check before: ${d.pre}.`];
      this.ui.body.append(h(`div.rationale${cls}`, h('b', `${t}: ${d.n}`), ...lines.map((l) => h('div', l)),
        d.ae && k !== 'needless' ? h('div.small.mute', `Side effects to watch: ${d.ae}.`) : null));
    }
    this.ui.body.append(...[simpleBox(res.map(([x]) => `${x.d.n} is a ${x.d.c.charAt(0).toLowerCase() + x.d.c.slice(1)}. ${x.d.ae}.`).join(' ')), termsBox(...due.map((x) => `${x.d.c} ${x.d.ae} ${x.d.mon}`))].filter(Boolean));
    if (given.length) this.say(pick(r, ['Thank you, nurse.', 'Thanks for explaining what each one is for.', 'Okay — will any of these make me drowsy?']));
    await this.next('Done');
    return scores.reduce((a, b2) => a + b2, 0) / scores.length;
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
    this.ui.body.append(h('h3', `${proc.name} — ${Math.round(res.quality * 100)}%`), ...(res.notes || []).map((n) => h('div.found', n)),
      h('details.card', { open: res.quality < 0.8, style: { padding: '8px 12px', marginTop: '8px' } }, h('summary', { style: { cursor: 'pointer' } }, h('b', '📋 The procedure step by step — and why')),
        h('ol', { style: { margin: '6px 0 0', paddingLeft: '20px', lineHeight: 1.55 } }, proc.steps.map((st) => { const w = stepWhy(st); return h('li', st, w ? h('span.small.mute', ` — ${w}`) : null); }))));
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
/** A reason to withhold that agrees with the patient's charted observations:
 *  a vital sign is used only when it really is out of range; otherwise a test
 *  result or a symptom that does not change the numbers on the chart. */
function holdFinding(d, r, v = {}) {
  const n = d.n.toLowerCase(), c = d.c.toLowerCase();
  if (/digoxin/.test(n)) return v.hr < 60 ? { text: `Apical pulse counted for 1 minute: ${v.hr}/min.`, reason: 'Apical pulse below 60/min — withhold digoxin and report' } : { text: 'Digoxin level 3.1 ng/mL (high); the patient feels sick and sees yellow halos.', reason: 'Signs of digoxin toxicity with a high level — withhold and report' };
  if (/beta|olol/.test(c + n)) return v.hr < 60 || v.sbp < 95 ? { text: `Apical pulse ${v.hr}/min, BP ${v.sbp}/${v.dbp} mmHg.`, reason: 'Bradycardia or low BP — beta-blocker hold parameters met' } : { text: 'This morning’s ECG: new second-degree (Mobitz II) heart block.', reason: 'New heart block — a beta-blocker can worsen it; withhold and report' };
  if (/opioid|morphine|fentanyl|codeine|tramadol/.test(c + n)) return v.rr <= 10 ? { text: `Respiratory rate ${v.rr}/min, difficult to rouse.`, reason: 'Respiratory depression — withhold the opioid and assess for naloxone' } : { text: 'Sedation score 3 — very drowsy, hard to keep awake mid-sentence, pinpoint pupils.', reason: 'Over-sedation comes before respiratory depression — withhold the opioid and review' };
  if (/insulin|sulfonylurea|gliclazide/.test(c + n)) return { text: 'Capillary glucose 3.4 mmol/L (61 mg/dL), patient not eating.', reason: 'Hypoglycaemia — treat first and withhold/clarify the hypoglycaemic agent' };
  if (/warfarin/.test(n)) return { text: 'Today’s INR 5.8.', reason: 'INR above the therapeutic range — withhold warfarin and inform the prescriber' };
  if (/heparin|enoxaparin|anticoag/.test(n + c)) return { text: 'Platelet count 42 × 10⁹/L (was 210 on admission).', reason: 'Thrombocytopenia — possible heparin-induced thrombocytopenia; withhold and report' };
  if (/ace|lisinopril|losartan|arb|amlodipine|antihypert|nitrate|diuretic|furosemide/.test(c + n)) return v.sbp < 95 ? { text: `BP ${v.sbp}/${v.dbp} mmHg, dizzy on sitting.`, reason: 'Hypotension — withhold and inform the prescriber' } : { text: `Lying BP ${v.sbp}/${v.dbp} → standing ${v.sbp - 32}/${v.dbp - 16} mmHg; dizzy on standing.`, reason: 'Postural hypotension (a drop of 20 or more on standing) — withhold, keep the patient safe from falls and inform the prescriber' };
  if (/potassium/.test(n)) return { text: 'Serum potassium 5.9 mmol/L.', reason: 'Hyperkalaemia — potassium must be withheld' };
  if (/gentamicin|vancomycin|aminoglycoside/.test(n + c)) return { text: 'Trough level above target; creatinine doubled since yesterday.', reason: 'Raised trough level and worsening renal function — withhold and discuss dosing' };
  if (/magnesium/.test(n)) return { text: 'Patellar reflexes absent; urine output 20 mL/h for the last 4 hours.', reason: 'Signs of magnesium toxicity (and poor excretion) — stop and give calcium gluconate as prescribed' };
  return { text: `The patient reports a new widespread itchy rash and lip swelling after yesterday’s dose of ${d.n}.`, reason: 'Possible hypersensitivity reaction to this drug — withhold and report' };
}
