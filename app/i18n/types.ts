import type { es } from "./locales/es";

/** Same shape as the Spanish strings, with every leaf widened to `string`. */
type Widen<T> = { [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };

export type Translation = Widen<typeof es>;
