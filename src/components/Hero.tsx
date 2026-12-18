import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import CopyEmail from "./CopyEmail";
import { GITHUB } from "../data";

const phrases = ["a programmer", "a gamer", "a problem solver", "GojoDev"];

const reveal = (delay: number) => ({
  initial: { y: "110%" },
  animate: { y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const Hero = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setPhraseIndex((i) => (i + 1) % phrases.length), 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-5 pb-16 pt-28 md:px-12"
    >
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-muted"
      >
        <span className="text-accent-2">$</span> whoami
        <span className="caret ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-accent-2" />
      </motion.p>

      <h1 className="font-display text-[clamp(3.5rem,11vw,10rem)] font-bold leading-[0.9] tracking-[-0.05em]">
        <span className="block overflow-hidden pb-[0.2em] -mb-[0.12em]">
          <motion.span className="block" {...reveal(0.1)}>
            Emmanuel
          </motion.span>
        </span>
        <span className="block overflow-hidden pb-[0.2em] -mb-[0.12em]">
          <motion.span className="text-gradient block pb-[0.15em] -mb-[0.15em]" {...reveal(0.22)}>
            Koledoye
          </motion.span>
        </span>
      </h1>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-10 max-w-xl space-y-5"
      >
        <p className="font-display text-xl text-muted sm:text-2xl">
          Software developer. I'm{" "}
          <span className="inline-grid align-bottom">
            {phrases.map((phrase, i) => (
              <motion.span
                key={phrase}
                aria-hidden={i !== phraseIndex}
                animate={{ opacity: i === phraseIndex ? 1 : 0, y: i === phraseIndex ? 0 : i < phraseIndex ? -10 : 10 }}
                transition={{ duration: 0.3 }}
                className="col-start-1 row-start-1 whitespace-nowrap font-semibold text-ink"
              >
                {phrase}
              </motion.span>
            ))}
          </span>
        </p>
        <p className="text-base leading-relaxed text-muted">
          I build full-stack apps and backend systems, and I ship the tools I wish existed:
          helpful websites and scripts that improve things or just interest me.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5"
          >
            See my work
            <FontAwesomeIcon icon={faArrowDown} />
          </a>
          <CopyEmail />
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GojoDev on GitHub"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-glass text-lg text-muted backdrop-blur transition-colors hover:border-accent hover:text-ink"
          >
            <FontAwesomeIcon icon={faGithub} />
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
