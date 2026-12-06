import "../styles/about.css";
import { motion, useReducedMotion } from "framer-motion";
import Slider from "react-infinite-logo-slider";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHtml5,
  faCss3Alt,
  faJs,
  faReact,
  faPhp,
  faWordpress,
  faNodeJs,
} from "@fortawesome/free-brands-svg-icons";
import { SiMongodb, SiTypescript } from "react-icons/si";
import MaskedText from "./MaskedText.jsx";
import { usePageTransition } from "./PageTransition.jsx";
import {
  EASE_OUT,
  fadeUp,
  revealFadeUp,
  stagger,
} from "../animations/motion.js";

const skills = [
  "HTML",
  "CSS/SCSS",
  "JavaScript",
  "TypeScript",
  "React",
  "React Native",
  "PHP",
  "Express.js",
  "Node",
  "Elysia",
  "MongoDB",
  "Wordpress",
  "Responsive Design",
  "Github",
  "CI/CD",
];

// Bento box that fades up, then cascades its own children.
const boxVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE_OUT,
      staggerChildren: 0.03,
      delayChildren: 0.15,
    },
  },
};

const tagVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
};

const floatAnimation = {
  y: [-20, 20, -20],
  transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
};

// Cascade: heading letters -> paragraphs -> skills (+ its tags) -> education.
// The photo / logo column is viewport-triggered (below the fold on mobile) and
// waits for the page reveal when it is already in view.
function AboutSection() {
  const reduceMotion = useReducedMotion();
  const { getRevealDelay } = usePageTransition();

  return (
    <>
      <motion.div className="wrapper" variants={stagger(0.15)}>
        <motion.div className="about-section" variants={stagger(0.2)}>
          <MaskedText as="h1" text="ABOUT ME." />
          <motion.div variants={stagger(0.12)}>
            <motion.p variants={fadeUp}>
              I&apos;m a fullstack developer, musician and creative at heart. I
              build modern web and mobile applications, enjoying everything from
              turning ideas into finished products to finding smart solutions to
              complex problems.
            </motion.p>
            <motion.p variants={fadeUp}>
              Outside of development, I&apos;ve been playing guitar for nearly
              two decades, performing with various artists across Sweden and at
              live events. Music has shaped my creative mindset and taught me to
              think outside the box — something I bring into both development
              and design.
            </motion.p>
          </motion.div>
        </motion.div>
        <motion.div
          className="skills-section bento-box"
          variants={boxVariants}
        >
          <h2>Skills</h2>
          <ul>
            {skills.map((skill) => (
              <motion.li key={skill} variants={tagVariants}>
                {skill}
              </motion.li>
            ))}
          </ul>
        </motion.div>
        <motion.div
          className="education-section bento-box"
          variants={boxVariants}
        >
          <h2>Education</h2>
          <ul>
            <motion.li variants={tagVariants}>
              <strong>Digital Media</strong> - Stockholm University
            </motion.li>
            <motion.li variants={tagVariants}>
              <strong>Frontend Developer</strong> - Medieinstitutet
            </motion.li>
          </ul>
        </motion.div>
        <motion.div
          className="media-section"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={revealFadeUp}
          custom={getRevealDelay}
        >
          <div className="img-section">
            {/* Infinite float; static when the user prefers reduced motion
                (the section itself then only fades in). */}
            <motion.img
              src="/me.jpg"
              alt="ludde"
              initial={{ y: 0 }}
              animate={reduceMotion ? { y: 0 } : floatAnimation}
            />
          </div>
          <div className="logo-slider-section">
            <h2>Techniques I Use</h2>
            <Slider
              className="logo-slider"
              width="150px"
              duration={20}
              pauseOnHover={true}
              blurBorders={false}
              blurBorderColor={"#fff"}
            >
              <Slider.Slide>
                <FontAwesomeIcon icon={faHtml5} title="HTML" size="3x" />
              </Slider.Slide>
              <Slider.Slide>
                <FontAwesomeIcon icon={faCss3Alt} title="CSS" size="3x" />
              </Slider.Slide>
              <Slider.Slide>
                <FontAwesomeIcon icon={faJs} title="JavaScript" size="3x" />
              </Slider.Slide>
              <Slider.Slide>
                <FontAwesomeIcon icon={faReact} title="React" size="3x" />
              </Slider.Slide>
              <Slider.Slide>
                <FontAwesomeIcon icon={faPhp} title="PHP" size="3x" />
              </Slider.Slide>
              <Slider.Slide>
                <FontAwesomeIcon
                  icon={faWordpress}
                  title="WordPress"
                  size="3x"
                />
              </Slider.Slide>
              <Slider.Slide>
                <FontAwesomeIcon icon={faNodeJs} title="Node.js" size="3x" />
              </Slider.Slide>
              <Slider.Slide>
                <SiMongodb size={"40px"} />
              </Slider.Slide>
              <Slider.Slide>
                <SiTypescript size={"40px"} />
              </Slider.Slide>
            </Slider>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}

export default AboutSection;
