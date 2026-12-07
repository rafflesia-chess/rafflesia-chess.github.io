const EASE = "cubic-bezier(.2,.8,.2,1)";

export const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export const come = (e, from, delay, duration, easing = EASE) =>
  e.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: "none" }], { duration, delay, easing, fill: "backwards" });

export const riseIn = (e) => { if (!still()) come(e, "translateY(24px) scale(.97)", 0, 450); };
