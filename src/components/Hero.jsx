import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import profilePic from "../assets/profile.png";
import { useIntroDone } from "./introState";
import "./Hero.css";

const ROLES = ["Software Engineer", "MSc Student", "Researcher", "Developer"];
const EASE = [0.16, 1, 0.3, 1];
const CV_URL = "https://github.com/NavneetKishanS/CV/blob/main/CV_Navneet_Sep_2026.pdf";
const SOCIALS = [
  { href: "https://github.com/NavneetKishanS", icon: "github", label: "GitHub" },
  { href: "https://www.linkedin.com/in/navneet-kishan-s/", icon: "linkedin", label: "LinkedIn" },
  { href: "https://www.kaggle.com/navneetkishans", icon: "kaggle", label: "Kaggle" },
  {
    href: "https://www.researchgate.net/profile/Navneet-Kishan-Srinivasan",
    icon: "researchgate",
    label: "ResearchGate",
  },
];

function useTyped(reduce, active) {
  const [text, setText] = useState(reduce ? ROLES[0] : "");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce || !active) return undefined; // static role, or wait for the reveal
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
  }, [text, deleting, index, reduce, active]);

  return text;
}

function SocialLinks({ className, motionProps }) {
  return (
    <motion.ul className={className} aria-label="Social links" {...motionProps}>
      {SOCIALS.map(({ href, icon, label }) => (
        <li key={icon}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
            <span
              className="hero-social-icon"
              aria-hidden="true"
              style={{ "--icon": `url(${process.env.PUBLIC_URL}/icons/${icon}.svg)` }}
            />
          </a>
        </li>
      ))}
    </motion.ul>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const ready = useIntroDone(); // false until the splash curtain starts lifting
  const typed = useTyped(reduce, ready);

  // Entrance choreography, in order: label -> name lines rise -> photo opens ->
  // role -> bio -> locations. Everything is held until `ready`.
  const rise = (i) => ({
    initial: { opacity: 0, y: reduce ? 0 : 16 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: reduce ? 0 : 16 },
    transition: { duration: 0.8, ease: EASE, delay: 0.1 + 0.09 * i },
  });

  const line = (i) => ({
    initial: { y: reduce ? 0 : "115%" },
    animate: { y: ready ? 0 : reduce ? 0 : "115%" },
    transition: { duration: 1, ease: EASE, delay: 0.18 + 0.1 * i },
  });

  return (
    <section id="hero" className="hero">
      {/* gentle lens warp used by the glass buttons (Chromium); other browsers just blur */}
      <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
        <filter id="lg-refract" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" seed="4" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="22" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div className="hero-inner">
        <div className="hero-copy">
          <motion.p className="hero-hey" {...rise(0)}>
            Hey there
          </motion.p>

          <h1 className="hero-name">
            {/* each line sits in a mask and rises into view like a title card */}
            <span className="hero-mask">
              <motion.span className="hero-line hero-serif" {...line(0)}>
                I'm
              </motion.span>
            </span>
            <span className="hero-mask">
              <motion.span className="hero-line hero-sans" {...line(1)}>
                Navneet.
              </motion.span>
            </span>
            <span className="sr-only"> Navneet Kishan Srinivasan</span>
          </h1>

          <motion.p className="hero-role" {...rise(3)} aria-label={`I'm a ${ROLES.join(", ")}`}>
            <span className="hero-serif" aria-hidden="true">and I'm a&nbsp;</span>
            <span className="hero-typed" aria-hidden="true">{typed}</span>
            {!reduce && <span className="hero-caret" aria-hidden="true" />}
          </motion.p>

          <motion.p className="hero-about" {...rise(4)}>
            I'm doing my MSc in Data Science at FAU Erlangen-Nürnberg, where I work on machine
            learning for medical imaging and on healthcare software that keeps people's data safe.
          </motion.p>

          <motion.ul className="hero-location" aria-label="Locations: Erlangen, Munich, Bengaluru" {...rise(5)}>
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

          <div className="hero-actions">
          <motion.div className="hero-cta" {...rise(6)}>
            <a className="hero-btn hero-btn-primary" href={CV_URL} target="_blank" rel="noopener noreferrer">
              CV
            </a>
            <a
              className="hero-btn hero-btn-secondary"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
              }}
            >
              Contact
            </a>
          </motion.div>

          <SocialLinks className="hero-socials hero-socials-inline" motionProps={rise(7)} />
          </div>
        </div>

        {/* the portrait opens like an iris while settling in from a slight zoom */}
        <motion.div
          className="hero-photo"
          initial={{ clipPath: reduce ? "circle(72% at 50% 50%)" : "circle(0% at 50% 50%)" }}
          animate={{ clipPath: ready || reduce ? "circle(72% at 50% 50%)" : "circle(0% at 50% 50%)" }}
          transition={{ duration: 1.3, ease: EASE, delay: 0.25 }}
        >
          <motion.img
            src={profilePic}
            alt="Portrait of Navneet Kishan Srinivasan"
            width="400"
            height="400"
            initial={{ scale: reduce ? 1 : 1.25 }}
            animate={{ scale: ready || reduce ? 1 : 1.25 }}
            transition={{ duration: 1.6, ease: EASE, delay: 0.25 }}
          />
        </motion.div>

        {/* desktop: vertical column to the right of the photo */}
        <SocialLinks className="hero-socials hero-socials-side" motionProps={rise(7)} />
      </div>
    </section>
  );
}
