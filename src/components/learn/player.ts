// Shared step player for animated figures.
//
// A figure renders <FigControls /> inside its root element and calls
// `stepper()` with how many steps it has and a `render(i)` function that
// draws step i. The player wires the buttons, plays once when the figure
// scrolls into view, and respects "reduce motion" (no autoplay).

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Run `fn` once when `el` is mostly on screen. */
export function onVisible(el: Element, fn: () => void) {
  if (!('IntersectionObserver' in window)) return fn();
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        fn();
      }
    },
    { threshold: 0.45 },
  );
  io.observe(el);
}

type StepperOptions = {
  root: HTMLElement;
  count: number;
  render: (i: number) => void;
  /** Milliseconds per step while playing. A function lets steps differ. */
  interval?: number | ((i: number) => number);
  /** Play once when scrolled into view (never with reduce motion). */
  autoplay?: boolean;
};

export function stepper({ root, count, render, interval = 1900, autoplay = true }: StepperOptions) {
  const playBtn = root.querySelector<HTMLButtonElement>('[data-act="play"]');
  const progress = root.querySelector<HTMLElement>('[data-progress]');
  const playLabel = playBtn?.querySelector<HTMLElement>('[data-label]');
  const labels = {
    play: playBtn?.dataset.play ?? 'Play',
    pause: playBtn?.dataset.pause ?? 'Pause',
    again: playBtn?.dataset.again ?? 'Replay',
  };
  const digits = root.closest('[lang="bn"]') || document.documentElement.lang === 'bn' ? '০১২৩৪৫৬৭৮৯' : null;
  const num = (n: number) => (digits ? String(n).replace(/\d/g, (d) => digits[+d]) : String(n));

  let i = 0;
  let timer: number | undefined;

  const show = (next: number) => {
    i = Math.max(0, Math.min(count - 1, next));
    render(i);
    if (progress) progress.textContent = `${num(i + 1)} / ${num(count)}`;
    root.dataset.step = String(i);
  };
  const setPlaying = (on: boolean) => {
    root.toggleAttribute('data-playing', on);
    playBtn?.setAttribute('aria-pressed', String(on));
    if (playLabel) playLabel.textContent = on ? labels.pause : i >= count - 1 ? labels.again : labels.play;
  };
  const stop = () => {
    window.clearTimeout(timer);
    timer = undefined;
    setPlaying(false);
  };
  const tick = () => {
    const wait = typeof interval === 'function' ? interval(i) : interval;
    timer = window.setTimeout(() => {
      if (i >= count - 1) return stop();
      show(i + 1);
      tick();
    }, wait);
  };
  const play = () => {
    if (i >= count - 1) show(0);
    setPlaying(true);
    tick();
  };

  root.querySelectorAll<HTMLButtonElement>('[data-act]').forEach((b) =>
    b.addEventListener('click', () => {
      const act = b.dataset.act;
      if (act === 'play') return timer ? stop() : play();
      stop();
      if (act === 'next') show(i + 1);
      if (act === 'prev') show(i - 1);
      if (act === 'reset') show(0);
      setPlaying(false);
    }),
  );
  // Arrow keys move through steps when focus is inside the figure.
  root.addEventListener('keydown', (e) => {
    if ((e.target as HTMLElement).matches('input, select, textarea')) return;
    if (e.key === 'ArrowRight') { stop(); show(i + 1); setPlaying(false); }
    if (e.key === 'ArrowLeft') { stop(); show(i - 1); setPlaying(false); }
  });

  show(0);
  setPlaying(false);
  if (autoplay && !reducedMotion()) onVisible(root, play);
  return { show, play, stop, get index() { return i; } };
}
