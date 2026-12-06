import { motion } from "framer-motion";
import { maskSlide, stagger } from "../animations/motion.js";

/*
 * Per-letter mask reveal: every letter sits in an overflow-hidden span and
 * slides up from y: 100%. Letters are grouped per word (nowrap) so headings
 * only wrap between words. Screen readers get the plain text via aria-label.
 *
 * by="letter" (default) staggers letters, by="line" slides the whole text as
 * one line. `suffix` is extra content (e.g. a coloured dot) appended inside
 * the last word as one more masked "letter".
 */
function MaskedText({
  text,
  as = "h1",
  by = "letter",
  className,
  suffix,
  suffixLabel = "",
  suffixClassName,
  letterStagger = 0.035,
}) {
  const Tag = motion[as];
  const label = text + suffixLabel;

  if (by === "line") {
    return (
      <Tag className={className} variants={stagger(0)} aria-label={label}>
        <span className="mask" aria-hidden="true">
          <motion.span variants={maskSlide}>{text}</motion.span>
        </span>
      </Tag>
    );
  }

  const words = text.split(" ");

  return (
    <Tag
      className={className}
      variants={stagger(letterStagger)}
      aria-label={label}
    >
      {words.map((word, wordIndex) => (
        <span key={wordIndex}>
          <span className="mask-word" aria-hidden="true">
            {Array.from(word).map((letter, letterIndex) => (
              <span className="mask" key={letterIndex}>
                <motion.span variants={maskSlide}>{letter}</motion.span>
              </span>
            ))}
            {suffix && wordIndex === words.length - 1 && (
              <span className="mask">
                <motion.span className={suffixClassName} variants={maskSlide}>
                  {suffix}
                </motion.span>
              </span>
            )}
          </span>
          {wordIndex < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}

export default MaskedText;
