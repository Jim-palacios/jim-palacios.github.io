// Language switcher: navigate to the equivalent page in the other language.
const languageButton = document.getElementById("language-toggle");
const languageTargets = {
  "/": "/es/",
  "/index.html": "/es/",
  "/research.html": "/es/investigacion.html",
  "/research-themes.html": "/es/lineas-de-investigacion.html",
  "/publications.html": "/es/publicaciones.html",
  "/es/": "/",
  "/es/index.html": "/",
  "/es/investigacion.html": "/research.html",
  "/es/lineas-de-investigacion.html": "/research-themes.html",
  "/es/publicaciones.html": "/publications.html"
};
if (languageButton) {
  languageButton.textContent = document.documentElement.lang === "es" ? "EN" : "ES";
  languageButton.addEventListener("click", () => {
    const target = languageTargets[window.location.pathname] || (document.documentElement.lang === "es" ? "/" : "/es/");
    window.location.assign(target + window.location.hash);
  });
}

// CURRENT YEAR
const yearElement = document.getElementById("current-year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Light/dark theme
const themeButton = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("jim-site-theme");
if (savedTheme === "dark") document.body.classList.add("dark-theme");
function refreshThemeButton() {
  if (!themeButton) return;
  const dark = document.body.classList.contains("dark-theme");
  themeButton.textContent = dark ? "☀" : "☾";
  themeButton.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  themeButton.title = dark ? "Switch to light mode" : "Switch to dark mode";
}
refreshThemeButton();
if (themeButton) themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
  localStorage.setItem("jim-site-theme", document.body.classList.contains("dark-theme") ? "dark" : "light");
  refreshThemeButton();
});

// Responsive mobile navigation
const menuButton = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");
if (menuButton && mainNav) menuButton.addEventListener("click", () => {
  const open = mainNav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "✕" : "☰";
});
