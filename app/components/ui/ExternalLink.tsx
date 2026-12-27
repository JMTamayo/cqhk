import type { ComponentProps } from "react";
import { useTranslation } from "react-i18next";
import { isExternalUrl } from "~/config/site";

type Props = Omit<
  ComponentProps<"a">,
  "href" | "target" | "rel" | "aria-label"
> & {
  href: string;
  /** Accessible name, when the content alone does not say it. */
  label?: string;
};

/**
 * Link to another site. It opens in a new tab, and says so to screen readers.
 * Use it for every external link.
 */
export function ExternalLink({ href, label, children, ...props }: Props) {
  const { t } = useTranslation();
  const newTab = `(${t("links.newTab")})`;

  return (
    <a
      {...props}
      href={href}
      target="_blank"
      rel="noopener"
      aria-label={label && `${label} ${newTab}`}
    >
      {children}
      {!label && <span className="sr-only"> {newTab}</span>}
    </a>
  );
}

/** Links written in MDX content: the external ones open in a new tab. */
export function ContentLink({ href, ...props }: ComponentProps<"a">) {
  return href && isExternalUrl(href) ? (
    <ExternalLink {...props} href={href} />
  ) : (
    <a {...props} href={href} />
  );
}
