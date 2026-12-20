// Medical equipment and machines: the library and its practice questions.
//
// Source format (template strings in e*.js):
//   # Category | picture key | default how to use | default safety and care
//   Name | what it is used for | why it is designed or used this way | how to use | safety and care
// The last two fields are optional: empty means the category default applies.
// Generic names only: no brand or trademarked product names.

export function parseEquipment(src) {
  const out = []; let cat = null;
  for (const raw of src.split('\n')) {
    const line = raw.trim(); if (!line || line.startsWith('//')) continue;
    if (line.startsWith('# ')) { const [name, pic, how, safety] = line.slice(2).split(' | ').map((s) => s?.trim()); cat = { name, pic, how, safety }; continue; }
    if (!cat) continue;
    const [n, use, why, how, safety] = line.split(' | ').map((s) => s?.trim());
    if (!n || !use || !why) throw new Error(`Equipment line incomplete: ${line}`);
    out.push({ id: hash(`${cat.name}|${n}`), n, cat: cat.name, pic: cat.pic, use, why, how: how || cat.how, safety: safety || cat.safety, ownHow: !!how, ownSafety: !!safety });
  }
  return out;
}
// short stable id (kept small because progress is saved per item)
const hash = (s) => { let x = 5381; for (let i = 0; i < s.length; i++) x = ((x * 33) ^ s.charCodeAt(i)) >>> 0; return x.toString(36); };
