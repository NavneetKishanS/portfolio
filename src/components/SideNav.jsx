import React, { useEffect, useState } from "react";
import { useIntroDone } from "./introState";
import "./SideNav.css";

const SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

// Minimal scroll rail: one tick per section, labels reveal on hover/focus.
export default function SideNav() {
  const [active, setActive] = useState("hero");
  const ready = useIntroDone();

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    // A section counts as "current" while it crosses the middle band of the viewport.
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav className={"sidenav" + (ready ? " is-ready" : "")} aria-label="Page sections">
      <ul>
        {SECTIONS.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={active === id ? "is-active" : undefined}
              aria-current={active === id ? "true" : undefined}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(id)?.scrollIntoView();
              }}
            >
              <span className="sidenav-label">{label}</span>
              <span className="sidenav-tick" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
