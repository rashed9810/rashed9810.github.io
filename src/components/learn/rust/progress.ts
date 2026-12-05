// Course progress, kept only in the reader's browser (localStorage).

const KEY = 'rust-course.v1';
type Saved = { done: string[]; last?: string };

export function load(): Saved {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || '{}');
    return { done: Array.isArray(s.done) ? s.done : [], last: typeof s.last === 'string' ? s.last : undefined };
  } catch {
    return { done: [] };
  }
}

function save(s: Saved) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
}

export const isDone = (slug: string) => load().done.includes(slug);

export function markDone(slug: string, on: boolean) {
  const s = load();
  s.done = s.done.filter((x) => x !== slug);
  if (on) s.done.push(slug);
  save(s);
}

export function setLast(slug: string) {
  const s = load();
  s.last = slug;
  save(s);
}
