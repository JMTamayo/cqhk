import type { ComponentType } from "react";
import { useTranslation } from "react-i18next";
import { MonitorIcon, MoonIcon, SunIcon } from "~/components/ui/icons";
import { segmentedGroup, segmentedItem } from "~/components/ui/Segmented";
import { type ThemePreference, useTheme } from "~/features/theme/theme";

const options: {
  value: ThemePreference;
  Icon: ComponentType<{ size?: number }>;
}[] = [
  { value: "system", Icon: MonitorIcon },
  { value: "light", Icon: SunIcon },
  { value: "dark", Icon: MoonIcon },
];

/** System / light / dark. "System" is the default and follows the OS. */
export function ThemeSwitcher() {
  const { t } = useTranslation();
  const [theme, setTheme] = useTheme();

  return (
    <fieldset className={`m-0 min-w-0 p-0 ${segmentedGroup}`}>
      <legend className="sr-only">{t("theme.label")}</legend>
      {options.map(({ value, Icon }) => (
        <button
          key={value}
          type="button"
          aria-pressed={theme === value}
          aria-label={t(`theme.${value}`)}
          title={t(`theme.${value}`)}
          onClick={() => setTheme(value)}
          className={segmentedItem(theme === value)}
        >
          <Icon size={14} />
        </button>
      ))}
    </fieldset>
  );
}
