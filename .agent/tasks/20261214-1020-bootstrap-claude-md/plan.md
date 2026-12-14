# Plan
1. src/config.ts: SHOW_HIDDEN_PAGES (constant, env override PUBLIC_SHOW_HIDDEN_PAGES=true) + HIDDEN_PATHS.
2. The four pages: when hidden, frontmatter does Astro.redirect("/") (static build emits meta-refresh page).
3. Base.astro nav filtered; index.astro drops View CV button + Selected work section.
4. astro.config sitemap filter. README documents switch. CLAUDE.md bootstrap.
5. Verify: build hidden (grep links), build with flag on, flip back.
