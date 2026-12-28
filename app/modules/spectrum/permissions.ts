import {
  Ban,
  CircleCheck,
  FileCheck,
  IdCard,
  type LucideIcon,
} from "lucide-react";

/** What it takes to transmit somewhere, from the least to the most closed. */
export const permissions = ["free", "permit", "license", "reserved"] as const;

export type Permission = (typeof permissions)[number];

type Look = {
  icon: LucideIcon;
  text: string;
  solid: string;
  border: string;
  /** Background of a control in this color, idle and selected. */
  soft: string;
  chosen: string;
};

/** One color and one icon for each, the same on the whole page. */
export const looks: Record<Permission, Look> = {
  free: {
    icon: CircleCheck,
    text: "text-accent-text",
    solid: "bg-accent",
    border: "border-accent",
    soft: "bg-[color-mix(in_oklab,var(--color-accent)_13%,var(--color-panel))]",
    chosen:
      "bg-[color-mix(in_oklab,var(--color-accent)_27%,var(--color-panel))] inset-ring-2 inset-ring-accent",
  },
  permit: {
    icon: FileCheck,
    text: "text-purple-text",
    solid: "bg-purple",
    border: "border-purple",
    soft: "bg-[color-mix(in_oklab,var(--color-purple)_13%,var(--color-panel))]",
    chosen:
      "bg-[color-mix(in_oklab,var(--color-purple)_27%,var(--color-panel))] inset-ring-2 inset-ring-purple",
  },
  license: {
    icon: IdCard,
    text: "text-orange-text",
    solid: "bg-orange",
    border: "border-orange",
    soft: "bg-[color-mix(in_oklab,var(--color-orange)_13%,var(--color-panel))]",
    chosen:
      "bg-[color-mix(in_oklab,var(--color-orange)_27%,var(--color-panel))] inset-ring-2 inset-ring-orange",
  },
  reserved: {
    icon: Ban,
    text: "text-danger",
    solid: "bg-danger",
    border: "border-danger",
    soft: "bg-[color-mix(in_oklab,var(--color-danger)_13%,var(--color-panel))]",
    chosen:
      "bg-[color-mix(in_oklab,var(--color-danger)_27%,var(--color-panel))] inset-ring-2 inset-ring-danger",
  },
};
