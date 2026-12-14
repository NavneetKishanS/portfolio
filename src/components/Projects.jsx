import React, { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FaArrowRight, FaGithub } from "react-icons/fa";
import projects from "../data/projects";
import "./Projects.css";

// Wide and tall enough to hold a whole card while the section is pinned
const PINNED_QUERY = "(min-width: 1025px) and (min-height: 560px)";

// Size and height of each card in the gallery, repeating
const LAYOUT = [
  { size: "lg", at: "mid", drift: 10 },
  { size: "sm", at: "low", drift: -22 },
  { size: "md", at: "high", drift: 18 },
  { size: "lg", at: "mid", drift: -12 },
  { size: "sm", at: "high", drift: 22 },
  { size: "md", at: "low", drift: -18 },
];

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useLayoutEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);
  return matches;
}

function ProjectCard({ proj, layout, pinned, progress }) {
  const y = useTransform(progress, [0, 1], [layout.drift, -layout.drift]);
  // Width / height of the picture, so the card can take its shape uncropped
  const [ratio, setRatio] = useState(4 / 3);

  return (
    <motion.li
      className={`project-slot project-slot--${layout.size} project-slot--${layout.at}`}
      style={{ y: pinned ? y : 0, "--ratio": ratio }}
    >
      <p className="project-dates">{proj.dates}</p>
      <div className="project-card">
        {/* Sibling to the card link (not nested inside it) -- an <a> inside
            another <a> is invalid HTML and browsers will auto-close the
            outer link early, breaking navigation for anything after it. */}
        {proj.githubUrl && (
          <a
            href={proj.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-github-badge"
            aria-label={`View ${proj.title} source on GitHub`}
          >
            <FaGithub />
          </a>
        )}

        <Link to={`/project/${proj.slug || proj.id}`} className="project-card-link">
          {proj.thumbnail && (
            <div className="project-thumbnail-wrap">
              <img
                src={proj.thumbnail}
                alt=""
                className="project-thumbnail"
                loading={pinned ? "eager" : "lazy"}
                onLoad={(e) => setRatio(e.target.naturalWidth / e.target.naturalHeight)}
              />
            </div>
          )}

          <div className="project-card-content">
            <h3 className="project-title">{proj.title}</h3>
            <div className="project-meta">
              <div className="tech-logos">
                {(proj.techStack || []).map((tech, idx) => (
                  <img
                    key={idx}
                    src={`${process.env.PUBLIC_URL}/logos/${tech}.svg`}
                    alt={tech}
                    title={tech}
                    className="tech-logo"
                    loading="lazy"
                  />
                ))}
              </div>
              <FaArrowRight className="project-arrow" aria-hidden="true" />
            </div>
          </div>
        </Link>
      </div>
    </motion.li>
  );
}

// A gallery that is panned sideways by scrolling down (after the Grand Prix
// gallery on landonorris.com). Narrow, short and reduced-motion screens get a
// staggered column instead.
export default function Projects() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const reduce = useReducedMotion();
  const roomy = useMediaQuery(PINNED_QUERY);
  const pinned = roomy && !reduce;
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  useLayoutEffect(() => {
    if (!pinned) return undefined;
    const measure = () =>
      setDistance(Math.max(0, trackRef.current.scrollWidth - stageRef.current.clientWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stageRef.current);
    observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, [pinned]);

  // Tabbing to a card that is off to the side scrolls the page until it shows
  const bringIntoView = (e) => {
    if (!pinned || !distance || !e.target.matches(":focus-visible")) return;
    const slot = e.target.closest(".project-slot");
    if (!slot) return;
    const centred = slot.offsetLeft + slot.offsetWidth / 2 - stageRef.current.clientWidth / 2;
    const top = sectionRef.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, top + Math.min(distance, Math.max(0, centred)));
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`projects-section${pinned ? " is-pinned" : ""}`}
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div className="projects-stage" ref={stageRef}>
        <motion.div className="projects-track" ref={trackRef} style={{ x: pinned ? x : 0 }}>
          <div className="projects-intro">
            <h2 className="section-title">Projects</h2>
            <p className="projects-hint" aria-hidden="true">
              Scroll <FaArrowRight />
            </p>
          </div>

          <ul className="projects-list" onFocus={bringIntoView}>
            {projects
              .filter((proj) => proj && proj.title)
              .map((proj, i) => (
                <ProjectCard
                  proj={proj}
                  layout={LAYOUT[i % LAYOUT.length]}
                  pinned={pinned}
                  progress={scrollYProgress}
                  key={proj.slug || proj.id || proj.title}
                />
              ))}
          </ul>
        </motion.div>

        {pinned && (
          <div className="projects-progress" aria-hidden="true">
            <motion.span style={{ scaleX: scrollYProgress }} />
          </div>
        )}
      </div>
    </section>
  );
}
