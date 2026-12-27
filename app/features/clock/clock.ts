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

/**
 * ISO date, e.g. "2026-12-10": the form used in radio logs. `timeZone`
 * undefined = the device's zone.
 */
export function formatIsoDate(date: Date, timeZone?: string): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone,
  }).formatToParts(date);
  return (["year", "month", "day"] as const)
    .map((type) => parts.find((part) => part.type === type)?.value)
    .join("-");
}

/** How much of the day has gone by at "HH:MM:SS", from 0 to 1. */
export function dayFraction(time: string): number {
  const [hours, minutes, seconds] = time.split(":").map(Number);
  return (hours * 3600 + minutes * 60 + seconds) / 86400;
}

/** Shown before the first tick, with the same width as the real ones. */
export const timePlaceholder = "--:--:--";
export const datePlaceholder = "----------";
