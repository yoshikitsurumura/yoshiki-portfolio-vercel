import { ShowcaseCard } from "@/components";
import { localeKey } from "@/config";
import { getTranslator } from "@/utils/localization";

const projects = [
  {
    key: "risshi_dx",
    image: "/images/project_risshi_dx.png",
    links: [],
  },
  {
    key: "cram_school_bot",
    image: "/images/project_cram_bot.png",
    links: [],
  },
  {
    key: "financial_discord",
    image: "/images/project_financial_discord.png",
    links: [],
  },
  {
    key: "patto_ai",
    image: "/images/project_patto_backend.png",
    links: [],
  },
  {
    key: "hospital_ocr",
    image: "/images/project_medical_ocr.png",
    links: [],
  },
  {
    key: "legacy_java",
    image: "/images/project_legacy_java.png",
    links: [],
  },
  {
    key: "legal_dify",
    image: "/images/ai_contract_review.png",
    links: [],
  },
];

export default async function Projects({ locale }: { locale: localeKey }) {
  const t = await getTranslator(locale, ["home", "projects"]);

  return (
    <div className="py-2 mx-2 grid sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-4 xl:gap-6">
      {projects.map((project) => (
        <ShowcaseCard
          orientation="vertical"
          {...project}
          key={project.key}
          title={t(project.key).title}
          subtitle={t(project.key).subtitle}
          description={t(project.key).description}
        />
      ))}
    </div>
  );
}
