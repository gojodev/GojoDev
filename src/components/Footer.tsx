import GitHubCredit from "./GitHubCredit";

const Footer = () => (
  <footer className="mx-auto max-w-7xl px-5 md:px-12">
    <div className="flex flex-col items-center justify-between gap-3 border-t border-line py-6 sm:flex-row">
      <p className="font-mono text-xs text-muted">© {new Date().getFullYear()} Emmanuel Koledoye</p>
      <GitHubCredit repo="gojodev" />
      <a
        href="#top"
        className="py-1 font-mono text-xs text-muted transition-colors duration-150 hover:text-ink"
      >
        back to top <span aria-hidden="true">↑</span>
      </a>
    </div>
  </footer>
);

export default Footer;
