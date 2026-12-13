// Compact constructor for catalogue entries.
// C(name, system, unit, key features, typical vitals, [confirm test, finding],
//   [[test, expected abnormal finding]], [[differential, how to rule it out]],
//   [nursing diagnoses], [nursing interventions], [first-line medical management],
//   [[sudden event, what to do]], complications, [discharge teaching])
export const C = (n, s, u, f, v, dx, t, ro, nd, i, m, e, c, ed) => ({ n, s, u, f, v, dx, t, ro, nd, i, m, e, c, ed });
