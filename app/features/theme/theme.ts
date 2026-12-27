import { useCallback, useSyncExternalStore } from "react";

/**
 * Color theme preference. "system" follows the operating system through CSS
 * (`color-scheme: light dark` + light-dark() in app.css); "light" and "dark"
 * pin it by setting data-theme on <html>.
 */
export const themePreferences = ["system", "light", "dark"] as const;

export type ThemePreference = (typeof themePreferences)[number];

export const themeStorageKey = "cqhk.theme";

function isThemePreference(value: unknown): value is ThemePreference {
  return (
    typeof value === "string" &&
    themePreferences.includes(value as ThemePreference)
  );
}

function readTheme(): ThemePreference {
  try {
    const value = localStorage.getItem(themeStorageKey);
    return isThemePreference(value) ? value : "system";
  } catch {
    return "system"; // Storage can be blocked (private mode, policies).
  }
}

function applyTheme(theme: ThemePreference): void {
  const root = document.documentElement;
  if (theme === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", theme);
}

const listeners = new Set<() => void>();

/** Follows changes made here and in other tabs. */
function subscribe(listener: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    // The key is null when another tab clears the whole storage.
    if (event.key !== themeStorageKey && event.key !== null) return;
    applyTheme(readTheme());
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Current preference and a setter that applies and remembers it. */
export function useTheme(): [
  ThemePreference,
  (theme: ThemePreference) => void,
] {
  const theme = useSyncExternalStore(
    subscribe,
    readTheme,
    (): ThemePreference => "system",
  );

  const setTheme = useCallback((next: ThemePreference) => {
    try {
      if (next === "system") localStorage.removeItem(themeStorageKey);
      else localStorage.setItem(themeStorageKey, next);
    } catch {
      // Not critical: the choice just won't be remembered.
    }
    applyTheme(next);
    for (const listener of listeners) listener();
  }, []);

  return [theme, setTheme];
}

/**
 * Inline script for <head>. It applies a stored choice before the first
 * paint, so a visitor who picked "light" on a dark system never sees a flash
 * of the dark theme. Keep it tiny and dependency-free.
 */
export const themeInitScript = `try{var t=localStorage.getItem(${JSON.stringify(
  themeStorageKey,
)});if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;
