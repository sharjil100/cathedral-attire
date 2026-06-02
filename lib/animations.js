/* ----------------------------------------------------------------------------
   Shared Framer Motion variants.
   Tasteful rules: 0.4–0.8s, easeOut, scroll reveals fire once. Infinite loops
   are reserved for the marquee + badge only.
---------------------------------------------------------------------------- */

export const EASE = [0.22, 1, 0.36, 1]; // smooth easeOut-ish

// Verification escape hatch: when NEXT_PUBLIC_NOANIM=1 the "hidden" states equal
// the "show" states, so every section renders at rest (used for full-page
// screenshots). Has no effect on a normal build.
export const NOANIM = process.env.NEXT_PUBLIC_NOANIM === "1";

// Generic fade-up used by most scroll reveals.
export const fadeUp = {
  hidden: NOANIM ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

// Slide in from a given side (used by feature-block text).
export const slideIn = (from = "right") => ({
  hidden: NOANIM ? { opacity: 1, x: 0 } : { opacity: 0, x: from === "right" ? 48 : -48 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } },
});

// Container that staggers its children (hero headline letters, lists).
export const stagger = (staggerChildren = 0.06, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

// Single hero letter: rises + fades into place.
export const letterUp = {
  hidden: NOANIM ? { opacity: 1, y: 0 } : { opacity: 0, y: "0.5em" },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

// Feature-image reveal: fade + subtle zoom-out.
// IMPORTANT: this is OPACITY-driven on purpose. A clip-path / transform-only
// reveal is disabled by Framer when prefers-reduced-motion is set (which
// headless Chrome — and some users — default to), leaving the image stuck in
// its hidden state forever. Opacity animations are always honoured, so the
// image is guaranteed to become visible; the scale is just a tasteful extra.
export const imageReveal = {
  hidden: NOANIM ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.06 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: EASE } },
};

// Shared whileInView config so every reveal behaves consistently.
export const inView = { once: true, amount: 0.3 };
