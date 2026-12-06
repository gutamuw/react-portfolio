import "./App.css";
import AboutSection from "./components/AboutSection.jsx";
import Header from "./components/Header.jsx";
import HeroSection from "./components/HeroSection.jsx";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { AnimatePresence, MotionConfig, useReducedMotion } from "framer-motion";
import Portfolio from "./components/Portfolio/Portfolio.jsx";
import Contact from "./components/Contact.jsx";
import NotFound from "./components/NotFound.jsx";
import GridBackground from "./components/AnimatedBackground.jsx";
import PageTransition from "./components/PageTransition.jsx";

// Scroll is reset by hand once the old page has left (behind the curtain),
// so the browser must not restore it on its own.
if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

const routes = [
  { path: "/", element: <HeroSection /> },
  { path: "/about", element: <AboutSection /> },
  { path: "/portfolio", element: <Portfolio /> },
  { path: "/contact", element: <Contact /> },
  { path: "*", element: <NotFound /> },
];

function AnimatedRoutes() {
  const location = useLocation();
  const type = useReducedMotion() ? "reduced" : "curtain";

  return (
    <main className="route-stack">
      {/* "wait": the curtain covers the old page before the new one mounts. */}
      <AnimatePresence
        mode="wait"
        custom={type}
        onExitComplete={() => window.scrollTo(0, 0)}
      >
        <Routes location={location} key={location.pathname}>
          {routes.map(({ path, element }) => (
            <Route
              key={path}
              path={path}
              element={<PageTransition>{element}</PageTransition>}
            />
          ))}
        </Routes>
      </AnimatePresence>
    </main>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <GridBackground />
        <Header />
        <AnimatedRoutes />
      </Router>
    </MotionConfig>
  );
}

export default App;
