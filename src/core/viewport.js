// Landscape-only viewport. On a touch device held upright the whole page is
// turned 90° (html.force-land) so the game appears in landscape straight away;
// this module keeps the layout classes, the --vw/--vh units and touch
// coordinates in step with the game's own (landscape) width and height.
const root = document.documentElement;
const coarse = matchMedia('(pointer: coarse)');

export const isForced = () => root.classList.contains('force-land');
/** Width and height of the game as the player sees it. */
export const viewW = () => (isForced() ? innerHeight : innerWidth);
export const viewH = () => (isForced() ? innerWidth : innerHeight);
/** A touch/pointer position in game coordinates. */
export const pointXY = (e) => (isForced() ? { x: e.clientY, y: innerWidth - e.clientX } : { x: e.clientX, y: e.clientY });

function apply() {
  const force = coarse.matches && innerHeight > innerWidth;
  root.classList.toggle('force-land', force);
  const w = force ? innerHeight : innerWidth, h = force ? innerWidth : innerHeight;
  const b = document.body;
  if (b) { b.style.width = force ? `${w}px` : ''; b.style.height = force ? `${h}px` : ''; }
  root.style.setProperty('--vw', `${w / 100}px`); root.style.setProperty('--vh', `${h / 100}px`);
  root.classList.toggle('v-narrow', w <= 760);
  root.classList.toggle('v-short', h <= 520);
  root.classList.toggle('v-xs', w <= 520);
  root.classList.toggle('v-touch', coarse.matches);
}

let last = '';
function check() {
  const key = `${innerWidth}x${innerHeight}:${coarse.matches}`;
  if (key === last) return; last = key; apply();
  // let the renderer and anything else sized from the window catch up
  dispatchEvent(new Event('resize'));
}
apply();
addEventListener('resize', () => { const k = `${innerWidth}x${innerHeight}:${coarse.matches}`; if (k !== last) { last = k; apply(); } });
addEventListener('orientationchange', () => setTimeout(check, 250));
coarse.addEventListener?.('change', check);
