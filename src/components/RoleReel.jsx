import React, { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  useVelocity,
} from "framer-motion";

const ROW = 1.4; // em, matches .hero-reel-item height
const BASE_SPEED = 0.45; // roles per second
const HOLD = 0.6; // share of each step the reel rests on a role

// A vertical reel of roles, one visible at a time, always rolling bottom to top.
// Page scrolling speeds it up; hovering holds it still.
export default function RoleReel({ roles, active }) {
  const reduce = useReducedMotion();
  const position = useMotionValue(0); // in roles
  const speed = useRef(BASE_SPEED);
  const hovered = useRef(false);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);

  useAnimationFrame((_, delta) => {
    if (reduce || !active) return;
    const boost = 1 + Math.min(Math.abs(velocity.get()) / 300, 6);
    const target = hovered.current ? 0 : BASE_SPEED * boost;
    speed.current += (target - speed.current) * 0.1;
    position.set(position.get() + (speed.current * Math.min(delta, 100)) / 1000);
  });

  // three copies of the list; stay inside the middle one so it loops without a seam
  const y = useTransform(position, (p) => {
    // rest on each role, then glide to the next, so the line reads as a sentence
    const step = Math.floor(p);
    const t = Math.max(0, (p - step - HOLD) / (1 - HOLD));
    const eased = step + t * t * (3 - 2 * t);
    const wrapped = ((eased % roles.length) + roles.length) % roles.length;
    return `${-(roles.length + wrapped) * ROW}em`;
  });

  if (reduce) return <span className="hero-reel-item">{roles[0]}</span>;

  return (
    <span
      className="hero-reel"
      aria-hidden="true"
      onMouseEnter={() => (hovered.current = true)}
      onMouseLeave={() => (hovered.current = false)}
    >
      <motion.span className="hero-reel-track" style={{ y }}>
        {[0, 1, 2].flatMap((copy) =>
          roles.map((role) => (
            <span className="hero-reel-item" key={`${copy}-${role}`}>
              {role}
            </span>
          ))
        )}
      </motion.span>
    </span>
  );
}
