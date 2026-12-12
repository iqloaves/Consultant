// Animated rhythm-strip renderer for ECG items and bedside monitors.
// Waveforms are synthesised from Gaussian components per beat.
import { mulberry } from '../data/questions/common.js';

const g = (t, mu, sig, amp) => amp * Math.exp(-((t - mu) ** 2) / (2 * sig * sig));
function beat(t, o = {}) {
  // t in seconds from beat start; normal PQRST
  const p = o.noP ? 0 : g(t, 0.1, 0.025, 0.12);
  const wide = o.wide ? 2.6 : 1;
  const qrs = g(t, 0.2 + (o.pr || 0), 0.008 * wide, -0.12) + g(t, 0.22 + (o.pr || 0), 0.012 * wide, o.amp || 1.0) + g(t, 0.245 + (o.pr || 0), 0.012 * wide, -0.22);
  const tw = g(t, 0.42 + (o.pr || 0) + (o.wide ? 0.05 : 0), 0.05 * (o.wide ? 1.4 : 1), (o.tinv ? -0.3 : 0.28) * (o.tamp || 1));
  return p + qrs + tw;
}

/** Build a sampler v(t) for a rhythm id at a rate. */
export function rhythmSampler(id, hr = 75, seed = 1) {
  const r = mulberry(seed * 9973 + 7);
  const beats = []; // [start, opts]
  const T = 40; let t = 0;
  const rr = 60 / Math.max(hr, 1);
  if (id === 'vf' || id === 'asys' || id === 'torsades') {
    return (x) => {
      if (id === 'asys') return Math.sin(x * 1.3) * 0.02 + (r() - 0.5) * 0.01;
      if (id === 'vf') return 0.35 * Math.sin(x * 31) * Math.sin(x * 2.3 + 1) + 0.25 * Math.sin(x * 23 + Math.sin(x * 3)) + (r() - 0.5) * 0.05;
      const env = 0.4 + 0.6 * Math.abs(Math.sin(x * 1.4));
      return env * Math.sin(x * 2 * Math.PI * (hr / 60)) * 0.9;
    };
  }
  let n = 0, prBase = 0;
  while (t < T) {
    let o = {}; let next = rr;
    switch (id) {
      case 'af': o = { noP: true }; next = rr * (0.6 + r() * 0.8); break;
      case 'aflutter': o = { noP: true }; break;
      case 'svt': o = { noP: true }; break;
      case 'vt': o = { noP: true, wide: true, amp: 1.2, tinv: true }; break;
      case 'avb1': o = { pr: 0.14 }; break;
      case 'avb2m1': { const k = n % 4; o = { pr: 0.04 + k * 0.08, drop: k === 3 }; break; }
      case 'avb2m2': o = { pr: 0.06, drop: n % 3 === 2 }; break;
      case 'avb3': o = { noP: true, wide: true, amp: 0.9 }; break;
      case 'pvc': if (n % 5 === 3) { o = { noP: true, wide: true, amp: 1.3, tinv: true }; next = rr * 0.7; } else if (n % 5 === 4) { next = rr * 1.3; } break;
      default: break;
    }
    beats.push([t, o]); t += next; n++;
  }
  const pWaves = [];
  if (id === 'avb3') { for (let x = 0.05; x < T; x += 60 / 80) pWaves.push(x); }
  return (x) => {
    let v = 0;
    for (let i = 0; i < beats.length; i++) {
      const [s, o] = beats[i]; const dt = x - s;
      if (dt < -0.1) break; if (dt > 0.9) continue;
      if (o.drop) v += g(dt, 0.1, 0.025, 0.12); else v += beat(dt, o);
    }
    if (id === 'af') v += 0.035 * Math.sin(x * 37) + 0.025 * Math.sin(x * 53 + 1);
    if (id === 'aflutter') { const ph = (x * 5) % 1; v += -0.18 * (ph < 0.8 ? ph / 0.8 : (1 - ph) / 0.2) + 0.09; }
    if (id === 'avb3') for (const p of pWaves) { const d = x - p; if (d > -0.1 && d < 0.2) v += g(d, 0.05, 0.025, 0.12); }
    return v + (r() - 0.5) * 0.012;
  };
}

/** Animated strip on a canvas. Returns a stop function. */
export function drawStrip(canvas, rhythm, hr, seed = 1, color = '#45ff8a') {
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(2, devicePixelRatio || 1);
  const W = (canvas.width = canvas.clientWidth * dpr), H = (canvas.height = canvas.clientHeight * dpr);
  const f = rhythmSampler(rhythm, hr, seed);
  const secs = 6; let t0 = performance.now(); let raf = 0; let head = 0;
  const pts = new Float32Array(Math.ceil(W));
  for (let i = 0; i < pts.length; i++) pts[i] = f((i / W) * secs);
  const grid = () => {
    ctx.fillStyle = '#031208'; ctx.fillRect(0, 0, W, H);
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += W / (secs * 5)) { ctx.strokeStyle = Math.round(x / (W / (secs * 5))) % 5 === 0 ? 'rgba(60,180,90,.28)' : 'rgba(60,180,90,.1)'; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += W / (secs * 5)) { ctx.strokeStyle = 'rgba(60,180,90,.1)'; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  };
  const loop = (now) => {
    const el = (now - t0) / 1000;
    const total = el % (secs * 2);
    head = Math.min(W, Math.floor((Math.min(total, secs) / secs) * W));
    grid();
    ctx.strokeStyle = color; ctx.lineWidth = 2 * dpr; ctx.shadowColor = color; ctx.shadowBlur = 6 * dpr; ctx.beginPath();
    const end = total > secs ? W : head;
    for (let i = 0; i < end; i++) { const y = H * 0.62 - pts[i] * H * 0.42; i ? ctx.lineTo(i, y) : ctx.moveTo(i, y); }
    ctx.stroke(); ctx.shadowBlur = 0;
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return () => cancelAnimationFrame(raf);
}
