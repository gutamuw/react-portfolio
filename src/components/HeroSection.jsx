import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faLinkedin,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import "../styles/hero.css";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import MaskedText from "./MaskedText.jsx";
import { SPRING_PRESS, fadeUp, stagger } from "../animations/motion.js";

const socials = [
  { href: "https://github.com/gutamuw", icon: faGithub, label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/ludde-elverskog/",
    icon: faLinkedin,
    label: "LinkedIn",
  },
  {
    href: "https://www.instagram.com/ludvigelverskog/",
    icon: faInstagram,
    label: "Instagram",
  },
];

// Cascade: name -> big heading letters -> socials -> chevron. The page
// transition decides when the cascade starts (delayChildren on the page).
function HeroSection() {
  return (
    <motion.div className="hero-section" variants={stagger(0.25)}>
      <motion.div className="hero-content" variants={stagger(0.15)}>
        <MaskedText as="h3" by="line" text="Ludvig Elverskog" />
        <MaskedText
          as="h1"
          text="FULLSTACK/UX"
          suffix="."
          suffixLabel="."
          suffixClassName="dot"
          letterStagger={0.04}
        />
      </motion.div>
      <motion.div className="social-icons" variants={stagger(0.08)}>
        {socials.map(({ href, icon, label }) => (
          <motion.a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            variants={fadeUp}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            transition={SPRING_PRESS}
          >
            <FontAwesomeIcon icon={icon} />
          </motion.a>
        ))}
      </motion.div>
      <Link to="/about" aria-label="About me">
        <motion.div
          className="scroll-down"
          variants={fadeUp}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={SPRING_PRESS}
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </motion.div>
      </Link>
    </motion.div>
  );
}

export default HeroSection;
