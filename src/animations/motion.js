// Shared easing curves, springs and variants for the whole site.
// Only transform, opacity and clip-path are ever animated.

export const EASE_OUT = [0.16, 1, 0.3, 1];
export const EASE_IN = [0.7, 0, 0.84, 0];
export const EASE_IN_OUT = [0.76, 0, 0.24, 1];

// Hover / tap feedback
export const SPRING_PRESS = { type: "spring", stiffness: 400, damping: 17 };
// Shared-layout indicators (nav underline, filter pill)
export const SPRING_LAYOUT = { type: "spring", stiffness: 400, damping: 34 };

// Route transition timing (seconds). One phase (cover or uncover) is
// PANEL_DURATION + PANEL_STAGGER * (CURTAIN_PANELS - 1) ~= 0.5s,
// so a full curtain route change is ~1s.
export const CURTAIN_PANELS = 4;
export const PANEL_DURATION = 0.4;
export const PANEL_STAGGER = 0.035;
// When the page content starts cascading in, relative to the page mounting.
export const REVEAL_DELAY = { curtain: 0.3, reduced: 0.05 };

// Generic cascade parent: orchestrates its variant children.
export const stagger = (staggerChildren = 0.08, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease: EASE_OUT } },
};

// Masked text: the inner span slides up from below an overflow-hidden mask.
export const maskSlide = {
  hidden: { y: "100%" },
  show: { y: "0%", transition: { duration: 0.8, ease: EASE_OUT } },
  exit: { y: "100%", transition: { duration: 0.3, ease: EASE_IN_OUT } },
};

// Like `stagger`, but for viewport-triggered parents (whileInView / useInView).
// `custom` is a function returning the seconds left until the current page is
// revealed, so content already in view waits for the curtain to lift.
export const revealStagger = (staggerChildren = 0.08) => ({
  hidden: {},
  show: (getDelay) => ({
    transition: {
      staggerChildren,
      delayChildren: typeof getDelay === "function" ? getDelay() : 0,
    },
  }),
});

export const revealFadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (getDelay) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: EASE_OUT,
      delay: typeof getDelay === "function" ? getDelay() : 0,
    },
  }),
};
