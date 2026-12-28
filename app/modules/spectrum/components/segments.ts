/** The segment an element belongs to, if any. */
export function segmentAt(target: EventTarget): number | undefined {
  if (!(target instanceof Element)) return undefined;
  const index = target.closest("[data-segment]")?.getAttribute("data-segment");
  return index ? Number(index) : undefined;
}

/**
 * The bar nearest to where a row was pressed, within reach of a finger, or
 * nothing when it was not pressed on its ruler. Bars can be thinner than a
 * pixel and almost touch, so the pressed element is not enough.
 */
export function nearestBar(
  row: Element,
  { clientX, clientY }: { clientX: number; clientY: number },
): number | null {
  const track = row.querySelector("[data-track]")?.getBoundingClientRect();
  if (!track || clientX < track.left || clientY < track.top - 4) return null;

  let nearest: number | null = null;
  let best = 24;
  for (const [index, bar] of row.querySelectorAll("[data-bar]").entries()) {
    const { left, right } = bar.getBoundingClientRect();
    const outside = Math.max(left - clientX, clientX - right, 0);
    // Between two that are as near, the one whose center is nearest.
    const distance = outside + Math.abs(clientX - (left + right) / 2) / 100;
    if (distance < best) {
      best = distance;
      nearest = index;
    }
  }
  return nearest;
}

/** About how wide a text is at 14px, bold: enough to choose the columns. */
export function textWidth(text: string): number {
  const widths: Record<string, number> = {
    ",": 3.5,
    ".": 3.5,
    " ": 4.9,
    m: 12.6,
  };
  let total = 0;
  for (const letter of text) {
    total += widths[letter] ?? (/\d/.test(letter) ? 9.1 : 8);
  }
  return total;
}
