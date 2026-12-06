import { useState } from "react";

type Theme = "light" | "dark";

function storedTheme(): Theme | null {
  try {
    const v = localStorage.getItem("theme");
    return v === "light" || v === "dark" ? v : null;
  } catch { return null; }   // private mode / blocked storage — degrade to system
}

function applyTheme(theme: Theme | null) {
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const dark = theme === "dark" || (theme === null && systemDark);
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.style.colorScheme = dark ? "dark" : "light";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(storedTheme);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    applyTheme(next);
    setTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={theme === "dark"}
      aria-label="Skift mellem lyst og mørkt tema"
      className="rounded-button p-2 text-small cursor-pointer
                 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-decor-yellow"
    >
      <span aria-hidden="true">{theme === "dark" ? "☀️" : "🌙"}</span>
      <span className="sr-only">{theme === "dark" ? "Lyst tema" : "Mørkt tema"}</span>
    </button>
  );
}