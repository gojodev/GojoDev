import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faCopy } from "@fortawesome/free-solid-svg-icons";
import { EMAIL } from "../data";

interface Props {
  className?: string;
}

// copies the address on click; falls back to opening the mail client if the clipboard is unavailable
const CopyEmail = ({ className = "" }: Props) => {
  const [copied, setCopied] = useState(false);

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`group inline-flex items-center gap-3 rounded-full border border-line bg-glass px-5 py-3 font-mono text-sm backdrop-blur transition-colors hover:border-accent ${className}`}
    >
      <span>{EMAIL}</span>
      <span className="relative flex h-4 w-4 items-center justify-center text-muted group-hover:text-ink">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? "check" : "copy"}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.15 }}
            className={copied ? "text-accent-2" : ""}
          >
            <FontAwesomeIcon icon={copied ? faCheck : faCopy} />
          </motion.span>
        </AnimatePresence>
      </span>
      <span role="status" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
    </button>
  );
};

export default CopyEmail;
