import type { ReactNode } from "react";

type Props = {
  title: string;
  /** Short path above the title, e.g. "CQHK / Módulo 2". */
  eyebrow?: ReactNode;
};

export function PageHeader({ title, eyebrow }: Props) {
  return (
    <header>
      {eyebrow && <p className="text-sm text-muted">{eyebrow}</p>}
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-heading sm:text-4xl 2xl:text-5xl">
        {title}
      </h1>
    </header>
  );
}
