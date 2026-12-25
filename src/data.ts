export const EMAIL = "gojo@gojodev.com";
export const GITHUB_USER = "gojodev";
export const GITHUB = `https://github.com/${GITHUB_USER}`;

export interface ProjectData {
  img: string;
  name: string;
  desc: string;
  techStack: string[];
  github?: string;
  webLink?: string;
}

// order matters: the first two render as the large featured cards
export const projects: ProjectData[] = [
  {
    img: "/images/verseFinderLogo.webp",
    name: "VerseFinder",
    desc: "Whether you're preaching, praying, or pondering, VerseFinder helps connect your words with the Word.",
    techStack: ["JS", "ReactJS", "NodeJS", "Firebase"],
    webLink: "/versefinder",
  },
  {
    img: "/images/caopoints.webp",
    name: "Caopoints",
    desc: "Shows the easiest way to get the grades you need for college or university",
    techStack: ["HTML", "CSS", "JS", "NodeJS", "Firebase"],
    github: "https://github.com/gojodev/caopoints",
    webLink: "/caopoints",
  },
  {
    img: "/images/sfx_rocks.webp",
    name: "Sfx.rocks",
    desc: "Soundboard collection with Firebase technologies",
    techStack: ["HTML", "CSS", "JS", "NodeJS", "Firebase"],
    github: "https://github.com/gojodev/sfx.rocks",
    webLink: "/sfxrocks",
  },
  {
    img: "/images/swipeBack.png",
    name: "SwipeBack",
    desc: "A chrome extension for finger gestures to navigate tabs in Opera GX",
    techStack: ["HTML", "CSS", "JS", "NodeJS", "Manifest"],
    github: "https://github.com/gojodev/swipeBack",
    webLink:
      "https://chromewebstore.google.com/detail/swipeback/kajimfcbamhmbgkdfpbedcianbeobnck",
  },
  {
    img: "/images/jsLogo.png",
    name: "AI Trader",
    desc: "I mainly handled the backend for an AI trading bot to invest in stocks and cryptos",
    techStack: ["HTML", "CSS", "JS", "NodeJS", "Python", "Firebase"],
    github: "https://github.com/gojodev/3rd-yr-group-project/tree/emmanuel",
  },
  {
    img: "/images/jsLogo.png",
    name: "Coding Workshop",
    desc: "A coding workshop where you can book classes to learn more about coding",
    techStack: ["HTML", "CSS", "JS", "NodeJS", "MongoDB"],
    github: "https://github.com/gojodev/Server-Side-Web-Development",
  },
  {
    img: "/images/cLogo.png",
    name: "Space Explorer",
    desc: "Space Explorer game to find the life-changing planet before you run out of fuel",
    techStack: ["C"],
    github: "https://github.com/gojodev/SpaceExplorer",
  },
  {
    img: "/images/icon-320.webp",
    name: "gojodev.com",
    desc: "The source code for this portfolio website",
    techStack: ["HTML", "CSS", "JS", "TS", "NodeJS", "React", "Tailwind", "Firebase"],
    github: "https://github.com/gojodev/gojodev",
    webLink: "https://gojodev.com",
  },
];

export const stack: Record<string, string[]> = {
  Languages: ["TypeScript", "JavaScript", "Python", "C++", "C#", "Java", "Kotlin", "Swift"],
  "Frameworks & platforms": ["React", "Node.js", ".NET", "Firebase", "AWS"],
  Tooling: ["Git", "Linux", "VS Code", "HTML", "CSS"],
};

export const marqueeItems = [
  "React",
  "TypeScript",
  "Node.js",
  "Firebase",
  "Python",
  "AWS",
  ".NET",
  "Kotlin",
  "Swift",
  "C++",
  "Linux",
  "Git",
];
