// Automatic graphics quality from the network connection and the device.
// Used whenever the player has not picked a quality themselves (Settings →
// Graphics quality → Auto). Slow or data-saving connections get lighter
// graphics; fast connections on capable devices get richer ones.
const conn = () => navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
const mobile = () => matchMedia('(pointer: coarse)').matches;

export function autoQuality() {
  const c = conn();
  const mem = navigator.deviceMemory || 4; const cores = navigator.hardwareConcurrency || 4;
  const strong = mem >= 6 && cores >= 6;
  let net = 'fast';
  if (c) {
    const t = c.effectiveType || '4g'; const down = c.downlink ?? 10;
    if (c.saveData || t === 'slow-2g' || t === '2g') net = 'slow';
    else if (t === '3g' || down < 1.5) net = 'mid';
    else if (down < 5) net = 'ok';
  }
  if (net === 'slow') return 'low';
  if (mobile()) return net === 'fast' && strong ? 'medium' : 'low';
  if (net === 'mid') return 'low';
  if (net === 'ok') return 'medium';
  return strong ? 'high' : 'medium';
}

export function describeNetwork() {
  const c = conn(); if (!c) return 'network speed unknown';
  return `${c.saveData ? 'data saver, ' : ''}${c.effectiveType || '?'}${c.downlink != null ? `, ~${c.downlink} Mbps` : ''}`;
}

/** Call fn when the connection changes (where the browser reports it). */
export function onNetworkChange(fn) { conn()?.addEventListener?.('change', fn); }
