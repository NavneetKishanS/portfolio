import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import projects from "../data/projects";
import ProjectCard from "./ProjectCard";
import ThemeToggle from "./ThemeToggle";
import "./ProjectDetail.css";
import "./Projects.css";

export default function AllProjects() {
  useEffect(() => {
    document.title = "All projects | Navneet Kishan Srinivasan";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="detail-page">
      <header className="detail-header">
        <Link to="/" className="detail-back">
          <FaArrowLeft /> Back to portfolio
        </Link>
        <ThemeToggle />
      </header>
      <main className="all-projects">
        <h1>All projects</h1>
        <p className="all-projects-count">{projects.length} projects</p>
        <ul className="all-projects-grid">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
