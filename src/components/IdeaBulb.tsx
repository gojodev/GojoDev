import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const DURATION = 1.1; // seconds, start to finish

// Wraps a word: each time the cursor enters (or it is tapped), a fine outline bulb sketches itself
// above the word, its filament warms up, and the light falls softly on the letters before fading
const IdeaBulb = ({ children }: { children: string }) => {
  const [flash, setFlash] = useState(0);
  const [lit, setLit] = useState(false);
  const reduceMotion = useReducedMotion();

  const light = () => {
    setFlash((n) => n + 1);
    setLit(true);
  };

  const draw = (delay: number, duration: number) =>
    reduceMotion
      ? {}
      : {
          initial: { pathLength: 0 },
          animate: { pathLength: 1 },
          transition: { duration, delay, ease: "easeInOut" as const },
        };

  // the glow arrives once the outline is mostly drawn
  const glow = {
    initial: { opacity: 0 },
    animate: { opacity: [0, 0, 1, 1, 0] },
    transition: { duration: DURATION, times: [0, 0.2, 0.42, 0.65, 1], ease: "easeInOut" as const },
  };

  return (
    <span className="relative inline-grid" onPointerEnter={light}>
      <span className="col-start-1 row-start-1">{children}</span>
      {lit && (
        // a new key restarts the effect if the cursor comes back before it has finished
        <span key={flash} aria-hidden="true" className="pointer-events-none contents">
          <motion.span {...glow} className="idea-light col-start-1 row-start-1">
            {children}
          </motion.span>

          <motion.span
            style={{ x: "-50%" }}
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: [0, 1, 1, 0], y: reduceMotion ? 0 : [4, 0, 0, -4] }}
            transition={{ duration: DURATION, times: [0, 0.12, 0.68, 1], ease: "easeInOut" }}
            onAnimationComplete={() => setLit(false)}
            className="idea-bulb absolute bottom-[calc(100%-0.08em)] left-1/2 h-[0.42em] w-[0.42em]"
          >
            <motion.span {...glow} className="idea-halo absolute" />
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="1.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="relative block h-full w-full overflow-visible stroke-accent"
            >
              <motion.path
                {...draw(0, 0.36)}
                d="M9 14c-.2-1-.8-1.8-1.5-2.5C6.2 10.2 6 9 6 8a6 6 0 0 1 12 0c0 1.3-.5 2.6-1.5 3.5-.8.8-1.3 1.5-1.5 2.5"
              />
              <motion.path {...draw(0.22, 0.14)} d="M9 17.5h6" />
              <motion.path {...draw(0.28, 0.12)} d="M10.5 21h3" />
              <motion.path {...glow} className="idea-filament" d="M10.6 14v-3.4L12 8.8l1.4 1.8V14" />
            </svg>
          </motion.span>
        </span>
      )}
    </span>
  );
};

export default IdeaBulb;
