import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import "../styles/hamburger.css";
import { EASE_IN_OUT, maskSlide } from "../animations/motion.js";

/*
 * Full-screen menu revealed by a clip-path circle that grows out of the burger
 * button. `custom` carries the circle origin/radius (measured on open) and is
 * also passed to AnimatePresence so the exit variant shrinks back to the same
 * point. Reduced motion: plain opacity fade.
 */
const menuVariants = {
  hidden: ({ x, y, reduce }) =>
    reduce ? { opacity: 0 } : { clipPath: `circle(0px at ${x}px ${y}px)` },
  show: ({ x, y, r, reduce }) => ({
    ...(reduce
      ? { opacity: 1 }
      : { clipPath: `circle(${r}px at ${x}px ${y}px)` }),
    transition: {
      duration: reduce ? 0.2 : 0.7,
      ease: EASE_IN_OUT,
      delayChildren: reduce ? 0 : 0.25,
      staggerChildren: 0.07,
    },
  }),
  exit: ({ x, y, reduce }) => ({
    ...(reduce ? { opacity: 0 } : { clipPath: `circle(0px at ${x}px ${y}px)` }),
    transition: {
      duration: reduce ? 0.2 : 0.55,
      ease: EASE_IN_OUT,
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  }),
};

function HamburgerMenu({ links }) {
  const [isOpen, setIsOpen] = useState(false);
  const [origin, setOrigin] = useState({ x: 0, y: 0, r: 0 });
  const buttonRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const custom = { ...origin, reduce: reduceMotion };

  const toggle = () => {
    if (!isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const r = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );
      setOrigin({ x, y, r });
    }
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={`hamburger ${isOpen ? "active" : ""}`}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={toggle}
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>
      <AnimatePresence custom={custom}>
        {isOpen && (
          <motion.nav
            key="mobile-menu"
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Mobile"
            variants={menuVariants}
            custom={custom}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            {links.map(({ label, to }) => (
              <span className="mask" key={to}>
                <motion.span variants={maskSlide}>
                  <Link to={to} onClick={() => setIsOpen(false)}>
                    {label}
                  </Link>
                </motion.span>
              </span>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

export default HamburgerMenu;
