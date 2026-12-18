import GitHubCredit from "./GitHubCredit";

const Footer = () => (
  <footer className="relative overflow-hidden border-t border-line">
    <div className="mx-auto max-w-7xl px-5 pt-10 md:px-12">
      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <GitHubCredit repo="gojodev" />
        <p className="font-mono text-xs text-muted">© {new Date().getFullYear()} Emmanuel Koledoye</p>
      </div>
    </div>
    <p
      aria-hidden="true"
      className="text-outline mt-6 select-none text-center font-display text-[22vw] font-bold leading-[0.8] tracking-[-0.06em]"
    >
      gojodev
    </p>
  </footer>
);

export default Footer;
