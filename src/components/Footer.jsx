import React from "react";
import AgentLink from "./AgentLink";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>&copy; {new Date().getFullYear()} Navneet Kishan Srinivasan</p>
      <nav aria-label="Social links">
        <a href="https://github.com/NavneetKishanS" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/navneet-kishan-s/" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href="mailto:navneetkishan54@gmail.com">Email</a>
      </nav>
      <AgentLink className="site-footer-agent" />
    </footer>
  );
}
