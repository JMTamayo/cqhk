/**
 * Classes for the small square segmented controls in the sidebar footer
 * (theme and language). Stacked vertically when the sidebar is a narrow rail.
 */
export const segmentedGroup =
  "inline-flex flex-none border border-border group-data-[collapsed=true]/side:flex-col max-md:flex-col";

export function segmentedItem(active: boolean): string {
  return [
    "grid h-6 w-8 place-items-center font-mono text-[11px] tracking-wide transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
    active
      ? "bg-primary font-bold text-on-primary"
      : "text-muted hover:text-heading",
  ].join(" ");
}
