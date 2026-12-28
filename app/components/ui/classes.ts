/**
 * Shared class recipes, usable on any element (button, Link, a). Reuse them
 * instead of copying classes. Free of imports so scripts/postbuild.mjs can
 * use them too.
 */

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Main action: solid accent. */
export const primaryButton = `inline-flex h-11 w-fit items-center gap-2 bg-accent px-5 text-sm font-bold text-on-accent hover:brightness-110 ${focusRing}`;

/** Square, outlined button holding only an icon; add a size such as `size-10`. */
export const iconButton =
  "grid flex-none place-items-center border border-border bg-surface text-heading hover:border-border-strong hover:bg-bg hover:text-accent-text focus-visible:outline-2 focus-visible:outline-accent";

/** Borderless control, 44px high; add a width such as `w-11`. */
export const quietButton = `inline-flex h-11 flex-none items-center justify-center text-muted-strong hover:bg-bg hover:text-heading ${focusRing}`;
