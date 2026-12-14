import React, { useState, useEffect, useRef } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { FaPause, FaPlay } from "react-icons/fa";
import { Link } from "react-router-dom";
import avatarPic from "../assets/avatar.webp";
import useAvatarTravel from "./useAvatarTravel";
import aboutImages from "../data/aboutImages.json";
import aboutText from "../data/aboutText.json";
import "./About.css";

// The bio supports ==headline== (accent), **bold** and [label](link). Each
// paragraph becomes runs of plain, marked or linked text.
const MARKUP = /(==[^=]+==|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/;
const PARAGRAPHS = aboutText.paragraphs.map((text) =>
  text
    .split(MARKUP)
    .filter(Boolean)
    .map((part) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      const bold = part.match(/^\*\*([^*]+)\*\*$/);
      const key = part.match(/^==([^=]+)==$/);
      const label = (link || key || bold)?.[1] ?? part;
      return { href: link ? link[2] : null, bold: Boolean(bold), key: Boolean(key), label };
    })
);

// The opening sentence is shown large and lights up word by word
const [STATEMENT, ...REST] = PARAGRAPHS;
let wordCount = 0;
const STATEMENT_WORDS = STATEMENT.flatMap(({ bold, key, label }) =>
  label
    .split(/(\s+)/)
    .filter(Boolean)
    .map((word) => ({ word, accent: bold || key, index: word.trim() ? wordCount++ : null }))
);

// Site pages go through the router; "#contact" scrolls, because HashRouter owns the hash
function BioLink({ href, children }) {
  if (href.startsWith("/")) return <Link to={href}>{children}</Link>;
  if (href.startsWith("#")) {
    const scroll = (e) => {
      e.preventDefault();
      document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
    };
    return (
      <a href={href} onClick={scroll}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function About() {
  const [current, setCurrent] = useState(0); // slideshow
  const statementRef = useRef(null);
  const reduce = useReducedMotion();
  const { travel, wide } = useAvatarTravel(); // the hero photo lands by the statement
  const [lit, setLit] = useState(0);
  // The reader sets the pace: the number of lit words follows the scroll position
  const { scrollYProgress } = useScroll({ target: statementRef, // with the travelling photo, the words wait until it has nearly landed
    offset: travel && wide ? ["start 0.7", "end 0.6"] : ["start 0.85", "end 0.66"],
   });
  const light = (progress) => setLit(Math.round(progress * wordCount));
  useMotionValueEvent(scrollYProgress, "change", light);
  // also set it on load, for a page restored part way down
  useEffect(() => light(scrollYProgress.get()), [scrollYProgress]);
  // The slideshow can be stopped, waits while someone is using it, and does not
  // start by itself for visitors who asked for reduced motion
  const [paused, setPaused] = useState(Boolean(reduce));
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const playing = !paused && !hovered && !focused;

  // rotate images
  useEffect(() => {
    if (!playing) return undefined;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % aboutImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [playing]);

  return (
    <section id="about" className="about-section">
      {/* no visible label: the opening statement introduces the section */}
      <h2 className="sr-only">About</h2>
      <div className="about-intro">
        <div className="about-avatar" data-avatar-slot>
          {!travel && (
            <div className="avatar-backdrop">
              <img src={avatarPic} alt="" />
            </div>
          )}
        </div>
        <p className="about-statement" ref={statementRef}>
          {STATEMENT_WORDS.map(({ word, accent, index }, i) =>
            index === null ? (
              word
            ) : (
              <span key={i} className={`about-word${accent ? " accent" : ""}${reduce || index < lit ? " on" : ""}`}>
                {word}
              </span>
            )
          )}
        </p>
      </div>

      <div className="about-layout">
        <div className="about-copy">
          {REST.map((runs, i) => (
            <p className="about-paragraph" key={i}>
              {runs.map(({ href, bold, key, label }, r) => {
                if (href) {
                  return (
                    <BioLink key={r} href={href}>
                      {label}
                    </BioLink>
                  );
                }
                if (key || bold) {
                  return (
                    <strong key={r} className={key ? "about-key" : undefined}>
                      {label}
                    </strong>
                  );
                }
                return <React.Fragment key={r}>{label}</React.Fragment>;
              })}
            </p>
          ))}
        </div>

        <div
          className="image-area"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          // keyboard focus only, so clicking the play button does not hold it paused
          onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
          onBlur={() => setFocused(false)}
        >
          {aboutImages.map((img, index) => (
            <img
              key={img.filename}
              src={`${process.env.PUBLIC_URL}/images/about/${img.filename}`}
              alt={img.caption || "About image"}
              className={index === current ? "active" : ""}
              aria-hidden={index !== current}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          ))}

          <div className="caption">
            {aboutImages[current] && (
              <span className="caption-text">{aboutImages[current].caption}</span>
            )}
            <div className="gallery-dots">
              <button
                type="button"
                className="gallery-toggle"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              >
                {paused ? <FaPlay aria-hidden="true" /> : <FaPause aria-hidden="true" />}
              </button>
              {aboutImages.map((img, index) => (
                <button
                  key={img.filename}
                  type="button"
                  className={`gallery-dot ${index === current ? "active" : ""}`}
                  onClick={() => setCurrent(index)}
                  aria-label={`Show photo ${index + 1} of ${aboutImages.length}`}
                  aria-current={index === current}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
