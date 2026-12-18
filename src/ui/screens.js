// Loading screen, main menu, character creation (live 3D preview) and the
// career pathway selection (Nurse Plus open; Doctors and others locked).
import { pointXY } from '../core/viewport.js';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { h, toast } from './dom.js';
import { Character, SKIN_TONES, HAIR_COLORS, SCRUB_COLORS } from '../world/character.js';
import { CAREERS } from '../core/careers.js';
import { NURSE_RANKS } from '../core/ranks.js';
import { audio } from '../core/audio.js';

const TIPS = [
  'Every rank sees every difficulty: Beginner, Intermediate, Advanced and Expert questions are interleaved from day one.',
  'Medication rounds hide deliberate errors — wrong patient, ten-fold doses, allergies, hold parameters. Catch them.',
  'Patients stay for a realistic number of days. If you get there faster, you’ll learn the normal timeline and why.',
  'Promotion needs shifts, safe discharges, procedures, hard questions AND a timed adaptive exam. No shortcuts.',
  'Read at home or in the City Medical Library to grow knowledge XP between shifts.',
  'The Nurse Plus pathway expects physician-level clinical reasoning: clerk, examine, decide what is most likely.',
  'Press Tab for your tablet: patients, practice modules, the clinical library and your career ladder.',
  'Every wrong answer goes into your Mistakes notebook with the reason. Answer it right twice in re-tests and it is learnt.',
  'Learning pearl: check the airway before breathing and circulation — without an open airway, nothing else works.',
  'Learning pearl: a rising respiratory rate is often the earliest sign of deterioration — count it for a full minute.',
  'Learning pearl: hypoglycaemia (glucose below 4 mmol/L) is treated first with fast-acting sugar, then a longer-acting carbohydrate, because the first wears off.',
  'Learning pearl: give oxygen to a target saturation (94–98%, or 88–92% if at risk of carbon dioxide retention) — too much can harm as well as too little.',
  'Learning pearl: potassium is never given as an undiluted IV push — a fast rise in potassium can stop the heart.',
  'Learning pearl: wash hands before and after every patient contact — hands are the commonest route of hospital infection.',
  'Learning pearl: in sepsis, cultures, antibiotics, fluids, lactate and urine output within the first hour save lives.',
  'Learning pearl: before any medicine, check right patient, drug, dose, route, time — and the allergy band.',
  'Learning pearl: a sudden new confusion in an older patient is delirium until proven otherwise — look for the cause.',
  'Learning pearl: pain is what the patient says it is — assess with a scale, treat, and reassess.',
  'Learning pearl: turn patients at risk at least every 2–4 hours — pressure over a bony point cuts off blood flow to the skin.',
  'Learning pearl: SBAR (Situation, Background, Assessment, Recommendation) makes escalation clear and fast.',
  'Learning pearl: after a fall, check for injury before moving the patient, and on anticoagulants think of a head bleed.',
  'Learning pearl: fluid balance — intake minus output — plus daily weight shows whether a patient is gaining or losing fluid.',
];

export function loadingScreen() {
  document.getElementById('boot')?.remove();
  const bar = h('i', { style: { width: '0%' } }); const label = h('div.small.mute', 'Preparing…'); const tip = h('div.loadtip', TIPS[Math.floor(Math.random() * TIPS.length)]);
  const el = h('div.screen.loading', h('div.logo', h('div.cross'), h('h1', 'Become A ', h('span', 'Consultant'))), h('div.loadbar', h('div.bar', { style: { height: '8px' } }, bar)), label, tip);
  document.getElementById('ui').append(el);
  let ti = setInterval(() => (tip.textContent = TIPS[Math.floor(Math.random() * TIPS.length)]), 5200);
  return { set(p, t) { bar.style.width = `${Math.round(p * 100)}%`; if (t) label.textContent = t; }, done() { clearInterval(ti); el.style.transition = 'opacity .6s'; el.style.opacity = '0'; setTimeout(() => el.remove(), 650); } };
}

export function mainMenu({ hasSave, bankTotal, stats = {}, career = null, onBank, onStats, onContinue, onNew, onSettings }) {
  return new Promise(() => {
    const fmt = (n) => (n >= 1000 ? `${(Math.floor(n / 100) * 100).toLocaleString()}+` : String(n));
    const pill = (n, label) => { const b = h('b', fmt(n)); return [h('div', b, label), b]; };
    const [qPill, qNum] = pill(bankTotal, 'practice questions');
    const [cPill, cNum] = pill(stats.cases || 0, 'unfolding case studies');
    if (!stats.cases) cPill.style.display = 'none';
    // the real numbers appear as soon as the question bank has finished building
    onBank?.((b) => { qNum.textContent = fmt(b.stats.total); const nc = b.stats.byType?.case || 0; if (nc) { cNum.textContent = fmt(nc); cPill.style.display = ''; } });
    // distinct conditions, the scenarios they make and the plans to master: counted again
    // once the full condition pool has loaded in the background
    // until then show a placeholder, never the small core-only counts
    const [condPill, condNum] = pill(stats.conditions || 0, 'distinct conditions');
    const [scnPill, scnNum] = pill(stats.scenarios || 0, 'ward scenarios');
    const [planPill, planNum] = pill(stats.plans || 0, 'care plans to master');
    if (!stats.poolReady) for (const b of [condNum, scnNum, planNum]) b.textContent = '…';
    onStats?.((s) => { condNum.textContent = fmt(s.conditions); scnNum.textContent = fmt(s.scenarios); planNum.textContent = fmt(s.plans); });
    const el = h('div.screen.dim', h('div.menu',
      h('div.hero', h('div.logo', h('div.cross'), h('h1', 'Become A ', h('span', 'Consultant'))),
        h('p', 'A 3D clinical career simulator. Start as a BNSc graduate on the Nurse Plus pathway and climb a unified international ladder to Nurse Consultant — by clerking real cases, catching medication errors, performing procedures and mastering an exam-grade question bank.'),
        h('div.pill-stats', qPill, cPill, condPill, scnPill, planPill, h('div', h('b', (stats.drugs ?? 0).toLocaleString()), `medicines (${(stats.preps ?? 0).toLocaleString()} preparations)`), h('div', h('b', stats.values ?? '—'), 'values & authorities to memorise'), h('div', h('b', stats.procedures ?? '—'), 'procedures'), h('div', h('b', NURSE_RANKS.length), 'unified ranks'), h('div', h('b', '4'), 'difficulty tiers, interleaved')),
        career ? h('div.career-card', h('div', h('b', career.name), h('span.mute', ` · ${career.rank} · day ${career.day}`)),
          h('div.pill-stats.mini', ...career.rows.map(([k, v]) => h('div', h('b', v), k)))) : null,
        h('p.small', { style: { marginTop: '16px', color: 'var(--dim)' } }, 'For education and exam preparation. Not a substitute for clinical training, local protocols or current product information.')),
      h('div.panel', { style: { padding: '22px' } }, h('div.stack',
        hasSave ? h('button.btn.primary', { onclick: () => { audio.click(); el.remove(); onContinue(); } }, 'Continue career', h('span', '▶')) : null,
        h('button.btn', { onclick: async () => { audio.click(); if (hasSave && !confirm('Start a new career? Your current save will be replaced.')) return; el.remove(); onNew(); } }, 'New career', h('span', '＋')),
        h('button.btn', { onclick: () => onSettings() }, 'Settings', h('span', '⚙')),
        h('div.small.mute', { style: { marginTop: '10px', lineHeight: 1.6 } }, h('b', 'Controls: '), 'WASD move · Shift run · Mouse look (click to capture) · Wheel zoom · E interact · Tab tablet · P patients · Q practice · Esc close'),
      ))));
    document.getElementById('ui').append(el);
  });
}

export function pathwayScreen() {
  return new Promise((resolve) => {
    const grid = h('div.grid');
    for (const c of CAREERS) {
      const card = h(`div.path${c.open ? '.open' : '.locked'}`, h('div.ic', c.icon), h('h3', c.name), h('div.small', { style: { color: c.color, fontWeight: 700 } }, c.tagline), h('p.small.mute', { style: { margin: 0, lineHeight: 1.5 } }, c.desc),
        c.lockMsg ? h('div.small', { style: { fontWeight: 700 } }, '🔒 Unavailable') : c.ranks.length ? h('div.small.mute', `${c.ranks.length} ranks${c.open ? '' : ' (prepared)'}`) : null);
      card.onclick = () => { if (!c.open) { audio.wrong(); toast(c.lockMsg || `${c.name} unlocks soon. Nurse Plus is open now.`, 'warn'); return; } audio.click(); el.remove(); resolve(c.id); };
      grid.append(card);
    }
    const ladder = h('div.ladder', NURSE_RANKS.map((r, i) => h('div', h('b', i), r.title)));
    const el = h('div.screen.dim', h('div.panel.paths', h('h2', 'Choose your pathway'), h('p.mute', 'Nurse Plus (full medical-doctor depth, every exam covered) is open now. It climbs a demanding ladder to Nurse Consultant: promotion is earned, never given. Nurse Lite is closed. Other career fields unlock soon.'), grid,
      h('h3', { style: { marginTop: '22px' } }, 'The unified nursing ladder'), h('p.small.mute', 'Merged from Nigerian, US, Canadian, UK and Australian nursing structures. Entry: BNSc graduate.'), ladder));
    document.getElementById('ui').append(el);
  });
}

export function createCharacter() {
  return new Promise((resolve) => {
    const st = { name: '', female: true, skin: 2, hair: 0, hairStyle: 'bun', scrubs: 'teal', height: 1, bulk: 1, country: 'Nigeria' };
    // 3D preview
    const prev = h('div.preview'); const r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); r.setPixelRatio(Math.min(2, devicePixelRatio)); r.toneMapping = THREE.ACESFilmicToneMapping; r.outputColorSpace = THREE.SRGBColorSpace;
    const scene = new THREE.Scene(); const pm = new THREE.PMREMGenerator(r); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50); cam.position.set(0, 1.25, 4.4); cam.lookAt(0, 0.95, 0);
    const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(2, 4, 3); scene.add(key); scene.add(new THREE.HemisphereLight(0xbfdfff, 0x203040, 0.6));
    const floor = new THREE.Mesh(new THREE.CircleGeometry(1.2, 48), new THREE.MeshStandardMaterial({ color: 0x1b2a33, roughness: 0.6, metalness: 0.2 })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
    let ch = null; let raf = 0; let rot = 0.4; let drag = null;
    const rebuild = () => {
      if (ch) scene.remove(ch.root);
      ch = new Character({ female: st.female, skin: SKIN_TONES[st.skin], hair: HAIR_COLORS[st.hair], hairStyle: st.hairStyle, outfit: 'scrubs', outfitColor: SCRUB_COLORS[st.scrubs], height: st.height, bulk: st.bulk, stethoscope: true, badge: true });
      ch.setPose('idle'); scene.add(ch.root);
    };
    const loop = (t) => { const w = prev.clientWidth, hh = prev.clientHeight; if (r.domElement.width !== Math.floor(w * r.getPixelRatio())) { r.setSize(w, hh, false); cam.aspect = w / hh; cam.updateProjectionMatrix(); } if (ch) { ch.root.rotation.y = rot; ch.update(1 / 60, 0); } if (!drag) rot += 0.003; r.render(scene, cam); raf = requestAnimationFrame(loop); };
    r.domElement.style.cssText = 'width:100%;height:100%;display:block;cursor:grab';
    r.domElement.addEventListener('pointerdown', (e) => (drag = pointXY(e).x)); addEventListener('pointerup', () => (drag = null)); addEventListener('pointermove', (e) => { if (drag != null) { const x = pointXY(e).x; rot += (x - drag) * 0.01; drag = x; } });
    prev.append(r.domElement, h('div', { style: { position: 'absolute', left: '20px', bottom: '16px', color: 'var(--mute)', fontSize: '12px' } }, 'Drag to rotate'));
    // form
    const chips = (opts, key, cb) => { const box = h('div.chips'); opts.forEach(([v, label]) => { const c = h(`span.chip${st[key] === v ? '.on' : ''}`, { onclick: () => { st[key] = v; [...box.children].forEach((x) => x.classList.remove('on')); c.classList.add('on'); cb?.(); rebuild(); } }, label); box.append(c); }); return box; };
    const sw = (arr, key) => { const box = h('div.swatches'); arr.forEach((col, i) => { const s = h(`div.swatch${st[key] === i ? '.on' : ''}`, { style: { background: '#' + col.toString(16).padStart(6, '0') }, onclick: () => { st[key] = i; [...box.children].forEach((x) => x.classList.remove('on')); s.classList.add('on'); rebuild(); } }); box.append(s); }); return box; };
    const scrubBox = h('div.swatches'); Object.entries(SCRUB_COLORS).forEach(([k, col]) => { const s = h(`div.swatch${st.scrubs === k ? '.on' : ''}`, { title: k, style: { background: '#' + col.toString(16).padStart(6, '0') }, onclick: () => { st.scrubs = k; [...scrubBox.children].forEach((x) => x.classList.remove('on')); s.classList.add('on'); rebuild(); } }); scrubBox.append(s); });
    const name = h('input.input', { placeholder: 'e.g. Ada Okoro', maxlength: 28 });
    const slider = (key, min, max) => { const s = h('input', { type: 'range', min, max, step: 0.01, value: st[key], style: { width: '100%' } }); s.oninput = () => { st[key] = +s.value; rebuild(); }; return s; };
    const form = h('div.form', h('h2', 'Create your nurse'), h('p.small.mute', { style: { margin: 0 } }, 'You begin as a BNSc graduate — Intern Nurse.'),
      h('label', 'Name'), name,
      h('label', 'Body'), chips([[true, 'Female'], [false, 'Male']], 'female', () => { st.hairStyle = st.female ? 'bun' : 'short'; }),
      h('label', 'Skin tone'), sw(SKIN_TONES, 'skin'),
      h('label', 'Hair style'), chips([['bun', 'Bun'], ['long', 'Long'], ['braids', 'Braids'], ['afro', 'Afro'], ['wrap', 'Head wrap'], ['short', 'Short'], ['buzz', 'Buzz'], ['bald', 'Bald']], 'hairStyle'),
      h('label', 'Hair colour'), sw(HAIR_COLORS, 'hair'),
      h('label', 'Scrubs'), scrubBox,
      h('label', 'Height'), slider('height', 0.92, 1.08), h('label', 'Build'), slider('bulk', 0.9, 1.15),
      h('label', 'Home country (shows equivalent real-world grades)'), chips([['Nigeria', 'Nigeria'], ['USA', 'USA'], ['Canada', 'Canada'], ['UK/Australia', 'UK / Australia'], ['Other', 'Other']], 'country'),
      h('button.btn.primary.big', { style: { marginTop: '8px' }, onclick: () => { st.name = name.value.trim() || (st.female ? 'Nurse Ada' : 'Nurse Tobi'); cancelAnimationFrame(raf); r.dispose(); el.remove(); audio.levelUp(); resolve({ ...st, skinHex: SKIN_TONES[st.skin], hairHex: HAIR_COLORS[st.hair] }); } }, 'Start as Intern Nurse →'));
    const el = h('div.screen.dim', h('div.panel.create', form, prev));
    document.getElementById('ui').append(el);
    rebuild(); raf = requestAnimationFrame(loop);
    setTimeout(() => name.focus(), 100);
  });
}
