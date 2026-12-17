import React from "react";
import experienceData from "../data/experienceData.js";
import Timeline, { TimelineHeader } from "./Timeline";
import "./Experience.css";

const entries = experienceData.map((exp) => ({
  key: `${exp.company}-${exp.start}`,
  title: exp.role,
  org: exp.company,
  location: exp.location,
  start: exp.start,
  end: exp.end,
  logo: exp.logo,
  points: exp.description,
}));

export default function Experience() {
  return (
    <section className="experience-section" id="experience">
      <TimelineHeader
        eyebrow="Career"
        title="Work Experience"
        note={`${entries.length} roles across industry, teaching and community`}
      />
      <Timeline entries={entries} label="Work experience" />
    </section>
  );
}
