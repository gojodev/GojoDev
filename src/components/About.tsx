import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import GitHubActivity from "./GitHubActivity";
import SectionHeading from "./SectionHeading";
import { spotlight } from "./spotlight";
import { projects, stack } from "../data";

const BIRTHDAY = new Date("2004-06-08").getTime();
const MS_PER_YEAR = 31556952000; // mean Gregorian year

const yearsOld = () => (Date.now() - BIRTHDAY) / MS_PER_YEAR;

// ticks every 60ms with nine decimals; reduced-motion users get a static two-decimal value
const LiveAge = () => {
  const [age, setAge] = useState(yearsOld);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => setAge(yearsOld()), 60);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  return (
    <>
      <span className="sr-only">{Math.floor(age)} years old</span>
      <span aria-hidden="true" className="text-gradient font-mono tabular-nums">
        {age.toFixed(reduceMotion ? 2 : 9)}
      </span>
    </>
  );
};

interface TileProps {
  className?: string;
  delay?: number;
  children: ReactNode;
}

const Tile = ({ className = "", delay = 0, children }: TileProps) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
    onMouseMove={spotlight}
    className={`tile p-6 sm:p-8 ${className}`}
  >
    {children}
  </motion.div>
);

const Label = ({ children }: { children: ReactNode }) => (
  <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{children}</p>
);

const About = () => {
  const liveCount = projects.filter((p) => p.webLink).length;

  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-24 md:px-12">
      <SectionHeading index="01" label="About" title="The short version." />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Tile className="lg:col-span-7" delay={0}>
          <Label>Bio</Label>
          <p className="font-display text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
            I have a strong interest in{" "}
            <span className="text-gradient font-bold">backend infrastructure</span>. In my free time
            I love creating full-stack applications to solve a problem I may have.
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
            I create helpful websites and programming scripts. My projects are about things I want
            to improve or that simply interest me, from a Bible study tool to a soundboard to a
            browser extension for tab gestures.
          </p>
        </Tile>

        <Tile className="flex flex-col items-center justify-center text-center lg:col-span-5" delay={0.1}>
          <div className="relative mb-5 h-40 w-40">
            <div className="avatar-ring absolute inset-0 rounded-full p-[3px]" />
            <div className="absolute inset-[3px] overflow-hidden rounded-full bg-bg">
              <img
                src="/images/icon-320.webp"
                alt="GojoDev logo"
                width={160}
                height={160}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <p className="font-display text-xl font-bold tracking-tight">Emmanuel Koledoye</p>
          <p className="mt-3 text-lg">
            <LiveAge /> <span className="font-mono text-xs text-muted">years old</span>
          </p>
          <p className="mt-1 font-mono text-xs text-muted">Software Developer</p>
        </Tile>

        <Tile className="lg:col-span-7" delay={0}>
          <Label>Stack</Label>
          <div className="space-y-5">
            {Object.entries(stack).map(([group, items]) => (
              <div key={group}>
                <p className="mb-2 text-sm font-semibold">{group}</p>
                <ul className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-surface-2/60 px-3 py-1 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Tile>

        <Tile className="flex flex-col justify-between lg:col-span-5" delay={0.1}>
          <Label>By the numbers</Label>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="font-display text-6xl font-bold tracking-[-0.06em] tabular-nums">
                {projects.length}
              </p>
              <p className="mt-1 text-sm text-muted">projects built</p>
            </div>
            <div>
              <p className="text-gradient font-display text-6xl font-bold tracking-[-0.06em] tabular-nums">
                {liveCount}
              </p>
              <p className="mt-1 text-sm text-muted">live projects</p>
            </div>
          </div>
        </Tile>

        {/* min-w-0 lets the graph scroll inside the tile instead of widening the page */}
        <Tile className="min-w-0 lg:col-span-12">
          <Label>GitHub activity</Label>
          <GitHubActivity />
        </Tile>
      </div>
    </section>
  );
};

export default About;
