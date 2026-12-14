# Handoff
Goal: Hide About/Achievements/CV/Projects with one restorable switch.
Done: config switch, redirects, nav/home cleanup, sitemap filter, README, CLAUDE.md bootstrap, verified both build modes.
Next: owner reviews/merges the branch; decide on blog/RSS; optionally set PUBLIC_SHOW_HIDDEN_PAGES in the deploy workflow when restoring.
Files touched: see result.md
How to verify: `npm run build`; `grep -rEl 'href="?/(about|achievements|cv|projects)' dist --include='*.html' | grep -vE '^dist/(about|achievements|cv|projects)/'` prints nothing (negative test); `PUBLIC_SHOW_HIDDEN_PAGES=true npm run build` brings the pages back.
Decisions: Astro.redirect in page frontmatter (keeps files, static meta-refresh works on GitHub Pages); env flag so the check needs no file edit.
Open questions: blog/RSS visibility; sitemap/constant coupling noted in result.md.
