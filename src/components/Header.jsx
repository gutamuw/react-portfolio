import { NavLink } from "react-router-dom";
import "../styles/header.css";
import Button from "./Button.jsx";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload } from "@fortawesome/free-solid-svg-icons";
import HamburgerMenu from "./HamburgerMenu.jsx";
import {
  SPRING_LAYOUT,
  SPRING_PRESS,
  fadeUp,
  stagger,
} from "../animations/motion.js";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Contact", to: "/contact" },
];

// The header lives outside the routes; on first load it cascades in as the
// intro curtain lifts (delayChildren), then stays put across navigations.
function Header() {
  return (
    <motion.header
      className="header"
      initial="hidden"
      animate="show"
      variants={stagger(0.1, 0.5)}
    >
      <motion.h1 variants={fadeUp}>Elverskog.</motion.h1>
      <nav className="header-nav" aria-label="Main">
        <motion.ul variants={stagger(0.08)}>
          {navLinks.map(({ label, to }) => (
            <motion.li
              key={to}
              variants={fadeUp}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              transition={SPRING_PRESS}
            >
              <NavLink to={to} className={({ isActive }) => (isActive ? "active" : "")}>
                {({ isActive }) => (
                  <>
                    {label}
                    {/* One indicator shared via layoutId: slides to the active link. */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="nav-indicator"
                        transition={SPRING_LAYOUT}
                      />
                    )}
                  </>
                )}
              </NavLink>
            </motion.li>
          ))}
        </motion.ul>
      </nav>
      <motion.div className="header-cta" variants={fadeUp}>
        <Button
          text={
            <>
              <FontAwesomeIcon
                icon={faDownload}
                style={{ marginRight: "0.5rem" }}
              />
              Download Resume
            </>
          }
          onClick={() => window.open("/cv_2026_en.pdf", "_blank")}
          variant="primary"
        />
      </motion.div>
      <HamburgerMenu links={navLinks} />
    </motion.header>
  );
}

export default Header;
