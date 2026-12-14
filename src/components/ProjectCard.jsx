import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaGithub } from "react-icons/fa";
import TechTags from "./TechTags";

// The inside of a project card, shared by the gallery and the full list.
// Titles read "Name: what it is", so the two halves are set apart.
export default function ProjectCard({ project, eager = false }) {
  const [name, ...rest] = project.title.split(/:\s+|\s+–\s+/);
  const tagline = rest.join(": ");
  // the card line; falls back to the first line of the overview
  const summary = project.summary || project.description?.[0];

  return (
    <article className="project-card">
      {/* Sibling to the card link: an <a> inside another <a> is invalid HTML */}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project-github-badge"
          aria-label={`View ${project.title} source on GitHub`}
        >
          <FaGithub />
        </a>
      )}

      <Link to={`/project/${project.slug || project.id}`} className="project-card-link">
        {project.thumbnail && (
          <div className="project-media">
            {/* a blurred copy fills the frame, so the picture is never cropped */}
            <img src={project.thumbnail} alt="" className="project-media-fill" loading="lazy" />
            <img
              src={project.thumbnail}
              alt=""
              className="project-thumbnail"
              loading={eager ? "eager" : "lazy"}
            />
          </div>
        )}

        <div className="project-card-content">
          <p className="project-dates">{project.dates}</p>
          <h3 className="project-title">{name}</h3>
          {tagline && <p className="project-tagline">{tagline}</p>}
          {summary && <p className="project-summary">{summary}</p>}
          <div className="project-meta">
            <TechTags stack={(project.techStack || []).slice(0, 4)} />
            <FaArrowRight className="project-arrow" aria-hidden="true" />
          </div>
        </div>
      </Link>
    </article>
  );
}
