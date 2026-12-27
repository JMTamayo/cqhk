import { ModulePage } from "~/components/layout/ModulePage";
import { addNamespace } from "~/i18n/i18n";
import { moduleMeta } from "../meta";
import En from "./content/en.mdx";
import Es from "./content/es.mdx";
import { en } from "./i18n/en";
import { es } from "./i18n/es";
import { voiceModes } from "./module";

addNamespace(voiceModes.slug, { es, en });

export const meta = moduleMeta(voiceModes);

export default function VoiceModesPage() {
  return <ModulePage module={voiceModes} content={{ es: Es, en: En }} />;
}
