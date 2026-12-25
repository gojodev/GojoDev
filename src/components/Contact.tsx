import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import CopyEmail from "./CopyEmail";
import IdeaBulb from "./IdeaBulb";
import { GITHUB } from "../data";

const Contact = () => (
  <section
    id="contact"
    className="mx-auto flex min-h-[80svh] max-w-7xl flex-col justify-center px-5 py-24 md:px-12"
  >
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="text-center"
    >
      <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-muted">
        <span className="text-accent-2">[</span> 03 / Contact <span className="text-accent-2">]</span>
      </p>
      <h2 className="font-display text-[clamp(2.75rem,10vw,9rem)] font-bold leading-[0.95] tracking-[-0.04em]">
        Got an <IdeaBulb>idea</IdeaBulb>?
        <span className="text-gradient block pb-[0.15em]">Let&apos;s build it.</span>
      </h2>
      <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted">
        Questions, feedback or a project in mind? My inbox is open.
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <CopyEmail />
        <a
          href={GITHUB}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-glass px-5 py-3 text-sm font-semibold backdrop-blur transition-colors hover:border-accent"
        >
          <FontAwesomeIcon icon={faGithub} />
          GitHub
        </a>
      </div>
    </motion.div>
  </section>
);

export default Contact;
