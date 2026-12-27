import { Fragment } from "react";

/** A time or offset in the mono font, which leaves a wide gap after a colon. */
export function Digits({ children }: { children: string }) {
  return children.split(":").map((part, i) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: the parts of a time never move
    <Fragment key={i}>
      {i > 0 && <span className="mr-[-0.27em] ml-[0.03em]">:</span>}
      {part}
    </Fragment>
  ));
}
