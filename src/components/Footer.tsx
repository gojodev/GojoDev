import React from "react";
import GitHubCredit from "./GitHubCredit";

const Footer = () => {
  return (
    <footer className="border-t border-[#1a1a1a] py-8 px-4">
      <GitHubCredit repo="gojodev" />
    </footer>
  );
};

export default Footer;
