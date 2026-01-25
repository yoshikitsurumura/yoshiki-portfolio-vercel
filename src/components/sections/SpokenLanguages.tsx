import { twMerge } from "tailwind-merge";
import { LanguageDial } from "@/components";
import { localeKey } from "@/config";
import { getTranslator } from "@/utils/localization";

const languages = [
  {
    value: 80,
    text: "English",
    className: "text-secondary",
  },
  {
    value: 100,
    text: "Japanese",
    className: "text-secondary/80",
  },
];

export default async function Languages({
  locale,
  className,
}: {
  locale: localeKey;
  className?: string;
}) {
  const t = await getTranslator(locale, ["home", "languages"]);

  return (
    <div className={twMerge("grid grid-cols-2 justify-center gap-1 py-2", className)}>
      {languages.map((lang, idx) => (
        <LanguageDial key={idx} {...lang} text={t(lang.text)} />
      ))}
    </div>
  );
}
