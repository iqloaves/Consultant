import { World } from './world/world.js';
import { audio } from './core/audio.js';
const w = new World(document.getElementById('game'), { quality: new URLSearchParams(location.search).get('q') || 'high', audio });
window.__world = w;
w.build().then(() => {
  const p = w.createPlayer({ female: true, skin: 2, hairStyle: 'bun' });
  const sp = new URLSearchParams(location.search);
  const x = +(sp.get('x') ?? 0), z = +(sp.get('z') ?? -8), y = +(sp.get('y') ?? 0.12), yaw = +(sp.get('yaw') ?? Math.PI);
  p.teleport({ x, y, z, copy() {} } && new (p.position.constructor)(x, y, z), yaw);
  p.indoor = sp.get('in') === '1';
  w.engine.setTimeOfDay(+(sp.get('t') ?? 10));
  w.engine.onUpdate((dt, t) => { p.update(dt); w.city.update(dt, t, p); w.hospital.update(dt, p); w.apartment.update(dt); w.updateNPCs(dt); w.lights.update(dt, p.position, w.engine.nightFactor); w.engine.followShadow(p.position); for (const m of w.hospital.monitors) m.update(dt); });
  w.engine.start();
  window.__ready = true;
});
