import type { Metadata } from "next";

export const SITE = "https://ezzinemontahe.tech";

const COPY = {
  en: {
    path: "/",
    title: "Mentaha Ezzine | AI automation, networks and security",
    description: "Final-year network and systems engineering student in Tunis. AI automations, secure networks and cloud systems. Open to freelance projects, a PFE internship or an alternance.",
    locale: "en_US",
    image: "/og-en.jpg",
  },
  fr: {
    path: "/fr",
    title: "Mentaha Ezzine | Automatisation IA, réseaux et sécurité",
    description: "Étudiante en dernière année de licence Réseaux et Systèmes à l'ISI Tunis. Automatisations IA, réseaux sécurisés et systèmes cloud. Disponible pour un stage de PFE, une alternance ou des missions freelance.",
    locale: "fr_FR",
    image: "/og-fr.jpg",
  },
};

export function meta(lang: "en" | "fr"): Metadata {
  const c = COPY[lang];
  const images = [{ url: c.image, width: 1200, height: 630, alt: c.title }];
  return {
    metadataBase: new URL(SITE),
    title: c.title,
    description: c.description,
    alternates: { canonical: c.path, languages: { en: "/", fr: "/fr", "x-default": "/" } },
    openGraph: { type: "website", siteName: "Mentaha Ezzine", url: c.path, title: c.title, description: c.description, locale: c.locale, images },
    twitter: { card: "summary_large_image", title: c.title, description: c.description, images },
  };
}
