import { Person, ProfilePage, WithContext } from "schema-dts";

export const jsonLdProfilePage: WithContext<ProfilePage> = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: "YOSHIKI TSURUMURA",
  image: "https://yoshikitsurumura.github.io/yoshiki-portfolio-vercel/images/icon2.png",
  mainEntity: {
    "@id": "#main-author",
    "@type": "Person",
    name: "YOSHIKI TSURUMURA",
    familyName: "TSURUMURA",
    givenName: "YOSHIKI",
    nationality: "Japanese",
    image: "https://yoshikitsurumura.github.io/yoshiki-portfolio-vercel/images/umut.webp",
    jobTitle: "Senior Specialist",
    worksFor: "株式会社wevnal",
    workLocation: "Tokyo, Japan",
    url: "https://yoshikitsurumura.github.io/yoshiki-portfolio-vercel",
    email: "",
    knowsLanguage: ["Turkish", "English", "Japanese"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: "",
      },
    ],
    sameAs: [
      "",
      "https://github.com/yoshikitsurumura",
      "",
    ],
    description:
      "Someone who is passionate about experimenting with innovative, state of the art technologies. Currently working as a full-stack developer with a touch of machine learning for good measure.",
    alumniOf: [
      {
        "@type": "EducationalOrganization",
        name: "Kobe University",
      },
    ],
    award: [
      "Tokyo Public Transportation Open Data Challenge INIAD special innovation award",
      "Microsoft Imagine Cup 2009 World Finalist",
    ],
  },
};

export const jsonLdPerson: WithContext<Person> = {
  "@id": "#main-author",
  "@context": "https://schema.org",
  "@type": "Person",
  name: "YOSHIKI TSURUMURA",
  familyName: "TSURUMURA",
  givenName: "YOSHIKI",
  nationality: "Japanese",
  image: "https://yoshikitsurumura.github.io/yoshiki-portfolio-vercel/images/umut.webp",
  jobTitle: "Senior Specialist",
  worksFor: "株式会社wevnal",
  workLocation: "Tokyo, Japan",
  url: "https://yoshikitsurumura.github.io/yoshiki-portfolio-vercel",
  email: "",
  knowsLanguage: ["Turkish", "English", "Japanese"],
  contactPoint: [
    {
      "@type": "ContactPoint",
      email: "",
    },
  ],
  sameAs: [
    "",
    "https://github.com/yoshikitsurumura",
    "",
  ],
  description:
    "Someone who is passionate about experimenting with innovative, state of the art technologies. Currently working as a full-stack developer with a touch of machine learning for good measure.",
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: "Kobe University",
    },
  ],
  award: [
    "Tokyo Public Transportation Open Data Challenge INIAD special innovation award",
    "Microsoft Imagine Cup 2009 World Finalist",
  ],
};
