import React from "react";

const GitHubIcon = () => {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
};

interface GitHubCreditProps {
  // only pass a public repo; leave it out for private ones
  repo?: string;
}

// "<icon> gojodev/<repo> · Made by GojoDev", or just "Made by GojoDev" when the repo is private
const GitHubCredit = ({ repo }: GitHubCreditProps) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-mono text-zinc-500">
      {repo && (
        <>
          <a
            href={`https://github.com/${repo}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 py-1 text-zinc-400 hover:text-zinc-100 transition-colors duration-150"
            aria-label={`View the source code of ${repo.toLowerCase()} on GitHub`}
          >
            <GitHubIcon />
            <span className="tracking-wide">{repo.toLowerCase()}</span>
          </a>
          <span className="text-zinc-700 select-none" aria-hidden="true">
            ·
          </span>
        </>
      )}
      <span className="tracking-wide">
        Made by{" "}
        <a
          href="https://github.com/gojodev"
          target="_blank"
          rel="noopener noreferrer"
          className="py-1 text-zinc-400 hover:text-zinc-100 transition-colors duration-150"
        >
          GojoDev
        </a>
      </span>
    </div>
  );
};

export default GitHubCredit;
