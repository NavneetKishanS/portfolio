import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// As the splash clears, its title disintegrates from left to right: a copy of the
// real title stays put, fading out behind a soft edge, and fine particles stream off that edge into
// the hero photo, rebuilding it in its real colours. A hairline ring drifts out
// and the particles dissolve into the photo itself (`onReveal` fades it in).

// particles across the photo: about one every 3px, within limits for speed
const resolutionFor = (side) => Math.round(Math.min(Math.max(side / 3, 90), 140));
const FLY_MS = 2200;
const SETTLE_MS = 700;
const MAX_WAIT = 0.42; // share of the flight the last particles wait before leaving
const PEEL = MAX_WAIT - 0.1; // the edge crosses the title in this share of the flight
const REVEAL_AT = 0.9; // the real photo starts fading in as the last particles land

// The splash title's words, drawn to a canvas and read back as points. These only
// set where the particles start; the words people see are the real title, copied.
function sampleTitle(dpr) {
  const words = [...document.querySelectorAll(".intro-word")];
  if (!words.length) return null;
  const rects = words.map((w) => w.getBoundingClientRect());
  const left = Math.floor(Math.min(...rects.map((r) => r.left))) - 4;
  const top = Math.floor(Math.min(...rects.map((r) => r.top))) - 4;
  const width = Math.ceil(Math.max(...rects.map((r) => r.right))) - left + 8;
  const height = Math.ceil(Math.max(...rects.map((r) => r.bottom))) - top + 8;
  if (width <= 8 || height <= 8) return null;

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.scale(dpr, dpr);
  ctx.textBaseline = "middle";
  words.forEach((word, i) => {
    const cs = getComputedStyle(word);
    ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    if ("letterSpacing" in ctx) ctx.letterSpacing = cs.letterSpacing;
    ctx.fillStyle = cs.color;
    const text = cs.textTransform === "uppercase" ? word.textContent.toUpperCase() : word.textContent;
    ctx.fillText(text, rects[i].left - left, rects[i].top - top + rects[i].height / 2);
  });
  const cw = canvas.width;
  const { data } = ctx.getImageData(0, 0, cw, canvas.height);
  const points = [];
  for (let y = 0; y < canvas.height; y += 2) {
    for (let x = 0; x < cw; x += 2) {
      const i = (y * cw + x) * 4;
      if (data[i + 3] > 140) {
        points.push({ x: left + x / dpr, y: top + y / dpr, color: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})` });
      }
    }
  }
  return points.length ? { points, left, width } : null;
}

// A copy of the splash title, fixed in exactly the same place, so the words keep
// their real font while they dissolve. The splash's own title fades out under it.
function copyTitle() {
  const title = document.querySelector(".intro-title");
  if (!title) return null;
  const rect = title.getBoundingClientRect();
  const copy = title.cloneNode(true);
  copy.querySelector(".intro-progress")?.remove();
  Object.assign(copy.style, {
    position: "fixed",
    left: `${rect.left}px`,
    top: `${rect.top}px`,
    width: `${rect.width}px`,
    margin: "0",
    opacity: "1",
    transform: "none",
    zIndex: "1000",
    pointerEvents: "none",
  });
  document.body.appendChild(copy);
  return { node: copy, rect };
}

function samplePhoto(img, res) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = res;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, res, res);
  const { data } = ctx.getImageData(0, 0, res, res);
  const dots = [];
  for (let y = 0; y < res; y++) {
    for (let x = 0; x < res; x++) {
      // only the circle the photo is cropped to
      if (Math.hypot(x + 0.5 - res / 2, y + 0.5 - res / 2) > res / 2) continue;
      const i = (y * res + x) * 4;
      dots.push({ u: x / res, v: y / res, color: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})` });
    }
  }
  return dots;
}

const easeInOut = (p) => (p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2);
const easeOut = (p) => 1 - (1 - p) ** 3;

export default function ParticlePortrait({ src, start, onReveal }) {
  const canvasRef = useRef(null);
  const anchorRef = useRef(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (!start || gone) return undefined;
    const canvas = canvasRef.current;
    const photo = anchorRef.current.parentElement;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    const glow = dark ? "#9fd8ff" : "#3d7fd6";

    // read the title now, before it fades from the lifting curtain
    const title = sampleTitle(dpr);
    const words = title && copyTitle();
    let frame;
    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      onReveal();
    };

    const img = new Image();
    img.onerror = () => {
      reveal();
      setGone(true);
    };
    img.onload = () => {
      const box = photo.getBoundingClientRect();
      const res = resolutionFor(box.width);
      const dots = samplePhoto(img, res).map((d) => {
        let from;
        let wait;
        if (title) {
          from = title.points[Math.floor(Math.random() * title.points.length)];
          // the words peel away from left to right
          wait = ((from.x - title.left) / title.width) * PEEL + Math.random() * 0.1;
        } else {
          const angle = Math.random() * Math.PI * 2;
          const far = box.width * (0.5 + Math.random() * 0.4);
          from = {
            x: box.left + box.width / 2 + Math.cos(angle) * far,
            y: box.top + box.height / 2 + Math.sin(angle) * far,
            color: glow,
          };
          wait = Math.random() * MAX_WAIT;
        }
        return {
          ...d,
          x: from.x,
          y: from.y,
          from: from.color,
          wait,
          swirl: (Math.random() - 0.5) * Math.min(w, h) * 0.18,
        };
      });

      const began = performance.now();
      let landedAt = 0;
      const draw = (now) => {
        // the photo is followed every frame, so scrolling cannot leave it behind
        const r = photo.getBoundingClientRect();
        const cell = r.width / res;
        const t = Math.min((now - began) / FLY_MS, 1);

        if (t < 1) {
          // fade the last frame a little instead of clearing it: short light trails
          ctx.globalCompositeOperation = "destination-out";
          ctx.fillStyle = "rgba(0,0,0,0.45)";
          ctx.fillRect(0, 0, w, h);
          if (t >= REVEAL_AT) reveal();
          // the real words, fading out across a soft edge that sweeps them away
          if (words) {
            const { node, rect } = words;
            const feather = Math.max(24, rect.height * 0.25);
            const edge = -feather + (rect.width + feather) * Math.min(t / PEEL, 1);
            const mask = `linear-gradient(to right, transparent ${edge}px, #000 ${edge + feather}px)`;
            node.style.webkitMaskImage = mask;
            node.style.maskImage = mask;
            if (edge >= rect.width) node.style.visibility = "hidden";
          }
          for (const d of dots) {
            const p = Math.min(Math.max((t - d.wait) / (1 - MAX_WAIT), 0), 1);
            const e = easeInOut(p);
            const tx = r.left + d.u * r.width;
            const ty = r.top + d.v * r.height;
            const bend = Math.sin(p * Math.PI) * d.swirl;
            const x = d.x + (tx - d.x) * e + bend * 0.6;
            const y = d.y + (ty - d.y) * e - bend * 0.4;
            const landed = p >= 1;
            // still waiting: the crisp words above stand in for it
            if (p === 0 && title) continue;
            ctx.globalCompositeOperation = !landed && dark ? "lighter" : "source-over";
            // text colour at rest, a glow in flight, the photo's colour on arrival
            ctx.fillStyle = p === 0 ? d.from : p < 0.8 ? glow : d.color;
            // fine specks leaving the words, growing to a full cell as they land
            const s = landed ? cell * 1.08 : Math.max(1, cell * (0.25 + 0.5 * e));
            ctx.fillRect(x, y, s, s);
          }
        } else {
          if (!landedAt) {
            landedAt = now;
            reveal();
          }
          // the photo is already fading in, so the particle picture leaves quickly
          // the particle picture dissolves into the real photo while a ring pulses out
          const k = Math.min((now - landedAt) / SETTLE_MS, 1);
          ctx.globalCompositeOperation = "source-over";
          ctx.clearRect(0, 0, w, h);
          ctx.globalAlpha = 1 - easeOut(k);
          for (const d of dots) {
            ctx.fillStyle = d.color;
            ctx.fillRect(r.left + d.u * r.width, r.top + d.v * r.height, cell * 1.08, cell * 1.08);
          }
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          // a single hairline ring, drifting out and fading
          if (k < 1) {
            ctx.globalAlpha = (1 - k) * 0.5;
            ctx.strokeStyle = glow;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(cx, cy, (r.width / 2) * (1 + 0.12 * easeOut(k)), 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
          if (k >= 1) {
            setGone(true);
            return;
          }
        }
        frame = requestAnimationFrame(draw);
      };
      frame = requestAnimationFrame(draw);
    };
    img.src = src;

    // on a timer too, so the photo still appears if frames are paused
    const fallback = setTimeout(reveal, FLY_MS + 300);
    return () => {
      img.onload = img.onerror = null;
      words?.node.remove();
      cancelAnimationFrame(frame);
      clearTimeout(fallback);
    };
  }, [start, gone, src, onReveal]);

  if (gone) return null;
  return (
    <>
      <span ref={anchorRef} hidden />
      {/* fixed to the screen, so it goes on <body>: the photo's moving parents
          would otherwise carry it along */}
      {createPortal(
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 1000, pointerEvents: "none" }}
        />,
        document.body
      )}
    </>
  );
}
