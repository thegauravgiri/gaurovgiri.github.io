# Task brief
Project: gaurovgiri-github-io
Path: /Users/gauravgiri/Developer/gaurovgiri.github.io
Goal: Temporarily hide the About, Achievements, CV and Projects sections so the live site is the avatar home page (plus whatever the owner did not mention), in a way that one switch restores them.
Done when:
- The pages src/pages/about.astro, achievements.astro, cv.astro, projects.astro are not built or linked while hidden: no nav/footer/home links or cards point to them, and their old URLs (/about, /achievements, /cv, /projects, with and without trailing slash) redirect to / (Astro redirects or a meta-refresh page that works on GitHub Pages static hosting).
- One clearly named switch (e.g. a single config constant or env flag, documented in README) brings all four back; the page files and their data stay in the repo.
- The home page keeps the avatar (Agent component) and its short intro; remove or hide only home-page sections that exist to link to or preview the hidden pages (e.g. a projects or achievements teaser). Text that refers the visitor to hidden pages is removed or reworded.
- Blog and RSS were not named by the owner: leave them as they are, and say so in the result so the owner can decide.
- Other places that list hidden URLs are updated: sitemap, robots, structured data/JSON-LD, the avatar's own knowledge or prompt if it tells visitors to visit those pages (only links; the avatar keeps its knowledge of the CV).
- `npm run build` passes; dist contains no about/achievements/cv/projects pages other than redirects; a negative check: grep the built HTML for links to the four paths finds none. With the switch flipped, the build includes them again (check, then flip back).
- Screenshots or a short description of the home page before/after (local preview) in the result.
Context: Astro site deployed to GitHub Pages by .github/workflows/pages-deploy.yml on push to main, so merging/pushing main makes it live. This repo has no CLAUDE.md yet (bootstrap).
Read first: README.md, astro.config.mjs, src/pages/index.astro, the layout/nav components.
Tools: npm, astro build/preview, git.
Out of bounds: do not push or merge to main (that deploys); do not delete the page files or content; no changes to the avatar backend, voice, Turnstile or env secrets; no design restyle beyond removing links/sections.
Needs owner approval for: push, deploy, delete, production changes
Final message: use the task result format
