import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { type Range, type Use, usePermissions } from "../allocations";
import { useFormat } from "../format";
import { looks } from "../permissions";
import { PermissionName } from "./PermissionName";
import { textWidth } from "./segments";

type UseDetailProps = {
  range: Range;
  use: Use;
  segment: number | null;
  onChoose: (segment: number) => void;
};

/** What a service is, who may use it and each of its segments. */
export function UseDetail({ range, use, segment, onChoose }: UseDetailProps) {
  const { t } = useTranslation("spectrum");
  const format = useFormat();
  const permission = usePermissions[use.id];
  const { border } = looks[permission];
  const segments = use.segments.map(([from, to, note]) => ({
    from,
    text: format.range(from, to),
    name: format.note(note),
  }));
  const count = segments.length;

  // Every column fits its longest segment: with the name under the numbers,
  // or beside them where the panel has room for it.
  const widest = (below: boolean) =>
    Math.ceil(
      Math.max(
        ...segments.map(({ text, name }) => {
          const numbers = textWidth(text) + 32.2;
          const title = textWidth(name);
          return below
            ? Math.max(numbers, title) + 11
            : numbers + (title && title + 4) + 14;
        }),
      ),
    );
  const few = count < 3;
  const long = segments.some(({ name }) => name.length > 7);
  const stacked = count > 6 && (long || widest(false) > 186);
  const sizes = {
    "--below": few ? "100%" : `${widest(true)}px`,
    "--beside": few ? "100%" : `${widest(false)}px`,
  } as CSSProperties;

  return (
    <>
      <p className="text-text">{t(`uses.${use.id}.text`)}</p>
      <div className="mt-3 mb-1.5 flex flex-wrap items-center justify-between gap-x-3 text-sm text-muted-strong">
        <span>{t("map.count", { count })}</span>
        <PermissionName permission={permission} />
      </div>
      {/* biome-ignore lint/a11y/useSemanticElements: a list of buttons, not form fields */}
      <div
        role="group"
        aria-label={t("map.segments")}
        style={sizes}
        className={`grid grid-cols-[repeat(auto-fill,minmax(min(100%,var(--below)),1fr))] gap-1 @min-[600px]:gap-[3px] ${
          stacked
            ? ""
            : "@min-[600px]:grid-cols-[repeat(auto-fill,minmax(min(100%,var(--beside)),1fr))]"
        }`}
      >
        {segments.map(({ from, text, name }, index) => (
          <button
            key={from}
            type="button"
            data-segment={index}
            aria-pressed={index === segment}
            onClick={() => onChoose(index)}
            className={`flex min-h-11 flex-wrap items-center justify-between gap-x-1 border-l-4 px-[3px] py-1 text-left text-sm leading-tight focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-accent @min-[600px]:min-h-[26px] @min-[600px]:px-[5px] @min-[600px]:py-px ${border} ${index === segment ? "bg-heading/16" : "bg-heading/6"}`}
          >
            <span className="font-bold whitespace-nowrap">
              {text}{" "}
              <span className="text-[13px] font-normal">{range.unit}</span>
            </span>
            <span className="whitespace-nowrap text-muted-strong">{name}</span>
          </button>
        ))}
      </div>
    </>
  );
}
