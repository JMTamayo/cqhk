import { type ToggleEvent, useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { looks, type Permission } from "../permissions";

/**
 * The name of a permission. Pressing it tells what it means in a bubble next
 * to it, which closes when pressing elsewhere, with Escape or by scrolling.
 */
export function PermissionName({
  permission,
  size = 18,
  className = "text-sm",
}: {
  permission: Permission;
  size?: number;
  className?: string;
}) {
  const { t } = useTranslation("spectrum");
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const bubble = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const { icon: Icon, text, border } = looks[permission];

  // Below the name, or above it near the bottom of the screen.
  const place = (event: ToggleEvent<HTMLSpanElement>) => {
    if (event.newState !== "open" || !button.current) return;
    const { style } = event.currentTarget;
    const { left, top, bottom } = button.current.getBoundingClientRect();
    const { clientWidth, clientHeight } = document.documentElement;
    const width = Math.min(340, clientWidth - 32);
    const above = clientHeight - bottom < 230;
    style.width = `${width}px`;
    style.left = `${Math.max(16, Math.min(left, clientWidth - width - 16))}px`;
    style.top = above ? "auto" : `${bottom + 8}px`;
    style.bottom = above ? `${clientHeight - top + 8}px` : "auto";
  };

  useEffect(() => {
    if (!open) return;
    const close = () => bubble.current?.hidePopover();
    const options = { capture: true, passive: true };
    window.addEventListener("scroll", close, options);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("scroll", close, options);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  return (
    <>
      <button
        ref={button}
        type="button"
        popoverTarget={id}
        aria-haspopup="dialog"
        className={`group/name inline-flex min-h-11 items-center gap-1.5 font-bold focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent md:-my-[5px] md:min-h-[26px] ${text} ${className}`}
      >
        <Icon
          size={size}
          strokeWidth={2.4}
          aria-hidden="true"
          className="flex-none"
        />
        <span className="underline decoration-dotted decoration-[1.5px] underline-offset-4 group-hover/name:decoration-solid">
          {t(`permissions.${permission}.name`)}
        </span>
      </button>
      <span
        ref={bubble}
        id={id}
        popover="auto"
        role="dialog"
        aria-label={t(`permissions.${permission}.name`)}
        onBeforeToggle={place}
        onToggle={(event) => setOpen(event.newState === "open")}
        className={`fixed inset-auto m-0 border border-l-[5px] bg-surface px-4 py-3.5 text-left text-base leading-normal font-normal text-text shadow-[0_8px_28px_rgba(0,0,0,.28)] ${border}`}
      >
        <span
          className={`flex items-center gap-2 text-[17px] leading-tight font-bold ${text}`}
        >
          <Icon size={20} strokeWidth={2.4} aria-hidden="true" />
          {t(`permissions.${permission}.name`)}
        </span>
        <span className="mt-1.5 block">
          {t(`permissions.${permission}.text`)}
        </span>
      </span>
    </>
  );
}
