```
gojodev
├─ .firebaserc
├─ eslint.config.mjs
├─ firebase.json
├─ index.html                  # head metadata: OG, Twitter, JSON-LD, theme script, no-JS fallback
├─ 404.html                    # head metadata for the not-found page Firebase serves
├─ package.json
├─ projects.json               # sibling projects built into dist/<name>
├─ scripts
│  └─ build-all.mjs            # builds the portfolio + every project, merges robots/ads/sitemap
├─ public
│  ├─ manifest.webmanifest
│  └─ images
│     ├─ og-image.png          # 1200x630 social preview
│     ├─ icon-*.png / icon-*.webp / apple-touch-icon.png / favicon-32.png / favicon.ico
│     └─ project logos (verseFinderLogo.webp is the small copy used on the site)
├─ src
│  ├─ main.jsx
│  ├─ App.jsx
│  ├─ notFound.jsx             # entry for 404.html
│  ├─ style.css                # theme tokens (dark/light), tile, aurora, marquee styles
│  ├─ data.ts                  # projects, stack and marquee content: edit this to change the site
│  └─ components
│     ├─ Background.tsx        # aurora blobs, grid, grain, cursor glow
│     ├─ Nav.tsx               # floating nav, scroll progress, theme toggle
│     ├─ Hero.tsx
│     ├─ NotFound.tsx
│     ├─ Marquee.tsx
│     ├─ About.tsx             # bento tiles
│     ├─ GitHubActivity.tsx    # GitHub contribution graph, fetched live in the browser
│     ├─ Projects.tsx / Project.tsx / Lightbox.tsx
│     ├─ Contact.tsx / CopyEmail.tsx / IdeaBulb.tsx
│     ├─ Footer.tsx / GitHubCredit.tsx
│     └─ SectionHeading.tsx, spotlight.ts
```
