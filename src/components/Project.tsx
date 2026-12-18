import { useState } from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faImages, faLock } from "@fortawesome/free-solid-svg-icons";
import Lightbox, { type Screenshot } from "./Lightbox";
import { spotlight } from "./spotlight";

interface Props {
  img: string;
  desc: string;
  github?: string;
  webLink?: string;
  name: string;
  techStack: string[];
  featured?: boolean;
  screenshots?: Screenshot[];
  className?: string;
  delay?: number;
}

const isExternal = (url: string) => /^https?:\/\//.test(url) && !url.startsWith("https://gojodev.com");

const Project = ({
  img,
  desc,
  github,
  webLink,
  name,
  techStack,
  featured,
  screenshots,
  className = "",
  delay = 0,
}: Props) => {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const hasGallery = Boolean(screenshots && screenshots.length > 0);
  const primaryLink = webLink ?? github;
  const live = Boolean(webLink);
  const external = primaryLink ? isExternal(primaryLink) : false;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      onMouseMove={spotlight}
      className={`tile group flex flex-col ${className}`}
    >
      <div
        className={`relative flex items-center justify-center border-b border-line bg-gradient-to-br from-accent/10 via-transparent to-accent-2/10 ${
          featured ? "h-56 sm:h-64" : "h-40"
        }`}
      >
        {live && (
          <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-line bg-glass px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest backdrop-blur">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-2 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-2" />
            </span>
            Live
          </span>
        )}
        <img
          src={img}
          alt=""
          loading="lazy"
          width={featured ? 128 : 88}
          height={featured ? 128 : 88}
          className={`rounded-2xl object-contain shadow-2xl shadow-black/20 transition-transform duration-500 group-hover:scale-105 ${
            featured ? "h-32 w-32" : "h-[88px] w-[88px]"
          }`}
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className={`font-display font-bold tracking-tight ${featured ? "text-2xl" : "text-lg"}`}>
            {primaryLink ? (
              <a
                href={primaryLink}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="after:absolute after:inset-0 after:z-0 after:content-['']"
              >
                {name}
              </a>
            ) : (
              name
            )}
          </h3>
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="pointer-events-none mt-1 h-5 w-5 shrink-0 text-muted transition-all duration-300 group-hover:rotate-45 group-hover:text-accent-2"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </div>

        <p className="mb-5 flex-1 text-sm leading-relaxed text-muted">{desc}</p>

        <ul className="mb-5 flex flex-wrap gap-1.5">
          {techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-accent/20 bg-accent/10 px-2 py-0.5 font-mono text-[10px] text-accent"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="relative z-10 flex items-center gap-4 font-mono text-xs text-muted">
          {github ? (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} source code on GitHub`}
              className="flex items-center gap-1.5 transition-colors hover:text-ink"
            >
              <FontAwesomeIcon icon={faGithub} /> Source
            </a>
          ) : (
            <span
              className="flex cursor-default items-center gap-1.5"
              title="Source code is not publicly available"
            >
              <FontAwesomeIcon icon={faLock} /> Private repo
            </span>
          )}
          {hasGallery && (
            <button
              type="button"
              onClick={() => setGalleryOpen(true)}
              className="flex items-center gap-1.5 transition-colors hover:text-ink"
            >
              <FontAwesomeIcon icon={faImages} /> Screenshots
            </button>
          )}
        </div>
      </div>

      {galleryOpen && hasGallery && (
        <Lightbox slides={screenshots as Screenshot[]} onClose={() => setGalleryOpen(false)} />
      )}
    </motion.article>
  );
};

export default Project;
