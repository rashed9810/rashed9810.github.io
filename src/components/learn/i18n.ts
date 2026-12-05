// Bilingual text helpers for guides and figures.
//
// A piece of text is either a plain string (same in every language, e.g.
// "Embedding") or { en, bn }. Both languages are always rendered as two spans
// (.l-en and .l-bn); CSS shows the right one for the reader's choice, which
// lives on <html data-lang="en | bn | both">. So switching language never
// needs a re-render, except for figures whose example data itself changes.

export type Lang = 'en' | 'bn' | 'both';
export type Text = string | { en: string; bn: string };

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
export const bnDigits = (s: string | number) => String(s).replace(/\d/g, (d) => BN_DIGITS[+d]);

/** A number or numeric string in both scripts: 0.94 / ০.৯৪ */
export const num = (s: string | number): Text => ({ en: String(s), bn: bnDigits(s) });

export const en = (t: Text) => (typeof t === 'string' ? t : t.en);
export const bn = (t: Text) => (typeof t === 'string' ? t : t.bn);

/** Join several Text values into one, language by language. */
export const join = (...parts: Text[]): Text => ({ en: parts.map(en).join(''), bn: parts.map(bn).join('') });

// ---------- Browser side ----------

export const STORAGE_KEY = 'guide-lang';

export const getLang = (): Lang => {
  const l = document.documentElement.dataset.lang;
  return l === 'bn' || l === 'both' ? l : 'en';
};
/** The single language to use when a figure can only show one (example data). */
export const dataLang = (): 'en' | 'bn' => (getLang() === 'bn' ? 'bn' : 'en');

export const onLangChange = (fn: (l: Lang) => void) =>
  document.addEventListener('guide-lang', (e) => fn((e as CustomEvent<Lang>).detail));

/** Build the two-span node for a Text. `short` labels show English only in "Both" mode. */
export function txNode(t: Text, short = false): Node {
  if (typeof t === 'string') return document.createTextNode(t);
  const wrap = document.createElement('span');
  wrap.className = short ? 'tx tx-short' : 'tx';
  const e = document.createElement('span');
  e.className = 'l-en';
  e.lang = 'en';
  e.textContent = t.en;
  const b = document.createElement('span');
  b.className = 'l-bn';
  b.lang = 'bn';
  b.textContent = t.bn;
  wrap.append(e, b);
  return wrap;
}

export function setTx(el: Element, t: Text, short = false) {
  el.replaceChildren(txNode(t, short));
}
