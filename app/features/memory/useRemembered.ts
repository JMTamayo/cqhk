import { useCallback, useSyncExternalStore } from "react";

/**
 * How long a choice lasts. "visit": while the tab is open, through reloads and
 * language changes, for what the visitor types or moves in a module. "always":
 * also in later visits, for preferences.
 */
type Keep = "visit" | "always";

type Options<T> = {
  keep?: Keep;
  /** Rejects stored values the site no longer understands. */
  valid?: (value: T) => boolean;
};

const storageKey = (name: string) => `cqhk.${name}`;

/**
 * What each choice holds now, as JSON. It mirrors the browser's storage, and
 * stands in for it where storage is blocked (private mode, policies).
 */
const values = new Map<string, string | null>();
const listeners = new Set<() => void>();

// Reading the property itself throws where storage is blocked.
const storageFor = (keep: Keep) =>
  keep === "always" ? localStorage : sessionStorage;

export function readRaw(name: string, keep: Keep): string | null {
  const key = storageKey(name);
  let raw = values.get(key);
  if (raw === undefined) {
    try {
      raw = storageFor(keep).getItem(key);
    } catch {
      raw = null;
    }
    values.set(key, raw);
  }
  return raw;
}

export function writeRaw(name: string, keep: Keep, raw: string): void {
  const key = storageKey(name);
  values.set(key, raw);
  try {
    storageFor(keep).setItem(key, raw);
  } catch {
    // Not critical: it lasts until the page is reloaded.
  }
  for (const listener of listeners) listener();
}

/** Same type and, for objects, the same fields with the same types. */
function sameShape(value: unknown, model: unknown): boolean {
  if (typeof value !== typeof model || value === null) return false;
  if (typeof model !== "object" || model === null) return true;
  return Object.entries(model).every(([field, each]) =>
    sameShape((value as Record<string, unknown>)[field], each),
  );
}

/** The stored value, or `initial` when there is none or it is not usable. */
export function decode<T>(
  raw: string | null,
  initial: T,
  valid: (value: T) => boolean = () => true,
): T {
  if (raw === null) return initial;
  try {
    const value: unknown = JSON.parse(raw);
    return sameShape(value, initial) && valid(value as T)
      ? (value as T)
      : initial;
  } catch {
    return initial;
  }
}

/** Follows changes made here and, for lasting choices, in other tabs. */
function subscribe(listener: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.storageArea !== localStorage) return;
    // The key is null when another tab clears the whole storage.
    if (event.key === null) values.clear();
    else if (values.has(event.key)) values.set(event.key, event.newValue);
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/**
 * Like useState, for choices that must survive a language change, which draws
 * the page again. `name` identifies the choice across the site. The value has
 * to be JSON and the same in every language: keep an id, not a translated name.
 */
export function useRemembered<T>(
  name: string,
  initial: T,
  { keep = "visit", valid }: Options<T> = {},
): [T, (next: T) => void] {
  // Prerendered pages show the initial value; the browser then restores.
  const raw = useSyncExternalStore(
    subscribe,
    () => readRaw(name, keep),
    () => null,
  );
  const set = useCallback(
    (next: T) => writeRaw(name, keep, JSON.stringify(next)),
    [name, keep],
  );
  return [decode(raw, initial, valid), set];
}

/** For sliders. */
export const between =
  (min: number, max: number) =>
  (value: number): boolean =>
    value >= min && value <= max;
