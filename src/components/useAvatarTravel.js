import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

// Matches the breakpoint where the hero goes from one column to two
const WIDE = "(min-width: 821px)";

// The hero photo travels into the About section and becomes the cartoon; the
// path differs on wide and narrow screens. With reduced motion it stays put and
// About shows its own copy.
export default function useAvatarTravel() {
  const reduce = useReducedMotion();
  const [wide, setWide] = useState(() => window.matchMedia(WIDE).matches);

  useEffect(() => {
    const query = window.matchMedia(WIDE);
    const update = () => setWide(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return { travel: !reduce, wide };
}
