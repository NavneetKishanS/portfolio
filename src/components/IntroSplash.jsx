import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import IntroGlow from "./IntroGlow";
import { markIntroDone, markIntroLifting } from "./introState";
import "./IntroSplash.css";

const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const HOLD_MS = 1800;
// The page starts revealing while the glass is clearing, not after it is gone.
const REVEAL_LEAD_MS = 420;
// Module-level flag: resets on every page load/refresh, but survives in-app
// route changes (e.g. back from a project page) so the intro does not replay.
let hasPlayed = false;
const EASE = [0.16, 1, 0.3, 1];
const CLEAR_S = 1.1; // the disc rising away and the glass clearing

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
};
const word = {
  hidden: { opacity: 0, y: "0.35em", filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: EASE } },
};

const LINES = [
  { text: "Welcome to", kind: "eyebrow" },
  { text: "Navneet's Website", kind: "accent" },
];

export default function IntroSplash() {
  const [visible, setVisible] = useState(
    () => !prefersReducedMotion && !hasPlayed
  );
  // Remember whether a splash was ever shown, so closing it is not mistaken for "no splash".
  const hadSplash = useRef(visible);

  const dismiss = () => {
    markIntroLifting(); // the title breaks into particles as the glass clears
    setVisible(false);
    setTimeout(markIntroDone, REVEAL_LEAD_MS);
  };

  useEffect(() => {
    if (!visible) {
      // No splash this visit (reduced motion, or already played): reveal right away.
      // When a splash just closed, dismiss() schedules the reveal instead.
      if (!hadSplash.current) markIntroDone();
      return undefined;
    }
    hasPlayed = true;
    document.body.style.overflow = "hidden";
    const timer = setTimeout(dismiss, HOLD_MS);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="intro-splash"
          // its layers leave on their own; this only keeps it mounted until they have
          exit={{ opacity: 0, transition: { duration: 0.2, delay: CLEAR_S - 0.2 } }}
          onClick={dismiss}
          role="presentation"
        >
          {/* the frosted glass, which clears to nothing rather than moving */}
          <motion.div
            className="intro-glass"
            exit={{ opacity: 0, transition: { duration: CLEAR_S * 0.85, ease: [0.4, 0, 0.2, 1] } }}
          />
          {/* the disc rises out of view (see IntroGlow's exit) */}
          <div className="intro-disc">
            <IntroGlow variant="top" exitDuration={CLEAR_S} />
          </div>
          <motion.div
            className="intro-title"
            aria-hidden="true"
            variants={container}
            initial="hidden"
            animate="show"
            // quick, because particles take the words' place
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          >
            {LINES.map((line, i) => (
              <span key={i} className={`intro-line ${line.kind}`}>
                {line.text.split(" ").map((w, j) => (
                  <motion.span key={j} variants={word} className="intro-word">
                    {w}
                  </motion.span>
                ))}
              </span>
            ))}
            {/* a hairline that fills while the title holds, like a quiet loader */}
            <span className="intro-progress">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: HOLD_MS / 1000 - 0.3, delay: 0.3, ease: [0.65, 0, 0.35, 1] }}
              />
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
