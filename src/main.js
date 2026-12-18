// Become A Consultant — game bootstrap and controller.
import { guard } from './core/guard.js';
import './core/viewport.js';
import { fullscreenTip } from './core/fullscreen.js';
import * as THREE from 'three';
import { World } from './world/world.js';
import { startUpdater, justUpdated } from './core/updater.js';
import { autoQuality, describeNetwork, onNetworkChange } from './core/netquality.js';
import { Guide } from './world/guide.js';
import { setTexScale, preloadTextureCache, saveTextureCache } from './world/textures.js';
import { audio } from './core/audio.js';
import { store, fmtClock, clockRate } from './core/state.js';
import { asItems as nbItems, dueFirst as nbDue, noteRight as nbRight, since as nbSince, nowAt } from './core/notebook.js';

import { NURSE_RANKS, rankProgress } from './core/ranks.js';
import { h, modal, toast, fade, overlays, onOverlayChange, confirmBox } from './ui/dom.js';
import { loadingScreen, mainMenu, pathwayScreen, createCharacter } from './ui/screens.js';
import { HUD } from './ui/hud.js';
import { openTablet } from './ui/tablet.js';
import { runQuiz } from './ui/quiz.js';
import { renderDaily, conditionOfDay } from './ui/daily.js';
import { applyAccess } from './ui/access.js';
import { bankWait, watchNetwork } from './ui/netwait.js';
import { findPath } from './sim/autowalk.js';
import { initAsk } from './ui/ask.js';
import { runMemo, memoSummary } from './ui/memo.js';
import { runDrugTest, drugSummary } from './ui/drugtest.js';
import { practiceRooms, pickStations, runStations, stationState } from './ui/stations.js';

/** A short, unskippable notice before mandatory stations. */
function alertStations(title, text) {
  return new Promise((resolve) => {
    const m = modal({ title, icon: '🧪', cls: 'narrow', closable: false });
    m.body.append(h('p', { style: { lineHeight: 1.6 } }, text));
    m.foot.append(h('button.btn.primary', { onclick: () => { m.close(); resolve(); } }, 'Start the stations'));
  });
}
import { VALUES } from './data/values.js';
import { scenarioCount } from './sim/scenarios.js';
import { loadLite, liteReady, onLite, POOL, conditionCount } from './sim/pool.js';
import { GENERIC_COUNT, PREPARATION_COUNT } from './data/formulary/index.js';
import { didYouKnow, didYouKnowFor, fromAnswer as masteryFromAnswer, summary as masterySummary, allPlans } from './sim/mastery.js';
import { getBank, selectItems, MODULES, DIFF, setScope, setDiffMix, inScope, PATHWAY_SCOPE, buildBankInBackground, bankTotalHint, bankCasesHint, onBankReady } from './data/questions/bank.js';
import { CaseManager, condById } from './sim/cases.js';
import { Encounters } from './sim/encounter.js';
import { PROCEDURES } from './data/procedures.js';
import * as MG from './sim/minigames.js';
import { DRUGS } from './data/drugs.js';
import { mulberry, shuffle, pick } from './data/questions/common.js';

guard();
// hold any word in the game's text to look it up (definition, pictures)
initAsk();


const params = new URLSearchParams(location.search);
const _mv = new THREE.Vector3();
const CULL_FAR = { low: 30, medium: 40, high: 50, ultra: 60 };
const isMobile = matchMedia('(pointer: coarse)').matches;

// Short nutrition facts, each with its reason, shown after a meal.
const NUTRITION = [
  'Wounds need protein, vitamin C and zinc to heal — screen every admission for malnutrition with a validated tool, because poor nutrition delays healing.',
  'Refeeding syndrome: in a malnourished patient, feed slowly and check phosphate, potassium and magnesium — insulin drives them into cells and blood levels can fall dangerously.',
  'Keep vitamin K-rich greens steady while taking warfarin — a sudden change alters the INR.',
  'Grapefruit juice blocks a liver enzyme (CYP3A4), raising blood levels of some statins and calcium-channel blockers.',
  'Iron tablets are absorbed better with vitamin C and worse with tea, milk or antacids — take them apart.',
  'In kidney failure, limit potassium-rich foods (bananas, potatoes, dried fruit): the kidneys cannot excrete the extra potassium.',
  'In heart failure, a low-salt diet helps: salt holds water, which worsens oedema and breathlessness.',
  'Coeliac disease needs a strict gluten-free diet — even small amounts damage the gut lining.',
  'Slow-release carbohydrates with fibre and protein avoid sharp glucose spikes in diabetes.',
  'Thickened fluids for dysphagia follow the speech and language therapist’s level — the wrong texture risks aspiration.',
  'Stay hydrated on shift: even mild dehydration slows thinking and raises the risk of errors.',
  'Folic acid before conception and in early pregnancy lowers the risk of neural tube defects.',
];

class Game {
  constructor() { this.store = store; this.waypoint = null; this.timeAcc = 0; this.sessionN = 0; }

  async boot() {
    const L = loadingScreen();
    const saved = store.load();
    const quality = params.get('q') || saved?.settings.quality || autoQuality();
    setTexScale(quality === 'low' || isMobile ? 0.5 : 1);
    L.set(0.03, 'Loading saved scenery…');
    await preloadTextureCache();
    this.world = new World(document.getElementById('game'), { quality, audio });
    this.world.engine.background = () => overlays.covering && !this.menuCam;
    window.__game = this; this.bank = getBank; this.values = VALUES; this.findPath = findPath;
    if (/[?&]debug=1/.test(location.search)) window.__THREE = THREE;
    await this.world.build((p, t) => L.set(p * 0.9, t));
    L.set(1, 'Ready');
    this.player = this.world.createPlayer(saved?.profile || { female: true, skin: 2, hairStyle: 'bun', scrubs: 'teal' });
    this.player.enabled = false;
    // menu backdrop: slow orbit of the hospital at golden hour
    this.world.engine.setTimeOfDay(17.6, false);
    this.menuCam = true;
    this.engineLoop();
    this.world.engine.start();
    window.__ready = true;
    L.done();
    // fresher versions download in the background and install at a safe moment
    startUpdater({
      save: () => this.autosave(),
      canInstall: () => !overlays.open && !this.enc?.active,
      notify: (msg) => toast(`⬇️ ${msg}`, 'info', 6000),
    });
    if (justUpdated()) setTimeout(() => toast('✅ Updated to the latest version. Your progress is saved.', 'good', 5000), 1200);
    // the question bank finishes building in the background while the menu shows,
    // then newly painted scenery is saved so the next load is quicker
    buildBankInBackground();
    loadLite(); // the thousands of ward conditions arrive while the menu shows
    watchNetwork();
    setTimeout(() => { this.texSave = saveTextureCache(); }, 4000);
    if (params.get('autostart') === '1') return this.quickStart();
    mainMenu({ hasSave: !!saved, bankTotal: bankTotalHint(), stats: this.menuStats(), onStats: (fn) => onLite(() => { this._scn = null; fn(this.menuStats()); }), career: saved ? this.careerSnapshot(saved) : null, onBank: onBankReady, onContinue: () => this.startGame(false), onNew: () => this.newCareer(), onSettings: () => this.settingsQuick() });
    addEventListener('pointerdown', () => audio.init(), { once: true });
    // full screen + landscape is handled by core/fullscreen.js on the first tap
    const tip = fullscreenTip(); if (tip) setTimeout(() => toast(`📱 ${tip}`, 'info', 9000), 1500);
    // keep the game files on the device so the next visit starts quickly, even on a weak network
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost') && !params.get('nosw')) {
      const reg = () => setTimeout(() => navigator.serviceWorker.register('./sw.js').catch(() => {}), 3000);
      if (document.readyState === 'complete') reg(); else addEventListener('load', reg, { once: true });
    }
  }

  /** What the game holds, counted from the data itself (never out of date). */
  menuStats() {
    return { cases: bankCasesHint(), plans: allPlans().length, drugs: GENERIC_COUNT, preps: PREPARATION_COUNT, scenarios: (this._scn ??= scenarioCount(POOL)), conditions: conditionCount(), poolReady: liteReady(), values: VALUES.length, procedures: Object.keys(PROCEDURES).length };
  }
  /** Your own career at a glance, from the save. */
  careerSnapshot(S) {
    const st = S.stats || {}; const ms = masterySummary(S); const R = NURSE_RANKS[S.rank] || NURSE_RANKS[0];
    return { name: S.profile?.name || 'Nurse', rank: R.short || R.title, day: S.day,
      rows: [['questions answered', (st.answered || 0).toLocaleString()], ['accuracy', st.answered ? `${Math.round((st.correct / st.answered) * 100)}%` : '—'], ['patients home', st.discharged || 0], ['errors caught', st.errorsCaught || 0], ['plans mastered', `${ms.mastered}/${ms.total}`], ['values mastered', `${memoSummary(S).mastered}/${VALUES.length}`], ['medicines mastered', `${drugSummary(S).mastered}/${drugSummary(S).total}`], ['shifts', st.shifts || 0]] };
  }
  settingsQuick() { const m = modal({ title: 'Settings', cls: 'narrow' }); const q = h('div.chips', ['low', 'medium', 'high', 'ultra'].map((k) => h('span.chip' + (this.world.engine.qualityName === k ? '.on' : ''), { onclick: (e) => { [...q.children].forEach((x) => x.classList.remove('on')); e.target.classList.add('on'); this.world.engine.setQuality(k); } }, k))); m.body.append(h('b', 'Graphics quality'), h('div', { style: { height: '8px' } }), q); }

  async newCareer() {
    const career = await pathwayScreen();
    const look = await createCharacter();
    store.create({ name: look.name, female: look.female, skin: look.skin, hair: look.hair, hairStyle: look.hairStyle, scrubs: look.scrubs, height: look.height, bulk: look.bulk, country: look.country, career });
    // rebuild player with the chosen look
    this.world.scene.remove(this.player.char.root);
    this.player = this.world.createPlayer(store.state.profile);
    this.startGame(true);
  }
  async quickStart() { // test hook: ?autostart=1
    if (!store.load()) store.create({ name: 'Test Nurse', female: true, skin: 2, hair: 0, hairStyle: 'bun', scrubs: 'teal', height: 1, bulk: 1, country: 'Nigeria', career: 'nurse' });
    this.world.scene.remove(this.player.char.root); this.player = this.world.createPlayer(store.state.profile);
    this.startGame(false);
  }

  startGame(fresh) {
    // the ward needs the whole condition pool (saved patients may have any of them)
    if (!liteReady()) {
      toast('⏳ Loading the ward’s conditions…', 'info', 5000);
      loadLite().then(() => this.startGame(fresh));
      return;
    }
    const S = store.state;
    setScope(S.career); setDiffMix(S.settings.diffMix || 'random');
    audio.init(); audio.setVolume(S.settings.volume);
    this.player.sensitivity = S.settings.sensitivity;
    applyAccess(S.settings);
    if (S.settings.quality && S.settings.quality !== this.world.engine.qualityName) this.world.engine.setQuality(S.settings.quality);
    // Auto quality follows the network: when the connection changes and the
    // player has not chosen a quality, switch to the matching level
    if (!this._netWatch) {
      this._netWatch = true;
      onNetworkChange(() => {
        if (store.state?.settings.quality || params.get('q')) return;
        const q = autoQuality(); const E = this.world.engine;
        if (q !== E.qualityName) { E.setQuality(q); toast(`Graphics set to ${q[0].toUpperCase() + q.slice(1)} for your connection (${describeNetwork()}).`, 'info', 4000); }
      });
    }
    if (!S.settings.quality && !params.get('q')) { const q = autoQuality(); if (q !== this.world.engine.qualityName) this.world.engine.setQuality(q); }
    this.cases = new CaseManager(store, this.world);
    this.enc = new Encounters(this);
    this.hud = new HUD(this);
    if (this.player) this.player.onJoy = (o, j) => this.hud.drawJoy(o, j);
    // if the stick or the movement keys are used while walking is paused, say why
    this.player.onBlocked = () => {
      if (!this.started || this.menuCam) return;
      if (this.travel) { const n = performance.now(); if (n - (this._travT || 0) > 4000) { this._travT = n; toast('🚶 Walking there automatically — sit back, you will arrive shortly.', 'info', 2500); } return; }
      const now = performance.now(); if (now - (this._blockT || 0) < 3500) return; this._blockT = now;
      const why = this.enc.active ? 'you are at the bedside — finish the steps in the care panel, and you can walk again as soon as it closes'
        : this._procBusy ? 'a procedure is being carried out — it finishes in a moment'
        : overlays.open ? 'a window is open — close it (✕, Esc or the button at the bottom) to walk again'
        : null;
      if (why) toast(`🕹️ Movement paused: ${why}.`, 'info', 4000);
    };
    this.menuCam = false; this.player.enabled = true;
    this.cases.placeAll();
    // spawn
    const A = this.world.apartment;
    const pos = params.get('x') ? { x: +params.get('x'), y: +(params.get('y') ?? 0.12), z: +params.get('z'), yaw: +(params.get('yaw') ?? 0) } : S.pos;
    if (pos && !fresh) this.player.teleport(new THREE.Vector3(pos.x, pos.y, pos.z), pos.yaw);
    else this.player.teleport(A.spots.home.clone(), Math.PI);
    if (params.get('t')) S.minutes = +params.get('t') * 60;
    this.bindKeys();
    store.on((type, data) => this.onEvent(type, data));
    onOverlayChange((n) => { this.player.enabled = n === 0 && !this.enc.active && !this._procBusy && !this.travel; if (n) this.hud.setPrompt(null); });
    setInterval(() => this.autosave(), 45000);
    addEventListener('visibilitychange', () => document.hidden && this.autosave());
    addEventListener('beforeunload', () => this.autosave());
    this.started = true;
    // Compulsory every entry: study a set of values with their authorities, then pass the test
    runMemo(store, () => runDrugTest(store, () => this.enterWard(fresh), { title: fresh ? 'Before your first shift — medicines to know' : 'Medicines to know before you start' }), { title: fresh ? 'Before your first shift — values to memorise' : 'Values to memorise before you start' });
  }

  enterWard(fresh) {
    const S = store.state;
    if (!fresh) this.resumeWard();
    if (fresh) this.intro();
    else toast(store.restored ? `Your progress was restored from a backup, ${S.profile.name}. Day ${S.day}, ${fmtClock(S.minutes)}.` : `Welcome back, ${S.profile.name}. Day ${S.day}, ${fmtClock(S.minutes)}.`, 'good', 6000);
    this.armSessionStation();
  }

  /** Coming back: a care episode you had started must be finished if you
   *  return the same day; otherwise a colleague finishes it. Everyone else is
   *  handed over and a fresh, random allocation is made. */
  resumeWard() {
    const S = store.state; const A = S.attending; delete S.attending;
    const p = A && this.cases.active.find((x) => x.pid === A.pid);
    const sameDay = A && A.day === S.day && A.date === new Date().toDateString();
    let keep = null;
    if (p && sameDay) { keep = p; S.pending = { pid: p.pid, task: A.task, extra: A.extra }; }
    else if (p) { const who = this.cases.coverTask(p, A.task); toast(`🤝 ${who} finished ${p.name}'s ${A.task === 'admit' ? 'admission' : A.task === 'meds' ? 'medicine round' : A.task === 'proc' ? 'procedure' : A.task} while you were away.`, 'info', 7000); }
    const { admitted } = this.cases.reallocate(keep?.pid, S.onShift);
    if (S.onShift && admitted.length) toast(`🔀 New allocation: ${admitted.length} patient(s) — ${[...new Set(admitted.map((x) => this.cases.slot(x.slotId)?.unit))].join(', ')}.`, 'info', 6000);
    if (keep) setTimeout(() => this.finishFirst(), 900);
    store.save();
  }
  /** You must finish the care you started before anything else. */
  finishFirst() {
    const S = store.state; const pend = S.pending; const p = pend && this.cases.active.find((x) => x.pid === pend.pid);
    if (!p) { delete S.pending; return; }
    const slot = this.cases.slot(p.slotId);
    const m = modal({ title: 'Finish what you started', icon: '🩺', cls: 'narrow', closable: false });
    m.body.append(h('p', { style: { lineHeight: 1.6 } }, `You were caring for `, h('b', p.name), ` (${slot?.label}) when you left. The same day is still running, so this care is yours to finish before anything else.`));
    m.foot.append(h('button.btn.primary', { onclick: () => { m.close(); if (!S.onShift) { S.onShift = true; S.shiftStart = S.minutes; S.shiftDay = S.day; S.shiftTasks = 0; this.shiftSnap(); } this.travelTo(p); } }, '🚶 Go to the bedside'));
  }

  intro() {
    const S = store.state;
    const m = modal({ title: 'Welcome, Intern Nurse', icon: '🎓', cls: 'narrow' });
    m.body.append(h('p', { style: { lineHeight: 1.65 } }, `Congratulations, ${S.profile.name}. You have just completed your BNSc and begin your internship at `, h('b', 'Unity Teaching Hospital'), ' today.'),
      h('p', { style: { lineHeight: 1.65 } }, 'You live in Apartment 3B, Harmony Court. The hospital is directly across Unity Avenue. Each day: clock in at the Staff Locker, care for your allocated patients, catch medication errors, perform procedures and keep learning. Promotion takes real time and effort — there are no shortcuts.'),
      h('div.card', { style: { fontSize: '13px', lineHeight: 1.7 } }, h('b', 'Controls'), h('div', 'WASD move · Shift run · Click to capture mouse · Wheel zoom · E interact · Tab tablet · P patients · Q practice · Esc close')));
    m.foot.append(h('button.btn.primary', { onclick: () => m.close() }, 'Let’s go'));
  }

  // ------------------------------------------------------------------ input
  bindKeys() {
    addEventListener('keydown', (e) => {
      if (!this.started || e.repeat) return;
      if (e.target.tagName === 'INPUT') return;
      if (e.code === 'Tab') { e.preventDefault(); if (!overlays.open) this.openTablet(); return; }
      if (overlays.open || this.enc.active) return;
      if (e.code === 'KeyE') this.interact();
      if (e.code === 'KeyP') this.openTablet('patients');
      if (e.code === 'KeyQ') this.openTablet('practice');
      if (e.code === 'KeyM') this.openMapHelp();
    });
  }
  openTablet(tab) { if (overlays.open) return; document.exitPointerLock?.(); openTablet(this, tab); }
  openMapHelp() {
    const m = modal({ title: 'City & hospital guide', icon: '🗺️', cls: 'narrow' });
    m.body.append(h('div.kv', ...[['Harmony Court (home)', 'South side of Unity Avenue — Apartment 3B on the 3rd floor (lobby elevator).'], ['Unity Teaching Hospital', 'North side of Unity Avenue. Main entrance faces the avenue.'], ['Ground floor', 'Lobby & reception · Staff room & lockers (west) · Elevators · Emergency Dept (east) · Med–Surg Ward (west, rear) · Nurses’ station & medication room (centre) · ICU · Skills Lab & Exam Hall (east, rear)'], ['Floor 2', 'Labour & Delivery · Midwives’ station · Paediatrics'], ['City Medical Library', 'Across Harmony Street, south side — reading room'], ['Pharmacy', 'Behind the hospital, near Harmony Street']].flatMap(([k, v]) => [h('dt', k), h('dd', v)])));
  }

  // ------------------------------------------------------------ interaction
  nearest() {
    const p = this.player.position; let best = null; let bd = 1e9;
    for (const it of this.world.reg.interactables) {
      if (!it.enabled || !it.id) continue;
      if (Math.abs(p.y - (it.floorY ?? it.pos.y)) > 1.6) continue;
      const d = Math.hypot(p.x - it.pos.x, p.z - it.pos.z);
      if (d < it.r && d < bd) { bd = d; best = { kind: 'it', it, label: it.label }; }
    }
    if (this.cases) for (const s of this.cases.slots) {
      if (!s.patient) continue; if (Math.abs(p.y - s.y) > 1.6) continue;
      const d = Math.hypot(p.x - s.nursePos.x, p.z - s.nursePos.z);
      if (d < 1.7 && d < bd + 0.3) {
        const pt = this.cases.active.find((x) => x.slotId === s.id);
        if (pt) { const t = this.cases.tasks(pt)[0]; bd = d; best = { kind: 'bed', slot: s, p: pt, label: `${pt.name} — ${t ? t.label.split(':')[0] : 'review chart'}` }; }
      }
    }
    for (const [door, label, id] of [[this.world.city.libraryDoor, 'City Medical Library — reading room (Home Reading, bonus XP)', 'citylib'], [this.world.city.pharmacyDoor, 'Community Pharmacy — counselling & pharmacology drills', 'pharmacy']]) {
      if (!door) continue; const d = Math.hypot(p.x - door.x, p.z - door.z); if (d < 2.2 && d < bd) { bd = d; best = { kind: 'it', it: { id }, label }; }
    }
    return best;
  }
  interact() {
    if (this.travel) return; // nothing to steer while walking there automatically
    const n = this.nearest(); if (!n) return;
    audio.click();
    if (n.kind === 'bed') return this.attend(n.p);
    const it = n.it;
    if (it.doors) { const open = !it.doors[0].open; it.doors.forEach((d) => d.toggle(open)); audio.door(); return; }
    const S = store.state;
    switch (it.id) {
      case 'locker': return this.shiftToggle();
      case 'elevator': return this.elevatorMenu();
      case 'aptElevator': return this.ride(this.world.apartment.spots.floorElevator, 0, 'Floor 3');
      case 'aptElevator3': return this.ride(this.world.apartment.spots.lobbyElevator, Math.PI, 'Lobby');
      case 'station': case 'station2': return this.workstation(it.id === 'station2');
      case 'board': return this.openTablet('patients');
      case 'medroom': return this.pickModule(['pharm', 'calc'], 'Automated Dispensing Cabinet');
      case 'mdt': return this.mdtTalk(it.mdt);
      case 'exam': return this.examHall();
      case 'skills': return this.skillsLab();
      case 'reception': return this.reception();
      case 'triage': return this.caseRoulette();
      case 'study': return this.runModule('home', { bonus: 1.25, label: 'Study desk' });
      case 'citylib': return this.runModule('home', { bonus: 1.4, label: 'City Medical Library' });
      case 'pharmacy': return this.runModule('pharm', { bonus: 1.1 });
      case 'library': return this.openTablet('library');
      case 'sleep': return this.sleep();
      case 'eat': return this.eat();
      case 'tv': return this.documentary();
      default: toast(n.label);
    }
    void S;
  }
  async ride(spot, yaw, label) {
    audio.elevator();
    await fade(() => { this.player.teleport(spot.clone(), yaw); store.advance(1); });
    toast(`🛗 ${label}`);
  }
  elevatorMenu() {
    const H = this.world.hospital; const S = store.state;
    const m = modal({ title: 'Elevator', icon: '🛗', cls: 'narrow' });
    const floors = [['Ground — Lobby, ER, Ward, ICU, Skills Lab', H.spots.elevatorG, true], ['Floor 2 — Labour & Delivery, Paediatrics', H.spots.elevator2, true], ['Floor 3 — Operating Theatres', null, false, 'Opens at Senior Nursing Officer'], ['Floor 4 — Nursing Administration', null, false, 'Opens at Director ranks'], ['Roof — Helipad', null, false, 'Restricted']];
    m.body.append(h('div.elev', floors.map(([l, spot, open, why]) => h('button.btn', { disabled: !open, onclick: () => { m.close(); this.ride(spot, Math.PI, l.split(' —')[0]); } }, l, h('span.small.mute', open ? (Math.abs(this.player.position.y - spot.y) < 1 ? 'You are here' : '') : `🔒 ${why}`)))));
    void S;
  }

  // ------------------------------------------------------------------ skills stations
  /** Two random clinical skills stations before the first clock-in of each day. */
  async dailyStations() {
    if (this.stationBusy) return; this.stationBusy = true;
    const S = store.state;
    try {
      await alertStations('Before today’s duty', 'Every day starts with two random clinical skills stations: real procedures, step by step, with the rationale for each step. Pass or fail, you then clock in, and you can practise more any time in the Skills Lab.');
      const list = await pickStations(S, 2);
      const res = await runStations(store, list, { title: 'Pre-duty skills station', mandatory: true });
      stationState(S).day = S.day; store.save();
      toast(`🧪 Pre-duty stations done: ${res.filter((r) => r.pass).length} of ${res.length} passed.`, res.every((r) => r.pass) ? 'good' : 'info', 5000);
    } finally { this.stationBusy = false; }
    this.shiftToggle();
  }
  /** Seven minutes into every session, one skills station appears. */
  armSessionStation() {
    clearTimeout(this.sessionStationT);
    const due = async () => {
      if (document.hidden || overlays.open || this.enc?.active || this.stationBusy) { this.sessionStationT = setTimeout(due, 20000); return; }
      this.stationBusy = true;
      try { const list = await pickStations(store.state, 1); await runStations(store, list, { title: 'Skills check', mandatory: true }); store.save(); }
      finally { this.stationBusy = false; }
    };
    this.sessionStationT = setTimeout(due, 7 * 60 * 1000);
  }

  // ------------------------------------------------------------------ shifts
  shiftToggle() {
    const S = store.state; const hr = S.minutes / 60;
    if (!S.onShift) {
      if (hr < 6 || hr > 21) return toast('Shifts run between 06:00 and 21:00. Go home and rest.', 'warn');
      if (S.energy < 15) return toast('You are exhausted. Eat and sleep before your next shift.', 'warn');
      if (stationState(S).day !== S.day) return this.dailyStations();
      S.onShift = true; S.shiftStart = S.minutes; S.shiftDay = S.day; S.shiftTasks = 0; this.shiftSnap();
      audio.notify();
      const adm = this.cases.reallocate(S.pending?.pid).admitted;
      toast(`🕘 Clocked in at ${fmtClock(S.minutes)}. ${this.cases.active.length} patient(s) allocated${adm.length ? ` — ${adm.filter((x) => !x.handover).length} new admission(s), ${adm.filter((x) => x.handover).length} handed over from the last shift` : ''}.`, 'good', 5000);
      if (S.flags.firstShift) { S.flags.firstShift = false; this.firstShiftBrief(); }
    } else {
      const dur = (S.day - S.shiftDay) * 1440 + S.minutes - S.shiftStart;
      const counts = dur >= 240 && S.shiftTasks >= 3;
      const msg = counts ? `Shift complete (${Math.floor(dur / 60)} h, ${S.shiftTasks} care episodes). +120 XP` : `Clocking out early: a shift counts after 4 hours and at least 3 care episodes (you: ${Math.floor(dur / 60)} h, ${S.shiftTasks}).`;
      confirmBox('Clock out?', msg, 'Clock out').then((ok) => {
        if (!ok) return;
        S.onShift = false;
        if (counts) { S.stats.shifts++; if (S.lastWorkedDay !== S.day) { S.stats.daysWorked++; S.lastWorkedDay = S.day; } store.addXP(120); audio.levelUp(); }
        toast(counts ? '✅ Shift logged toward promotion.' : 'Shift not counted.', counts ? 'good' : 'warn');
        this.checkRank();
        store.save();
        this.shiftDebrief();
      });
    }
  }
  /** What the shift's learning is measured against. */
  shiftSnap() { const S = store.state; S.shiftSnap = { at: nowAt(S), answered: S.stats.answered, correct: S.stats.correct, byCat: JSON.parse(JSON.stringify(S.stats.byCat)) }; }
  /** End-of-shift learning debrief: how the shift went, every mistake with its
   *  answer and reason, the weakest area, a reflection and a re-test. */
  shiftDebrief() {
    const S = store.state; const snap = S.shiftSnap; S.shiftSnap = null; if (!snap) return;
    const st = S.stats; const n = st.answered - snap.answered; const c = st.correct - snap.correct;
    const cats = Object.entries(st.byCat).map(([k, v]) => { const o = snap.byCat[k] || [0, 0]; return [k, v[0] - o[0], v[1] - o[1]]; }).filter((x) => x[1] > 0).sort((a, b) => a[2] / a[1] - b[2] / b[1] || b[1] - a[1]);
    const errs = nbSince(S, snap.at);
    const m = modal({ title: 'End-of-shift learning debrief', icon: '📋' });
    const pctOf = (a, b) => (b ? Math.round((a / b) * 100) : 0);
    m.body.append(...[
      h('div.summary-grid', h('div.card', h('b', String(n)), h('span.mute.small', 'Questions this shift')), h('div.card', h('b', n ? `${pctOf(c, n)}%` : '—'), h('span.mute.small', 'Accuracy')), h('div.card', h('b', String(errs.length)), h('span.mute.small', 'Mistakes written down')), h('div.card', h('b', String(S.shiftTasks || 0)), h('span.mute.small', 'Care episodes'))),
      cats.length ? h('div.explain', h('b', 'Weakest area this shift: '), `${cats[0][0]} (${cats[0][2]}/${cats[0][1]} correct). `, pctOf(cats[0][2], cats[0][1]) < 80 ? 'Practise it next — tablet → Practice, or re-test the mistakes below.' : 'Still good — keep it up.', cats.length > 1 ? h('div', h('b', 'Strongest: '), `${cats[cats.length - 1][0]} (${cats[cats.length - 1][2]}/${cats[cats.length - 1][1]}).`) : null) : null,
      h('h4', { style: { margin: '12px 0 6px' } }, errs.length ? 'What went wrong — and why' : 'No mistakes this shift 🎉'),
      ...errs.slice(0, 8).map((e) => h('details.card', { style: { padding: '8px 12px' } }, h('summary', { style: { cursor: 'pointer', fontSize: '13.5px' } }, `${e.src}: ${e.stem.slice(0, 120)}${e.stem.length > 120 ? '…' : ''}`),
        h('div.small', { style: { marginTop: '6px', lineHeight: 1.55 } }, h('div', h('b', '✓ Answer: '), e.correct.join('; ')), e.mine.length ? h('div', h('b', '✗ You chose: '), e.mine.join('; ')) : null, h('div.mute', h('b', 'Why: '), e.rat)))),
      errs.length > 8 ? h('p.small.mute', `…and ${errs.length - 8} more in the tablet’s Mistakes notebook.`) : null,
      h('div.explain', h('b', '🪞 Reflect before you go (Gibbs cycle): '), 'What went well? What would you do differently next time, and why? What one topic will you read before your next shift?'),
      h('div.dyk', h('b', '💡 Take this home: '), didYouKnow())].filter(Boolean));
    if (errs.length) m.foot.append(h('button.btn.primary', { onclick: () => { m.close(); this.reviewNotebook(errs.slice(0, 10), '📝 Re-test this shift’s mistakes'); } }, `Re-test these now (${Math.min(10, errs.length)})`));
    m.foot.append(h('button.btn', { onclick: () => m.close() }, 'Done'));
  }
  /** After sleep: recall yesterday's mistakes — retrieval after sleep makes them stick. */
  morningRecall() {
    const S = store.state; const list = nbDue(S, 3); if (!list.length) return;
    const m = modal({ title: 'Morning recall', icon: '☀️', cls: 'narrow' });
    m.body.append(h('p', { style: { lineHeight: 1.6 } }, `Good morning! Sleep helps memories settle, and recalling them the next day fixes them. ${list.length} question${list.length > 1 ? 's' : ''} from your Mistakes notebook — answer each correctly twice across re-tests and it is learnt for good.`));
    m.foot.append(h('button.btn.primary', { onclick: () => { m.close(); this.reviewNotebook(list, '☀️ Morning recall'); } }, `Start (${list.length})`), h('button.btn', { onclick: () => m.close() }, 'Later'));
  }
  firstShiftBrief() {
    const m = modal({ title: 'Charge Nurse Grace — first-day briefing', icon: '👩🏾‍⚕️', cls: 'narrow' });
    m.body.append(h('p', { style: { lineHeight: 1.65 } }, '“Welcome to the ward! Your patients are on the tablet (P) and marked on your minimap. New admissions need full clerking: history, examination, what is most likely, investigations and a plan. Then medications — check every order. Some charts contain errors on purpose; it happens in real life. Catch them.”'),
      h('p', { style: { lineHeight: 1.65 } }, '“The nurses’ station has Daily Work Prep. The medication room drills pharmacology and calculations. The Skills Lab has the manikin and exam terminals. Patients stay for realistic lengths of time — come back each shift.”'));
    m.foot.append(h('button.btn.primary', { onclick: () => m.close() }, 'Understood'));
  }
  attend(p) {
    const S = store.state;
    if (!S.onShift) return toast('Clock in at the Staff Locker to care for patients.', 'warn');
    if (S.pending) {
      const pp = this.cases.active.find((x) => x.pid === S.pending.pid);
      if (!pp) delete S.pending;
      else if (pp !== p) return toast(`Finish ${pp.name}'s care first (${this.cases.slot(pp.slotId)?.label}).`, 'warn', 4000);
      else { const t = S.pending; delete S.pending; const ok = t.task === 'discharge' ? p.status === 'ready' : t.task === 'comp' ? !!p.comp : t.task === 'admit' ? p.status === 'new' : true; if (ok) return this.enc.open(p, t.task, { extra: t.extra }); }
    }
    const t = this.cases.tasks(p);
    if (!t.length) return this.extraCare(p);
    if (t.length === 1) return this.enc.open(p, t[0].id);
    const m = modal({ title: `${p.name}`, icon: '🛏️', cls: 'narrow' });
    m.body.append(h('div.col', t.map((x) => h(`button.btn${x.urgent ? '.danger' : ''}`, { style: { justifyContent: 'flex-start' }, onclick: () => { m.close(); this.enc.open(p, x.id); } }, x.label))));
  }
  /** Today's planned care is done, but learning never has to stop: offer extra
   *  bedside rounds. They help recovery a little (less than planned care), so
   *  a patient can be taken all the way to discharge in one session. */
  extraCare(p) {
    const m = modal({ title: `${p.name} — keep caring`, icon: '🩺', cls: 'narrow' });
    const pct = Math.round(p.progress);
    const go = (id) => { m.close(); this.enc.open(p, id, { extra: true }); };
    const opts = [['review', '📋 Bedside review — check on them (things may have changed)'], ['meds', '💊 Medication round — safety checks'], ['proc', '🧰 Nursing procedure — a different skill each time']];
    m.body.append(
      h('p', { style: { lineHeight: 1.6 } }, `Today's planned care is done — and there is always more to learn. Recovery is ${pct}%: patients get better over several hospital days, and every round of good care moves it up. Keep going:`),
      h('div.col', h('button.btn.primary', { style: { justifyContent: 'flex-start' }, onclick: () => go(pick(Math.random, ['review', 'review', 'meds', 'proc'])) }, '🎲 Surprise me — a random care round'), opts.map(([id, label]) => h('button.btn', { style: { justifyContent: 'flex-start' }, onclick: () => go(id) }, label))),
      h('div.small.mute', { style: { marginTop: '10px' } }, 'Every round counts as a care episode for your shift and earns XP. Extra rounds raise recovery a little less than the planned daily care. At 100% the patient is ready for discharge teaching.'));
  }

  afterEncounter(p, taskId, quality) {
    const S = store.state; S.shiftTasks++;
    // a bed never stays empty for long: a new patient arrives on a random ward
    if (taskId === 'discharge' && S.onShift) setTimeout(() => { if (!store.state.onShift) return; const n = this.cases.admit(); if (n) { audio.notify(); toast(`🛏️ ${n.handover ? 'Transfer in' : 'New admission'}: ${n.name} → ${this.cases.slot(n.slotId)?.label}.`, 'good', 6000); } }, 15000);
    if (this.waypoint?.p === p && !this.cases.tasks(p).length) this.waypoint = null;
    this.checkRank(); store.save();
    void quality; void taskId;
  }

  // ----------------------------------------------------------------- places
  workstation(floor2) {
    const m = modal({ title: floor2 ? 'Midwives’ Station' : 'Clinical Workstation', icon: '🖥️', cls: 'narrow' });
    const S = store.state;
    m.body.append(h('div.col',
      h('button.btn', { style: { justifyContent: 'space-between' }, onclick: () => { m.close(); this.runModule(floor2 ? 'specialty' : 'daily', { shift: true }); } }, floor2 ? 'Maternal & child health practice' : 'Daily Work Prep', h('span.small.mute', S.onShift ? 'counts as shift work' : '')),
      h('button.btn', { style: { justifyContent: 'space-between' }, onclick: () => { m.close(); this.runModule('situational', { shift: true }); } }, 'Situational demands', h('span.small.mute', 'priorities & escalation')),
      h('button.btn', { style: { justifyContent: 'space-between' }, onclick: () => { m.close(); this.runModule('labs'); } }, 'Results & scores review', h('span.small.mute', 'labs · ABGs · scores')),
      h('button.btn', { style: { justifyContent: 'space-between' }, onclick: () => { m.close(); this.openTablet('patients'); } }, 'Patient list & tasks', h('span.small.mute', `${this.cases.active.length} patients`))));
  }
  pickModule(ids, title) {
    const m = modal({ title, icon: '💊', cls: 'narrow' });
    m.body.append(h('div.col', ids.map((id) => { const mod = MODULES.find((x) => x.id === id); return h('button.btn', { style: { justifyContent: 'space-between' }, onclick: () => { m.close(); this.runModule(id); } }, mod.name, h('span.small.mute', mod.desc.slice(0, 60) + '…')); })));
  }
  examHall() {
    const prog = rankProgress(store.state);
    const m = modal({ title: 'Exam Terminals', icon: '🖥️', cls: 'narrow' });
    m.body.append(h('div.col',
      h('button.btn.primary', { disabled: !prog.ready, style: { justifyContent: 'space-between' }, onclick: () => { m.close(); this.promotionExam(); } }, prog.next ? `Promotion exam → ${prog.next.short}` : 'Summit reached', h('span.small', prog.ready ? 'Unlocked' : '🔒 requirements pending')),
      h('button.btn', { style: { justifyContent: 'space-between' }, onclick: () => { m.close(); this.runModule('promo'); } }, 'Adaptive mock exam (40)', h('span.small.mute', 'timed · all domains')),
      h('button.btn', { style: { justifyContent: 'space-between' }, onclick: () => { m.close(); this.runModule('cases'); } }, 'Unfolding case studies', h('span.small.mute', '6-step clinical judgement')),
      h('button.btn', { style: { justifyContent: 'space-between' }, onclick: () => { m.close(); this.runModule('ecg'); } }, 'ECG & rhythms', h('span.small.mute', 'live strips'))));
  }
  skillsLab() {
    const m = modal({ title: 'Skills Lab — Simulation Manikin', icon: '🧑‍⚕️', cls: 'narrow' });
    const go = async (id) => {
      m.close(); const proc = PROCEDURES[id]; const ch = this.player.char; ch.setPose(proc.pose); this.player.enabled = false; this._procBusy = true;
      const map = { bp: () => MG.bpGame({ sbp: 100 + Math.round(Math.random() * 70), dbp: 60 + Math.round(Math.random() * 30) }), ecg: MG.ecgGame, cannula: MG.cannulaGame, inject: () => MG.injectGame(Math.random() < 0.5 ? 'IM' : 'SC'), cpr: MG.cprGame, o2: () => MG.o2Game(pick(Math.random, ['copd', 'severe', 'mild', 'child'])), glucose: () => MG.glucoseGame(), count: MG.gcsGame };
      const res = await (map[proc.game] || (() => MG.stepsGame(proc)))();
      ch.setPose('idle'); this._procBusy = false; this.player.enabled = !overlays.open;
      store.addProcedure(id); store.recordAnswer({ id: null, d: 2, cat: 'Clinical Skills Stations' }, res.quality >= 0.7, res.quality); store.advance(proc.mins);
      toast(`${proc.name}: ${Math.round(res.quality * 100)}%${res.notes?.[0] ? ' — ' + res.notes[0] : ''}`, res.quality >= 0.7 ? 'good' : 'warn', 5000);
    };
    m.body.append(h('button.btn.primary', { style: { marginBottom: '10px' }, onclick: () => { m.close(); practiceRooms(store); } }, '🧪 Procedure Practice Rooms — clinical skills stations'), h('p.small.mute', 'Or practise a procedure on the manikin. Each counts toward your procedure requirement.'), h('div.col', Object.entries(PROCEDURES).map(([id, p]) => h('button.btn.small', { style: { justifyContent: 'space-between' }, onclick: () => go(id) }, p.name, h('span.mute', `${p.mins} min`)))),
      h('button.btn.primary', { style: { marginTop: '12px' }, onclick: () => { m.close(); this.runModule('stations'); } }, 'Clinical skills stations (question set)'));
  }
  reception() {
    const S = store.state;
    const m = modal({ title: 'Reception — Amaka', icon: '💁🏾‍♀️', cls: 'narrow' });
    m.body.append(h('p', { style: { lineHeight: 1.6 } }, `“Good ${S.minutes < 720 ? 'morning' : S.minutes < 1020 ? 'afternoon' : 'evening'}, ${S.profile.name}! Staff lockers are through the west door. Elevators are just past the lobby. The nurses’ station is straight down the main corridor, the ER is east and the Skills Lab is at the back on the east side.”`), h('p.small.mute', 'Tip: press M for the guide and P for your patient list.'));
  }

  // ------------------------------------------------------------ home actions
  sleep() {
    const S = store.state;
    if (S.onShift) return toast('You are still on shift — clock out first.', 'warn');
    if (S.minutes > 6 * 60 && S.minutes < 18 * 60 && S.energy > 45) return toast('Too early to sleep. Study, eat or go to work.', 'warn');
    confirmBox('Sleep', 'Sleep until 06:30 tomorrow? The game will be saved.', 'Sleep').then(async (ok) => {
      if (!ok) return;
      await fade(() => {
        const toMorning = ((24 * 60 - S.minutes) + 6.5 * 60) % (24 * 60) || 24 * 60;
        store.advance(toMorning); S.energy = 100; this.player.teleport(this.world.apartment.spots.bedside.clone(), 0);
      }, 900);
      toast(`☀️ Day ${S.day}. Energy restored.`, 'good'); store.save();
      setTimeout(() => this.morningRecall(), 1200);
    });
  }
  async quizCondition(c) { overlays.closeAll(); await bankWait(); this.runModule(null, { items: selectItems({ cond: c.id, n: 6, seed: 'cod' + Date.now() }), title: `Today’s condition: ${c.name}` }); }
  openDaily() { const m = modal({ title: 'Condition of the day', icon: '🗓️' }); renderDaily(this, m.body); m.foot.append(h('button.btn', { onclick: () => m.close() }, 'Close')); }
  eat() { const S = store.state; store.advance(30); S.energy = Math.min(100, S.energy + 35); audio.notify(); toast(`🍲 You cooked and ate a healthy meal. +35 energy. 🥗 Nutrition pearl: ${pick(mulberry(Date.now() % 1e6), NUTRITION)}`, 'good', 9000); }
  async documentary() {
    const r = mulberry(Date.now() % 1e6); const c = pick(r, POOL);
    const m = modal({ title: `Documentary: ${c.name}`, icon: '📺' });
    m.body.append(h('p', { style: { lineHeight: 1.7 } }, `Tonight’s programme follows a patient with ${c.name}. “${c.cc}” The team notices ${c.clue}. ${c.timeline}`), h('div.explain', h('b', 'Key management: '), c.mx.slice(0, 3).join('; ')));
    m.foot.append(h('button.btn.primary', { onclick: async () => { m.close(); await bankWait(); store.advance(45); store.state.energy = Math.min(100, store.state.energy + 10); this.runModule(null, { items: selectItems({ cond: c.id, n: 4, seed: 'doc' + Date.now() }), title: `Quick quiz: ${c.name}` }); } }, 'Quiz me on it'));
  }


  // ------------------------------------------------- multidisciplinary team
  async mdtTalk(r) {
    await bankWait();
    const n = this.world.npcs.find((x) => x.name === r.name); if (n && !n.static) n.wait = 8;
    const { items } = getBank(); const rr = mulberry(Date.now() % 1e7);
    const pool = items.filter((q) => inScope(q) && q.type !== 'case' && (r.re ? r.re.test(`${q.sub || ''} ${q.stem}`) : r.cats.includes(q.cat)));
    const m = modal({ title: r.name, icon: r.icon, cls: 'narrow' });
    m.body.append(
      h('p.small.mute', r.role),
      h('p', { style: { lineHeight: 1.65 } }, `“${r.line}”`),
      h('div.explain', h('b', 'Their role in the team: '), r.about),
      h('p.small.mute', `Working well with the ${r.role.toLowerCase()} is part of safe, multidisciplinary care. ${pool.length.toLocaleString()} related questions in the bank.`),
    );
    m.foot.append(
      h('button.btn', { onclick: () => m.close() }, 'Thanks'),
      h('button.btn.primary', { onclick: () => { m.close(); store.advance(5); this.runModule(null, { items: shuffle(rr, pool).slice(0, 4), title: `${r.icon} With ${r.name}` }); } }, 'Quick drill (4 questions)'),
    );
  }

  // --------------------------------------------------------------- practice
  async runModule(id, o = {}) {
    if (overlays.open) return;
    await bankWait();
    const S = store.state; const mod = MODULES.find((x) => x.id === id) || { name: o.title || 'Practice', n: o.items?.length || 10 };
    const seed = `${S.created}:${S.day}:${S.minutes}:${this.sessionN++}`;
    const numeric = !S.settings.quickNumeric;
    const bonus = o.bonus || 1;
    const onAnswer = (q, ok, partial) => { if (!q.src) q.src = id === 'promo' ? 'Mock exam' : mod.name; const xp = store.recordAnswer(q, ok, partial); if (bonus > 1) store.addXP(Math.round(xp * (bonus - 1))); store.advance(id === 'home' ? 3 : 2); if (id === 'home') S.stats.studyMinutes += 3; return Math.round(xp * bonus); };
    let res;
    if (id === 'promo') {
      res = await runQuiz({ title: 'Adaptive mock exam', icon: '📝', adaptive: { n: mod.n, seed, seen: store.seenSet }, exam: true, secondsPerItem: 70, passMark: 0.7, numeric, onAnswer, intro: h('div', h('h3', 'Adaptive mock exam'), h('p.mute', 'Questions get harder as you answer correctly and easier when you miss — like computer-adaptive licensure tests. All domains, all styles. 70 seconds per item on average. Rationales at the end.')) });
    } else {
      const items = o.items || selectItems({ cats: mod.cats, n: mod.n, seed, seen: store.seenSet });
      if (!items.length) return toast('No items available.', 'warn');
      res = await runQuiz({ title: `${mod.name}${o.label ? ' · ' + o.label : ''}`, icon: '📚', items, exam: false, secondsPerItem: mod.timed ? 90 : null, numeric, onAnswer });
    }
    if (o.shift && S.onShift && res.answered >= 5) { S.shiftTasks++; toast('Counted as shift work.', 'good'); }
    this.checkRank(); store.save();
  }
  async customSession(cats, diffs, n) {
    await bankWait();
    const weights = [0, ...[1, 2, 3, 4].map((d) => (diffs.includes(d) ? 1 : 0))];
    const items = selectItems({ cats: cats.length ? cats : null, n, seed: `${Date.now()}`, seen: store.seenSet, weights }).filter((q) => diffs.includes(q.d));
    const more = items.length < n ? selectItems({ cats: cats.length ? cats : null, n: n * 3, seed: `${Date.now()}b`, seen: store.seenSet, weights }).filter((q) => diffs.includes(q.d) && !items.includes(q)) : [];
    this.runModule(null, { items: [...items, ...more].slice(0, n), title: 'Custom session' });
  }
  async caseRoulette() {
    await bankWait();
    const { items } = getBank(); const r = mulberry(Date.now() % 1e7);
    const vign = shuffle(r, items.filter((q) => inScope(q) && q.sub === 'Most likely diagnosis')).slice(0, 6);
    const cs = shuffle(r, items.filter((q) => inScope(q) && q.type === 'case')).slice(0, 1);
    this.runModule(null, { items: shuffle(r, [...vign, ...cs]), title: '🎲 Case Roulette — what is most likely?' });
  }
  /** Re-test entries from the mistakes notebook: two correct answers and an
   *  entry is learnt; a wrong answer puts it back at the top. */
  reviewNotebook(list, title = '📝 Re-test my mistakes') {
    if (overlays.open) overlays.closeAll();
    const items = nbItems(list ?? nbDue(store.state, 10));
    if (!items.length) return toast('Your mistakes notebook is empty — every mistake has been learnt.', 'good');
    let learnt = 0;
    return runQuiz({ title, icon: '📝', items, exam: false, numeric: true, onAnswer: (q, ok, partial) => {
      const xp = store.recordAnswer({ id: null, d: q.d, cat: q.cat }, ok, partial);
      if (ok) { if (nbRight(store.state, q.nb)) learnt++; } else { const e = store.state.notebook.find((x) => x.k === q.nb); if (e) e.ok = 0; }
      store.advance(2); return xp;
    }, onFinish: () => { if (learnt) toast(`🎓 ${learnt} mistake${learnt > 1 ? 's' : ''} learnt for good (right twice in re-tests).`, 'good', 5000); store.save(); } });
  }
  async reviewMissed() {
    await bankWait();
    const { byId } = getBank(); const ids = store.state.missed.slice(-25);
    const items = ids.map((i) => byId.get(i)).filter(Boolean);
    if (!items.length) return toast('Nothing to review — great work!', 'good');
    this.runModule(null, { items, title: '🔁 Review missed questions' });
  }

  // ------------------------------------------------------------- promotion
  async promotionExam() {
    await bankWait();
    const S = store.state; const prog = rankProgress(S); if (!prog.ready) return toast('Promotion requirements not yet met.', 'warn');
    const ex = prog.next.req.exam;
    const res = await runQuiz({
      title: `Promotion exam — ${prog.next.title}`, icon: '🎖️', adaptive: { n: ex.n, seed: `promo${S.rank}:${S.day}:${S.minutes}`, seen: store.seenSet, start: 2 + (S.rank + 2) * 0.15 }, exam: true, secondsPerItem: 75, passMark: ex.pass, passTheta: ex.theta, numeric: !S.settings.quickNumeric,
      onAnswer: (q, ok, partial) => { store.advance(1); return store.recordAnswer(q, ok, partial); },
      intro: h('div', h('h3', `Promotion examination: ${prog.next.title}`), h('p.mute', `${ex.n} adaptive questions across every domain of your pathway. Difficulty rises as you succeed. To pass you need a score of at least ${Math.round(ex.pass * 100)}% AND a final ability of at least ${ex.theta.toFixed(2)} on the 1–4 scale (4 = Expert). Timed. If you fail, you remain at your current rank and must wait before retaking.`)),
    });
    if (res.aborted) return toast('Exam abandoned.', 'warn');
    S.stats.exams.push({ day: S.day, rank: S.rank + 1, score: res.score, theta: res.theta, passed: res.passed, answered: S.stats.answered });
    if (!res.passed) { const cur = NURSE_RANKS[S.rank]; toast(`Not passed (score ${Math.round(res.score * 100)}%, ability ${(res.theta ?? 0).toFixed(2)}). You remain ${cur.short}. Retake after the cooldown — check the Career tab.`, 'warn', 8000); }
    if (res.passed) {
      S.rank++; audio.levelUp(); store.addXP(500 + S.rank * 100);
      const R = NURSE_RANKS[S.rank]; const country = S.profile.country === 'Other' ? 'USA' : S.profile.country;
      const m = modal({ title: 'Promotion!', icon: '🎖️', cls: 'narrow' });
      m.body.append(h('h2', R.title), h('p.mute', R.equiv[country] || ''), h('p', { style: { lineHeight: 1.6 } }, R.scope), h('div.explain', R.real));
      m.foot.append(h('button.btn.primary', { onclick: () => m.close() }, 'Continue'));
    }
    store.save();
  }
  checkRank() { const p = rankProgress(store.state); if (p.ready && !this._readyNotified) { this._readyNotified = true; toast(`🎖️ Promotion exam unlocked: ${p.next.short}. Go to the Exam Terminals.`, 'good', 7000); audio.levelUp(); } if (!p.ready) this._readyNotified = false; }

  // ---------------------------------------------------------------- events
  onEvent(type, data) {
    if (type === 'answer') { masteryFromAnswer(store.state, data.q, data.correct); return; }
    if (type === 'newday') {
      const ev = this.cases.newDay();
      for (const e of ev) {
        if (e.type === 'comp') { toast(`🚨 ${e.p.name} (${this.cases.slot(e.p.slotId)?.label}) is deteriorating!`, 'bad', 6000); }
        if (e.type === 'ready') toast(`${e.p.name} is ready for discharge.`, 'good');
        if (e.type === 'slow') toast(`⏳ ${e.p.name} is not ready to go home (${e.why}). Stay extended — review them and look for the reason.`, 'warn', 7000);
        if (e.type === 'transfer') toast(`🚑 ${e.p.name} was moved to ${e.to}.`, 'bad', 7000);
        if (e.type === 'cover') toast(`🤝 ${e.who} covered ${e.p.name}'s missed review — recovery slows when care is missed.`, 'info', 5000);
      }
      toast(`🗓️ Day ${store.state.day} — today’s condition: ${conditionOfDay(store.state).name}. Read its pathophysiology on the Tablet (Today tab).`, 'good', 7000);
      const S = store.state; if (S.onShift && S.day - S.shiftDay >= 1 && S.minutes > 120) { /* very long shift */ }
    }
  }
  // ------------------------------------------------------- click-to-visit
  /** Walk to a patient on your own: plan the route, take the lift if needed,
   *  then open their care. Any movement key or the joystick stops it. */
  async travelTo(p) {
    const slot = this.cases.slot(p.slotId); if (!slot || this.enc.active) return;
    if (this.travel) return; // already on the way: the journey runs to the end
    overlays.closeAll();
    const W = this.world, P = this.player, H = W.hospital, A = W.apartment;
    const goal = slot.nursePos.clone(); goal.y = slot.y;
    const T = (this.travel = { p, stop: false });
    this.hud.setTravel(`🚶 Walking to ${p.name} · ${slot.label}${slot.y > 2 ? ' (Floor 2)' : ''}`, `💡 On the way: ${didYouKnowFor(condById(p.condId), p)}`);
    P.enabled = false;
    const doors = (this._doorSet ||= new Set([...H.doors.flatMap((x) => x.doors), ...H.sliding, ...W.reg.interactables.filter((i) => i.doors).flatMap((i) => i.doors)].map((d) => d.collider).filter(Boolean)));
    const leg = async (to) => {
      // open any closed door on the way (home doors do not open by themselves)
      const opener = setInterval(() => { for (const it of W.reg.interactables) if (it.doors && !it.doors[0].open && it.pos.distanceTo(P.position) < 3) { it.doors.forEach((d) => d.toggle(true)); audio.door(); } }, 200);
      const path = findPath(W.reg, doors, P.position.y, P.position, to);
      const t0 = performance.now(); const ok = path ? await P.walkPath(path) : false;
      clearInterval(opener);
      (this._travelLog ||= []).push({ to: [+to.x.toFixed(1), +to.z.toFixed(1)], y: +P.position.y.toFixed(1), path: path?.length || 0, ok, secs: +((performance.now() - t0) / 1000).toFixed(1) });
      if (!ok && !T.stop) await fade(() => P.teleport(new THREE.Vector3(to.x, to.y ?? P.position.y, to.z))); // never strand the nurse
    };
    try {
      for (let hop = 0; hop < 4 && !T.stop; hop++) {
        const y = P.position.y;
        if (Math.abs(y - goal.y) < 1.2) { await leg(goal); break; }
        const inApt = W.zoneAt(P.position)?.building === 'apartment' || (y > 2 && P.position.z > 5);
        if (inApt && y > 2) { await leg(A.spots.floorElevator); if (!T.stop) await this.ride(A.spots.lobbyElevator, Math.PI, 'Lobby'); continue; }
        const from = y > 2 ? H.spots.elevator2 : H.spots.elevatorG, dest = goal.y > 2 ? H.spots.elevator2 : H.spots.elevatorG;
        await leg(from); if (!T.stop) await this.ride(dest, Math.PI, goal.y > 2 ? 'Floor 2' : 'Ground');
      }
    } finally {
      const arrived = !T.stop && P.position.distanceTo(goal) < 1.5;
      if (this.travel === T) { this.travel = null; this.hud.setTravel(null); P.enabled = !overlays.open && !this.enc.active; }
      if (arrived) { P.yaw = P.camYaw = Math.atan2(slot.head.x - P.position.x, slot.head.z - P.position.z); this.attend(p); }
    }
  }
  /** The patient the objective points at (urgent first, then the next task). */
  nextPatient() { const u = this.cases?.active.find((p) => p.comp); if (u) return u; const t = this.cases?.allTasks?.()[0]; return t?.p || this.keepCaring()?.p || null; }

  setWaypoint(slot, p) { this.waypoint = { x: slot.pos.x, z: slot.pos.z, y: slot.y, p, label: slot.label }; toast(`📍 Waypoint: ${slot.label}${slot.y > 2 ? ' (Floor 2 — use the elevator)' : ''}`); }
  goToAlert() { const c = this.cases?.active.find((p) => p.comp); if (c) this.travelTo(c); }
  quitToMenu() { this.autosave(); location.reload(); }
  autosave() { if (!this.started) return; const p = this.player.position; store.state.pos = { x: p.x, y: p.y, z: p.z, yaw: this.player.yaw }; store.save(); }

  /** Where the player should head now: { pos, label } (final destination). */
  goal() {
    const S = store.state; const H = this.world.hospital; const A = this.world.apartment; const hr = S.minutes / 60;
    const it = (k) => H.interact[k]?.pos;
    const urgent = this.cases.active.find((p) => p.comp);
    if (urgent) { const s = this.cases.slot(urgent.slotId); return { pos: s.nursePos ?? s.pos, label: `${urgent.name} — ${s.label}` }; }
    if (this.waypoint) return { pos: new THREE.Vector3(this.waypoint.x, this.waypoint.y, this.waypoint.z), label: this.waypoint.label };
    if (S.onShift) {
      const all = this.cases.allTasks();
      if (this.shiftDue()) return { pos: it('locker'), label: 'Staff Locker — clock out and go home' };
      if (all.length) { const s = all[0].slot; return { pos: s.nursePos ?? s.pos, label: `${all[0].p.name} — ${s.label}` }; }
      const k = this.keepCaring(); if (k) return { pos: k.slot.nursePos ?? k.slot.pos, label: `${k.p.name} — another care round` };
      return { pos: it('station'), label: 'Clinical Workstation' };
    }
    if (hr >= 21 || hr < 5) return { pos: A.spots.bedside, label: 'Home — your bed' };
    if (rankProgress(S).ready) return { pos: it('exam'), label: 'Exam Terminals' };
    return { pos: it('locker'), label: 'Staff Locker — clock in' };
  }
  /** The next step toward the goal, via a door or elevator when needed. */
  guideStep() {
    const g = this.goal(); if (!g?.pos) return null;
    const P = this.player.position; const H = this.world.hospital; const A = this.world.apartment;
    const z = this.world.zoneAt(P); const here = z?.building || 'outside';
    const there = g.pos.x > 15 && g.pos.z > 5 ? 'apartment' : g.pos.z < -15 ? 'hospital' : 'outside';
    const sameFloor = Math.abs(g.pos.y - P.y) < 2;
    if (here === there && sameFloor) return { ...g, step: g.label, final: true };
    // hospital entrances: main doors (south) and the emergency department (east)
    const V = (x, z) => new THREE.Vector3(x, 0.12, z);
    const hospDoors = [{ out: V(0, -15.8), in: V(0, -20.5), name: 'Hospital main entrance' }, { out: V(34.8, -24), in: V(29.4, -24), name: 'Emergency Department entrance' }];
    const flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
    const bestDoor = (from, to) => hospDoors.reduce((best, d) => { const c = flat(from, d.out) + flat(d.in, to); return !best || c < best.c ? { d, c } : best; }, null).d;
    if (here !== there && here !== 'outside') {
      // leave this building: get to its ground floor first, then the exit nearest to where you are going
      if (P.y > 2) return { pos: here === 'apartment' ? A.spots.floorElevator : H.spots.elevator2, label: g.label, step: 'Elevator — go down', final: false };
      if (here === 'apartment') return { pos: A.spots.outside, label: g.label, step: 'Exit to Unity Avenue', final: false };
      const d = hospDoors.reduce((b, x) => (flat(P, x.in) + flat(x.out, g.pos) < flat(P, b.in) + flat(b.out, g.pos) ? x : b));
      if (flat(P, d.in) > 1.6) return { pos: d.in, label: g.label, step: `Exit — ${d.name.replace(' entrance', '')}`, final: false };
      return { pos: d.out, label: g.label, step: 'Go outside', final: false };
    }
    if (here === 'outside' && there !== 'outside') {
      if (there === 'apartment') {
        const door = A.spots.outside;
        if (flat(P, door) > 2.5) return { pos: door, label: g.label, step: 'Harmony Court entrance', final: false };
        return { pos: A.spots.lobbyElevator, label: g.label, step: 'Lobby elevator', final: false };
      }
      // the entrance that makes the shortest walk to the goal (ground floor goals) or the elevator (upper floors)
      const target = g.pos.y > 2 ? H.spots.elevatorG : g.pos;
      const d = bestDoor(P, target);
      if (flat(P, d.out) > 2.2) return { pos: d.out, label: g.label, step: d.name, final: false };
      return { pos: d.in, label: g.label, step: 'Go inside', final: false };
    }
    // same building, other floor
    return { pos: there === 'apartment' ? (P.y > 2 ? A.spots.floorElevator : A.spots.lobbyElevator) : (P.y > 2 ? H.spots.elevator2 : H.spots.elevatorG), label: g.label, step: `Elevator — ${g.pos.y > P.y ? 'go up' : 'go down'}`, final: false };
  }

  shiftMins() { const S = store.state; return S.onShift ? (S.day - S.shiftDay) * 1440 + S.minutes - S.shiftStart : 0; }
  /** A shift is due to end after 12 hours, or late at night, or when exhausted. */
  shiftDue() { const S = store.state; const hr = S.minutes / 60; return S.onShift && (this.shiftMins() >= 720 || ((hr >= 22 || hr < 5) && this.shiftMins() >= 240) || S.energy < 10); }
  /** The patient who would benefit most from another round (lowest recovery). */
  keepCaring() {
    const list = this.cases.active.filter((p) => p.status !== 'new').sort((a, b) => a.progress - b.progress);
    const p = list[0]; return p ? { p, slot: this.cases.slot(p.slotId) } : null;
  }
  objective() {
    const S = store.state; const hr = S.minutes / 60;
    const urgent = this.cases.active.find((p) => p.comp);
    if (urgent) return ['URGENT', `${urgent.name} is deteriorating — ${this.cases.slot(urgent.slotId)?.label}.`];
    if (S.onShift) {
      const all = this.cases.allTasks();
      if (this.shiftDue()) return ['Time to go home', `You have worked ${Math.floor(this.shiftMins() / 60)} hours. Clock out at the Staff Locker, eat and sleep — rested nurses make fewer errors. (You may keep caring if you wish.)`];
      if (all.length) { const t = all[0]; return ['Next task', `${t.slot.label}${t.slot.y > 2 ? ' (Floor 2)' : ''}: ${t.p.name} — ${t.t.label}`]; }
      const k = this.keepCaring();
      return ['Keep caring', k ? `Planned care is done — there is always more to learn. Visit ${k.p.name} (${k.slot.label}${k.slot.y > 2 ? ', Floor 2' : ''}, recovery ${Math.round(k.p.progress)}%) for another round.` : 'Daily Work Prep at the nurses’ station or practise in the Skills Lab.'];
    }
    if (hr >= 21 || hr < 5) return ['Evening', 'Go home and sleep (Apartment 3B, Harmony Court).'];
    const prog = rankProgress(S);
    if (prog.ready) return ['Promotion', 'Requirements met — take the promotion exam at the Exam Terminals (Skills Lab).'];
    { const ms = masterySummary(store.state); return ['Today', `Go to Unity Teaching Hospital and clock in at the Staff Locker (west of the lobby). Or study at home / the City Medical Library. Goal: master every care plan — ${ms.mastered}/${ms.total} mastered.`]; }
  }

  // ------------------------------------------------------------------ loop
  engineLoop() {
    const W = this.world; const E = W.engine; let acc = 0, slow = 0, orbit = 0;
    E.onUpdate((dt, t) => {
      if (this.menuCam) { orbit += dt * 0.05; E.camera.position.set(Math.sin(orbit) * 64, 38, -40 + Math.cos(orbit) * 64); E.camera.lookAt(0, 8, -40); W.city.update(dt, t, this.player); W.updateNPCs(dt); W.lights.update(dt, E.camera.position, E.nightFactor); return; }
      const P = this.player; const S = store.state;
      P.update(dt);
      W.city.update(dt, t, P); W.hospital.update(dt, P); W.apartment.update(dt); W.updateNPCs(dt);
      W.lights.update(dt, P.position, E.nightFactor); E.followShadow(P.position);
      // bedside monitors redraw and re-upload a canvas: only the ones you can
      // actually read (same floor, within ~9 m) animate; the rest just keep time
      for (const m of W.hospital.monitors) { const mp = m.group.getWorldPosition(_mv); const d = mp.distanceToSquared(P.position); if (!this.menuCam && d < 81 && Math.abs(mp.y - P.position.y) < 3) m.update(dt); else m.t += dt; }
      if (!this.started) return;
      // game clock: a full 24-hour day, run at the chosen speed (default 4 game
      // days per real day) while free-roaming; actions add their own time
      if (!overlays.open && !this.enc.active) { acc += (dt / (E.speed || 1)) * clockRate(S); if (acc >= 1) { store.advance(Math.floor(acc)); acc %= 1; } }
      slow += dt;
      if (slow > 0.25) {
        slow = 0;
        const z = W.zoneAt(P.position); P.indoor = !!(z && z.indoor !== false);
        W.cullCharacters(E.camera.position, P, CULL_FAR[E.qualityName] ?? 40);
        this.hud.setZone(z?.name || 'Lakeview City');
        E.setTimeOfDay(S.minutes / 60, P.indoor);
        audio.setAmbience?.(z?.home ? 'home' : z?.building === 'hospital' ? 'hospital' : 'city');
        for (const c of W.hospital.clocks) c.userData.setTime?.(Math.floor(S.minutes / 60), S.minutes % 60);
        this.hud.update();
        const [a, b] = this.objective(); this.hud.setObjective(a, b); this.hud.setGo(S.onShift && !this.travel && !overlays.open && !this.enc.active && !this.menuCam ? this.nextPatient() : null);
        const urgent = this.cases.active.find((p) => p.comp); this.hud.setAlert(urgent ? `🚨 ${urgent.name} deteriorating — ${this.cases.slot(urgent.slotId)?.label}` : null);
        if (!overlays.open && !this.enc.active) { const n = this.nearest(); this.hud.setPrompt(n?.label); } else this.hud.setPrompt(null);
        this.drawBoard();
        // timed medication rounds call the nurse: 08:00, 12:00, 18:00 and 22:00
        if (S.onShift) { const hrNow = Math.floor(S.minutes / 60); const key = `${S.day}:${hrNow}`; if ([8, 12, 18, 22].includes(hrNow) && S.lastMedRound !== key) { S.lastMedRound = key; const due = this.cases.medRound(`${String(hrNow).padStart(2, '0')}:00`); if (due.length) { audio.notify(); toast(`💊 ${String(hrNow).padStart(2, '0')}:00 medication round — ${due.length} patient(s) need their medicines: ${due.map((p) => `${p.name} (${this.cases.slot(p.slotId)?.label})`).join(', ')}.`, 'warn', 8000); } } }
        if (this.shiftDue()) { if (!this._dueAt || S.day * 1440 + S.minutes - this._dueAt >= 120) { this._dueAt = S.day * 1440 + S.minutes; toast(`🏠 Your shift is due to end (${Math.floor(this.shiftMins() / 60)} h worked). Clock out at the Staff Locker and go home to rest — or keep caring a little longer.`, 'warn', 7000); } } else this._dueAt = 0;
        // now and then while walking about: a "Did you know?"
        if (!overlays.open && !this.enc.active && (this._dyk = (this._dyk || 0) + 0.25) > 210) { this._dyk = 0; const mine = S.onShift ? this.cases.active.filter((x) => x.status !== 'new') : []; const pt = mine[Math.floor(Math.random() * mine.length)]; toast(pt ? `💡 ${pt.name.split(' ')[0]} (${this.cases.slot(pt.slotId)?.label}): ${didYouKnowFor(condById(pt.condId), pt)}` : `💡 Did you know? ${didYouKnow()}`, 'info', 9000); }
        if (S.energy <= 0 && !this._tired) { this._tired = true; toast('😴 You are exhausted — eat and sleep soon.', 'warn', 6000); } if (S.energy > 20) this._tired = false;
      }
      // guidance arrow + beacon + HUD compass
      if (!this.guide) this.guide = new Guide(W.scene);
      const busy = overlays.open || this.enc.active || this.menuCam;
      if ((this._gs = (this._gs || 0) + dt) > 0.3 || !this._step) { this._gs = 0; this._step = busy ? null : this.guideStep(); }
      this.guide.update(dt, P, busy ? null : this._step);
      this.hud.setGuide(busy ? null : this._step, P, E.camera);
      // minimap: 30 times a second is plenty, and nothing to draw
      // while a window covers the screen
      if ((this._mf = (this._mf || 0) + 1) & 1 || overlays.covering) return;
      const markers = [];
      if (S.onShift) for (const p of this.cases.active) { const s = this.cases.slot(p.slotId); const tasks = this.cases.tasks(p); if ((tasks.length || p.status !== 'new') && Math.abs(s.y - P.position.y) < 2) markers.push({ x: s.pos.x, z: s.pos.z, color: p.comp ? '#ff3b55' : p.status === 'new' ? '#ffb020' : '#3d8bfd', r: 6, ring: !!p.comp }); }
      if (this.waypoint) markers.push({ x: this.waypoint.x, z: this.waypoint.z, color: '#2bd3c0', r: 7, ring: true });
      if (this._step) markers.push({ x: this._step.pos.x, z: this._step.pos.z, color: '#7dffe9', r: 5, ring: true });
      this.hud.drawMap(P, markers);
    });
  }
  drawBoard() {
    const b = this.world.hospital.board; if (!b || (this._bt = (this._bt || 0) + 1) % 8) return;
    const c = b.canvas; const x = c.getContext('2d'); const W = c.width, H = c.height;
    x.fillStyle = '#0c1d2b'; x.fillRect(0, 0, W, H);
    x.fillStyle = '#2bd3c0'; x.font = `bold ${H * 0.07}px sans-serif`; x.fillText('PATIENT STATUS BOARD', W * 0.03, H * 0.1);
    x.fillStyle = '#9fb3c0'; x.font = `${H * 0.045}px sans-serif`; x.fillText(`Day ${store.state.day} · ${fmtClock(store.state.minutes)}`, W * 0.72, H * 0.1);
    const rows = this.cases.active.slice(0, 8);
    rows.forEach((p, i) => {
      const y = H * (0.2 + i * 0.1); const s = this.cases.slot(p.slotId); const c2 = condById(p.condId);
      x.fillStyle = i % 2 ? '#12283a' : '#0f2232'; x.fillRect(W * 0.02, y - H * 0.06, W * 0.96, H * 0.09);
      x.fillStyle = p.comp ? '#ff5a6f' : p.status === 'ready' ? '#43c97f' : p.status === 'new' ? '#ffb020' : '#e9f1f5';
      x.font = `bold ${H * 0.045}px sans-serif`; x.fillText(s.id, W * 0.03, y);
      x.font = `${H * 0.045}px sans-serif`; x.fillText(`${p.name}`, W * 0.12, y);
      x.fillStyle = '#9fb3c0'; x.fillText(p.status === 'new' ? 'New admission' : c2.name.slice(0, 34), W * 0.42, y);
      x.fillText(`D${p.hday} · ${Math.round(p.progress)}%${p.allergy ? ' · ⚠ ' + p.allergy : ''}`, W * 0.8, y);
    });
    if (!rows.length) { x.fillStyle = '#9fb3c0'; x.fillText('No patients allocated — clock in to receive admissions.', W * 0.05, H * 0.3); }
    b.tex.needsUpdate = true;
  }
}

const game = new Game();
game.boot().catch((e) => { console.error(e); document.body.append(Object.assign(document.createElement('pre'), { textContent: 'Failed to start: ' + e.message, style: 'color:#f88;position:fixed;top:10px;left:10px;z-index:999' })); });
void DIFF; void DRUGS;
