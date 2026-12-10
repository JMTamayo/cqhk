import { CaseUpper, type LucideIcon } from "lucide-react";
import type { ModuleSlug } from "./catalog";

/**
 * Sidebar icon for each module. Kept apart from catalog.ts, which the build
 * config imports and must stay free of React code.
 */
export const moduleIcons: Record<ModuleSlug, LucideIcon> = {
  "phonetic-alphabet": CaseUpper,
};
