import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight, FaGithub } from "react-icons/fa";
import projects from "../data/projects";
import "./Projects.css";

function ProjectCard({ proj }) {
  return (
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
              alt={proj.title}
              className="project-thumbnail"
              loading="lazy"
            />
            <div className="project-thumbnail-overlay">
              <span>
                <FaArrowRight /> View project
              </span>
            </div>
          </div>
        )}

        <div className="project-card-content">
          <h3 className="project-title">{proj.title}</h3>
          <p className="project-dates">{proj.dates}</p>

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

          <span className="project-view-btn">
            View project details <FaArrowRight />
          </span>
        </div>
      </Link>
    </div>
  );
}

export default function Projects() {
  const scrollerRef = useRef(null);
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const scrollByCard = (direction) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector(".project-card");
    const step = card ? card.getBoundingClientRect().width + 16 : 320;
    el.scrollBy({ left: direction * step, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section id="projects" className="projects-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h2 className="section-title">Projects</h2>

        {/* Phones/tablets: swipeable carousel with these buttons. Desktop shows a grid. */}
        <div className="projects-controls">
          <button type="button" aria-label="Previous project" onClick={() => scrollByCard(-1)}>
            &lsaquo;
          </button>
          <button type="button" aria-label="Next project" onClick={() => scrollByCard(1)}>
            &rsaquo;
          </button>
        </div>

        <div className="projects-scroll-wrapper">
          <div className="projects-scroll" ref={scrollerRef}>
            {projects.map((proj) =>
              proj && proj.title ? <ProjectCard proj={proj} key={proj.slug || proj.id || proj.title} /> : null
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
