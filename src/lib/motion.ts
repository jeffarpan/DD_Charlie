export const ease = {
  out: "expo.out",
  inOut: "power4.inOut",
  soft: "power3.out",
  pop: "back.out(2)",
} as const;

export const dur = { xs: 0.3, sm: 0.6, md: 0.9, lg: 1.2, xl: 1.6 } as const;

export const stagger = { chars: 0.025, words: 0.06, lines: 0.1, items: 0.08 } as const;

/** Matches public/video/logo-reveal.mp4 (5.03s). */
export const PRELOADER_DURATION = 5;

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export function isTouchDevice(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: none), (pointer: coarse)").matches;
}
