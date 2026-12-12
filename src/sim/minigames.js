// Interactive procedure mini-games. Each resolves with {quality 0–1, notes[]}.
// They play in a bottom panel while the 3D camera frames the bedside and the
// nurse character acts out the procedure.
import { h, overlays } from '../ui/dom.js';
import { audio } from '../core/audio.js';
import { shuffle, mulberry } from '../data/questions/common.js';

function panel(title, sub) {
  const body = h('div');
  const el = h('div.panel.mg', h('div.row', h('h3', title), h('span.grow'), h('span.small.mute', sub || '')), body);
  const close = overlays.push(h('div.overlay.clear', el), { closable: false });
  return { el, body, close };
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** Manual blood pressure: inflate, deflate, identify Korotkoff sounds. */
export function bpGame(target = { sbp: 128, dbp: 82 }) {
  return new Promise((resolve) => {
    const P = panel('Manual blood pressure', 'Hold SPACE / the bulb to inflate · release to deflate · mark the sounds');
    const cv = h('canvas', { width: 700, height: 260, style: { height: '220px' } });
    const ear = h('div.big-num', { style: { fontSize: '28px', width: '120px', textAlign: 'center' } }, '🔇');
    const info = h('div.hint', 'Palpatory estimate first: inflate ~30 mmHg above where the radial pulse disappears. Then deflate at 2–3 mmHg per second.');
    const sys = h('button.btn', { disabled: true }, 'First sound (systolic)'); const dia = h('button.btn', { disabled: true }, 'Sounds disappear (diastolic)');
    const bulb = h('button.btn.primary', 'Squeeze bulb (hold)');
    P.body.append(h('div.gauge-wrap', cv, ear), info, h('div.row', bulb, sys, dia));
    const ctx = cv.getContext('2d');
    let p = 0, inflating = false, phase = 'inflate', peak = 0, markS = null, markD = null, lastBeat = 0, done = false; const notes = [];
    const hold = (v) => { inflating = v; if (v && phase === 'inflate') audio.tone(220, 0.05, 'square', 0.03); };
    bulb.addEventListener('pointerdown', () => hold(true)); addEventListener('pointerup', () => hold(false));
    const kd = (e) => { if (e.code === 'Space') { e.preventDefault(); hold(true); } }; const ku = (e) => { if (e.code === 'Space') hold(false); };
    addEventListener('keydown', kd); addEventListener('keyup', ku);
    sys.onclick = () => { markS = p; sys.disabled = true; dia.disabled = false; audio.click(); };
    dia.onclick = () => { markD = p; dia.disabled = true; audio.click(); end(); };
    let t0 = performance.now();
    const loop = (now) => {
      if (done) return;
      const dt = Math.min(0.05, (now - t0) / 1000); t0 = now;
      if (inflating && phase !== 'deflate') { p = Math.min(260, p + 95 * dt); peak = Math.max(peak, p); }
      else if (!inflating && p > 0) { if (phase === 'inflate' && peak > 40) { phase = 'deflate'; sys.disabled = false; } if (phase === 'deflate') p = Math.max(0, p - 7.5 * dt); }
      const sounding = phase === 'deflate' && p <= target.sbp && p >= target.dbp;
      if (sounding && now - lastBeat > 700) { lastBeat = now; audio.tone(70, 0.07, 'sine', 0.35); ear.textContent = '💓'; setTimeout(() => (ear.textContent = '👂'), 160); }
      if (phase === 'deflate' && !sounding) ear.textContent = '👂';
      if (phase === 'deflate' && p <= 0.5 && !markD) { notes.push('Cuff fully deflated before marking diastolic.'); end(); }
      draw(); requestAnimationFrame(loop);
    };
    function draw() {
      ctx.clearRect(0, 0, 700, 260); const cx = 130, cy = 130, R = 110;
      ctx.fillStyle = '#e9eef0'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#33444d'; ctx.lineWidth = 6; ctx.stroke();
      for (let v = 0; v <= 300; v += 10) { const a = -Math.PI * 1.25 + (v / 300) * Math.PI * 1.5 + Math.PI * 0.0; const r1 = v % 50 ? R - 14 : R - 24; ctx.strokeStyle = '#222'; ctx.lineWidth = v % 50 ? 1.5 : 3; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); ctx.lineTo(cx + Math.cos(a) * (R - 6), cy + Math.sin(a) * (R - 6)); ctx.stroke(); if (!(v % 50)) { ctx.fillStyle = '#222'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(v, cx + Math.cos(a) * (R - 38), cy + Math.sin(a) * (R - 38) + 4); } }
      const a = -Math.PI * 1.25 + (p / 300) * Math.PI * 1.5; ctx.strokeStyle = '#c62828'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * (R - 20), cy + Math.sin(a) * (R - 20)); ctx.stroke();
      ctx.fillStyle = '#333'; ctx.beginPath(); ctx.arc(cx, cy, 7, 0, 7); ctx.fill();
      ctx.fillStyle = '#cfe'; ctx.font = 'bold 34px monospace'; ctx.textAlign = 'left'; ctx.fillText(`${Math.round(p)} mmHg`, 290, 80);
      ctx.font = '14px sans-serif'; ctx.fillStyle = '#8fa3b0';
      ctx.fillText(phase === 'inflate' ? (peak < target.sbp + 20 ? 'Inflate above the estimated systolic…' : 'Good — release to begin deflating') : 'Deflating ≈ 2–3 mmHg/s — listen for Korotkoff sounds', 290, 115);
      if (markS) ctx.fillText(`Systolic marked: ${Math.round(markS)}`, 290, 150);
    }
    requestAnimationFrame(loop);
    async function end() {
      if (done) return; done = true;
      removeEventListener('keydown', kd); removeEventListener('keyup', ku);
      let q = 0;
      if (peak < target.sbp + 10) notes.push(`Cuff not inflated above systolic (peak ${Math.round(peak)}): risk of missing an auscultatory gap / underestimating.`); else q += 0.25;
      if (markS != null) { const e = Math.abs(markS - target.sbp); q += e <= 4 ? 0.4 : e <= 10 ? 0.2 : 0; notes.push(`Systolic: you ${Math.round(markS)} vs true ${target.sbp}.`); }
      if (markD != null) { const e = Math.abs(markD - target.dbp); q += e <= 4 ? 0.35 : e <= 10 ? 0.15 : 0; notes.push(`Diastolic: you ${Math.round(markD)} vs true ${target.dbp}.`); }
      info.textContent = notes.join(' '); await wait(1800); P.close(); resolve({ quality: Math.min(1, q), notes });
    }
  });
}

/** 12-lead ECG electrode placement on an SVG torso. */
export function ecgGame() {
  return new Promise((resolve) => {
    const P = panel('12-lead ECG — electrode placement', 'Click the correct position for each electrode');
    const sites = { V1: [138, 150], V2: [162, 150], V3: [176, 168], V4: [190, 184], V5: [214, 184], V6: [238, 186], RA: [60, 70], LA: [240, 70], RL: [100, 290], LL: [200, 290] };
    const decoys = [[150, 120], [205, 150], [120, 184], [228, 150], [164, 205], [255, 210], [86, 150]];
    const order = ['RA', 'LA', 'RL', 'LL', 'V1', 'V2', 'V4', 'V3', 'V5', 'V6'];
    const desc = { V1: '4th intercostal space, right sternal edge', V2: '4th ICS, left sternal edge', V3: 'midway between V2 and V4', V4: '5th ICS, mid-clavicular line', V5: 'anterior axillary line, level with V4', V6: 'mid-axillary line, level with V4', RA: 'right arm/wrist', LA: 'left arm/wrist', RL: 'right leg/ankle (neutral)', LL: 'left leg/ankle' };
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg'); svg.setAttribute('viewBox', '0 0 300 320');
    svg.innerHTML = `<defs><linearGradient id="sk" x1="0" x2="1"><stop offset="0" stop-color="#a87656"/><stop offset=".5" stop-color="#c38f6b"/><stop offset="1" stop-color="#a87656"/></linearGradient></defs>
      <path d="M95 20 Q150 0 205 20 L250 60 L265 120 L245 125 L240 250 L215 312 L85 312 L60 250 L55 125 L35 120 L50 60 Z" fill="url(#sk)" stroke="#5b3b28"/>
      <path d="M150 60 L150 230" stroke="#7a4f36" stroke-width="2" opacity=".5"/>${[110, 130, 150, 170, 190].map((y, i) => `<path d="M${95 - i * 3} ${y} Q150 ${y + 18} ${205 + i * 3} ${y}" stroke="#7a4f36" fill="none" opacity=".35"/>`).join('')}
      <text x="150" y="16" fill="#fff" font-size="10" text-anchor="middle">Patient — supine, facing you</text>`;
    const prompt = h('div.hint'); const torso = h('div.torso'); torso.append(svg);
    P.body.append(h('div.row', torso, h('div.col.grow', prompt, h('div.small.mute', 'Tip: count down from the angle of Louis (2nd rib) to find the 4th intercostal space.'))));
    let k = 0, ok = 0; const notes = [];
    const pts = [...Object.entries(sites), ...decoys.map((d, i) => ['x' + i, d])];
    for (const [id, [x, y]] of pts) {
      const c = document.createElementNS(ns, 'circle'); c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', 9); c.setAttribute('fill', 'rgba(255,255,255,.25)'); c.setAttribute('stroke', '#fff'); c.style.cursor = 'pointer';
      c.addEventListener('click', () => pick(id, c)); svg.append(c);
    }
    const show = () => { prompt.innerHTML = ''; prompt.append(h('b', { style: { fontSize: '20px' } }, `Place ${order[k]}`), h('div', { style: { marginTop: '6px' } }, `(${k + 1}/${order.length})`)); };
    function pick(id, c) {
      if (k >= order.length || c.dataset.used) return;
      const want = order[k];
      if (id === want) { ok++; c.setAttribute('fill', '#43c97f'); audio.correct(); } else { c.setAttribute('fill', '#ef5a6f'); audio.wrong(); notes.push(`${want} belongs at ${desc[want]}.`); const t = svg.querySelectorAll('circle')[Object.keys(sites).indexOf(want)]; t.setAttribute('fill', '#43c97f'); t.dataset.used = 1; }
      c.dataset.used = 1;
      const lab = document.createElementNS(ns, 'text'); const [x, y] = sites[want]; lab.setAttribute('x', x); lab.setAttribute('y', y - 12); lab.setAttribute('fill', '#fff'); lab.setAttribute('font-size', '10'); lab.setAttribute('text-anchor', 'middle'); lab.textContent = want; svg.append(lab);
      k++; if (k < order.length) show(); else { prompt.textContent = `${ok}/${order.length} correct. ${notes.slice(0, 3).join(' ')}`; setTimeout(() => { P.close(); resolve({ quality: ok / order.length, notes }); }, 1800); }
    }
    show();
  });
}

/** Peripheral cannulation: vein choice → angle → flashback timing → sequence. */
export function cannulaGame() {
  return new Promise((resolve) => {
    const P = panel('Peripheral IV cannulation', 'Choose the vein · set angle · advance on flashback');
    const notes = []; let score = 0;
    const stage1 = () => {
      P.body.innerHTML = '';
      const opts = shuffle(mulberry(Date.now() % 1e6), [
        ['Straight, bouncy forearm vein, away from joints', 1, 'Ideal: straight, palpable, not over a joint.'],
        ['Visible but tortuous vein at the wrist over the radial nerve', 0, 'Wrist (cephalic at radial styloid) risks nerve injury; tortuous veins resist threading.'],
        ['Vein in the antecubital fossa for a long-term infusion', 0.4, 'ACF is fine in emergencies but flexion causes occlusion/infiltration for long-term use.'],
        ['Vein on the arm with an AV fistula', 0, 'Never cannulate an arm with a fistula, lymphoedema or post-axillary clearance.'],
      ]);
      P.body.append(h('div.hint', 'Step 1 — Tourniquet on. Palpate. Which vein do you choose?'), h('div.col', opts.map(([t, v, why]) => h('button.btn', { style: { justifyContent: 'flex-start' }, onclick: () => { score += v * 0.3; if (v < 1) notes.push(why); audio[v === 1 ? 'correct' : 'wrong'](); stage2(); } }, t))));
    };
    const stage2 = () => {
      P.body.innerHTML = '';
      const val = h('b', '45°'); const sl = h('input', { type: 'range', min: 5, max: 60, value: 45, style: { width: '100%' } });
      sl.oninput = () => (val.textContent = sl.value + '°');
      P.body.append(h('div.hint', 'Step 2 — Skin cleaned with 2% chlorhexidine/70% alcohol and dried. Bevel up. Set the insertion angle.'), h('div.row', sl, val), h('button.btn.primary', { onclick: () => { const a = +sl.value; const ok = a >= 10 && a <= 30; score += ok ? 0.25 : a <= 40 ? 0.1 : 0; if (!ok) notes.push(`Angle ${a}° — recommended 10–30° (shallower for superficial veins).`); stage3(); } }, 'Insert'));
    };
    const stage3 = () => {
      P.body.innerHTML = '';
      const cv = h('canvas', { width: 700, height: 120, style: { height: '110px' } }); const ctx = cv.getContext('2d');
      const btn = h('button.btn.primary', 'Hold to advance'); let adv = 0, holding = false, flash = 0.55 + Math.random() * 0.2, done = false;
      P.body.append(h('div.hint', 'Step 3 — Advance slowly. Release as soon as you see FLASHBACK, then lower the angle and thread the cannula.'), cv, btn);
      btn.addEventListener('pointerdown', () => (holding = true)); const up = () => { if (holding && !done) { holding = false; finish(); } }; addEventListener('pointerup', up);
      const kd = (e) => { if (e.code === 'Space') { e.preventDefault(); holding = true; } }; const ku = (e) => { if (e.code === 'Space') up(); };
      addEventListener('keydown', kd); addEventListener('keyup', ku);
      const loop = () => {
        if (done) return;
        if (holding) adv = Math.min(1, adv + 0.006);
        ctx.fillStyle = '#e6b796'; ctx.fillRect(0, 0, 700, 120);
        ctx.fillStyle = '#5a6fb0'; ctx.fillRect(0, 60, 700, 26);
        ctx.fillStyle = '#ccd'; ctx.fillRect(40, 30 + adv * 0, 80 + adv * 520, 6);
        ctx.fillStyle = '#e8eef5'; ctx.fillRect(20, 22, 60, 22);
        if (adv >= flash) { ctx.fillStyle = '#b3122a'; ctx.fillRect(24, 26, 30, 14); ctx.fillStyle = '#fff'; ctx.font = 'bold 14px sans-serif'; ctx.fillText('FLASHBACK', 90, 20); }
        if (adv >= flash + 0.18) { holding = false; done = true; through(); return; }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
      function cleanup() { removeEventListener('pointerup', up); removeEventListener('keydown', kd); removeEventListener('keyup', ku); }
      function finish() { done = true; cleanup(); const d = adv - flash; if (d < 0) { notes.push('Stopped before flashback — the needle was not in the vein.'); score += 0.05; } else if (d < 0.08) { score += 0.25; audio.correct(); } else { score += 0.1; notes.push('Advanced too far after flashback — risk of transfixing the vein.'); } stage4(); }
      function through() { cleanup(); notes.push('Needle advanced through the back wall of the vein (haematoma). Release tourniquet, remove and apply pressure.'); audio.wrong(); stage4(); }
    };
    const stage4 = () => {
      P.body.innerHTML = '';
      const right = ['Release the tourniquet', 'Occlude the vein and withdraw the needle', 'Dispose of the needle into the sharps bin', 'Flush with 0.9% sodium chloride', 'Secure with a sterile transparent dressing'];
      const opts = [['Release tourniquet → withdraw needle → sharps → flush → dress', 1], ['Withdraw needle → release tourniquet → flush → sharps → dress', 0.3], ['Flush → release tourniquet → recap needle → dress', 0]];
      P.body.append(h('div.hint', 'Step 4 — Which sequence completes the cannulation safely?'), h('div.col', shuffle(mulberry(7), opts).map(([t, v]) => h('button.btn', { style: { justifyContent: 'flex-start' }, onclick: () => { score += v * 0.2; if (v < 1) notes.push('Correct: ' + right.join(' → ') + '. Never recap needles.'); P.close(); resolve({ quality: Math.min(1, score), notes }); } }, t))));
    };
    stage1();
  });
}

/** Injection: site + angle choice for the drug/patient. */
export function injectGame(kind = 'IM', infant = false) {
  return new Promise((resolve) => {
    const P = panel('Injection technique', `${kind === 'SC' ? 'Subcutaneous' : 'Intramuscular'} injection${infant ? ' — infant' : ''}`);
    const notes = []; let q = 0;
    const sites = kind === 'SC' ? [['Abdomen, 5 cm from the umbilicus (rotate sites)', 1], ['Deltoid muscle', 0], ['Directly into a bruise', 0], ['Forearm (inner)', 0.2]] : infant ? [['Vastus lateralis (anterolateral thigh)', 1], ['Dorsogluteal', 0], ['Deltoid', 0.2], ['Ventrogluteal', 0.4]] : [['Ventrogluteal', 1], ['Dorsogluteal (upper outer quadrant)', 0.4], ['Deltoid for a 3 mL volume', 0], ['Abdomen', 0]];
    const angles = kind === 'SC' ? [['90° with a short (4–6 mm) needle', 1], ['15° bevel up', 0], ['45° without pinching in an obese patient', 0.2]] : [['90°, dart-like', 1], ['45°', 0.2], ['15° bevel up', 0]];
    P.body.append(h('div.hint', 'Choose the site:'), h('div.col', shuffle(mulberry(3), sites).map(([t, v]) => h('button.btn', { style: { justifyContent: 'flex-start' }, onclick: (e) => { q += v * 0.5; if (v < 1) notes.push(`Preferred site: ${sites[0][0]}.`); e.target.parentElement.remove(); P.body.firstChild.textContent = 'Choose the angle:'; P.body.append(h('div.col', angles.map(([a, w]) => h('button.btn', { style: { justifyContent: 'flex-start' }, onclick: () => { q += w * 0.5; if (w < 1) notes.push(`Correct angle: ${angles[0][0]}.`); audio[q > 0.9 ? 'correct' : 'wrong'](); P.close(); resolve({ quality: q, notes }); } }, a)))); } }, t))));
  });
}

/** CPR: compression rhythm and depth, then breaths. */
export function cprGame() {
  return new Promise((resolve) => {
    const P = panel('Chest compressions', 'Press SPACE (or tap the button) for each compression — 30 compressions, then 2 breaths with B');
    const rate = h('div.big-num', '—'); const cnt = h('div.big-num', '0/30'); const bar = h('div.bar', { style: { height: '14px' } }, h('i', { style: { width: '0%' } }));
    const btn = h('button.btn.primary.big', 'Compress');
    P.body.append(h('div.row', h('div.col', h('span.small.mute', 'Rate /min'), rate), h('div.col', h('span.small.mute', 'Compressions'), cnt), h('div.col.grow', h('span.small.mute', 'Target 100–120/min · 5–6 cm · full recoil'), bar)), h('div.row', btn));
    const times = []; let phase = 'comp', breaths = 0;
    const press = () => {
      if (phase !== 'comp') return;
      const t = performance.now(); times.push(t); audio.tone(110, 0.05, 'triangle', 0.15);
      const recent = times.slice(-5); const r = recent.length > 1 ? 60000 / ((recent[recent.length - 1] - recent[0]) / (recent.length - 1)) : 0;
      rate.textContent = r ? Math.round(r) : '—'; rate.style.color = r >= 100 && r <= 120 ? '#43c97f' : '#ffb3bf';
      cnt.textContent = `${times.length}/30`; bar.firstChild.style.width = `${(times.length / 30) * 100}%`;
      if (times.length >= 30) { phase = 'breath'; btn.textContent = 'Give breath (B)'; P.body.querySelector('.hint')?.remove(); P.body.append(h('div.hint', 'Open the airway (head tilt–chin lift) and give 2 breaths, each over 1 second, watching for chest rise.')); }
    };
    const breath = () => { if (phase !== 'breath') return; breaths++; audio.noise(0.6, 0.12); if (breaths >= 2) end(); };
    btn.onclick = () => (phase === 'comp' ? press() : breath());
    const kd = (e) => { if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) press(); } if (e.code === 'KeyB') breath(); };
    addEventListener('keydown', kd);
    function end() {
      removeEventListener('keydown', kd);
      const iv = []; for (let i = 1; i < times.length; i++) iv.push(60000 / (times[i] - times[i - 1]));
      const good = iv.filter((r) => r >= 95 && r <= 125).length / Math.max(1, iv.length);
      const avg = iv.reduce((a, b) => a + b, 0) / Math.max(1, iv.length);
      const notes = [`Average rate ${Math.round(avg)}/min; ${Math.round(good * 100)}% of compressions in the target window.`];
      if (avg > 125) notes.push('Too fast — compressions above 120/min reduce depth and filling time.'); if (avg < 95) notes.push('Too slow — aim for 100–120/min.');
      setTimeout(() => { P.close(); resolve({ quality: good, notes }); }, 900);
    }
  });
}

/** Oxygen device selection for the scenario. */
export function o2Game(scenario = 'copd') {
  return new Promise((resolve) => {
    const P = panel('Oxygen therapy', 'Select the device and flow rate for this patient');
    const S = {
      copd: ['COPD exacerbation, known CO₂ retainer, SpO₂ 84% on air.', 'Venturi mask 24–28% (target 88–92%)', ['Non-rebreather mask 15 L/min', 'Nasal cannula 6 L/min', 'Simple face mask 2 L/min']],
      severe: ['Septic/critically ill patient, SpO₂ 82%, RR 34 — no CO₂ retention risk.', 'Non-rebreather mask with reservoir at 15 L/min (then titrate to 94–98%)', ['Nasal cannula 2 L/min', 'Venturi 24%', 'Simple face mask 2 L/min']],
      mild: ['Post-operative patient, SpO₂ 92% on air, comfortable.', 'Nasal cannula 2–4 L/min (target 94–98%)', ['Non-rebreather 15 L/min', 'Simple face mask 2 L/min', 'No oxygen — 92% is acceptable for everyone']],
      child: ['Infant with bronchiolitis, SpO₂ 89%, nasal flaring.', 'Humidified high-flow nasal cannula or nasal cannula titrated to SpO₂ ≥ 92%', ['Non-rebreather adult mask', 'No oxygen until feeding improves', 'Oxygen via a mouthpiece']],
    }[scenario];
    const opts = shuffle(mulberry(11), [[S[1], 1], ...S[2].map((x) => [x, 0])]);
    P.body.append(h('div.hint', S[0]), h('div.col', opts.map(([t, v]) => h('button.btn', { style: { justifyContent: 'flex-start' }, onclick: () => { audio[v ? 'correct' : 'wrong'](); P.close(); resolve({ quality: v, notes: v ? [] : [`Best choice: ${S[1]}.`] }); } }, t))));
  });
}

/** Capillary glucose with result interpretation. */
export function glucoseGame(value) {
  return new Promise((resolve) => {
    const P = panel('Capillary blood glucose', 'Lance the side of the fingertip and read the meter');
    const v = value ?? +(2.6 + Math.random() * 18).toFixed(1);
    const disp = h('div.big-num', '---');
    const go = h('button.btn.primary', 'Lance side of fingertip & apply drop');
    P.body.append(h('div.row', h('div.card', { style: { width: '220px', textAlign: 'center', background: '#0b1a12' } }, h('div.small.mute', 'Meter (mmol/L)'), disp), h('div.col.grow', h('div.hint', 'Clean with water, dry, lance the SIDE of the fingertip (fewer nerve endings), wipe if per policy, apply the drop.'), go)));
    go.onclick = async () => {
      go.disabled = true; for (let i = 5; i > 0; i--) { disp.textContent = i; audio.beep(false); await wait(350); }
      disp.textContent = v.toFixed(1); disp.style.color = v < 4 || v > 11 ? '#ff8a9a' : '#7dffb0';
      const ans = v < 4 ? 'Treat hypoglycaemia: 15–20 g fast-acting carbohydrate, recheck in 15 minutes' : v > 14 ? 'Check ketones, review insulin plan and inform the prescriber' : v > 11 ? 'Record and inform; follow the sliding-scale/correction plan if prescribed' : 'Within target — record and continue the plan';
      const all = shuffle(mulberry(Math.round(v * 10)), ['Treat hypoglycaemia: 15–20 g fast-acting carbohydrate, recheck in 15 minutes', 'Check ketones, review insulin plan and inform the prescriber', 'Record and inform; follow the sliding-scale/correction plan if prescribed', 'Within target — record and continue the plan']);
      P.body.append(h('div.hint', `Result ${v.toFixed(1)} mmol/L (${Math.round(v * 18)} mg/dL). What next?`), h('div.col', all.map((t) => h('button.btn', { style: { justifyContent: 'flex-start' }, onclick: () => { const ok = t === ans; audio[ok ? 'correct' : 'wrong'](); P.close(); resolve({ quality: ok ? 1 : 0.4, notes: ok ? [] : [`Correct action: ${ans}.`] }); } }, t))));
    };
  });
}

/** GCS assessment from described responses. */
export function gcsGame() {
  return new Promise((resolve) => {
    const r = mulberry(Date.now() % 99991);
    const e = 1 + Math.floor(r() * 4), v = 1 + Math.floor(r() * 5), m = 1 + Math.floor(r() * 6);
    const E = ['No eye opening even to pressure', 'Opens eyes only to fingertip pressure', 'Opens eyes when you speak', 'Eyes open spontaneously'];
    const V = ['No sounds', 'Moans and groans only', 'Says random words', 'Talks in sentences but disoriented to time and place', 'Fully oriented — knows name, place and date'];
    const M = ['No movement to pressure', 'Arms extend and internally rotate to pressure', 'Arms flex abnormally (decorticate) to pressure', 'Pulls away from pressure (normal flexion)', 'Moves hand to the site of supraorbital pressure', 'Obeys "show me two fingers"'];
    const P = panel('Neurological assessment — GCS', 'Score each component from what you observe');
    const sel = { e: 0, v: 0, m: 0 };
    const mk = (label, arr, key) => h('div.col', h('b', label), h('div.chips', arr.map((t, i) => { const c = h('span.chip', { onclick: () => { sel[key] = i + 1; [...c.parentElement.children].forEach((x) => x.classList.remove('on')); c.classList.add('on'); } }, `${i + 1}`); return c; })));
    P.body.append(h('div.hint', `Observed: ${E[e - 1]}. ${V[v - 1]}. ${M[m - 1]}.`), h('div.row.wrap', { style: { gap: '18px' } }, mk('Eyes (1–4)', E, 'e'), mk('Verbal (1–5)', V, 'v'), mk('Motor (1–6)', M, 'm')),
      h('button.btn.primary', { style: { marginTop: '10px' }, onclick: () => { const ok = (sel.e === e) + (sel.v === v) + (sel.m === m); audio[ok === 3 ? 'correct' : 'wrong'](); P.close(); resolve({ quality: ok / 3, notes: ok === 3 ? [`GCS ${e + v + m}/15.`] : [`Correct: E${e} V${v} M${m} = ${e + v + m}/15.`] }); } }, 'Record GCS'));
  });
}

/** Step-ordering for any procedure. */
export function stepsGame(proc, count = 6) {
  return new Promise((resolve) => {
    const P = panel(proc.name, 'Put the key steps in the correct order (top = first)');
    const steps = proc.steps.length > count ? pickOrdered(proc.steps, count) : proc.steps.slice();
    let order = shuffle(mulberry(steps.length * 13 + steps[0].length), steps.map((_, i) => i)); if (order.every((v, i) => v === i)) order.reverse();
    const list = h('div.opts.order-list');
    const draw = (lock) => {
      list.innerHTML = '';
      order.forEach((oi, pos) => list.append(h(`div.opt${lock ? (oi === pos ? '.ok' : '.no') : ''}`, h('span.key', pos + 1), steps[oi], lock ? null : h('span.mv', h('button', { onclick: () => mv(pos, -1), disabled: pos === 0 }, '↑'), h('button', { onclick: () => mv(pos, 1), disabled: pos === order.length - 1 }, '↓')))));
    };
    const mv = (p, d) => { [order[p], order[p + d]] = [order[p + d], order[p]]; audio.click(); draw(); };
    draw();
    const btn = h('button.btn.primary', { onclick: () => { draw(true); const ok = order.filter((oi, i) => oi === i).length; audio[ok === order.length ? 'correct' : 'wrong'](); btn.remove(); P.body.append(h('button.btn.primary', { style: { marginTop: '8px' }, onclick: () => { P.close(); resolve({ quality: ok / order.length, notes: ok === order.length ? [] : ['Correct order: ' + steps.join(' → ')] }); } }, 'Continue')); } }, 'Perform steps');
    P.body.append(h('div', { style: { maxHeight: '46vh', overflow: 'auto' } }, list), btn);
  });
}
function pickOrdered(arr, n) { const idx = shuffle(mulberry(arr.length * 7), arr.map((_, i) => i)).slice(0, n).sort((a, b) => a - b); return idx.map((i) => arr[i]); }
