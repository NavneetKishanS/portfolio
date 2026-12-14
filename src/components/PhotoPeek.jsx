import React from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const SIZE = 0.24; // radius of the leading blob, as a share of the photo's width

// An easter egg: the cartoon hides behind the hero photo and shows through
// wherever the pointer goes. Two slower blobs trail the first, so the opening
// stretches and settles like liquid.
export default function PhotoPeek({ src, photo }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const x1 = useSpring(x, { stiffness: 220, damping: 26 });
  const y1 = useSpring(y, { stiffness: 220, damping: 26 });
  const x2 = useSpring(x, { stiffness: 90, damping: 20 });
  const y2 = useSpring(y, { stiffness: 90, damping: 20 });
  const target = useMotionValue(0);
  const r = useSpring(target, { stiffness: 200, damping: 24 });
  const r1 = useMotionValue(0);
  const r2 = useMotionValue(0);

  React.useEffect(
    () =>
      r.on("change", (v) => {
        r1.set(Math.max(v, 0) * 0.75);
        r2.set(Math.max(v, 0) * 0.5);
      }),
    [r, r1, r2]
  );

  const mask = useMotionTemplate`radial-gradient(circle ${r}px at ${x}px ${y}px, #000 98%, transparent 100%), radial-gradient(circle ${r1}px at ${x1}px ${y1}px, #000 98%, transparent 100%), radial-gradient(circle ${r2}px at ${x2}px ${y2}px, #000 98%, transparent 100%)`;

  // pointer position in the layer's own pixels, whatever it is scaled to
  const follow = (e, entering) => {
    const el = e.currentTarget;
    const box = el.getBoundingClientRect();
    const px = ((e.clientX - box.left) / box.width) * el.offsetWidth;
    const py = ((e.clientY - box.top) / box.height) * el.offsetHeight;
    x.set(px);
    y.set(py);
    if (entering || reduce) [x1, x2].forEach((v) => v.jump(px));
    if (entering || reduce) [y1, y2].forEach((v) => v.jump(py));
    target.set(el.offsetWidth * SIZE);
    if (reduce) r.jump(el.offsetWidth * SIZE);
  };
  const hide = () => {
    target.set(0);
    if (reduce) r.jump(0);
  };

  return (
    <div
      className="photo-peek"
      aria-hidden="true"
      onPointerEnter={(e) => follow(e, true)}
      onPointerDown={(e) => follow(e, true)}
      onPointerMove={(e) => follow(e, false)}
      onPointerLeave={hide}
      onPointerCancel={hide}
    >
      <motion.div
        className="photo-peek-reveal"
        style={{ maskImage: mask, WebkitMaskImage: mask, backgroundImage: `url(${photo})` }}
      >
        <img src={src} alt="" />
      </motion.div>
    </div>
  );
}
