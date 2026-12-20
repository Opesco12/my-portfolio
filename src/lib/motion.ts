import type { Transition } from "framer-motion";

const easeOut: Transition["ease"] = [0.22, 1, 0.36, 1];

// Fade and slide up as an element scrolls into view. Plays once.
// Kept within 400ms and 16px of travel. The bottom margin waits until
// the element is a fifth of the way up the screen, where the eye
// actually is, instead of firing the moment it peeks in at the edge.
export const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1, margin: "0px 0px -20% 0px" },
  transition: { duration: 0.4, ease: easeOut, delay },
});

// Small stagger for items in a list, capped so long lists don't lag.
export const stagger = (index: number, step = 0.06) =>
  Math.min(index * step, 0.24);
