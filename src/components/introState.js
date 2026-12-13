import { useEffect, useState } from "react";

// Tiny shared flag so the page can hold its entrance animations until the intro
// splash has started lifting. Without it the hero animates in behind the splash and
// is already finished by the time anyone can see it.
const reduce =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let done = reduce; // reduced motion: no splash, no waiting
const subscribers = new Set();

export function markIntroDone() {
  if (done) return;
  done = true;
  subscribers.forEach((fn) => fn());
}

export function useIntroDone() {
  const [isDone, setIsDone] = useState(done);
  useEffect(() => {
    if (done) {
      setIsDone(true);
      return undefined;
    }
    const fn = () => setIsDone(true);
    subscribers.add(fn);
    return () => subscribers.delete(fn);
  }, []);
  return isDone;
}
