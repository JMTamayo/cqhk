import { spell } from "./alphabet";

type Props = { callSign: string };

/** Shows a call sign next to its phonetic spelling, e.g. HK4ABC. */
export function SpelledCallSign({ callSign }: Props) {
  return (
    <span className="not-prose my-4 block rounded-lg border border-slate-200 bg-white p-4">
      <span className="block font-mono text-2xl font-bold text-brand">
        {callSign}
      </span>
      <span className="mt-1 block text-muted">
        {spell(callSign).join(" · ")}
      </span>
    </span>
  );
}
