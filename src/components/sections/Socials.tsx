import { ContactBadge } from "@/components";

const links = [
  {
    title: "Email",
    icon: "MailOpen" as const,
    url: "mailto:crane7112@gmail.com",
  },
  {
    title: "GitHub",
    icon: "Github" as const,
    url: "https://github.com/yoshikitsurumura",
  },
  {
    title: "LinkedIn",
    icon: "Linkedin" as const,
    url: "https://www.linkedin.com/in/yoshiki-turumura-06aa002a3/",
  },
  {
    title: "Wantedly",
    icon: "Waypoints" as const,
    url: "https://www.wantedly.com/id/yoshiki_turumura",
  },
];

export default function Socials() {
  return (
    <div className="flex justify-center gap-4 lg:gap-8 flex-wrap py-2">
      {links.map((link, idx) => (
        <ContactBadge key={idx} {...link} className="lg:w-1/3" />
      ))}
    </div>
  );
}
