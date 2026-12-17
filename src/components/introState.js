import { useEffect, useState } from "react";

// Tiny shared flags so the page can time itself against the intro splash.
// "lifting": the curtain has just started to rise (the title breaks into particles).
// "done": the page may start its entrance animations. Without these the hero
// animates in behind the splash and is already finished by the time anyone sees it.
const reduce =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function createFlag(initial) {
  return { value: initial, subscribers: new Set() };
}

const lifting = createFlag(reduce); // reduced motion: no splash, no waiting
const done = createFlag(reduce);

function raise(flag) {
  if (flag.value) return;
  flag.value = true;
  flag.subscribers.forEach((fn) => fn());
}

function useFlag(flag) {
  const [isSet, setIsSet] = useState(flag.value);
  useEffect(() => {
    if (flag.value) {
      setIsSet(true);
      return undefined;
    }
    const fn = () => setIsSet(true);
    flag.subscribers.add(fn);
    return () => flag.subscribers.delete(fn);
  }, [flag]);
  return isSet;
}

export function markIntroLifting() {
  raise(lifting);
}

export function markIntroDone() {
  raise(lifting);
  raise(done);
}

export const useIntroLifting = () => useFlag(lifting);
export const useIntroDone = () => useFlag(done);
