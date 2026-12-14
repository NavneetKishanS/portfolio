import React, { useEffect, useRef } from "react";
import "./Particles.css";

const LINK_DISTANCE = 130;
const SPEED = 0.18; // px per frame at 60fps: a slow drift

/** Faint drifting network behind the whole page. Decorative: no pointer interaction. */
export default function Particles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dots = [];
    let color = "";
    let strength = 1;
    let frame = 0;
    let last = 0;
    let onScreen = true;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      dots.forEach((a, i) => {
        ctx.globalAlpha = 0.32 * strength;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
        for (let j = i + 1; j < dots.length; j += 1) {
          const b = dots[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d >= LINK_DISTANCE) continue;
          ctx.globalAlpha = 0.17 * strength * (1 - d / LINK_DISTANCE);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      });
    };

    const tick = (now) => {
      const step = Math.min(3, (now - last) / 16.7 || 1);
      last = now;
      dots.forEach((p) => {
        p.x = (p.x + p.vx * step + width) % width;
        p.y = (p.y + p.vy * step + height) % height;
      });
      draw();
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const start = () => {
      if (still || frame || !onScreen) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const readColor = () => {
      color = getComputedStyle(canvas).getPropertyValue("--color-accent").trim();
      // thin lines read weaker on black, so dark mode gets a boost
      strength = document.documentElement.dataset.theme === "dark" ? 1.35 : 1;
      draw();
    };

    const resize = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = width < 820 ? 16 : 40;
      if (dots.length !== count) {
        dots = Array.from({ length: count }, () => {
          const angle = Math.random() * Math.PI * 2;
          return {
            x: Math.random() * width,
            y: Math.random() * height,
            vx: Math.cos(angle) * SPEED,
            vy: Math.sin(angle) * SPEED,
            r: 1.1 + Math.random() * 1.4,
          };
        });
      }
      draw();
    };

    resize();
    readColor();

    const theme = new MutationObserver(readColor);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const size = window.ResizeObserver ? new ResizeObserver(resize) : null;
    size?.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    visibility.observe(canvas);
    start();

    return () => {
      stop();
      theme.disconnect();
      size?.disconnect();
      visibility.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="page-particles" aria-hidden="true" />;
}
