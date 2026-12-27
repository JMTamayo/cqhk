import type { es } from "./locales/es";

/** Same shape as `T`, with every leaf widened to `string`. */
export type Widen<T> = {
  [K in keyof T]: T[K] extends string ? string : Widen<T[K]>;
};

export type Translation = Widen<typeof es>;
