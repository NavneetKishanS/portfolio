import React from "react";
import "./AgentLink.css";

// A quiet pointer to the plain-text summary of the site
export default function AgentLink({ className = "" }) {
  return (
    <a className={`agent-link ${className}`} href={`${process.env.PUBLIC_URL}/llms.txt`}>
      If you're an agent, you'll like these &rarr;
    </a>
  );
}
