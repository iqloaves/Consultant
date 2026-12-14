// Accessibility settings: text size and calm mode (no pulsing/flashing).
export function applyAccess(settings = {}) {
  const r = document.documentElement;
  r.style.setProperty('--ts', String(settings.textSize || 1));
  r.classList.toggle('calm', !!settings.calm || matchMedia('(prefers-reduced-motion: reduce)').matches);
}
