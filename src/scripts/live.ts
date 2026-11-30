// Shared by the illustrated mockups. Each mockup says what one step does; this runs the steps while it is on screen.

export const later = (ms: number, fn: () => void) => setTimeout(fn, ms);

// Runs `step` every `every` ms while `root` is at least 40% visible. A step that has started always finishes.
// With reduced motion, or without IntersectionObserver, nothing runs and the page keeps its resting state.
export function liveLoop(root: HTMLElement, step: () => void, every = 6500) {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let loop: ReturnType<typeof setInterval> | undefined;
  new IntersectionObserver(
    ([entry]) => {
      clearInterval(loop);
      if (entry.isIntersecting) {
        later(600, step);
        loop = setInterval(step, every);
      }
    },
    { threshold: 0.4 },
  ).observe(root);
}

// Moves elements smoothly from where they were to where `change` puts them (the FLIP technique).
// Elements that were hidden before the change are left to their own entrance animation.
export function flip(elements: Iterable<HTMLElement>, change: () => void, ms = 600) {
  const list = [...elements];
  const before = new Map(list.map((el) => [el, el.getBoundingClientRect()]));
  change();
  for (const el of list) {
    const a = before.get(el)!;
    const b = el.getBoundingClientRect();
    if (!a.width || !b.width) continue;
    const dx = a.left - b.left;
    const dy = a.top - b.top;
    if (dx || dy) el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: ms, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
  }
}

// Counts the number in `el` up (or down) to `to`.
export function countTo(el: HTMLElement, to: number, ms = 800) {
  const from = Number(el.dataset.v ?? to);
  el.dataset.v = String(to);
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / ms);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(from + (to - from) * eased).toLocaleString("en");
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
