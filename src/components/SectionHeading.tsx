import { motion } from "framer-motion";

interface Props {
  index: string;
  label: string;
  title: string;
}

const SectionHeading = ({ index, label, title }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    className="mb-10 sm:mb-14"
  >
    <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-muted">
      <span className="text-accent-2">[</span> {index} / {label}{" "}
      <span className="text-accent-2">]</span>
    </p>
    <h2 className="font-display text-4xl font-bold leading-none tracking-[-0.04em] sm:text-6xl">
      {title}
    </h2>
  </motion.div>
);

export default SectionHeading;
