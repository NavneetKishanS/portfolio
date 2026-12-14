import React from "react";
import "./TechTags.css";

// techStack keys that are not simply capitalised
const TECH_NAMES = {
  fastapi: "FastAPI",
  mongodb: "MongoDB",
  mysql: "MySQL",
  jdbc: "JDBC",
  json: "JSON",
  ai: "AI",
  gitlab: "GitLab",
  sagemath: "SageMath",
  langchain: "LangChain",
  pytorch: "PyTorch",
  pyg: "PyG",
  tailwindcss: "Tailwind CSS",
  mistral: "Mistral",
};

const techName = (key) => TECH_NAMES[key] || key.charAt(0).toUpperCase() + key.slice(1);

export default function TechTags({ stack = [] }) {
  return (
    <ul className="tech-tags" aria-label="Built with">
      {stack.map((tech) => (
        <li key={tech}>
          {/* decorative: the name is written next to it */}
          <img src={`${process.env.PUBLIC_URL}/logos/${tech}.svg`} alt="" loading="lazy" />
          {techName(tech)}
        </li>
      ))}
    </ul>
  );
}
