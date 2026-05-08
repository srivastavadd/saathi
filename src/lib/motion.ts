/**
 * Centralised motion variants. Keep durations in lockstep with Tailwind tokens
 * (instant/quick/standard/soft/slow) and easing curves with the design system.
 */
export const dur = {
  instant: 0,
  quick: 0.12,
  standard: 0.24,
  soft: 0.4,
  slow: 0.72,
} as const;

export const ease = {
  out: [0.16, 1, 0.3, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
  soft: [0.4, 0, 0.2, 1] as const,
};

// Used for screen entrances (Welcome, Today loads, etc.)
export const fadeUp = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -4 },
  transition: { duration: dur.standard, ease: ease.out },
};

// Care-zone entrances (slower)
export const fadeUpSoft = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
  transition: { duration: dur.soft, ease: ease.soft },
};

// Sheet rise
export const sheetRise = {
  initial: { y: "100%" },
  animate: { y: 0 },
  exit: { y: "100%" },
  transition: { duration: dur.standard, ease: ease.out },
};

// Stagger for lists like S04 timeline
export const staggerParent = {
  animate: { transition: { staggerChildren: 0.06 } },
};

export const staggerChild = {
  initial: { opacity: 0, y: 4 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: dur.standard, ease: ease.out },
};
