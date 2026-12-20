// Medical equipment and machines: loaded on demand (the data is large), so it
// lands in its own download chunk and costs nothing until opened.
import { parseEquipment } from './build.js';

let cache = null;
export function loadEquipment() {
  return (cache ??= import('./files.js').then(({ SOURCES }) => {
    const items = SOURCES.flatMap(parseEquipment);
    const cats = [...new Set(items.map((e) => e.cat))];
    const byId = new Map(items.map((e) => [e.id, e]));
    return { items, cats, byId };
  }));
}
