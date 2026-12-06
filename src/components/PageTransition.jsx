import { createContext, useCallback, useContext, useState } from "react";
import { motion, usePresenceData } from "framer-motion";
import {
  CURTAIN_PANELS,
  EASE_IN,
  EASE_IN_OUT,
  EASE_OUT,
  PANEL_DURATION,
  PANEL_STAGGER,
  REVEAL_DELAY,
} from "../animations/motion.js";
import "../styles/transitions.css";

/*
 * One wrapper for every route.
 *
 * The transition type comes from <AnimatePresence custom={type}>:
 *   "curtain" – a multi-panel clip-path curtain sweeps up over the old page,
 *               then keeps rising off the new one while the new page's
 *               content is revealed through its own inset() mask.
 *   "reduced" – prefers-reduced-motion: plain opacity fade.
 *
 * Entering pages read the type with usePresenceData(); exiting pages get the
 * latest `custom` through AnimatePresence, so exit variants are functions of
 * the type of the *next* navigation.
 */

const COVERED = "inset(0% 0% 0% 0%)";
const BELOW = "inset(100% 0% 0% 0%)"; // collapsed to the bottom edge
const ABOVE = "inset(0% 0% 100% 0%)"; // collapsed to the top edge

const MASK_CLOSED = "inset(48px 24px 48px 24px round 24px)";
const MASK_OPEN = "inset(0px 0px 0px 0px round 0px)";

// Panels wipe *up* in one continuous sweep: they accelerate in from the
// bottom to cover (ease-in), then keep rising off the top to uncover
// (ease-out), so cover + uncover read as a single motion, not two.
const panelVariants = {
  hidden: (type) => ({ clipPath: type === "curtain" ? COVERED : ABOVE }),
  show: {
    clipPath: ABOVE,
    transition: { duration: PANEL_DURATION, ease: EASE_OUT },
  },
  exit: (type) =>
    type === "curtain"
      ? {
          clipPath: [BELOW, COVERED],
          transition: { duration: PANEL_DURATION, ease: EASE_IN },
        }
      : { clipPath: ABOVE, transition: { duration: 0 } },
};

// Panels stagger left to right, in both directions.
const curtainVariants = {
  hidden: {},
  show: { transition: { staggerChildren: PANEL_STAGGER } },
  exit: { transition: { staggerChildren: PANEL_STAGGER } },
};

const contentVariants = {
  hidden: (type) =>
    type === "curtain" ? { clipPath: MASK_CLOSED, y: 40 } : { opacity: 0 },
  show: (type) => {
    if (type === "curtain") {
      return {
        clipPath: MASK_OPEN,
        y: 0,
        // Opens together with the uncovering curtain (same sweep, no gap).
        transition: {
          clipPath: { duration: 0.8, ease: EASE_OUT },
          y: { duration: 0.8, ease: EASE_OUT },
          delayChildren: REVEAL_DELAY.curtain,
        },
        // Don't leave a clip-path / transform behind (they would clip and
        // re-anchor position: fixed / absolute descendants).
        transitionEnd: { clipPath: "none" },
      };
    }
    return {
      opacity: 1,
      transition: { duration: 0.3, delayChildren: REVEAL_DELAY.reduced },
    };
  },
  exit: (type) =>
    type === "curtain"
      ? { y: -60, transition: { duration: 0.6, ease: EASE_IN_OUT } }
      : { opacity: 0, transition: { duration: 0.2 } },
};

const PageTransitionContext = createContext({
  type: "curtain",
  getRevealDelay: () => 0,
});

// eslint-disable-next-line react-refresh/only-export-components
export const usePageTransition = () => useContext(PageTransitionContext);

const PANELS = Array.from({ length: CURTAIN_PANELS }, (_, i) => i);

function PageTransition({ children }) {
  const type = usePresenceData() ?? "curtain";

  // Absolute time (seconds) at which this page's content starts revealing.
  // Viewport-triggered content uses it so it doesn't animate under the curtain.
  const [revealAt] = useState(
    () => performance.now() / 1000 + (REVEAL_DELAY[type] ?? 0),
  );
  const getRevealDelay = useCallback(
    () => Math.max(0, revealAt - performance.now() / 1000),
    [revealAt],
  );

  return (
    <PageTransitionContext.Provider value={{ type, getRevealDelay }}>
      <motion.div className="page" initial="hidden" animate="show" exit="exit">
        <motion.div
          className="page-content"
          variants={contentVariants}
          custom={type}
        >
          {children}
        </motion.div>

        {type !== "reduced" && (
          <motion.div
            className="curtain"
            aria-hidden="true"
            variants={curtainVariants}
          >
            {PANELS.map((i) => (
              <motion.span
                key={i}
                className="curtain-panel"
                variants={panelVariants}
                custom={type}
              />
            ))}
          </motion.div>
        )}
      </motion.div>
    </PageTransitionContext.Provider>
  );
}

export default PageTransition;
