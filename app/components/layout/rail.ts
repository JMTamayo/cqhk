/*
 * The desktop sidebar (`group/side`) collapses to a rail of icons. These
 * classes say what happens to its content; anywhere else, such as the mobile
 * menu, they do nothing.
 */

/** Timing shared by every part of the sidebar that moves. */
export const railMotion =
  "duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none";

/**
 * Text that fades out while the sidebar collapses and back in once it is wide
 * again. It keeps its place: the rail just clips it.
 */
export const railFade =
  "transition-[opacity,visibility] delay-100 duration-150 ease-out motion-reduce:transition-none group-data-[collapsed=true]/side:invisible group-data-[collapsed=true]/side:opacity-0 group-data-[collapsed=true]/side:delay-0 group-data-[collapsed=true]/side:duration-75";

/** Removed on the rail, for content whose layout changes there. */
export const railHidden = "group-data-[collapsed=true]/side:hidden";

/** Shown only on the rail, for a shorter version of what it hides. */
export const railOnly = "hidden group-data-[collapsed=true]/side:inline";
