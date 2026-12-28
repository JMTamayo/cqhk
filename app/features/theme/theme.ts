import { useCallback, useSyncExternalStore } from "react";

/**
 * Color theme. The page follows the operating system through CSS
 * (`color-scheme: light dark` + light-dark() in app.css) until the visitor
 * picks the other theme, which pins it by setting data-theme on <html>.
 */
export type Theme = "light" | "dark";

export const themeStorageKey = "cqhk.theme";

/** The theme the visitor pinned, if any. */
function readPinned(): Theme | undefined {
  try {
    const value = localStorage.getItem(themeStorageKey);
    return value === "light" || value === "dark" ? value : undefined;
  } catch {
    return undefined; // Storage can be blocked (private mode, policies).
  }
}

function applyPinned(theme: Theme | undefined): void {
  const root = document.documentElement;
  if (theme) root.setAttribute("data-theme", theme);
  else root.removeAttribute("data-theme");
}

const systemDark = () => window.matchMedia("(prefers-color-scheme: dark)");

const systemTheme = (): Theme => (systemDark().matches ? "dark" : "light");

/** The theme on screen. Read from <html>, so it holds without storage. */
function currentTheme(): Theme {
  const pinned = document.documentElement.getAttribute("data-theme");
  return pinned === "light" || pinned === "dark" ? pinned : systemTheme();
}

const listeners = new Set<() => void>();

/** Follows changes made here, in other tabs and in the system. */
function subscribe(listener: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    // The key is null when another tab clears the whole storage.
    if (event.key !== themeStorageKey && event.key !== null) return;
    applyPinned(readPinned());
    listener();
  };
  const system = systemDark();
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  system.addEventListener("change", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
    system.removeEventListener("change", listener);
  };
}

/**
 * The theme on screen and a function that switches to the other one and
 * remembers it. Switching back to the system's theme follows the system again.
 */
export function useTheme(): [Theme, () => void] {
  const theme = useSyncExternalStore(
    subscribe,
    currentTheme,
    (): Theme => "light",
  );

  const toggle = useCallback(() => {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    const pinned = next === systemTheme() ? undefined : next;
    try {
      if (pinned) localStorage.setItem(themeStorageKey, pinned);
      else localStorage.removeItem(themeStorageKey);
    } catch {
      // Not critical: the choice just won't be remembered.
    }
    applyPinned(pinned);
    for (const listener of listeners) listener();
  }, []);

  return [theme, toggle];
}

/**
 * Inline script for <head>. It applies a pinned theme before the first paint,
 * so a visitor who picked "light" on a dark system never sees a flash of the
 * dark theme. Keep it tiny and dependency-free.
 */
export const themeInitScript = `try{var t=localStorage.getItem(${JSON.stringify(
  themeStorageKey,
)});if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;
