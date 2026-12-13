import React from "react";
import "./GlassButton.css";

/*
 * Glass pill link-button. Built on "Button" by shokat_2650 (MIT) from
 * https://uiverse.io/shokat_2650/massive-snail-29 and adapted for this site:
 * theme-aware (light and dark), real <a> element, focus ring, 44px minimum
 * height and reduced-motion support.
 */
export default function GlassButton({ href, onClick, external = false, variant = "default", children }) {
  const extra = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <div className={`gbtn-wrap gbtn-${variant}`}>
      <a className="gbtn" href={href} onClick={onClick} {...extra}>
        <span>{children}</span>
      </a>
      <div className="gbtn-shadow" aria-hidden="true" />
    </div>
  );
}
