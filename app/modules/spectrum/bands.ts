import type { Permission } from "./permissions";

/** The three ranges where people talk, in the order of the page. */
export const talkRanges = ["hf", "vhf", "uhf"] as const;

export type TalkRange = (typeof talkRanges)[number];

export type Reception = "yes" | "sometimes" | "no";

/**
 * Who hears you in each range, from left to right on the drawing. A
 * simplification to compare them, not a rule: VHF and UHF cross the hill that
 * has a repeater on top.
 */
export const listeners = [
  { id: "hill", hf: "sometimes", vhf: "no", uhf: "no" },
  { id: "building", hf: "sometimes", vhf: "sometimes", uhf: "yes" },
  { id: "repeater", hf: "sometimes", vhf: "yes", uhf: "yes" },
  { id: "abroad", hf: "yes", vhf: "no", uhf: "no" },
] as const satisfies readonly ({ id: string } & Record<TalkRange, Reception>)[];

export type Listener = (typeof listeners)[number]["id"];

/**
 * The bands a person can talk on, from the longest wave to the shortest.
 * Frequencies in MHz, from Resolución 105 de 2020 of the ANE and its table of
 * April 2026. `middle` sets the size of the wave that is drawn.
 */
export const bands = [
  band("m80", "hf", "license", "80 m", 3.5, 4, 3.75),
  band("m40", "hf", "license", "40 m", 7, 7.3, 7.15),
  band("m20", "hf", "license", "20 m", 14, 14.35, 14.175),
  band("m15", "hf", "license", "15 m", 21, 21.45, 21.225),
  band("m11", "hf", "permit", "11 m", 26.96, 27.41, 27.185),
  band("m10", "hf", "license", "10 m", 28, 29.7, 28.85),
  band("m6", "vhf", "license", "6 m", 50, 54, 52),
  band("m2", "vhf", "license", "2 m", 144, 148, 146),
  // Two single channels, not everything between them.
  band("itinerantVhf", "vhf", "free", undefined, 151.6125, 153.0125, 152.3),
  band("cm70", "uhf", "license", "70 cm", 430, 440, 435),
  band("itinerantUhf", "uhf", "free", undefined, 462.5625, 467.7125, 465),
] as const;

export type Band = (typeof bands)[number];

function band<const Id extends string>(
  id: Id,
  range: TalkRange,
  permission: Exclude<Permission, "reserved">,
  /** The wave it is named after; itinerant radios have a name of their own. */
  size: `${number} ${"m" | "cm"}` | undefined,
  from: number,
  to: number,
  middle: number,
) {
  return { id, range, permission, size, from, to, middle };
}

/**
 * The situation of the visitor, the bands it opens and the one shown first.
 * An amateur license does not open the 11 m band: it needs a citizens band
 * permit of its own (Resolución 964 de 2019 of the MinTIC, and article 6 of
 * Decreto 963 de 2009).
 */
export const situations = [
  { id: "free", opens: ["free"], first: "itinerantVhf" },
  { id: "permit", opens: ["free", "permit"], first: "m11" },
  { id: "license", opens: ["free", "license"], first: "m2" },
] as const satisfies readonly {
  id: Band["permission"];
  opens: readonly Band["permission"][];
  first: Band["id"];
}[];

export type Situation = (typeof situations)[number];

export function isOpen(band: Band, situation: Situation): boolean {
  return (situation.opens as readonly Permission[]).includes(band.permission);
}

/** Length of a wave in meters. */
export function wavelength(mhz: number): number {
  return 300 / mhz;
}
