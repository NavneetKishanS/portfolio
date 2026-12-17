import React from "react";
import educationData from "../data/educationData";
import Timeline, { TimelineHeader } from "./Timeline";
import "./Education.css";

const entries = educationData.map((edu) => {
  // "2022 – 2025" or "2025 – present"
  const [start, end = start] = edu.duration.split(/\s*[–-]\s*/);
  return {
    key: edu.degree,
    title: edu.degree,
    org: edu.institution,
    location: edu.location,
    start,
    end,
    logo: edu.logo,
    logoFill: edu.logoFill,
    points: edu.description,
  };
});

export default function Education() {
  return (
    <section id="education" className="education-section">
      <TimelineHeader eyebrow="Academic" title="Education" note="Data Science and Computer Science" />
      <Timeline entries={entries} label="Education" />
    </section>
  );
}
