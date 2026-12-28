import { Moon, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";
import { quietButton } from "~/components/ui/classes";
import { useTheme } from "~/features/theme/theme";

/** One button to the other theme: its icon and name say which one. */
export function ThemeSwitcher() {
  const { t } = useTranslation();
  const [theme, toggleTheme] = useTheme();
  const label = t(theme === "dark" ? "theme.light" : "theme.dark");

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={`w-11 ${quietButton}`}
    >
      {/* CSS picks the icon, so the prerendered page already shows the right one. */}
      <Sun size={18} className="hidden dark:block" />
      <Moon size={18} className="dark:hidden" />
    </button>
  );
}
