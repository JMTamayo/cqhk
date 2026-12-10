import { Construction } from "lucide-react";
import { useTranslation } from "react-i18next";

/** Notice for content that is still being written; `message` says what. */
export function UnderConstruction({ message }: { message: string }) {
  const { t } = useTranslation();

  return (
    <section
      aria-label={t("construction.title")}
      className="flex items-start gap-5 border border-border border-t-2 border-t-orange bg-surface p-6 sm:px-8 sm:py-7"
    >
      <span className="grid size-12 flex-none place-items-center bg-orange-soft text-orange-text">
        <Construction size={26} />
      </span>
      <div>
        <p className="font-mono text-xs font-bold tracking-widest text-orange-text uppercase">
          {t("construction.title")}
        </p>
        <p className="mt-2 max-w-xl leading-relaxed text-text">{message}</p>
      </div>
    </section>
  );
}
