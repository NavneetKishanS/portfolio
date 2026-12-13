import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import profilePic from "../assets/profile.png";
import "./Hero.css";

const ROLES = ["Software Engineer", "MSc Student", "Researcher", "Developer"];

function useTyped(reduce) {
  const [text, setText] = useState(reduce ? ROLES[0] : "");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return; // static role, no timers
    const current = ROLES[index];
    const delay = deleting ? 45 : text.length === current.length ? 1500 : 95;
    const t = setTimeout(() => {
      if (!deleting && text.length < current.length) setText(current.slice(0, text.length + 1));
      else if (deleting && text.length > 0) setText(current.slice(0, text.length - 1));
      else if (!deleting) setDeleting(true);
      else {
        setDeleting(false);
        setIndex((i) => (i + 1) % ROLES.length);
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, reduce]);

  return text;
}

export default function Hero() {
  const reduce = useReducedMotion();
  const typed = useTyped(reduce);

  const fade = (i) => ({
    initial: { opacity: 0, y: reduce ? 0 : 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 * i },
  });

  return (
    <section id="hero" className="hero">
      <div className="hero-inner">
        <div className="hero-copy">
          <motion.p className="hero-hey" {...fade(0)}>
            Hey there
          </motion.p>

          <motion.h1 className="hero-name" {...fade(1)}>
            <span className="hero-serif">I'm</span> <span className="hero-sans">Navneet.</span>
            <span className="sr-only"> Navneet Kishan Srinivasan</span>
          </motion.h1>

          <motion.p className="hero-role" {...fade(2)} aria-label={`I'm a ${ROLES.join(", ")}`}>
            <span className="hero-serif" aria-hidden="true">and I'm a&nbsp;</span>
            <span className="hero-typed" aria-hidden="true">{typed}</span>
            {!reduce && <span className="hero-caret" aria-hidden="true" />}
          </motion.p>

          <motion.p className="hero-about" {...fade(3)}>
            I'm doing my MSc in Data Science at FAU Erlangen-Nürnberg, where I work on machine
            learning for medical imaging and on healthcare software that keeps people's data safe.
          </motion.p>

          <motion.ul className="hero-location" aria-label="Locations: Erlangen, Munich, Bengaluru" {...fade(4)}>
            <li className="hero-pin" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16">
                <path
                  fill="currentColor"
                  d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"
                />
              </svg>
            </li>
            {["Erlangen", "Munich", "Bengaluru"].map((city) => (
              <li key={city}>{city}</li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          className="hero-photo"
          initial={{ opacity: 0, scale: reduce ? 1 : 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
        >
          <img src={profilePic} alt="Portrait of Navneet Kishan Srinivasan" width="320" height="320" />
        </motion.div>
      </div>
    </section>
  );
}
