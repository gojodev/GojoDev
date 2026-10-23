// Builds the portfolio plus every sibling project in projects.json into dist/,
// each project under dist/<name>/ so it is served at gojodev.com/<name>.
// Sibling projects stay in their own folders/repos; only their build output is copied.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const projects = JSON.parse(fs.readFileSync(path.join(root, "projects.json"), "utf8"));

// npm/npx are .cmd shims on Windows, which spawnSync can only run through a shell
function run(cmd, args, cwd) {
  console.log(`\n> [${path.basename(cwd)}] ${[cmd, ...args].join(" ")}`);
  const result = spawnSync(cmd, args, { cwd, stdio: "inherit", shell: cmd !== process.execPath });
  if (result.status !== 0) {
    throw new Error(`"${[cmd, ...args].join(" ")}" failed in ${cwd}`);
  }
}

// "sfx.rocks" -> "sfxrocks", "ReScript" -> "rescript"
function nameOf(project) {
  const name = project.name ?? path.basename(project.folder).toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!/^[a-z0-9]+$/.test(name)) {
    throw new Error(`Invalid name "${name}" for ${project.folder}: use lowercase letters and digits only`);
  }
  return name;
}

// Firebase redirect sending any mixed/upper-case spelling of /<name> (e.g. /VerseFinder/main)
// to the lowercase URL. RE2 has no lookahead, so "case-insensitive but not already lowercase"
// is spelled out: one alternative per position where the first upper-case letter can be.
function caseRedirect(name) {
  const alternatives = [];
  for (let i = 0; i < name.length; i++) {
    if (!/[a-z]/.test(name[i])) continue;
    const rest = name.slice(i + 1);
    alternatives.push(`${name.slice(0, i)}${name[i].toUpperCase()}${rest ? `(?i:${rest})` : ""}`);
  }
  return {
    regex: `^/(?:${alternatives.join("|")})(?P<rest>/.*[^/])?/*$`,
    destination: `/${name}:rest`,
    type: 301,
  };
}

// fails the build if firebase.json lacks a project's case redirect, printing the entry to add
function checkCaseRedirects(names) {
  const redirects = JSON.parse(fs.readFileSync(path.join(root, "firebase.json"), "utf8")).hosting.redirects ?? [];
  const missing = names.map(caseRedirect).filter((want) => !redirects.some((r) => r.regex === want.regex && r.destination === want.destination));
  if (missing.length > 0) {
    throw new Error(`firebase.json hosting.redirects is missing:\n${JSON.stringify(missing, null, 2)}`);
  }
}

function installIfNeeded(dir) {
  if (!fs.existsSync(path.join(dir, "node_modules"))) {
    run("npm", [fs.existsSync(path.join(dir, "package-lock.json")) ? "ci" : "install"], dir);
  }
}

// mirrors the "ignore" list the projects use in their own firebase.json
function shouldCopy(src) {
  const name = path.basename(src);
  return !name.startsWith(".") && name !== "node_modules" && name !== "firebase.json";
}

// pages are served without a trailing slash (/caopoints), so relative URLs need a base to resolve under /<name>/
function injectBase(dir, name) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true, recursive: true })) {
    if (!entry.isFile() || !entry.name.endsWith(".html")) continue;
    const file = path.join(entry.parentPath, entry.name);
    const html = fs.readFileSync(file, "utf8");
    if (/<base\s/i.test(html)) {
      throw new Error(`${file} already has a <base> tag`);
    }
    const withBase = html.replace(/<head(\s[^>]*)?>/i, (head) => `${head}\n    <base href="/${name}/">`);
    if (withBase === html) {
      throw new Error(`${file} has no <head> tag to add <base> to`);
    }
    fs.writeFileSync(file, withBase);
  }
}

function buildStatic(project, dir, out, name) {
  const [cmd, ...args] = project.build.split(" ");
  run(cmd, args, dir);
  fs.cpSync(path.join(dir, project.output), out, { recursive: true, filter: shouldCopy });
  injectBase(out, name);
}

function buildVite(dir, out, name) {
  const vite = path.join(dir, "node_modules", "vite", "bin", "vite.js");
  run(process.execPath, [vite, "build", "--base", `/${name}/`, "--outDir", out, "--emptyOutDir"], dir);
}

// ads.txt is only read from the domain root, so every project's entries are merged into dist/ads.txt
function mergeAdsTxt(sources) {
  const lines = [];
  for (const file of sources) {
    if (!fs.existsSync(file)) continue;
    for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
      if (line.trim() && !lines.includes(line.trim())) lines.push(line.trim());
    }
  }
  if (lines.length > 0) {
    fs.writeFileSync(path.join(dist, "ads.txt"), lines.join("\n") + "\n");
    console.log(`\nads.txt: merged ${lines.length} line(s) into dist/ads.txt`);
  }
}

// robots.txt is also only read from the domain root, so each project's rules are re-rooted under /<name>;
// projects' own Sitemap lines are replaced by the one root sitemap (writeSitemap)
function mergeRobotsTxt(sources, sitemapUrl) {
  const rules = [];
  const sitemaps = [`Sitemap: ${sitemapUrl}`];
  const add = (list, line) => list.includes(line) || list.push(line);
  for (const { file, name } of sources) {
    if (!fs.existsSync(file)) continue;
    for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
      const match = line.trim().match(/^(allow|disallow|sitemap)\s*:\s*(.*)$/i);
      if (!match) continue;
      const [, field, value] = match;
      if (field.toLowerCase() !== "sitemap" && value) {
        const prefixed = !name || value === `/${name}` || value.startsWith(`/${name}/`) ? value : `/${name}${value}`;
        add(rules, `${field[0].toUpperCase()}${field.slice(1).toLowerCase()}: ${prefixed}`);
      }
    }
  }
  const robots = ["User-agent: *", ...rules, "", ...sitemaps].join("\n");
  fs.writeFileSync(path.join(dist, "robots.txt"), robots.trim() + "\n");
  console.log(`robots.txt: merged ${rules.length} rule(s) into dist/robots.txt, pointing at ${sitemapUrl}`);
}

checkCaseRedirects(projects.map(nameOf));
// One sitemap for the whole domain at dist/sitemap.xml. Pages are found by their canonical URL;
// a project's own sitemap.xml wins for its pages (it carries lastmod). 404s and the SPA shell are skipped.
function writeSitemap() {
  const site = canonicalOf(path.join(dist, "index.html"));
  if (!site) throw new Error("dist/index.html has no canonical URL to build the sitemap from");
  const entries = new Map();
  const htmlFiles = [];
  for (const entry of fs.readdirSync(dist, { withFileTypes: true, recursive: true })) {
    if (!entry.isFile()) continue;
    const file = path.join(entry.parentPath, entry.name);
    if (entry.name === "sitemap.xml" && entry.parentPath !== dist) {
      for (const [, block] of fs.readFileSync(file, "utf8").matchAll(/<url>([\s\S]*?)<\/url>/g)) {
        const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1].trim();
        const lastmod = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1].trim();
        if (loc) entries.set(loc, lastmod);
      }
    } else if (entry.name.endsWith(".html") && !["404.html", "spa.html"].includes(entry.name)) {
      htmlFiles.push(file);
    }
  }
  for (const file of htmlFiles) {
    const loc = canonicalOf(file);
    if (loc && !entries.has(loc)) entries.set(loc, undefined);
  }
  const offsite = [...entries.keys()].filter((loc) => loc !== site && !loc.startsWith(`${site}/`));
  if (offsite.length > 0) throw new Error(`sitemap URLs outside ${site}: ${offsite.join(", ")}`);
  const urls = [...entries].sort(([a], [b]) => (a === site ? -1 : b === site ? 1 : a.localeCompare(b)));
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(([loc, lastmod]) => `  <url>\n    <loc>${loc}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ""}\n  </url>`),
    "</urlset>",
  ].join("\n");
  fs.writeFileSync(path.join(dist, "sitemap.xml"), xml + "\n");
  console.log(`sitemap.xml: ${urls.length} URL(s) → ${site}/sitemap.xml`);
  return `${site}/sitemap.xml`;
}

function canonicalOf(file) {
  const html = fs.readFileSync(file, "utf8");
  return html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1].replace(/\/$/, "");
}

checkCaseRedirects(projects.map(nameOf));
installIfNeeded(root);
run(process.execPath, [path.join(root, "node_modules", "vite", "bin", "vite.js"), "build"], root);

const adsSources = [path.join(dist, "ads.txt")];
const robotsSources = [{ file: path.join(dist, "robots.txt"), name: null }];
const names = new Set(fs.readdirSync(dist));

for (const project of projects) {
  const dir = path.resolve(root, project.folder);
  const name = nameOf(project);
  if (names.has(name)) {
    throw new Error(`"${name}" is already used in dist/ (by the portfolio or another project)`);
  }
  names.add(name);

  const out = path.join(dist, name);
  installIfNeeded(dir);
  if (project.type === "vite") {
    buildVite(dir, out, name);
    // the project's own script writes static HTML for its public routes plus spa.html,
    // the shell that firebase.json rewrites every other route to
    if (project.prerender) {
      run(process.execPath, [path.join(dir, project.prerender), out, `/${name}/`], dir);
    }
  } else {
    buildStatic(project, dir, out, name);
  }
  adsSources.push(path.join(out, "ads.txt"));
  robotsSources.push({ file: path.join(out, "robots.txt"), name });
  console.log(`\n${project.folder} -> dist/${name} (gojodev.com/${name})`);
}

mergeAdsTxt(adsSources);
mergeRobotsTxt(robotsSources, writeSitemap());
