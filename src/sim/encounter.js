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
import { mulberry, shuffle, pick, distract, notGeneric, fmtNum } from '../data/questions/common.js';
import * as MG from './minigames.js';
import { termsBox } from '../ui/terms.js';
import { WARD_EVENTS } from '../data/wardEvents.js';
import { PATHO } from '../data/patho.js';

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
    // frame from beyond the foot of the bed, slightly off-centre, so patient and nurse are both in shot
    const camPos = slot.head.clone().addScaledVector(slot.fwd, 2.55).addScaledVector(slot.side, -0.3); camPos.y = slot.y + 2.0;
    const look = slot.head.clone().addScaledVector(slot.fwd, 0.55).addScaledVector(slot.side, 0.45).setY(slot.y + 0.85);
    // keep the camera inside the room: march out from the bedside and stop short of walls/glass
    { const dir = camPos.clone().sub(look); const len = dir.length(); dir.normalize(); let free = len;
      for (let d = 0.4; d <= len; d += 0.08) { if (pl.pointBlocked(look.clone().addScaledVector(dir, d))) { free = Math.max(0.9, d - 0.3); break; } }
      camPos.copy(look).addScaledVector(dir, free); }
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
    } catch (e) { console.error(e); }
    // --- wrap up ---
    if (pch) pch.talking = false;
    ch.setPose('idle'); pl.focus = null; pl.enabled = true; document.body.classList.remove('in-enc');
    this.close(); this.active = null; this.keys(false);
    if (taskId !== 'discharge') {
      const delta = g.cases.complete(p, taskId, quality, !!opts.extra);
      toast(`${p.name}: ${taskId === 'comp' ? (quality >= 0.6 ? 'stabilised' : 'still unstable — reassess') : opts.extra ? 'extra care round done' : 'care delivered'} · recovery ${Math.round(p.progress)}%${delta > 0 ? ` (+${Math.round(delta)})` : ''}`, quality >= 0.7 ? 'good' : 'warn');
      if (p.status === 'ready') toast(`${p.name} meets discharge criteria — complete discharge teaching.`, 'good', 4500);
    }
    g.afterEncounter?.(p, taskId, quality);
  }

  // ----------------------------------------------------------------- helpers
  setSteps(n, i) { const s = this.ui.steps; s.innerHTML = ''; for (let k = 0; k < n; k++) s.append(h(`i${k < i ? '.done' : k === i ? '.cur' : ''}`)); }
  clear() { this.ui.body.innerHTML = ''; this.ui.foot.innerHTML = ''; this.ui.body.scrollTop = 0; }
  say(text, who = 'patient') { this.ui.body.append(h(`div.speech${who === 'nurse' ? '.nurse' : ''}`, text)); }
  next(label = 'Continue') { return new Promise((res) => { this.ui.foot.innerHTML = ''; const b = h('button.btn.primary', { onclick: () => { this.ui.foot.innerHTML = ''; res(); } }, label, h('span.kbd.k-enter', '↵')); this.ui.foot.append(b); setTimeout(() => b.focus({ preventScroll: true }), 30); }); }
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
        box.append(h(`div.rationale${ok ? '' : '.bad'}`, h('b', ok ? `✓ Correct  +${xp} XP` : partial > 0 ? `Partially correct (${Math.round(partial * 100)}%)` : '✗ Not quite'), ok ? '' : h('div.ans-line', h('b', 'Answer: '), corr.join('; ')), h('div', rat)), ...[termsBox(stem, rat, corr.join(' '))].filter(Boolean));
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
  async meds(inAdmission = false) {
    const { p, c } = this.active; const r = this.r;
    const orders = c.orders.filter((o) => findDrug(o[0]));
    if (!orders.length) return 1;
    // a different prescription each round where possible
    const fresh = orders.filter((o) => o[0] !== p.lastMed);
    const order = inAdmission ? orders[0] : pick(r, fresh.length ? fresh : orders); p.lastMed = order[0];
    const d = findDrug(order[0]);
    // choose a trap (or none)
    const traps = [];
    const allergyMatch = p.allergy && (d.n.toLowerCase().includes(p.allergy.toLowerCase().slice(0, 5)) || (p.allergy === 'Penicillin' && /cillin|penem|amoxiclav/i.test(d.n)) || (p.allergy === 'NSAIDs' && /NSAID/i.test(d.c)) || (p.allergy === 'Morphine' && /morphine/i.test(d.n)) || (p.allergy === 'Sulfonamides' && /sulfa|trimoxazole/i.test(d.n)));
    if (allergyMatch) traps.push('allergy');
    const roll = r();
    const ints = (d.int || []).filter(([x]) => findDrug(x));
    if (!traps.length && roll < 0.5) {
      const t = pick(r, ints.length ? ['dose', 'id', 'hold', 'route', 'interaction', 'interaction'] : ['dose', 'id', 'hold', 'route', 'hold']);
      traps.push(t);
    }
    const trap = traps[0] || null;
    // the patient's current regular medicines (always shown — the nurse must read them every time)
    const interacts = (a, b) => (a.int || []).some(([x]) => x.toLowerCase() === b.n.toLowerCase()) || (b.int || []).some(([x]) => x.toLowerCase() === a.n.toLowerCase());
    const LONG_TERM = p.age < 16 ? ['Paracetamol', 'Salbutamol', 'Folic acid', 'Ferrous sulfate'] : ['Amlodipine', 'Metformin', 'Atorvastatin', 'Omeprazole', 'Levothyroxine', 'Paracetamol', 'Salbutamol', 'Folic acid', 'Lisinopril', 'Losartan', 'Ferrous sulfate', 'Allopurinol', 'Sertraline', 'Tiotropium'];
    const benign = shuffle(r, LONG_TERM.map(findDrug).filter((x) => x && x !== d && !interacts(d, x))).slice(0, p.age < 16 ? 1 : 2).map((x) => x.n);
    const ix = trap === 'interaction' ? pick(r, ints) : null;
    const current = ix ? shuffle(r, [ix[0], benign[0]]) : benign;
    // render med card
    const N = inAdmission ? null : 4;
    if (N) this.setSteps(N, 0);
    this.clear(); this.tick(4);
    const doseShown = trap === 'dose' ? tenfold(order[1]) : order[1];
    const routeShown = trap === 'route' ? wrongRoute(order[2]) : order[2];
    const idShown = trap === 'id' ? `${p.name.split(' ')[0]} ${pick(r, ['Adeyemi', 'Okoro', 'Smith', 'Mensah'])}` : p.name;
    const holdV = trap === 'hold' ? holdFinding(d, r) : null;
    this.ui.body.append(h('h3', 'Medication administration'), h('div.small.mute', 'Check the prescription against the patient, the wristband and the drug. Look for anything unsafe.'),
      h('div.medcard', h('div.mh', h('span', 'PRESCRIPTION'), h('span', order[3])), h('div.mb', h('div', h('b', d.n), ` ${doseShown} ${routeShown}`), h('div.mute', `Indication: ${c.name}`), h('div.mute', `Prescriber: Dr ${pick(r, ['Okafor', 'Adeyemi', 'Musa', 'Chen'])} · signed`))),
      h('div.medcard', h('div.mh', { style: { background: 'rgba(255,255,255,.08)' } }, h('span', 'PATIENT WRISTBAND')), h('div.mb', h('div', h('b', idShown), ` · Hosp. no. ${100000 + p.pid * 37}`), h('div', p.allergy ? h('span.allergy', `ALLERGY: ${p.allergy}`) : 'Allergies: none known'))),
      h('div.found', h('b', 'Current regular medicines: '), current.join(', ') || 'none'),
      holdV ? h('div.found', h('b', 'Latest check: '), holdV.text) : h('div.found', h('b', 'Latest observations: '), vitalsText(p.vit)),
      h('div.small.mute', `Usual dose reference: ${d.dose} · ${d.route}`));
    // decision
    const decision = await new Promise((res) => { this.ui.foot.innerHTML = ''; this.ui.foot.append(h('button.btn.danger', { onclick: () => res('hold') }, 'Withhold & clarify'), h('button.btn.primary', { onclick: () => res('give') }, 'Administer')); });
    let quality = 0; const st = this.g.store.state.stats;
    const reasons = { allergy: `Documented allergy to ${p.allergy} — this drug may cause a reaction`, dose: 'The prescribed dose is about ten times the usual dose (possible decimal-point error)', id: 'The wristband name does not match the prescription — wrong-patient risk', hold: holdV ? holdV.reason : '', route: `The route is not appropriate for ${d.n}`, interaction: ix ? `Serious interaction: ${d.n} with ${ix[0]} (${ix[1]}) — clarify with the prescriber/pharmacist before giving` : '' };
    if (trap) {
      if (decision === 'hold') {
        this.clear();
        const ok = await this.ask({ stem: 'Why are you withholding this dose?', correct: reasons[trap], wrong: shuffle(r, Object.entries(reasons).filter(([k, v]) => k !== trap && v).map(([, v]) => v).concat(['The patient might prefer a different time'])).slice(0, 3), d: 3, cat: 'Fundamentals & Safety', rat: `Error caught: ${reasons[trap]}. Withhold, inform the prescriber, document, and complete an incident report if it reached the patient's chart.` });
        quality = 0.5 + ok * 0.5; st.errorsCaught++;
        toast('🛡️ Medication error intercepted', 'good');
      } else {
        audio.wrong(); st.errorsMissed++; this.record(false, 3, 'Fundamentals & Safety');
        this.clear(); this.ui.body.append(h('div.rationale.bad', h('b', '⚠ Unsafe administration'), `You missed: ${reasons[trap]}. In practice: stop, assess the patient, inform the prescriber, monitor closely and complete an incident report (duty of candour).`));
        await this.next('Understood'); quality = 0;
      }
      if (decision === 'hold' || quality === 0) { if (N) this.setSteps(N, 3); await this.drugLesson(d, true); return quality; }
    } else if (decision === 'hold') {
      this.clear(); this.record(false, 2, 'Fundamentals & Safety');
      this.ui.body.append(h('div.rationale.bad', h('b', 'This order was safe'), `Everything checked out: correct patient, ${d.n} ${order[1]} ${order[2]}, no allergy conflict and observations within safe parameters. Withholding without reason delays treatment. Check: ${d.pre}.`));
      await this.next('Continue'); quality = 0.3;
    } else quality = 1;
    // rights & pre-administration check
    if (N) this.setSteps(N, 1);
    this.clear();
    const preWrong = distract(r, DRUGS.filter((x) => x !== d && x.c !== d.c).map((x) => x.pre), [d.pre], 3, 0.3) || [];
    const pre = await this.ask({ stem: `Before giving ${d.n}, which specific check is required?`, correct: d.pre, wrong: preWrong, d: 2, cat: 'Pharmacology', rat: `${d.pre}. Reason: ${d.ae}.` });
    // calculation for parenteral/weight-based drugs
    let calc = 1;
    const m = /([\d.]+)\s*(mg|mcg|g|units)\b/i.exec(order[1]);
    if (m && /IV|IM|SC|inj/i.test(order[2])) {
      if (N) this.setSteps(N, 2);
      this.clear();
      const dose = +m[1]; const unit = m[2]; const vol = pick(r, [1, 2, 5, 10]); const factor = pick(r, [1, 2, 2.5, 4, 5]); const avail = +(dose * factor).toPrecision(4); const ans = vol / factor;
      const box = h('div', h('h3', 'Prepare the dose'), h('p', `Available: ${fmtNum(avail, 3)} ${unit} in ${vol} mL. Prescribed: ${fmtNum(dose, 3)} ${unit}. How many mL will you draw up?`));
      const inp = h('input.input', { inputmode: 'decimal', placeholder: 'mL', style: { maxWidth: '160px', fontSize: '20px' } });
      box.append(h('div.numrow', inp, h('b', 'mL'))); this.ui.body.append(box); setTimeout(() => inp.focus(), 50);
      calc = await new Promise((res) => {
        const go = () => { const v = parseFloat(inp.value); const ok = Math.abs(v - ans) <= Math.max(0.05, ans * 0.01); ok ? audio.correct() : audio.wrong(); const xp = this.record(ok, 2, 'Dosage Calculation'); box.append(h(`div.rationale${ok ? '' : '.bad'}`, h('b', ok ? `✓ Correct +${xp} XP` : '✗ Incorrect'), `(${fmtNum(dose, 3)} ÷ ${fmtNum(avail, 3)}) × ${vol} mL = ${fmtNum(ans, 2)} mL.`)); this.ui.foot.innerHTML = ''; this.ui.foot.append(h('button.btn.primary', { onclick: () => res(ok ? 1 : 0) }, 'Continue')); };
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
        this.ui.foot.innerHTML = ''; this.ui.foot.append(h('button.btn.primary', { onclick: go }, 'Check'));
      });
    }
    // administer — acted out
    if (N) this.setSteps(N, 3);
    this.clear(); this.ui.body.append(h('h3', `Administering ${d.n}`), h('div.small.mute', 'Explain to the patient, final identity check, administer, stay with the patient and observe.'));
    this.say(`This is ${d.n} for your ${c.name.toLowerCase().split(' (')[0]}. ${d.teach}.`, 'nurse');
    await this.act('procedure', 1800);
    this.say(pick(r, ['Thank you, nurse.', 'Okay. Will it make me drowsy?', 'Thank you for explaining.']));
    await this.next('Sign the chart');
    audio.pageTurn();
    // know your drug: a full drug card, then a question on it
    const learn = await this.drugLesson(d, inAdmission);
    return learn == null ? (quality + pre + calc) / 3 : (quality + pre + calc + learn) / 4;
  }

  /** A drug card covering class, use, dose, route, checks, monitoring, side
   *  effects, contraindications, interactions and teaching, then a question. */
  async drugLesson(d, brief = false) {
    const r = this.r; this.clear();
    const row = (k, v) => (v ? h('div.found', h('b', k + ': '), v) : null);
    this.ui.body.append(...[h('h3', `💊 Know your drug — ${d.n}`), d.ha ? h('div.allergy', { style: { display: 'inline-block', marginBottom: '6px' } }, 'HIGH-ALERT MEDICINE — independent double check') : null,
      row('Class', d.c), row('Used for', d.ind), row('Usual dose', d.dose), row('Route', d.route), row('Check before giving', d.pre), row('Monitor', d.mon),
      row('Side effects', d.ae), row('Do not give / caution', d.ci),
      d.int?.length ? h('div.found', h('b', 'Interactions: '), d.int.map(([x, why]) => `${x} — ${why}`).join('; ')) : null,
      row('Teach the patient', d.teach), termsBox(d.c, d.ind, d.ae, d.ci, d.mon)].filter(Boolean));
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
