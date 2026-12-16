import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useAnimationFrame,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import floatingPic from "../assets/floating.webp";
import slipPic from "../assets/fall-slip.webp";
import dropPic from "../assets/fall-drop.webp";
import tumblePic from "../assets/fall-tumble.webp";
import projects from "../data/projects";
import SkyfallDive from "./SkyfallDive";
import "./OrbitPrototype.css";

// Prototype: a zero-gravity gallery. The figure floats in the middle while
// project cards drift around it at different heights and depths.
const FEATURED = projects.filter((p) => p.thumbnail).slice(0, 10);
// Height of each card as a share of the stage, kept clear of the middle
const HEIGHTS = [-0.36, 0.34, -0.14, 0.2, -0.3, 0.4, -0.22, 0.12, -0.4, 0.28];
const DRIFT = 0.00012; // radians per millisecond
const DRAG = 0.005; // radians per dragged pixel
const PHONE_COUNT = 6; // fewer cards on narrow screens
// Where the head is in floating.webp, as shares of its width and height
const HEAD = { x: 0.855, y: 0.095, halfW: 0.1, halfH: 0.11, ratio: 1211 / 1178 };

const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));
const easeOut = (t) => 1 - (1 - t) ** 3;
// straight-line blend between [progress, value] keys
const along = (p, keys) => {
  if (p <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [at, value] = keys[i];
    const [from, start] = keys[i - 1];
    if (p <= at) return start + ((value - start) * (p - from)) / (at - from);
  }
  return keys[keys.length - 1][1];
};

// The poses of the fall, in order, with the progress at which each takes over
const FALL = [
  { src: slipPic, from: 0.24 },
  { src: dropPic, from: 0.4 },
  { src: tumblePic, from: 0.54 },
];
const LANDED = 0.68; // the floating pose takes over
const BLEND = 0.035;
const FALL_SCALE = [[0.24, 1.05], [0.4, 0.82], [0.54, 0.55], [0.64, 0.34], [0.68, 0.34], [0.82, 1]];
const FALL_TURN = [[0.24, 0], [0.4, -16], [0.400001, 12], [0.54, -14], [0.540001, 55], [0.68, -40], [0.680001, 45], [0.82, 0]];

export default function OrbitPrototype() {
  const reduce = useReducedMotion();
  const pageRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: pageRef, offset: ["start start", "end end"] });
  // a little lag, so a jumpy scroll wheel still gives a smooth fall
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });
  const headOpacity = useTransform(progress, [0.78, 0.9], [0, 1]);
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  // "Skip" is for during the fall, the drag hint for after it
  const skipShow = useTransform(progress, (p) => (p < 0.85 ? "block" : "none"));
  const skip = () => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  const stageRef = useRef(null);
  const figureRef = useRef(null);
  const cardRefs = useRef([]);
  const poseRefs = useRef([]);
  const s = useRef({ angle: 0.3, spin: 0, time: 0, x: 0, y: 0, px: 0, py: 0, drag: null, moved: 0, intro: 0, active: null });
  const lift = useRef([]); // 0 to 1, how far each card has come forward
  const spot = useRef([]); // where each card was last drawn

  useAnimationFrame((_, delta) => {
    const stage = stageRef.current;
    if (!stage) return;
    const v = s.current;
    // the entrance waits for the figure to have loaded
    const art = figureRef.current.firstChild;
    // scroll drives the entrance: first you come up out of the tunnel, then the cards
    const p = reduce ? 1 : progress.get();
    v.intro = !art.complete ? 0 : reduce ? 1e6 : clamp((p - 0.8) / 0.19) * 1700 + (p > 0.8 ? 700 : 0);
    // how far the fall has settled into floating
    const settled = easeOut(clamp((p - LANDED) / 0.14));

    if (!reduce) {
      v.time += delta;
      if (!v.drag) {
        if (v.active === null) v.angle += delta * DRIFT + v.spin;
        v.spin *= 0.94; // a flick keeps going, then settles
      }
      // ease towards the cursor
      v.x += (v.px - v.x) * 0.05;
      v.y += (v.py - v.y) * 0.05;
    }

    const { clientWidth: w, clientHeight: h } = stage;
    const rx = Math.min(w * 0.42, 640);

    const count = w < 600 ? PHONE_COUNT : FEATURED.length;
    const fw = figureRef.current.offsetWidth;
    const fh = fw * HEAD.ratio;
    // the head, measured from the centre of the stage
    const headX = (HEAD.x - 0.5) * fw;
    const headY = (HEAD.y - 0.5) * fh - h * 0.02;

    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      card.style.display = i < count ? "" : "none";
      if (i >= count) return;

      const active = v.active === i;
      const up = (lift.current[i] = reduce
        ? Number(active)
        : (lift.current[i] || 0) + (Number(active) - (lift.current[i] || 0)) * 0.18);
      const a = v.angle + (i / count) * Math.PI * 2;
      const depth = (Math.sin(a) + 1) / 2; // 0 at the back, 1 at the front
      const size = 0.5 + depth * 0.55;
      const scale = size + (1.15 - size) * up;
      const halfW = (card.offsetWidth * scale) / 2;
      const halfH = (card.offsetHeight * scale) / 2;

      let x = Math.cos(a) * rx + v.x * (10 + depth * 30);
      let y = HEIGHTS[i % HEIGHTS.length] * h + Math.sin(v.time * 0.0009 + i * 2) * 10 + v.y * (8 + depth * 22);

      // a card in front of the figure slides underneath the head
      const near = clamp((halfW + HEAD.halfW * fw + 40 - Math.abs(x - headX)) / 80);
      const front = clamp((depth - 0.35) / 0.15);
      const below = headY + HEAD.halfH * fh + halfH + 12;
      y += Math.max(0, below - y) * near * front;

      // and every card stays below the header
      y = Math.max(y, halfH + 60 - h / 2);

      // a card that has come forward holds still, fully on screen
      if (active && spot.current[i]) {
        x = clamp(spot.current[i].x, halfW + 8 - w / 2, w / 2 - halfW - 8);
        y = clamp(spot.current[i].y, halfH + 60 - h / 2, h / 2 - halfH - 8);
      } else {
        spot.current[i] = { x, y };
      }

      // entrance: one by one, out from behind the figure
      const out = easeOut(clamp((v.intro - 700 - i * 110) / 700));
      x *= out;
      y *= out;

      const flat = 1 - up;
      card.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) perspective(800px) rotateY(${
        Math.cos(a) * -38 * flat
      }deg) rotateZ(${((i % 3) - 1) * 4 * flat}deg) scale(${scale * (0.3 + 0.7 * out)})`;
      card.style.opacity = (0.45 + depth * 0.55 + (0.55 - depth * 0.55) * up) * out;
      // the figure sits at 50, so the back half passes behind it
      card.style.zIndex = active ? 200 : out < 0.7 ? 40 : Math.round(depth * 100);
      card.style.pointerEvents = out < 1 ? "none" : "";
      card.classList.toggle("is-active", active);
    });

    const bob = Math.sin(v.time * 0.001);
    const still = reduce || p > 0.999;
    const size = still ? 1 : along(p, FALL_SCALE);
    const turn = still ? 0 : along(p, FALL_TURN);
    figureRef.current.style.transform = `translate(-50%, -50%) translate(${v.x * -14 * settled}px, ${
      (bob * 12 + v.y * -10) * settled
    }px) rotate(${(bob * 1.5 + v.x * 2) * settled + turn}deg) scale(${size})`;

    // cross-fade from one pose to the next
    const shown = (from, to) => clamp((p - from) / BLEND + 0.5) * (1 - clamp((p - to) / BLEND + 0.5));
    figureRef.current.firstChild.style.opacity = reduce ? 1 : clamp((p - LANDED) / BLEND + 0.5);
    FALL.forEach((pose, i) => {
      const next = FALL[i + 1]?.from ?? LANDED;
      if (poseRefs.current[i]) poseRefs.current[i].style.opacity = shown(pose.from, next);
    });
  });

  const onPointerDown = (e) => {
    s.current.drag = e.clientX;
    s.current.moved = 0;
    s.current.spin = 0;
  };

  const onPointerMove = (e) => {
    const v = s.current;
    const box = stageRef.current.getBoundingClientRect();
    v.px = ((e.clientX - box.left) / box.width) * 2 - 1;
    v.py = ((e.clientY - box.top) / box.height) * 2 - 1;
    if (v.drag === null) return;
    const dx = e.clientX - v.drag;
    v.drag = e.clientX;
    v.moved += Math.abs(dx);
    v.angle += dx * DRAG;
    v.spin = dx * DRAG * 0.6;
  };

  const activate = (i) => (s.current.active = i);
  const deactivate = (i) => s.current.active === i && (s.current.active = null);

  const release = () => (s.current.drag = null);
  const leave = () => {
    release();
    s.current.px = 0;
    s.current.py = 0;
  };

  // letting go of a drag over a card must not open it
  const onClickCapture = (e) => {
    if (s.current.moved > 6 && e.detail > 0) e.preventDefault();
  };

  return (
    <main className={`orbit-page${reduce ? "" : " is-diving"}`} ref={pageRef}>
      <div className="orbit-screen">
      <motion.header className="orbit-head" style={{ opacity: reduce ? 1 : headOpacity }}>
        <Link to="/">← Back</Link>
        <h1>
          Projects<span> in zero gravity</span>
        </h1>
        <Link to="/projects">See all {projects.length}</Link>
      </motion.header>

      <div
        className="orbit-stage"
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={leave}
        onClickCapture={onClickCapture}
      >
        <div className="orbit-figure" ref={figureRef}>
          <img src={floatingPic} alt="Illustration of Navneet floating" draggable="false" />
          {!reduce &&
            FALL.map((pose, i) => (
              <img
                key={pose.src}
                className="orbit-pose"
                ref={(el) => (poseRefs.current[i] = el)}
                src={pose.src}
                alt=""
                draggable="false"
              />
            ))}
        </div>

        {FEATURED.map((project, i) => (
          <Link
            key={project.slug || project.id}
            to={`/project/${project.slug || project.id}`}
            className="orbit-card"
            ref={(el) => (cardRefs.current[i] = el)}
            draggable="false"
            onPointerEnter={(e) => e.pointerType === "mouse" && s.current.drag === null && activate(i)}
            onPointerLeave={() => deactivate(i)}
            onFocus={(e) => e.target.matches(":focus-visible") && activate(i)}
            onBlur={() => deactivate(i)}
          >
            <img src={project.thumbnail} alt="" draggable="false" />
            <span className="orbit-name">{project.title.split(/:\s+|\s+–\s+/)[0]}</span>
            <span className="orbit-details">
              <span className="orbit-summary">{project.summary || project.description?.[0]}</span>
              <span className="orbit-tags">{(project.techStack || []).slice(0, 3).join(" · ")}</span>
            </span>
          </Link>
        ))}

        {!reduce && <SkyfallDive progress={progress} />}

        <motion.p className="orbit-hint" style={{ opacity: reduce ? 1 : headOpacity }} aria-hidden="true">
          Drag to spin
        </motion.p>
        {!reduce && (
          <motion.button type="button" className="orbit-skip" style={{ display: skipShow }} onClick={skip}>
            Skip
          </motion.button>
        )}
      </div>
      </div>
    </main>
  );
}
