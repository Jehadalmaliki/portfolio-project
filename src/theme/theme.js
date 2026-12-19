import { useEffect, useState } from "react";

// The colour themes a visitor can choose. The colours themselves are in
// theme.css; here is only the list, and the choice.
export const THEMES = [
  { id: "dark", label: "Dark" },
  { id: "light", label: "Light" },
  { id: "pink", label: "Pink" },
];
const KEY = "theme";
const EVENT = "themechange";

export function getTheme() {
  const current = document.documentElement.dataset.theme;
  return THEMES.some((t) => t.id === current) ? current : "dark";
}

// Sets the theme on <html>, remembers it for the next visit, and tells
// every component that uses useTheme().
export function setTheme(id) {
  document.documentElement.dataset.theme = id;
  try {
    localStorage.setItem(KEY, id);
  } catch {
    // Storage not available (private window): the choice lasts for this visit.
  }
  window.dispatchEvent(new Event(EVENT));
}

// The current theme id, for the few colours that are set in code.
export function useTheme() {
  const [theme, set] = useState(getTheme);
  useEffect(() => {
    const update = () => set(getTheme());
    window.addEventListener(EVENT, update);
    return () => window.removeEventListener(EVENT, update);
  }, []);
  return theme;
}
