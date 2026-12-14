// src/components/Header.jsx
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import avatarPic from "../assets/avatar.webp";
import "./Header.css";

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

// HashRouter owns the URL hash, so plain "#section" links would change the
// route and render a blank page. Scroll to the section instead.
function scrollToSection(e, id) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

export default function Header() {
  const [active, setActive] = useState("about");
  const [hidden, setHidden] = useState(false);
  const navRef = useRef(null);
  const [docked, setDocked] = useState(false);

  // As soon as the hero starts giving way, a small cartoon joins the name
  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("hero");
      const heroEnd = hero ? hero.getBoundingClientRect().bottom + window.scrollY : 0;
      setDocked(Boolean(hero) && window.scrollY > heroEnd * 0.3);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile: tuck the header away while scrolling down, bring it back on
  // scroll-up. CSS only applies the hidden state at small widths.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      if (Math.abs(delta) < 8) return;
      // but stay through the hero-to-About transition, where the cartoon appears
      const intro = document.querySelector(".about-intro");
      const introEnd = intro ? intro.getBoundingClientRect().bottom + y : 160;
      setHidden(delta > 0 && y > introEnd);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keep the active pill visible in the horizontally scrollable mobile nav
  useEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector("a.active");
    if (!nav || !link || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollTo({
      left: link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  useEffect(() => {
    const sections = NAV_LINKS.map(({ id }) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className={`custom-navbar${hidden ? " nav-hidden" : ""}`}>
      {/* Ripple from ui-layouts' Glassmorphism: the blurred backdrop is
          displaced by low-frequency noise */}
      <span className="nav-ripple" aria-hidden="true">
        <span />
      </span>
      <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
        <filter id="nav-ripple-filter" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.003 0.007" numOctaves="1" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="200" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div className="navbar-left">
        <button
          type="button"
          className={`navbar-avatar avatar-backdrop${docked ? " docked" : ""}`}
          onClick={(e) => scrollToSection(e, "hero")}
          aria-label="Back to top"
        >
          <img src={avatarPic} alt="" />
        </button>
        <span className="navbar-logo">Navneet Kishan</span>
      </div>
      <nav className="navbar-center" ref={navRef} aria-label="Sections">
        {NAV_LINKS.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => scrollToSection(e, id)}
            className={active === id ? "active" : ""}
            aria-current={active === id ? "true" : undefined}
          >
            {label}
            {active === id && (
              <motion.span
                className="nav-underline"
                layoutId="nav-underline"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </a>
        ))}
      </nav>
      <div className="navbar-right">
        <ThemeToggle />
      </div>
    </header>
  );
}
