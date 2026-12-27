import { Search } from "lucide-react";
import {
  type KeyboardEvent,
  type RefObject,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { useTranslation } from "react-i18next";
import { useLocale } from "~/i18n/locale";
import { formatTime, formatUtcOffset } from "./clock";
import { Digits } from "./Digits";
import { type NamedPlace, namePlaces, searchPlaces } from "./places";

type Props = {
  now: Date;
  current?: NamedPlace;
  /** The button that opened it: a press there closes it by itself. */
  opener: RefObject<HTMLButtonElement | null>;
  onPick: (place: NamedPlace) => void;
  onClose: () => void;
};

/**
 * Search box and list of places with their time. The focus stays in the box;
 * the arrows move through the list, Enter picks and Escape closes.
 */
export function PlacePicker({ now, current, opener, onPick, onClose }: Props) {
  const { t } = useTranslation();
  const locale = useLocale();
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [search, setSearch] = useState("");

  const named = useMemo(() => namePlaces(locale), [locale]);
  const found = useMemo(() => searchPlaces(named, search), [named, search]);
  const [active, setActive] = useState(() =>
    Math.max(
      0,
      named.findIndex(({ zone }) => zone === current?.zone),
    ),
  );

  // The list shows no seconds, so its times only change with the minute.
  const minute = Math.floor(now.getTime() / 60_000);
  const times = useMemo(() => {
    const date = new Date(minute * 60_000);
    return new Map(
      named.map(({ zone }) => [
        zone,
        {
          time: formatTime(date, locale, zone).slice(0, 5),
          offset: formatUtcOffset(date, zone),
        },
      ]),
    );
  }, [named, locale, minute]);

  useEffect(() => {
    input.current?.focus({ preventScroll: true });
    root.current?.scrollIntoView({ block: "nearest" });
  }, []);

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      const target = event.target as Node;
      if (root.current?.contains(target) || opener.current?.contains(target))
        return;
      onClose();
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [opener, onClose]);

  // Scrolls the list alone: scrollIntoView would also move the page.
  useEffect(() => {
    const box = list.current;
    const option = box?.children[active] as HTMLElement | undefined;
    if (!box || !option) return;
    const bottom = option.offsetTop + option.offsetHeight;
    if (option.offsetTop < box.scrollTop) box.scrollTop = option.offsetTop;
    else if (bottom > box.scrollTop + box.clientHeight)
      box.scrollTop = bottom - box.clientHeight;
  }, [active]);

  function onKeyDown(event: KeyboardEvent) {
    const last = found.length - 1;
    if (event.key === "ArrowDown") setActive(active < last ? active + 1 : 0);
    else if (event.key === "ArrowUp") setActive(active > 0 ? active - 1 : last);
    else if (event.key === "Enter" && found[active]) onPick(found[active]);
    else if (event.key === "Escape") {
      onClose();
      opener.current?.focus();
    } else if (event.key === "Tab") {
      onClose();
      return;
    } else return;
    event.preventDefault();
  }

  return (
    <div
      ref={root}
      className="scroll-my-4 border border-heading/25 bg-panel p-2.5"
    >
      <label className="flex h-11 items-center gap-2.5 border-2 border-accent px-3">
        <Search
          aria-hidden="true"
          size={18}
          className="flex-none text-on-panel-soft"
        />
        <input
          ref={input}
          role="combobox"
          aria-label={t("clock.search")}
          aria-expanded="true"
          aria-autocomplete="list"
          aria-controls={`${id}-list`}
          aria-activedescendant={
            found[active] ? `${id}-${found[active].zone}` : undefined
          }
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setActive(0);
            if (list.current) list.current.scrollTop = 0;
          }}
          onKeyDown={onKeyDown}
          placeholder={t("clock.search")}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent text-[17px] outline-none placeholder:text-on-panel-soft"
        />
      </label>
      <div
        ref={list}
        id={`${id}-list`}
        role="listbox"
        aria-label={t("clock.zone")}
        className="relative mt-2 max-h-62 overflow-y-auto overscroll-contain"
      >
        {found.map((place, i) => (
          // biome-ignore lint/a11y/useKeyWithClickEvents: the search box handles the keyboard
          <div
            key={place.zone}
            id={`${id}-${place.zone}`}
            role="option"
            tabIndex={-1}
            aria-selected={i === active}
            onPointerMove={() => setActive(i)}
            onClick={() => onPick(place)}
            className={`flex cursor-pointer items-center gap-3 px-2.5 py-2 ${i === active ? "bg-accent-soft" : ""}`}
          >
            <span className="w-9 flex-none font-mono font-bold text-orange-text">
              {place.prefix}
            </span>
            <span className="min-w-0 flex-1 leading-snug">
              <span className="block truncate font-bold">
                {place.countryName}
              </span>
              <span className="block truncate text-sm text-on-panel-soft">
                {place.cityName}
              </span>
            </span>
            <span className="flex-none text-right font-mono leading-snug tabular-nums">
              <span className="block font-bold">
                <Digits>{times.get(place.zone)?.time ?? ""}</Digits>
              </span>
              <span className="block text-sm text-on-panel-soft">
                <Digits>{times.get(place.zone)?.offset ?? ""}</Digits>
              </span>
            </span>
          </div>
        ))}
      </div>
      <p
        role="status"
        className={found.length ? "sr-only" : "px-2.5 py-2 text-on-panel-soft"}
      >
        {found.length ? "" : t("clock.noMatch")}
      </p>
    </div>
  );
}
