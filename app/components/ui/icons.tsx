/**
 * UI icons come from lucide-react. The few it lacks (a handheld radio and
 * the GitHub mark) live here, drawn in the same line style.
 */
import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

/** Base for line icons: 24×24 grid, current text color, hidden from readers. */
function Icon({
  size = 18,
  strokeWidth = 2,
  children,
  ...props
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

/** GitHub mark, for the repository link. */
export function GithubIcon(props: IconProps) {
  return (
    <Icon strokeWidth={1.8} {...props}>
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </Icon>
  );
}

/** Handheld radio ("handy"), the site's logo. */
export function HandheldRadioIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8 7V2" />
      <rect x="6" y="7" width="12" height="15" rx="2" />
      <rect x="9" y="10" width="6" height="4" rx="1" />
      <path d="M10 18h4" />
    </Icon>
  );
}
