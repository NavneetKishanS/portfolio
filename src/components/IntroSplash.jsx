import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import IntroGlow from "./IntroGlow";
import "./IntroSplash.css";

const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const HOLD_MS = 1000;
// Module-level flag: resets on every page load/refresh, but survives in-app
// route changes (e.g. back from a project page) so the intro does not replay.
let hasPlayed = false;
const EASE = [0.16, 1, 0.3, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
};
const word = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.45, ease: EASE } },
};

const LINES = [
  { text: "Welcome to", accent: false },
  { text: "Navneet's Website", accent: true },
];

export default function IntroSplash() {
  const [visible, setVisible] = useState(
    () => !prefersReducedMotion && !hasPlayed
  );

  useEffect(() => {
    if (!visible) return;
    hasPlayed = true;
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => setVisible(false), HOLD_MS);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="intro-splash"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          onClick={() => setVisible(false)}
          role="presentation"
        >
          <IntroGlow variant="top" />
          <motion.div
            className="intro-title"
            aria-hidden="true"
            variants={container}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, transition: { duration: 0.4, ease: "easeIn" } }}
          >
            {LINES.map((line, i) => (
              <span key={i} className={"intro-line" + (line.accent ? " accent" : "")}>
                {line.text.split(" ").map((w, j) => (
                  <motion.span key={j} variants={word} className="intro-word">
                    {w}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
