import { ModulePage } from "~/components/layout/ModulePage";
import { addNamespace } from "~/i18n/i18n";
import { moduleMeta } from "../meta";
import En from "./content/en.mdx";
import Es from "./content/es.mdx";
import { en } from "./i18n/en";
import { es } from "./i18n/es";
import { spectrum } from "./module";

addNamespace(spectrum.slug, { es, en });

export const meta = moduleMeta(spectrum);

export default function SpectrumPage() {
  return <ModulePage module={spectrum} content={{ es: Es, en: En }} />;
}
