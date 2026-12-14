// "Key words explained" box shown under rationales: every difficult word in
// the question, answer and rationale, broken down in plain language.
import { h } from './dom.js';
import { findTerms } from '../data/glossary.js';

export function termsBox(...texts) {
  const terms = findTerms(texts.filter(Boolean).join(' \n '), 5);
  if (!terms.length) return null;
  return h('div.terms', h('div.terms-h', '📖 Key words explained'), terms.map((t) => h('div.term', h('b', t.term), ' — ', t.def)));
}
