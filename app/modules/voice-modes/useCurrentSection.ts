import { useEffect, useState } from "react";

/** How far under its resting place a section starts being the current one. */
const lead = 96;

/**
 * The section being read, by its id: the last one whose start has gone past
 * the top of the screen, or none above the first. `ids` must keep its identity
 * between renders.
 */
export function useCurrentSection<Id extends string>(
  ids: readonly Id[],
): Id | undefined {
  const [current, setCurrent] = useState<Id>();

  useEffect(() => {
    let request = 0;
    const find = () => {
      request = 0;
      const { scrollHeight, clientHeight, scrollTop } =
        document.documentElement;
      const sections = ids.flatMap((id) => {
        const element = document.getElementById(id);
        return element ? [{ id, element }] : [];
      });
      // The last one may be too short to get to the top.
      const atEnd =
        scrollTop > 0 && scrollTop + clientHeight >= scrollHeight - 2;
      const passed = sections.filter(({ element }) => {
        // Where a link to the section leaves it, under the sticky bars.
        const rest = Number.parseFloat(
          getComputedStyle(element).scrollMarginTop,
        );
        return element.getBoundingClientRect().top <= rest + lead;
      });
      setCurrent((atEnd ? sections : passed).at(-1)?.id);
    };
    const schedule = () => {
      request ||= requestAnimationFrame(find);
    };

    find();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(request);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ids]);

  return current;
}
