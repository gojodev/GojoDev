import { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const THEME_COLORS = { dark: "#0a0a0a", light: "#f5f5f5" };

type Theme = keyof typeof THEME_COLORS;

const readTheme = (): Theme =>
  document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";

// home is the page the section links live on: empty on the home page itself, "/" everywhere else
const Nav = ({ home = "" }: { home?: string }) => {
  const [theme, setTheme] = useState<Theme>(readTheme);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[next]);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // storage can be blocked; the toggle still works for this visit
    }
  };

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-accent-3 via-accent to-accent-2"
      />

      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed inset-x-3 top-4 z-50 mx-auto max-w-3xl"
      >
        <nav
          aria-label="Primary"
          className="flex items-center justify-between rounded-full border border-line bg-glass py-2 pl-4 pr-2 shadow-lg shadow-black/10 backdrop-blur-xl"
        >
          <a href={`${home}#top`} aria-label="GojoDev home" className="flex items-center gap-2.5 font-display text-sm font-semibold">
            <img
              src="/images/icon-64.webp"
              alt=""
              width={24}
              height={24}
              className="h-6 w-6 rounded-full"
            />
            <span className="hidden sm:inline">gojodev</span>
          </a>

          <div className="flex items-center gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={`${home}${link.href}`}
                className="rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:text-ink"
            >
              <FontAwesomeIcon icon={theme === "dark" ? faSun : faMoon} />
            </button>
          </div>
        </nav>
      </motion.header>
    </>
  );
};

export default Nav;
