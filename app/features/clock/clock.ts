import { useEffect, useState } from "react";
import type { Locale } from "~/i18n/config";

/**
 * The current time, updated every second. `null` until the page runs in the
 * browser: pages are prerendered at build time, so rendering a time there
 * would show the build's clock and break hydration.
 */
export function useNow(): Date | null {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return now;
}

const intlLocale: Record<Locale, string> = { es: "es-CO", en: "en-US" };

/** "HH:MM:SS" in 24-hour time. `timeZone` undefined = the device's zone. */
export function formatTime(
  date: Date,
  locale: Locale,
  timeZone?: string,
): string {
  return new Intl.DateTimeFormat(intlLocale[locale], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
    timeZone,
  }).format(date);
}

/** ISO date in UTC, e.g. "2026-12-10": the form used in radio logs. */
export function formatUtcIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Compact day and month, e.g. "10 DIC" / "DEC 10", for tight spaces. */
export function formatShortDate(
  date: Date,
  locale: Locale,
  timeZone?: string,
): string {
  return new Intl.DateTimeFormat(intlLocale[locale], {
    day: "numeric",
    month: "short",
    timeZone,
  })
    .formatToParts(date)
    .filter((part) => part.type === "day" || part.type === "month")
    .map((part) => part.value.replace(".", ""))
    .join(" ")
    .toUpperCase();
}

/** Shown before the first tick, with the same width as a real time. */
export const timePlaceholder = "--:--:--";
