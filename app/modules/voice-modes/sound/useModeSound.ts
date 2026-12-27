import { useCallback, useEffect, useRef, useState } from "react";
import type { Mode } from "../signal";
import { ModePlayer } from "./ModePlayer";

/** Sound of the modes at a distance: which one plays, and a switch for it. */
export function useModeSound(distance: number) {
  const player = useRef<ModePlayer | null>(null);
  const [playing, setPlaying] = useState<Mode | null>(null);

  const stop = useCallback(() => {
    player.current?.stop();
    setPlaying(null);
  }, []);

  /** Plays a mode, or stops when it is the one playing. */
  const toggle = (mode: Mode) => {
    if (mode === playing) return stop();
    player.current ??= new ModePlayer();
    setPlaying(mode);
    player.current.start(mode, distance);
  };

  useEffect(() => {
    if (playing) player.current?.update(playing, distance);
  }, [playing, distance]);

  // Silence when the visitor leaves the tab; a passing flicker is ignored.
  useEffect(() => {
    let timer: number | undefined;
    const onChange = () => {
      window.clearTimeout(timer);
      if (document.hidden) timer = window.setTimeout(stop, 400);
    };
    document.addEventListener("visibilitychange", onChange);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onChange);
      player.current?.close();
      player.current = null;
    };
  }, [stop]);

  return { playing, toggle };
}
