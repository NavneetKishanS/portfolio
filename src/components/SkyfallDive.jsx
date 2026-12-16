import React from "react";
import { motion, useTransform } from "framer-motion";
import profilePic from "../assets/profile.png";
import avatarPic from "../assets/avatar.webp";
import "./SkyfallDive.css";

// The fall from the hero photo into zero gravity, driven by scroll progress.
// Inspired by film title sequences: the picture becomes a drawing, tips
// backwards and drops down a tunnel of rings.
const RINGS = [0, 1, 2, 3, 4, 5, 6];

// each ring grows from the far end of the tunnel and passes the viewer, over and over
function Ring({ progress, offset }) {
  const phase = useTransform(progress, (p) => (p * 3 + offset) % 1);
  const scale = useTransform(phase, (t) => 0.04 + t * t * 2.6);
  const opacity = useTransform(phase, (t) => Math.sin(t * Math.PI));
  const rotate = useTransform(progress, (p) => offset * 360 + p * 220);
  return <motion.span className="dive-ring" style={{ scale, opacity, rotate, x: "-50%", y: "-50%" }} />;
}

export default function SkyfallDive({ progress }) {
  const dark = useTransform(progress, [0.14, 0.3, 0.66, 0.82], [0, 1, 1, 0]);
  const cartoon = useTransform(progress, [0.07, 0.17], [0, 1]);
  const frame = useTransform(progress, [0.18, 0.24], [1, 0]);
  // the portrait tips back and hands over to the first full-body pose
  const scale = useTransform(progress, [0.21, 0.27], [1, 0.8]);
  const rotate = useTransform(progress, [0.21, 0.27], [0, -10]);
  const fade = useTransform(progress, [0.225, 0.265], [1, 0]);
  const caption = useTransform(progress, [0, 0.1], [1, 0]);

  return (
    <div className="dive" aria-hidden="true">
      <motion.div className="dive-depth" style={{ opacity: dark }}>
        {RINGS.map((i) => (
          <Ring key={i} progress={progress} offset={i / RINGS.length} />
        ))}
      </motion.div>

      <div className="dive-centre">
        <motion.div className="dive-hero" style={{ scale, rotate, opacity: fade }}>
          <motion.div className="dive-photo" style={{ opacity: frame }}>
            <img src={profilePic} alt="" />
          </motion.div>
          <motion.img className="dive-cartoon" src={avatarPic} alt="" style={{ opacity: cartoon }} />
        </motion.div>
      </div>

      <motion.p className="dive-caption" style={{ opacity: caption }}>
        <strong>Hi, I'm Navneet</strong>
        Scroll to fall in
      </motion.p>
    </div>
  );
}
