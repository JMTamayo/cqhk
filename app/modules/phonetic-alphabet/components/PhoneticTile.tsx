type Props = {
  symbol: string;
  word: string;
  detail: string;
  /** Accessible name; also says whether the symbol is in the visitor's text. */
  label: string;
  symbolClass: string;
  /** The symbol appears in the text being spelled. */
  marked: boolean;
  /** It is being read aloud right now. */
  active: boolean;
  /** Missing when the browser cannot speak: the tile is then static. */
  onPlay?: () => void;
};

/** One entry of the alphabet or the numbers: symbol, word, pronunciation. */
export function PhoneticTile({
  symbol,
  word,
  detail,
  label,
  symbolClass,
  marked,
  active,
  onPlay,
}: Props) {
  const body = (
    <>
      <span className="flex w-full items-start justify-between">
        <span
          className={`font-mono text-[28px] leading-none font-bold sm:text-4xl ${symbolClass}`}
        >
          {symbol}
        </span>
        <span
          aria-hidden="true"
          className={`size-2 bg-accent ${marked ? "" : "opacity-0"}`}
        />
      </span>
      <span className="text-[15px] font-bold text-heading sm:text-[17px]">
        {word}
      </span>
      <span className="font-mono text-xs text-muted">{detail}</span>
    </>
  );
  const box = `flex h-full w-full flex-col items-start gap-2 border px-4 py-3.5 text-left transition-colors ${
    active ? "border-accent bg-accent-soft" : "border-border-strong bg-surface"
  }`;

  return onPlay ? (
    <button
      type="button"
      onClick={onPlay}
      aria-label={label}
      className={`${box} hover:border-accent ${active ? "" : "hover:bg-bg"} focus-visible:outline-2 focus-visible:outline-accent`}
    >
      {body}
    </button>
  ) : (
    <div className={box}>{body}</div>
  );
}
