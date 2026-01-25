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
        graduation={formatLocaleDate(locale, new Date(2016, 2, 1))}
        image="/images/kobe_univ.png"
      />
      <div className="mt-4">
        <EducationCard
          name="Kobe University Graduate School"
          degree={t("master_description")}
          graduation="2016 - 2017 (Research Period)"
          image="/images/kobe_univ.png"
        />
      </div>
    </div>
  );
}
