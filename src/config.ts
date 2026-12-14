// ONE SWITCH for the About, Achievements, CV and Projects pages.
// false = hidden: no nav/footer/home links, URLs redirect to "/", sitemap omits them.
// true  = all four are back. Or build with PUBLIC_SHOW_HIDDEN_PAGES=true without editing this file.
export const SHOW_HIDDEN_PAGES: boolean =
  import.meta.env.PUBLIC_SHOW_HIDDEN_PAGES === "true" || false;

export const HIDDEN_PATHS = ["/about", "/achievements", "/cv", "/projects"];
