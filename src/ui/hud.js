// Heads-up display: identity & rank/XP, clock/day/energy, zone name,
// objective tracker, guidance compass, interaction prompt, minimap and quick buttons.
import * as THREE from 'three';
import { h } from './dom.js';
import { NURSE_RANKS } from '../core/ranks.js';
import { fmtClock } from '../core/state.js';
import { ROADS } from '../world/city.js';

const _fwd = new THREE.Vector3();

export class HUD {
  constructor(game) {
    this.g = game;
    this.name = h('div.name'); this.rank = h('div.rank'); this.xpBar = h('i'); this.xpL = h('span'); this.xpR = h('span');
    this.tl = h('div.hud-tl', this.name, this.rank, h('div.bar', this.xpBar), h('div.xp', this.xpL, this.xpR));
    this.time = h('div.time'); this.day = h('div.sub'); this.energyBar = h('i'); this.shift = h('div.sub');
    this.tr = h('div.hud-tr', h('div.box', h('div.sub', 'ENERGY'), h('div.energy', h('div.bar', this.energyBar)), this.shift), h('div.box', this.time, this.day));
    this.zone = h('div.hud-zone'); this.obj = h('div.hud-obj');
    this.prompt = h('button.prompt.hidden', { type: 'button', 'aria-label': 'Use' }); this.prompt.onclick = () => this.g.interact();
    // big action button for touch screens (lights up when something can be used)
    this.act = h('button.act-btn.hidden', { onclick: () => this.g.interact() }, h('span.ic', '👆'), h('span', 'TAP'));
    // compass: arrow toward the next place to go, with its name and distance
    this.gArrow = h('div.g-arrow'); this.gArrow.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M12 2 L20 20 L12 15.5 L4 20 Z" fill="#7dffe9" stroke="#0b3b36" stroke-width="1"/></svg>'; this.gText = h('b'); this.gDist = h('span');
    this.compass = h('div.guide.hidden', h('div.g-dial', this.gArrow), h('div.g-txt', this.gText, this.gDist));
    this.map = h('canvas.minimap', { width: 380, height: 380 });
    const qb = (key, icon, label, fn) => h('button.btn.small', { onclick: fn }, h('span.kbd', key), h('span.ic', icon), h('span.lbl', ' ' + label));
    this.bl = h('div.hud-bl', qb('Tab', '📱', 'Tablet', () => this.g.openTablet()), qb('P', '🛏️', 'Patients', () => this.g.openTablet('patients')), qb('Q', '📚', 'Practice', () => this.g.openTablet('practice')), qb('M', '🗺️', 'Map', () => this.g.openMapHelp()));
    this.joy = h('div.joy', h('i'));
    this.alert = h('div.alert-banner.hidden'); this.alert.onclick = () => this.g.goToAlert();
    this.root = h('div.passthru', this.tl, this.tr, this.zone, this.obj, this.compass, this.prompt, this.act, this.map, this.bl, this.alert, this.joy);
    this.root.style.cssText = 'position:fixed;inset:0;pointer-events:none';
    [this.prompt, this.act, this.bl, this.alert].forEach((e) => (e.style.pointerEvents = 'auto'));
    document.getElementById('ui').append(this.root);
    this.buildMapBase();
  }
  show(v) { this.root.classList.toggle('hidden', !v); }
  update() {
    const S = this.g.store.state; if (!S) return;
    const R = NURSE_RANKS[S.rank];
    this.name.textContent = `${S.profile.name}`;
    this.rank.textContent = `${R.title}`;
    const lvl = levelOf(S.xp);
    this.xpBar.style.width = `${lvl.frac * 100}%`; this.xpL.textContent = `Knowledge level ${lvl.level}`; this.xpR.textContent = `${S.xp.toLocaleString()} XP`;
    this.time.textContent = fmtClock(S.minutes); this.day.textContent = `Day ${S.day} · ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][(S.day + 0) % 7]}`;
    this.energyBar.style.width = `${S.energy}%`;
    this.shift.textContent = S.onShift ? `ON SHIFT · ${fmtClock(S.minutes - S.shiftStart + 0 < 0 ? 0 : S.minutes - S.shiftStart).replace(':', 'h ')}m` : 'Off duty';
    this.shift.style.color = S.onShift ? '#7dffb0' : '';
  }
  /** Joystick drawn every touch move (not on the slow HUD tick) so it feels instant. */
  drawJoy(origin, j) {
    const el = this.joy; el.classList.toggle('active', !!origin);
    if (origin) { el.style.left = `${origin.x - 56}px`; el.style.top = `${origin.y - 56}px`; el.style.bottom = 'auto'; }
    else { el.style.left = ''; el.style.top = ''; el.style.bottom = ''; }
    el.firstChild.style.transform = `translate(${j.x * 40}px, ${j.y * 40}px)`;
  }
  setZone(t) { if (this._z !== t) { this._z = t; this.zone.textContent = t || ''; this.zone.classList.toggle('hidden', !t); } }
  /** Objective panel; with a patient it gets a "Go" button that walks you there. */
  setObjective(title, text, p) {
    const key = `${title}|${text}|${p?.pid ?? ''}`; if (key === this._ok) return; this._ok = key;
    this.obj.innerHTML = ''; if (!text) { this.obj.classList.add('hidden'); return; } this.obj.classList.remove('hidden'); this.obj.append(h('b', title), text);
    void p;
  }
  /** The big "Go there" button in the middle of the screen: one press and
   *  the nurse walks to the next patient on their own. */
  setGo(p) {
    if (!this.go) { this.go = h('button.go-center.hidden', { onclick: (e) => { e.stopPropagation(); const t = this._goP; if (t) this.g.travelTo(t); } }); this.root.append(this.go); }
    const slot = p && this.g.cases.slot(p.slotId);
    const key = p ? `${p.pid}|${slot?.label}` : '';
    if (key === this._goK) return; this._goK = key; this._goP = p;
    this.go.classList.toggle('hidden', !p); this.go.innerHTML = '';
    if (p) this.go.append(h('span.go-ic', '🚶'), h('span', h('b', 'Go there'), h('small', `${p.name} · ${slot?.label || ''}${slot?.y > 2 ? ' (Floor 2)' : ''}`)));
  }
  /** "Walking to…" chip while the nurse walks on their own (automatic: no stopping). */
  setTravel(text, pearl) {
    if (!this.trav) { this.trav = h('div.travel-chip.hidden'); this.root.append(this.trav); }
    if (!this.pearl) { this.pearl = h('div.travel-pearl.hidden'); this.root.append(this.pearl); }
    this.trav.classList.toggle('hidden', !text); this.trav.innerHTML = '';
    if (text) this.trav.append(h('span', text), h('span.small.mute', 'automatic'));
    // the walk is learning time: one fact about the patient you are going to
    this.pearl.classList.toggle('hidden', !(text && pearl)); this.pearl.textContent = text && pearl ? pearl : '';
  }
  setPrompt(label) {
    if (this._p === label) return; this._p = label;
    this.act.classList.toggle('hidden', !label);
    if (!label) return this.prompt.classList.add('hidden');
    this.prompt.classList.remove('hidden'); this.prompt.innerHTML = '';
    const touch = document.documentElement.classList.contains('v-touch');
    this.prompt.append(touch ? h('span.tap', '👆') : h('span.key-e', 'E'), h('span.pl', touch ? 'TAP' : 'PRESS'), h('span.plabel', label));
    this.act.lastChild.textContent = 'TAP';
  }
  /** Compass toward the next step: arrow relative to where the camera faces. */
  setGuide(step, P, cam) {
    if (!step) { this.compass.classList.add('hidden'); return; }
    this.compass.classList.remove('hidden');
    cam.getWorldDirection(_fwd); _fwd.y = 0; _fwd.normalize();
    const dx = step.pos.x - P.position.x, dz = step.pos.z - P.position.z;
    const a = Math.atan2(dx * -_fwd.z + dz * _fwd.x, dx * _fwd.x + dz * _fwd.z);
    const d = Math.hypot(dx, dz);
    this.gArrow.style.transform = `rotate(${a}rad)`;
    const txt = step.final ? step.label : `${step.step} → ${step.label}`;
    if (this._gt !== txt) { this._gt = txt; this.gText.textContent = txt; }
    this.gDist.textContent = d < 2.5 ? (this._p ? 'You are here — ' + (document.documentElement.classList.contains('v-touch') ? 'tap TAP' : 'press E') : 'You are here') : `${Math.round(d)} m`;
  }
  setAlert(text) { if (!text) return this.alert.classList.add('hidden'); this.alert.classList.remove('hidden'); this.alert.textContent = text; }

  buildMapBase() {
    const S = 2; // px per metre
    const W = 900 * S; const c = document.createElement('canvas'); c.width = W; c.height = W; const x = c.getContext('2d');
    const tx = (v) => (v + 450) * S;
    x.fillStyle = '#2c3d2a'; x.fillRect(0, 0, W, W);
    x.fillStyle = '#596670'; x.fillRect(tx(-400), tx(-400), 800 * S, 800 * S);
    x.fillStyle = '#1f2a31'; for (const r of ROADS) x.fillRect(tx(r.x0), tx(r.z0), (r.x1 - r.x0) * S, (r.z1 - r.z0) * S);
    x.fillStyle = '#3b6b3a'; x.fillRect(tx(-30), tx(12), 40 * S, 60 * S);
    const reg = this.g.world.reg;
    for (const k of reg.colliders) {
      if (k.y1 - k.y0 < 1.5 || k.y0 > 3) continue;
      const w = k.maxX - k.minX, d = k.maxZ - k.minZ; if (w * d > 3000) continue;
      x.fillStyle = w > 6 && d > 6 ? '#b8c2c8' : '#e7edf0'; x.fillRect(tx(k.minX), tx(k.minZ), Math.max(1, w * S), Math.max(1, d * S));
    }
    x.fillStyle = '#c73b47'; x.font = `bold ${14 * S}px sans-serif`; x.textAlign = 'center';
    x.fillText('✚', tx(0), tx(-40));
    x.fillStyle = '#ffe08a'; x.fillText('⌂', tx(26), tx(22));
    this.mapBase = c; this.mapScale = S;
  }
  drawMap(player, markers = []) {
    const ctx = this.map.getContext('2d'); const W = this.map.width; const S = this.mapScale; const zoom = 1.6;
    ctx.save(); ctx.clearRect(0, 0, W, W);
    ctx.beginPath(); ctx.arc(W / 2, W / 2, W / 2, 0, 7); ctx.clip();
    ctx.translate(W / 2, W / 2); ctx.rotate(player.camYaw + Math.PI); ctx.scale(zoom, zoom);
    ctx.drawImage(this.mapBase, -(player.position.x + 450) * S, -(player.position.z + 450) * S);
    for (const m of markers) {
      ctx.fillStyle = m.color || '#ff5a6f'; ctx.beginPath(); ctx.arc((m.x - player.position.x) * S, (m.z - player.position.z) * S, m.r || 5, 0, 7); ctx.fill();
      if (m.ring) { ctx.strokeStyle = m.color; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc((m.x - player.position.x) * S, (m.z - player.position.z) * S, 10 + Math.sin(performance.now() / 200) * 3, 0, 7); ctx.stroke(); }
    }
    ctx.restore();
    // player arrow (always up)
    ctx.save(); ctx.translate(W / 2, W / 2); ctx.rotate(-(player.yaw - player.camYaw));
    ctx.fillStyle = '#2bd3c0'; ctx.strokeStyle = '#012'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(11, 12); ctx.lineTo(0, 6); ctx.lineTo(-11, 12); ctx.closePath(); ctx.stroke(); ctx.fill(); ctx.restore();
    ctx.fillStyle = '#fff'; ctx.font = 'bold 22px sans-serif'; ctx.textAlign = 'center'; ctx.save(); ctx.translate(W / 2, W / 2); ctx.rotate(player.camYaw + Math.PI); ctx.fillText('N', 0, -W / 2 + 26); ctx.restore();
  }
}

/** Knowledge levels: smooth curve, each level needs more XP. */
export function levelOf(xp) {
  let level = 1, need = 300, acc = 0;
  while (xp >= acc + need) { acc += need; level++; need = Math.round(need * 1.12 + 40); }
  return { level, frac: (xp - acc) / need, toNext: acc + need - xp };
}
