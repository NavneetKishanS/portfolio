import React, { useCallback, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import profilePic from "../assets/profile.png";
import avatarPic from "../assets/avatar.webp";
import speakerPic from "../assets/speaker.webp";
import useAvatarTravel from "./useAvatarTravel";
import { useIntroDone, useIntroLifting } from "./introState";
import GlassButton from "./GlassButton";
import AgentLink from "./AgentLink";
import RoleReel from "./RoleReel";
import PhotoPeek from "./PhotoPeek";
import ParticlePortrait from "./ParticlePortrait";
import "./Hero.css";

const ROLES = ["Software Engineer", "MSc Student", "Researcher", "Developer"];
const EASE = [0.16, 1, 0.3, 1];
const AVATAR_ZOOM = 1.45; // crop to head and shoulders once the circle is small

// 0 → 1 with a soft start and stop, between two points of the journey
function ease(value, from = 0, to = 1) {
  const t = Math.min(Math.max((value - from) / (to - from), 0), 1);
  return t * t * (3 - 2 * t);
}

// Position on the page, ignoring transforms
function pageCentre(el) {
  let x = el.offsetWidth / 2;
  let y = el.offsetHeight / 2;
  for (let node = el; node; node = node.offsetParent) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x, y };
}
// a no-break space before each bar, so a line never starts with one
const BIO = [
  "Applied AI/ML @ Siemens Healthineers",
  "MSc Data Science @ FAU",
  "Ex-Quant Dev @ Citibank",
  "AI Researcher & Hackathon Builder",
].join("\u00a0| ");
const CV_URL = "https://github.com/NavneetKishanS/CV/blob/main/CV_Navneet_Sep_2026.pdf";
const SOCIALS = [
  { href: "https://github.com/NavneetKishanS", icon: "github", label: "GitHub" },
  { href: "https://www.linkedin.com/in/navneet-kishan-s/", icon: "linkedin", label: "LinkedIn" },
  { href: "https://www.kaggle.com/navneetkishans", icon: "kaggle", label: "Kaggle" },
  {
    href: "https://www.researchgate.net/profile/Navneet-Kishan-Srinivasan",
    icon: "researchgate",
    label: "ResearchGate",
  },
];

// Once per page load: coming back from a project page shows the photo straight away
let portraitRevealed = false;

function SocialLinks({ className, motionProps }) {
  return (
    <motion.ul className={className} aria-label="Social links" {...motionProps}>
      {SOCIALS.map(({ href, icon, label }) => (
        <li key={icon}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
            <span
              className="hero-social-icon"
              aria-hidden="true"
              style={{ "--icon": `url(${process.env.PUBLIC_URL}/icons/${icon}.svg)` }}
            />
          </a>
        </li>
      ))}
    </motion.ul>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const ready = useIntroDone(); // false until the splash curtain starts lifting
  const lifting = useIntroLifting(); // the splash title is about to break into particles

  // the splash title streams into the photo as particles, then the real photo appears
  const [assemble] = useState(() => !reduce && !portraitRevealed);
  const [revealed, setRevealed] = useState(!assemble);
  const revealPhoto = useCallback(() => {
    portraitRevealed = true;
    setRevealed(true);
  }, []);

  // As the page scrolls on to About, the hero fades and shrinks back
  const sectionRef = useRef(null);
  const { scrollY } = useScroll();
  // 0 → 1 over the scroll. A hero that ends below the screen (phones) starts
  // later, so the buttons stay solid until they are well up the screen.
  const exit = useTransform(scrollY, (y) => {
    const el = sectionRef.current;
    if (!el) return 0;
    const bottom = el.offsetTop + el.offsetHeight;
    const tall = bottom > window.innerHeight;
    const start = tall ? bottom - window.innerHeight * 0.6 : 0;
    // sooner on wide screens, to clear the way for the travelling photo
    const end = tall ? bottom - 80 : bottom * 0.5;
    return Math.min(Math.max((y - start) / (end - start), 0), 1);
  });
  const exitOpacity = useTransform(exit, (t) => 1 - t);
  const exitScale = useTransform(exit, (t) => 1 - 0.1 * t);
  const exitStyle = reduce ? undefined : { opacity: exitOpacity, scale: exitScale };

  // As the page scrolls, the photo shrinks into the slot beside the About
  // statement where the circle falls away and leaves the illustrated speaker
  const { travel, wide } = useAvatarTravel();
  const photoRef = useRef(null);
  const travelX = useMotionValue(0);
  const travelY = useMotionValue(0);
  const travelScale = useMotionValue(1);
  const progress = useMotionValue(0);
  const zoom = useTransform(progress, [0, 1], [1, AVATAR_ZOOM]);
  const avatarOpacity = useMotionValue(0);
  const travelOpacity = useMotionValue(1);
  // 0 → 1 as the circle opens up around the speaker
  const release = useMotionValue(0);
  const frameOpacity = useTransform(avatarOpacity, (a) => (a < 1 ? 1 : 0));
  const discOpacity = useTransform(() => avatarOpacity.get() * (1 - release.get()));
  // from the photo's own circle to past the figure's corners
  const radius = useTransform(release, [0, 1], [29.4, 100]);
  const reveal = useMotionTemplate`circle(${radius}% at 42.1% 24.3%)`;

  // measured every frame, so late fonts and resizes cannot leave it off target
  useAnimationFrame(() => {
    const photo = photoRef.current;
    const slot = document.querySelector("[data-avatar-slot]");
    let t = 0;
    let cartoon = 0;
    let dx = 0;
    let dy = 0;
    let size = 1;
    let opacity = 1;
    let landed = 1;
    let open = 0;
    if (travel && photo && slot) {
      const from = pageCentre(photo);
      const to = pageCentre(slot);
      const end = Math.max(200, to.y - window.innerHeight * (wide ? 0.62 : 0.4));
      const linear = Math.min(Math.max(scrollY.get() / end, 0), 1);
      const fit = slot.offsetWidth / photo.offsetWidth;
      t = ease(linear);
      if (wide) {
        // drop first, then swing left underneath the hero text rather than over
        // it. The About statement appears once the photo is nearly out of its way.
        dx = (to.x - from.x) * ease(linear, 0.35, 0.9);
        dy = (to.y - from.y) * ease(linear, 0, 0.85);
        size = 1 + (fit - 1) * ease(linear, 0, 0.7);
        cartoon = ease(t, 0.3, 0.75);
        open = ease(linear, 0.72, 1);
        landed = ease(linear, 0.78, 1);
      } else {
        // one column: there is no way round the text, so the photo slips behind
        // it, shrinking early and staying faint until it is nearly there. The
        // cartoon fades in along the way.
        dx = (to.x - from.x) * t;
        dy = (to.y - from.y) * linear;
        size = 1 + (fit - 1) * ease(linear, 0, 0.35);
        opacity = 1 - 0.85 * (ease(linear, 0, 0.2) - ease(linear, 0.75, 1));
        cartoon = ease(linear, 0.4, 0.8);
        open = ease(linear, 0.78, 1);
      }
    }
    travelX.set(dx);
    travelY.set(dy);
    travelScale.set(size);
    travelOpacity.set(opacity);
    slot?.parentElement.style.setProperty("--landed", landed);
    progress.set(t);
    avatarOpacity.set(cartoon);
    release.set(open);
  });

  // Entrance choreography, in order: label -> name lines rise -> photo opens ->
  // role -> bio -> locations. Everything is held until `ready`.
  const rise = (i) => ({
    initial: { opacity: 0, y: reduce ? 0 : 16 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: reduce ? 0 : 16 },
    transition: { duration: 0.8, ease: EASE, delay: 0.1 + 0.09 * i },
  });

  const line = (i) => ({
    initial: { y: reduce ? 0 : "115%" },
    animate: { y: ready ? 0 : reduce ? 0 : "115%" },
    transition: { duration: 1, ease: EASE, delay: 0.18 + 0.1 * i },
  });

  return (
    <section id="hero" className="hero" ref={sectionRef}>
      <div className="hero-inner">
        <motion.div className="hero-copy" style={exitStyle}>
          <motion.p className="hero-hey" {...rise(0)}>
            Hey there
          </motion.p>

          <h1 className="hero-name">
            {/* each line sits in a mask and rises into view like a title card */}
            <span className="hero-mask">
              <motion.span className="hero-line hero-serif" {...line(0)}>
                I'm
              </motion.span>
            </span>
            <span className="hero-mask">
              <motion.span className="hero-line hero-sans" {...line(1)}>
                Navneet.
              </motion.span>
            </span>
            <span className="sr-only"> Navneet Kishan Srinivasan</span>
          </h1>

          <motion.p className="hero-role" {...rise(3)}>
            <span className="sr-only">I'm a {ROLES.join(", ")}</span>
            <span className="hero-serif" aria-hidden="true">and I'm a&nbsp;</span>
            <RoleReel roles={ROLES} active={ready} />
          </motion.p>

          <motion.p className="hero-about" {...rise(4)}>
            {BIO}
          </motion.p>

          <motion.ul className="hero-location" aria-label="Locations: Erlangen, Munich, Bengaluru" {...rise(5)}>
            <li className="hero-pin" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16">
                <path
                  fill="currentColor"
                  d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"
                />
              </svg>
            </li>
            {["Erlangen", "Munich", "Bengaluru"].map((city) => (
              <li key={city}>{city}</li>
            ))}
          </motion.ul>

          <div className="hero-actions">
          <SocialLinks className="hero-socials hero-socials-inline" motionProps={rise(6)} />

          <motion.div className="hero-cta" {...rise(7)}>
            <GlassButton href={CV_URL} external variant="primary">
              CV
            </GlassButton>
            <GlassButton
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
              }}
            >
              Contact
            </GlassButton>
          </motion.div>
          </div>

          <motion.p className="hero-agent" {...rise(8)}>
            <AgentLink />
          </motion.p>
        </motion.div>

        {/* the portrait arrives as particles, see ParticlePortrait */}
        <div className="hero-photo" ref={photoRef}>
          <motion.div className="hero-photo-traveller" style={{
              x: travelX,
              y: travelY,
              scale: travelScale,
              opacity: travelOpacity,
            }}>
            <motion.div
              className="hero-photo-frame"
              style={{ opacity: travel ? frameOpacity : 1, clipPath: "circle(72% at 50% 50%)" }}
            >
              <motion.div className="hero-photo-zoom" style={{ scale: zoom }}>
                <motion.img
                  src={profilePic}
                  alt="Portrait of Navneet Kishan Srinivasan"
                  width="400"
                  height="400"
                  // a plain fade, sharp throughout: under the particles as they finish
                  // landing, or on its own when coming back from a project page
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: revealed ? 1 : 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
                <PhotoPeek src={avatarPic} photo={profilePic} />
              </motion.div>
            </motion.div>
            {assemble && (
              <ParticlePortrait src={profilePic} start={lifting} onReveal={revealPhoto} />
            )}
            {travel && (
              <>
                <motion.div className="hero-photo-disc avatar-backdrop" style={{ opacity: discOpacity }} />
                <motion.img
                  className="speaker-figure"
                  src={speakerPic}
                  alt=""
                  style={{ opacity: avatarOpacity, clipPath: reveal }}
                />
              </>
            )}
          </motion.div>
        </div>

        {/* desktop: vertical column to the right of the photo */}
        <motion.div className="hero-side" style={exitStyle}>
          <SocialLinks className="hero-socials hero-socials-side" motionProps={rise(7)} />
        </motion.div>
      </div>
    </section>
  );
}
