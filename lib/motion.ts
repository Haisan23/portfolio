/** Shared easing curves so every animation on the site feels like one system. */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const; // expo-out: reveals
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const; // quart-in-out: curtains, wipes

/** Wraps a value into the [min, max) range (used by the velocity marquee). */
export function wrap(min: number, max: number, v: number) {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
}

/** Sets --mx/--my on an element for CSS spotlight effects, without React re-renders. */
export function trackPointer(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}
