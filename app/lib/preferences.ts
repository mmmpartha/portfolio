export type ThemeMode = "dark" | "light";

export const STORAGE_KEY = "parthipan-portfolio-theme";

/** Default portfolio appearance */
export const DEFAULT_THEME: ThemeMode = "dark";

export function applyTheme(theme: ThemeMode) {
  const root = document.documentElement;
  root.classList.remove("dark", "light");
  root.classList.add(theme);
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
}

export function loadTheme(): ThemeMode {
  if (typeof window === "undefined") return DEFAULT_THEME;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    // Only restore when user explicitly chose light; otherwise always dark
    if (saved === "light") return "light";
    return DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

export function saveTheme(theme: ThemeMode) {
  if (theme === DEFAULT_THEME) {
    localStorage.removeItem(STORAGE_KEY);
  } else {
    localStorage.setItem(STORAGE_KEY, theme);
  }
  applyTheme(theme);
}

export function readThemeFromDom(): ThemeMode {
  if (typeof document === "undefined") return DEFAULT_THEME;
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}
