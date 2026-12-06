import "../styles/contact.css";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faLinkedin,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";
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

// Cascade: heading letters -> intro -> email -> phone -> "Find me on" -> icons.
function Contact() {
  return (
    <>
      <motion.div
        className="contact-section wrapper"
        variants={stagger(0.15)}
      >
        <MaskedText as="h1" text="Connect with me." />
        <motion.p variants={fadeUp}>
          I&apos;m always open to new opportunities and collaborations. Feel
          free to reach out!
        </motion.p>
        <motion.div className="contact-info" variants={stagger(0.1)}>
          <motion.a href="mailto:ludde.elverskog@gmail.com" variants={fadeUp}>
            <FontAwesomeIcon icon={faEnvelope} className="icon" />
            ludde.elverskog@gmail.com
          </motion.a>
          <motion.a href="tel:0767746292" variants={fadeUp}>
            <FontAwesomeIcon icon={faPhone} className="icon" />
            076-7746292
          </motion.a>
          <motion.h2 variants={fadeUp}>Find me on</motion.h2>
          <motion.div className="social-links" variants={stagger(0.08)}>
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
                <FontAwesomeIcon icon={icon} className="icon" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  );
}

export default Contact;
