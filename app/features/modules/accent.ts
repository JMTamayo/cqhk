/**
 * Each module gets one of the secondary accents, alternating by number, so
 * neighbouring modules are easy to tell apart. Full class names are spelled
 * out so Tailwind can find them in the source.
 */
const accents = [
  {
    solid: "bg-orange text-surface",
    soft: "bg-orange-soft text-orange-text",
    text: "text-orange-text",
    border: "border-t-orange",
  },
  {
    solid: "bg-purple text-surface",
    soft: "bg-purple-soft text-purple-text",
    text: "text-purple-text",
    border: "border-t-purple",
  },
] as const;

export type ModuleAccent = (typeof accents)[number];

export function moduleAccent(number: number): ModuleAccent {
  return accents[(number - 1) % accents.length];
}

/** Two-digit badge label, e.g. 1 -> "01". */
export function moduleBadge(number: number): string {
  return String(number).padStart(2, "0");
}
