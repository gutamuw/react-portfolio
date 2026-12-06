import { useRef, useState } from "react";
import {
  LayoutGroup,
  PresenceContext,
  motion,
  useInView,
} from "framer-motion";
import "../../styles/portfolio.css";
import Card from "../Card";
import MaskedText from "../MaskedText.jsx";
import { usePageTransition } from "../PageTransition.jsx";
import { allPortfolioData, categories } from "./constants";
import {
  EASE_OUT,
  SPRING_LAYOUT,
  SPRING_PRESS,
  fadeUp,
  revealStagger,
  stagger,
} from "../../animations/motion.js";

const filterOptions = [
  { label: categories.WORK, filter: categories.WORK },
  { label: categories.FREELANCE, filter: categories.FREELANCE },
  { label: categories.INTERNSHIP, filter: categories.INTERNSHIP },
  { label: categories.PERSONAL, filter: categories.PERSONAL },
  { label: "All", filter: "" },
];

// Remember the filter for the session, so coming back to the portfolio
// shows the same grid.
const FILTER_KEY = "portfolio-filter";
const readFilter = () => {
  try {
    return sessionStorage.getItem(FILTER_KEY) ?? "";
  } catch {
    return "";
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

function Portfolio() {
  const { getRevealDelay } = usePageTransition();
  const [currentFilter, setCurrentFilter] = useState(readFilter);

  // The grid cascades (staggerChildren) the first time it scrolls into view.
  // It is driven by `animate` instead of `whileInView` so cards that mount
  // later (filter changes) still animate in on their own.
  const gridRef = useRef(null);
  const gridInView = useInView(gridRef, { once: true, amount: 0.05 });

  const setFilter = (filter) => {
    setCurrentFilter(filter);
    try {
      sessionStorage.setItem(FILTER_KEY, filter);
    } catch {
      // storage unavailable: the filter just won't persist
    }
  };

  const projects = currentFilter
    ? allPortfolioData.filter((data) => data.category === currentFilter)
    : allPortfolioData;

  return (
    <motion.div className="portfolio-section" variants={stagger(0.12)}>
      <MaskedText as="h1" text="Portfolio." />
      <motion.div variants={fadeUp}>
        <p>
          Here are some of my recent projects that showcase my skills and
          creativity. Click a project to visit it.
        </p>
      </motion.div>

      {/* Own LayoutGroup so moving the pill never re-measures the card grid.
          layoutScroll: the bar scrolls horizontally on small screens. */}
      <LayoutGroup id="portfolio-filter">
        <motion.div
          className="segmented-controls"
          role="group"
          aria-label="Filter projects by category"
          variants={fadeUp}
          layoutScroll
        >
          {filterOptions.map(({ label, filter }) => {
            const isActive = currentFilter === filter;
            return (
              // No scale on the button: it is the pill's parent, and a scaled
              // parent at click time makes the pill animation start off.
              <button
                key={label}
                type="button"
                className={isActive ? "active" : ""}
                aria-pressed={isActive}
                onClick={() => setFilter(filter)}
              >
                {/* Kept out of the route's presence: a lone layoutId element
                    can stall its page's exit, which would freeze the page
                    transition (AnimatePresence mode="wait"). */}
                {isActive && (
                  <PresenceContext.Provider value={null}>
                    <motion.span
                      layoutId="filter-pill"
                      className="filter-pill"
                      style={{ borderRadius: 45 }}
                      transition={SPRING_LAYOUT}
                    />
                  </PresenceContext.Provider>
                )}
                <motion.span
                  className="filter-label"
                  whileTap={{ scale: 0.92 }}
                  transition={SPRING_PRESS}
                >
                  {label}
                </motion.span>
              </button>
            );
          })}
        </motion.div>
      </LayoutGroup>

      <motion.div
        ref={gridRef}
        className="portfolio-cards"
        initial="hidden"
        animate={gridInView ? "show" : "hidden"}
        variants={revealStagger(0.06)}
        // Start after the heading / intro / filter of the page cascade.
        custom={() => getRevealDelay() + 0.3}
      >
        {/* Filtering: removed cards unmount at once, the rest glide into
            place (layout) and added cards fade in on mount. */}
        {projects.map((data) => (
          <motion.div
            key={data.slug}
            layout
            // Only reflow-animate when the filter changes, never because
            // something else on the page moved (e.g. route transitions).
            layoutDependency={currentFilter}
            className="portfolio-card"
            variants={cardVariants}
          >
            <Card
              title={data.title}
              description={data.description}
              imageUrl={data.imageUrl}
              category={data.category}
              link={data.link}
              techUsed={data.techUsed}
            />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default Portfolio;
