// A small Rust syntax highlighter for the course figures (CodeTrace, Quiz).
// Ordinary ```rust code blocks in lessons are highlighted by Astro (Shiki);
// figures need their own so each line can be lit up separately.
//
// Comments may be bilingual: `// {English text|বাংলা লেখা}` shows the English
// half in English mode and the Bangla half in Bangla mode.

const KEYWORDS = new Set(
  'as async await break const continue crate dyn else enum extern fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait type unsafe use where while'.split(' '),
);
const LITERALS = new Set(['true', 'false']);
const PRIMS = new Set('i8 i16 i32 i64 i128 isize u8 u16 u32 u64 u128 usize f32 f64 bool char str'.split(' '));

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function comment(text: string): string {
  // `// {en|bn}` → two language spans
  const m = text.match(/^(\/\/\s*)\{([^|}]*)\|([^}]*)\}\s*$/);
  if (!m) return `<span class="hl-c">${esc(text)}</span>`;
  return `<span class="hl-c tx tx-short"><span class="l-en" lang="en">${esc(m[1] + m[2])}</span><span class="l-bn" lang="bn">${esc(m[1] + m[3])}</span></span>`;
}

const TOKEN =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*"?)|('(?:[^'\\]|\\.)')|('[a-z_]\w*)|(\b\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d+)?(?:_?(?:[iu](?:8|16|32|64|128|size)|f32|f64))?\b)|([A-Za-z_]\w*!)|([A-Za-z_]\w*)(?=\s*(?:::<[^>]*>)?\()|([A-Za-z_]\w*)/gm;

/** Highlight one line of Rust. Returns HTML. */
export function highlightLine(line: string): string {
  let out = '';
  let last = 0;
  for (const m of line.matchAll(TOKEN)) {
    out += esc(line.slice(last, m.index));
    last = m.index! + m[0].length;
    const [tok, c, str, chr, life, num, mac, fn, word] = m;
    if (c) out += comment(c);
    else if (str || chr) out += `<span class="hl-s">${esc(tok)}</span>`;
    else if (life) out += `<span class="hl-l">${esc(tok)}</span>`;
    else if (num) out += `<span class="hl-n">${esc(tok)}</span>`;
    else if (mac) out += `<span class="hl-m">${esc(tok)}</span>`;
    else if (fn) out += KEYWORDS.has(fn) ? `<span class="hl-k">${fn}</span>` : `<span class="hl-f">${esc(fn)}</span>`;
    else if (word) {
      if (KEYWORDS.has(word)) out += `<span class="hl-k">${word}</span>`;
      else if (LITERALS.has(word)) out += `<span class="hl-n">${word}</span>`;
      else if (PRIMS.has(word) || /^[A-Z]/.test(word)) out += `<span class="hl-t">${esc(word)}</span>`;
      else out += esc(word);
    }
  }
  return out + esc(line.slice(last));
}

/** Split a code sample into lines, dropping one leading and trailing blank line. */
export function codeLines(code: string): string[] {
  return code.replace(/^\n/, '').replace(/\n\s*$/, '').split('\n');
}

export function highlight(code: string, lang: 'rust' | 'text' = 'rust'): string[] {
  return codeLines(code).map((l) => (lang === 'rust' ? highlightLine(l) : esc(l)));
}
