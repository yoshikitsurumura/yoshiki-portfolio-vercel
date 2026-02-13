import { EducationCard } from "@/components";
import { localeKey } from "@/config";
import { formatLocaleDate } from "@/utils/formatters";
import { getTranslator } from "@/utils/localization";

export default async function EducationHistory({ locale }: { locale: localeKey }) {
  const t = await getTranslator(locale, ["home", "education"]);

  return (
    <div className="pb-2 mx-2">
      <EducationCard
        name="Kobe University"
        degree={t("bachelor_description")}
        graduation={formatLocaleDate(locale, new Date(2019, 2, 1))}
        image="/images/kobe_univ.png"
      />
    </div>
  );
}
