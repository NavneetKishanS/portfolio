import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaMapMarkerAlt } from "react-icons/fa";
import "./Timeline.css";

const EASE = [0.16, 1, 0.3, 1];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-02" -> "Feb 2026", "present" -> "Present", "2025" stays "2025"
export function formatDate(value) {
  const text = String(value).trim();
  if (/^present$/i.test(text)) return "Present";
  const match = text.match(/^(\d{4})-(\d{2})$/);
  return match ? `${MONTHS[Number(match[2]) - 1]} ${match[1]}` : text;
}

export const isPresent = (value) => /present/i.test(String(value));

// "2026-02" -> months since year 0; "2025" -> its January (or December, as an end)
function toMonths(value, asEnd) {
  if (isPresent(value)) {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
  }
  const match = String(value).match(/^(\d{4})(?:-(\d{2}))?$/);
  if (!match) return null;
  const month = match[2] ? Number(match[2]) - 1 : asEnd ? 11 : 0;
  return Number(match[1]) * 12 + month;
}

// How long an entry ran, as recruiters read it: "9 mos", "1 yr 4 mos", "3 yrs"
export function tenure(start, end) {
  const from = toMonths(start, false);
  const to = toMonths(end, true);
  if (from == null || to == null || to < from) return null;
  const yearOnly = !/-/.test(String(start));
  if (yearOnly && isPresent(end)) return null; // no start month, so no honest length yet
  // a year-only range counts whole academic years: 2022 – 2025 is 3 yrs
  const total = yearOnly && !isPresent(end) ? (to - from - 11) : to - from + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const y = years ? `${years} yr${years > 1 ? "s" : ""}` : "";
  const m = months ? `${months} mo${months > 1 ? "s" : ""}` : "";
  return [y, m].filter(Boolean).join(" ") || null;
}

// Bold a short lead-in label ("Grade:", "Thesis:") and figures such as "140+"
function emphasise(text) {
  const parts = [];
  let rest = text;
  const lead = rest.match(/^([^:]{2,18}):\s+/);
  if (lead) {
    parts.push(<strong key="lead" className="timeline-label">{lead[1]}</strong>, " ");
    rest = rest.slice(lead[0].length);
  }
  rest.split(/(\b\d[\d.,/]*\+?%?(?=\s|$|\)))/).forEach((piece, i) => {
    if (!piece) return;
    parts.push(i % 2 ? <strong key={i}>{piece}</strong> : piece);
  });
  return parts;
}

// The heading above a timeline: an eyebrow, the title and a count
export function TimelineHeader({ eyebrow, title, note }) {
  return (
    <header className="timeline-header">
      <p className="timeline-eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {note && <p className="timeline-note">{note}</p>}
    </header>
  );
}

// Shared by Experience and Education: a date rail on the left, a hairline spine
// with a dot per entry, and a glass card like the rest of the page.
// Each entry: { key, title, org, location, start, end, logo, logoFill, points }
export default function Timeline({ entries, label }) {
  const reduce = useReducedMotion();

  return (
    <ol className="timeline" aria-label={label}>
      {entries.map((entry, i) => {
        const current = isPresent(entry.end);
        const length = tenure(entry.start, entry.end);
        return (
          <motion.li
            key={entry.key}
            className={"timeline-entry" + (current ? " is-current" : "")}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: EASE, delay: reduce ? 0 : Math.min(i, 3) * 0.06 }}
          >
            <p className="timeline-when">
              <span>
                {formatDate(entry.start)} <span className="timeline-dash" aria-hidden="true">–</span>
                <span className="sr-only"> to </span> {formatDate(entry.end)}
              </span>
              {length && <span className="timeline-length">{length}</span>}
              {current && <span className="timeline-now">Current</span>}
            </p>

            <span className="timeline-dot" aria-hidden="true" />

            <article className="timeline-card">
              <header className="timeline-head">
                {entry.logo && (
                  <span className={"timeline-logo" + (entry.logoFill ? " is-fill" : "")}>
                    <img src={entry.logo} alt={`${entry.org} logo`} loading="lazy" />
                  </span>
                )}
                <div>
                  <h3 className="timeline-title">{entry.title}</h3>
                  <p className="timeline-org">
                    <span>{entry.org}</span>
                    {entry.location && (
                      <span className="timeline-place">
                        <FaMapMarkerAlt aria-hidden="true" /> {entry.location}
                      </span>
                    )}
                  </p>
                </div>
              </header>

              {entry.points?.length > 0 && (
                <ul className="timeline-points">
                  {entry.points.map((point) => (
                    <li key={point}>{emphasise(point)}</li>
                  ))}
                </ul>
              )}
            </article>
          </motion.li>
        );
      })}
    </ol>
  );
}
