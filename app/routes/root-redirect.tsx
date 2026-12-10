import { useEffect } from "react";
import { useNavigate } from "react-router";
import { defaultLocale } from "~/i18n/config";
import { readStoredLocale } from "~/i18n/locale";

/**
 * Sends "/" to the visitor's last chosen language, or Spanish by default.
 * Only used in development and as a fallback; the production build replaces
 * "/" with a static redirect page (see scripts/postbuild.mjs).
 */
export default function RootRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate(`/${readStoredLocale() ?? defaultLocale}`, { replace: true });
  }, [navigate]);

  return null;
}
