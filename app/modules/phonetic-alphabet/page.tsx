import { ModulePage } from "~/components/layout/ModulePage";
import { addNamespace } from "~/i18n/i18n";
import { moduleMeta } from "../meta";
import En from "./content/en.mdx";
import Es from "./content/es.mdx";
import { en } from "./i18n/en";
import { es } from "./i18n/es";
import { phoneticAlphabet } from "./module";

addNamespace(phoneticAlphabet.slug, { es, en });

export const meta = moduleMeta(phoneticAlphabet);

export default function PhoneticAlphabetPage() {
  return <ModulePage module={phoneticAlphabet} content={{ es: Es, en: En }} />;
}
