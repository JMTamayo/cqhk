import { useTranslation } from "react-i18next";
import { isLocale } from "~/i18n/config";
import { phoneticAlphabet } from "./alphabet";

export function PhoneticAlphabetTable() {
  const { t, i18n } = useTranslation();
  const locale = isLocale(i18n.language) ? i18n.language : "es";

  return (
    <table>
      <thead>
        <tr>
          <th>{t("phoneticAlphabet.letter")}</th>
          <th>{t("phoneticAlphabet.word")}</th>
          <th>{t("phoneticAlphabet.pronunciation")}</th>
        </tr>
      </thead>
      <tbody>
        {phoneticAlphabet.map(({ letter, word, pronunciation }) => (
          <tr key={letter}>
            <td className="font-mono font-bold text-accent-text">{letter}</td>
            <td>{word}</td>
            <td className="font-mono text-sm text-muted-strong">
              {pronunciation[locale]}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
