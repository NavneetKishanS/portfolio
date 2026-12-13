import React, { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./Glassmorphism.css";

/*
 * Glassmorphism panel, ported from the UI Layouts component
 * (https://www.ui-layouts.com/components/glassmorphism).
 *
 * Same structure and values as the original: a bend layer (backdrop blur with an
 * SVG displacement filter), a face layer (shadow and glow) and an edge layer
 * (inset highlights). The Tailwind classes became plain CSS, the TypeScript types
 * were dropped, and `motion/react` is `framer-motion` here.
 */

// Tailwind v4 backdrop-blur-{xs,sm,md,lg,xl}
const BLUR = { xs: "4px", sm: "8px", md: "12px", lg: "16px", xl: "24px" };

// Inset highlights. --glass-hi is an "r, g, b" triplet so themes can recolour the edge.
const hi = (a) => `rgba(var(--glass-hi), ${a})`;
const SHADOW_STYLES = {
  none: `inset 0 0 0 0 ${hi(0)}`,
  xs: `inset 1px 1px 1px 0 ${hi(0.3)}, inset -1px -1px 1px 0 ${hi(0.3)}`,
  sm: `inset 2px 2px 2px 0 ${hi(0.35)}, inset -2px -2px 2px 0 ${hi(0.35)}`,
  md: `inset 3px 3px 3px 0 ${hi(0.45)}, inset -3px -3px 3px 0 ${hi(0.45)}`,
  lg: `inset 4px 4px 4px 0 ${hi(0.5)}, inset -4px -4px 4px 0 ${hi(0.5)}`,
  xl: `inset 6px 6px 6px 0 ${hi(0.55)}, inset -6px -6px 6px 0 ${hi(0.55)}`,
  "2xl": `inset 8px 8px 8px 0 ${hi(0.6)}, inset -8px -8px 8px 0 ${hi(0.6)}`,
};

// Outer shadow and glow. Only the `none` step is free of the white outer glow.
const GLOW_STYLES = {
  none: "0 4px 4px rgba(0, 0, 0, 0.05), 0 0 12px rgba(0, 0, 0, 0.05)",
  xs: "0 4px 4px rgba(0, 0, 0, 0.15), 0 0 12px rgba(0, 0, 0, 0.08), 0 0 16px rgba(255, 255, 255, 0.05)",
  sm: "0 4px 4px rgba(0, 0, 0, 0.15), 0 0 12px rgba(0, 0, 0, 0.08), 0 0 24px rgba(255, 255, 255, 0.1)",
  md: "0 4px 4px rgba(0, 0, 0, 0.15), 0 0 12px rgba(0, 0, 0, 0.08), 0 0 32px rgba(255, 255, 255, 0.15)",
  lg: "0 4px 4px rgba(0, 0, 0, 0.15), 0 0 12px rgba(0, 0, 0, 0.08), 0 0 40px rgba(255, 255, 255, 0.2)",
  xl: "0 4px 4px rgba(0, 0, 0, 0.15), 0 0 12px rgba(0, 0, 0, 0.08), 0 0 48px rgba(255, 255, 255, 0.25)",
  "2xl": "0 4px 4px rgba(0, 0, 0, 0.15), 0 0 12px rgba(0, 0, 0, 0.08), 0 0 60px rgba(255, 255, 255, 0.3)",
};

export default function Glassmorphism({
  children,
  className = "",
  draggable = true,
  expandable = false,
  width,
  height,
  expandedWidth,
  expandedHeight,
  blurIntensity = "xl",
  borderRadius = "32px",
  glowIntensity = "sm",
  shadowIntensity = "md",
  ...props
}) {
  const reduce = useReducedMotion();
  // useId output can contain characters that are awkward inside url(#...)
  const filterId = `glass-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpansion = () => setIsExpanded((expanded) => !expanded);

  const handleToggleExpansion = (e) => {
    if (!expandable) return;
    // Don't toggle if clicking on interactive elements
    if (e.target instanceof Element && e.target.closest("a, button, input, select, textarea")) return;
    toggleExpansion();
  };

  const containerVariants = expandable
    ? {
        collapsed: {
          width: width || "auto",
          height: height || "auto",
          transition: { duration: 0.4, ease: [0.5, 1.5, 0.5, 1] },
        },
        expanded: {
          width: expandedWidth || "auto",
          height: expandedHeight || "auto",
          transition: { duration: 0.4, ease: [0.5, 1.5, 0.5, 1] },
        },
      }
    : undefined;

  const motionProps = {
    variants: containerVariants,
    animate: expandable ? (isExpanded ? "expanded" : "collapsed") : undefined,
    onClick: expandable ? handleToggleExpansion : undefined,
    drag: draggable,
    dragConstraints: draggable ? { left: 0, right: 0, top: 0, bottom: 0 } : undefined,
    dragElastic: draggable ? 0.3 : undefined,
    dragTransition: draggable ? { bounceStiffness: 300, bounceDamping: 10, power: 0.3 } : undefined,
    whileDrag: draggable ? { scale: 1.02 } : undefined,
    whileHover: reduce ? undefined : { scale: 1.01 },
    whileTap: reduce ? undefined : { scale: 0.98 },
  };

  const classes = ["glass", draggable && "glass-draggable", expandable && "glass-expandable", className]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {/* Hidden SVG filter */}
      <svg aria-hidden="true" width="0" height="0" className="glass-svg">
        <defs>
          <filter id={filterId} x="0" y="0" width="100%" height="100%" filterUnits="objectBoundingBox">
            <feTurbulence type="fractalNoise" baseFrequency="0.003 0.007" numOctaves="1" result="turbulence" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="turbulence"
              scale="200"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
      <motion.div
        className={classes}
        style={{
          borderRadius,
          ...(width && !expandable && { width }),
          ...(height && !expandable && { height }),
        }}
        {...motionProps}
        {...props}
      >
        {/* Bend layer (backdrop blur with distortion) */}
        <div
          className="glass-layer glass-bend"
          style={{ borderRadius, "--glass-blur": BLUR[blurIntensity], filter: `url(#${filterId})` }}
        />
        {/* Face layer (main shadow and glow) */}
        <div className="glass-layer glass-face" style={{ borderRadius, boxShadow: GLOW_STYLES[glowIntensity] }} />
        {/* Edge layer (inner highlights) */}
        <div className="glass-layer glass-edge" style={{ borderRadius, boxShadow: SHADOW_STYLES[shadowIntensity] }} />

        {expandable && (
          <button
            type="button"
            aria-label="Toggle card details"
            aria-expanded={isExpanded}
            onClick={toggleExpansion}
            className="glass-toggle"
          />
        )}

        {/* Content */}
        {children}
      </motion.div>
    </>
  );
}
