import { useEffect } from "react";
import { useNavigate } from "react-router";
import { preferredLocale } from "~/i18n/locale";

/**
 * Sends "/" to the visitor's last chosen language, or the browser's.
 * Only used in development and as a fallback; the production build replaces
 * "/" with a static redirect page (see scripts/postbuild.mjs).
 */
export default function RootRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate(`/${preferredLocale()}`, { replace: true });
  }, [navigate]);

  return null;
}
