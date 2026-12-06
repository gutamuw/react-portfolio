import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "../styles/not-found.css";
import MaskedText from "./MaskedText.jsx";
import { SPRING_PRESS, fadeUp, stagger } from "../animations/motion.js";

function NotFound() {
  return (
    <motion.div className="not-found" variants={stagger(0.15)}>
      <MaskedText
        as="h1"
        text="404"
        suffix="."
        suffixLabel="."
        suffixClassName="dot"
        letterStagger={0.06}
      />
      <motion.p variants={fadeUp}>This page doesn&apos;t exist.</motion.p>
      <motion.div
        variants={fadeUp}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={SPRING_PRESS}
      >
        <Link to="/" className="not-found__link">
          Back home
        </Link>
      </motion.div>
    </motion.div>
  );
}

export default NotFound;
