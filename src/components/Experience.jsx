import React from 'react';
import './Experience.css';
import experienceData from '../data/experienceData.js';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt } from 'react-icons/fa';

// "2026-02" -> "Feb 2026"; anything else (e.g. "present") is shown as written, capitalised.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function formatMonth(value) {
  const m = /^(\d{4})-(\d{2})$/.exec(value);
  if (!m) return value.charAt(0).toUpperCase() + value.slice(1);
  return `${MONTHS[Number(m[2]) - 1]} ${m[1]}`;
}


const Experience = () => {
  return (
    <section className="experience-section" id="experience">
      <h2>Work Experience</h2>
      <div className="timeline-container">
        <div className="timeline-line" />
        {experienceData.map((exp, index) => {
          const side = index % 2 === 0 ? 'left' : 'right';
          return (
            <motion.div
              key={index}
              className={`timeline-item ${side}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: (index % 2) * 0.1 }}
            >
              <div className="timeline-logo">
                <img src={exp.logo} alt={`${exp.company} logo`} />
              </div>
              <div className="timeline-content">
                <span className="timeline-date">
                  {formatMonth(exp.start)} – {formatMonth(exp.end)}
                </span>
                <h3>{exp.role}</h3>
                <div className="timeline-meta">
                  <h4>{exp.company}</h4>
                  {exp.location && (
                    <span className="timeline-location">
                      <FaMapMarkerAlt /> {exp.location}
                    </span>
                  )}
                </div>
                <ul className="timeline-desc">
                  {exp.description.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Experience;
