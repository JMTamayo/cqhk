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

export const intlLocale: Record<Locale, string> = { es: "es-CO", en: "en-US" };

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

/**
 * Difference with UTC on that date, e.g. "UTC−5" or "UTC+5:30". `timeZone`
 * undefined = the device's zone.
 */
export function formatUtcOffset(date: Date, timeZone?: string): string {
  const name = new Intl.DateTimeFormat("en-US", {
    timeZone,
    timeZoneName: "shortOffset",
  })
    .formatToParts(date)
    .find((part) => part.type === "timeZoneName")?.value;
  // Browsers differ on the zero: "GMT" or "GMT+0".
  if (name === "GMT") return "UTC+0";
  return (name ?? "").replace("GMT", "UTC").replace("-", "−");
}

/** The same difference as a number of minutes. */
export function offsetMinutes(date: Date, timeZone?: string): number {
  const [, sign, hours, minutes = "0"] =
    formatUtcOffset(date, timeZone).match(/([+−])(\d+)(?::(\d+))?/) ?? [];
  if (!sign) return 0;
  return (sign === "−" ? -1 : 1) * (Number(hours) * 60 + Number(minutes));
}

/**
 * The one of `zones` that is `timeZone`. Browsers differ on a few names, such
 * as "Asia/Calcutta" and "Asia/Kolkata", so each is read as this browser does.
 */
export function matchZone(
  zones: string[],
  timeZone: string,
): string | undefined {
  if (zones.includes(timeZone)) return timeZone;
  const nameOf = (zone: string) => {
    try {
      return new Intl.DateTimeFormat("en-US", {
        timeZone: zone,
      }).resolvedOptions().timeZone;
    } catch {
      return undefined; // A zone newer than the browser.
    }
  };
  const wanted = nameOf(timeZone);
  return wanted && zones.find((zone) => nameOf(zone) === wanted);
}

/** Shown before the first tick, with the same width as the real ones. */
export const timePlaceholder = "--:--:--";
export const datePlaceholder = "----------";
