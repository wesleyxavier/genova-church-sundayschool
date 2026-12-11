/**
 * Returns the current theme preference.
 * Reads from localStorage key "genova-theme".
 * Defaults to "light" if not set.
 */
export function getTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  return (localStorage.getItem("genova-theme") as "light" | "dark") || "light";
}

/**
 * Sets the theme preference in localStorage.
 * Also toggles the 'dark' class on <html>.
 */
export function setTheme(theme: "light" | "dark"): void {
  if (typeof window === "undefined") return;
  localStorage.setItem("genova-theme", theme);
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}
