import { TimelineCard } from "@/components";
import { localeKey } from "@/config";
import { getTranslator } from "@/utils/localization";

const timelineEvents = [
  {
    name: "Freelance",
    location: "Remote / Japan",
    image: "/images/ai.webp",
    events: [
      {
        title: "AI Solutions Architect",
        dateFrom: new Date("2024-04-01"),
        dateTo: "present" as const,
        description: "Freelance_description",
      },
    ],
    footer: "Freelance_responsibilities",
  },
  {
    name: "Risshi Co., Ltd.",
    location: "Kyoto, Japan",
    image: "/rissi.png",
    events: [
      {
        title: "Technical Director",
        dateFrom: new Date("2021-11-01"),
        dateTo: new Date("2025-03-31"),
        description: "Risshi_description",
      },
    ],
    footer: "Risshi_responsibilities",
  },
];

export default async function WorkHistory({ locale }: { locale: localeKey }) {
  const t = await getTranslator(locale, ["home", "work"]);

  return (
    <div className="mx-1">
      <ul className="timeline max-md:timeline-compact timeline-vertical">
        {timelineEvents.map((c, idx) => {
          const company = {
            ...c,
            name: t(c.name),
            events: c.events.map((e) => ({
              ...e,
              title: t(e.title),
              description: t(e.description),
            })),
            footer: t(c.footer),
          };

          return (
            <li key={idx}>
              {idx !== 0 && <hr />}
              <TimelineCard
                key={idx}
                locale={locale}
                timelineClass={idx % 2 ? "timeline-end" : "timeline-start md:text-end"}
                {...company}
              />
              {idx !== timelineEvents.length - 1 && <hr />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
