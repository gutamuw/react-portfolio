import "../styles/card.css";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExternalLinkAlt } from "@fortawesome/free-solid-svg-icons";
import { SPRING_PRESS } from "../animations/motion.js";

/*
 * The whole card opens the project (new tab) through a "stretched link": an
 * absolutely positioned <a> covering the card, so the card's content stays
 * plain markup instead of everything being nested inside the link.
 *
 * Hover / tap feedback: the overlay brightens the image, the description and
 * tech row lift, and the arrow icon scales.
 */
const overlayVariants = {
  rest: { opacity: 1 },
  hover: { opacity: 0.45 },
  tap: { opacity: 0.25 },
};
const liftVariants = {
  rest: { y: 0 },
  hover: { y: -4, transition: SPRING_PRESS },
  tap: { y: -2, transition: SPRING_PRESS },
};
const iconVariants = {
  rest: { scale: 1 },
  hover: { scale: 1.15, transition: SPRING_PRESS },
};

function Card({ title, description, techUsed, imageUrl, link, category }) {
  return (
    <motion.article
      className="card"
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileTap="tap"
    >
      <div className="card-image-wrapper">
        <img src={imageUrl} alt={title} className="card-image" />
        <motion.div
          className="card-gradient-overlay"
          variants={overlayVariants}
          transition={{ duration: 0.3 }}
        />
      </div>
      <div className="card-content">
        <h3>{title}</h3>
        <motion.p variants={liftVariants}>{description}</motion.p>
        <motion.ul variants={liftVariants}>
          {techUsed.map((tech, index) => (
            <li key={index}>{tech}</li>
          ))}
        </motion.ul>
        {category && <span className="card-category">{category}</span>}
      </div>
      <motion.span
        className="card-link"
        variants={iconVariants}
        aria-hidden="true"
      >
        <FontAwesomeIcon icon={faExternalLinkAlt} size="lg" />
      </motion.span>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="card-stretched-link"
        aria-label={`Visit ${title} (opens in a new tab)`}
      />
    </motion.article>
  );
}

export default Card;
