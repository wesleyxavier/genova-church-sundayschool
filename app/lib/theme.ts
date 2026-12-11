export type Theme = "light" | "dark";

export const THEME_KEY = "genova-theme";

export function applyTheme(mode: Theme): void {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", mode === "dark");
  try {
    localStorage.setItem(THEME_KEY, mode);
  } catch {
    /* storage indisponível */
  }
}

export function isDark(): boolean {
  return typeof document !== "undefined" && document.documentElement.classList.contains("dark");
}
