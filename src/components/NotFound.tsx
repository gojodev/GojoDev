import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

const reveal = (delay: number) => ({
  initial: { y: "110%" },
  animate: { y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const NotFound = () => {
  // left percent-encoded on purpose, so a crafted link can't put its own readable message on the page
  const path = window.location.pathname;

  return (
    <section
      id="top"
      className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl flex-col justify-center px-5 pb-16 pt-28 md:px-12"
    >
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mb-6 flex items-center font-mono text-xs tracking-[0.25em] text-muted"
      >
        <span className="shrink-0 whitespace-pre">
          <span className="text-accent-2">$</span> cd{" "}
        </span>
        <span className="truncate">{path}</span>
        <span className="caret ml-1 inline-block h-3 w-1.5 shrink-0 bg-accent-2" />
      </motion.p>

      <h1 className="font-display text-[clamp(3.5rem,11vw,10rem)] font-bold leading-[0.9] tracking-[-0.05em]">
        <span className="block overflow-hidden pb-[0.2em] -mb-[0.12em]">
          <motion.span className="block" {...reveal(0.1)}>
            404
          </motion.span>
        </span>
        <span className="block overflow-hidden pb-[0.2em] -mb-[0.12em]">
          <motion.span className="text-gradient block pb-[0.15em] -mb-[0.15em]" {...reveal(0.22)}>
            Not found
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
          There&apos;s <span className="font-semibold text-ink">nothing here</span>.
        </p>
        <p className="text-base leading-relaxed text-muted">
          The link may be broken, the page may have moved, or the address has a typo in it.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
            Back home
          </a>
          <a
            href="/#projects"
            className="inline-flex items-center rounded-full border border-line bg-glass px-5 py-3 text-sm font-semibold text-muted backdrop-blur transition-colors hover:border-accent hover:text-ink"
          >
            See my work
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default NotFound;
