const button = document.querySelector("#theme");
const root = document.documentElement;
let savedTheme;
try { savedTheme = localStorage.getItem("frontend-theme"); } catch { /* Storage unavailable. */ }

function applyTheme(theme) {
  const dark = theme === "dark";
  root.dataset.theme = dark ? "dark" : "light";
  button.setAttribute("aria-pressed", String(dark));
  button.textContent = dark ? "Light theme" : "Dark theme";
}

applyTheme(savedTheme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

button.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("frontend-theme", next); } catch { /* Theme still works for this visit. */ }
});
