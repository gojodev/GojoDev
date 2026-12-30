import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import { projects } from "./src/data.ts";

const SITE = "https://gojodev.com";

const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const absolute = (url) => (url.startsWith("/") ? SITE + url : url);

// Fills the no-JavaScript fallback and the JSON-LD project list in index.html from src/data.ts,
// so crawlers see every project and the list can never drift from the page.
function projectsFromData() {
  const listItems = projects
    .map((p) => {
      const main = p.webLink ?? p.github;
      const source = p.webLink && p.github ? ` (<a href="${escapeHtml(p.github)}">source</a>)` : "";
      return `<li><a href="${escapeHtml(main)}">${escapeHtml(p.name)}</a>: ${escapeHtml(p.desc)}${source}</li>`;
    })
    .join("\n          ");
  const jsonLd = JSON.stringify(
    projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: absolute(p.webLink ?? p.github),
    })),
    null,
    2
  ).replace(/\n/g, "\n            ");

  return {
    name: "projects-from-data",
    transformIndexHtml: (html) =>
      html.replace("<!--PROJECT_LIST-->", () => listItems).replace('"__PROJECT_JSONLD__"', () => jsonLd),
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), projectsFromData()],
  // 404.html is what Firebase Hosting serves, from the root of dist/, for any address that does not exist
  build: { rollupOptions: { input: ["index.html", "404.html"] } },
  // fixed port so it never collides with the other projects (ReScript uses 5173)
  server: { port: 5180, strictPort: true },
});
