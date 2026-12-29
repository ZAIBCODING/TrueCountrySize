import HomeMap from "./HomeMap";
import { setRequestLocale } from "next-intl/server";
import { createMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const translations = {
    en: {
      title: "True Size of Countries – Interactive World Map",
      description:
        "Compare the true size of countries and regions on an interactive world map. Drag countries across the globe to discover their real geographical size.",
    },

    fr: {
      title: "Taille réelle des pays – Carte du monde interactive",
      description:
        "Comparez la taille réelle des pays et des régions sur une carte du monde interactive.",
    },

    de: {
      title: "Wahre Größe der Länder – Interaktive Weltkarte",
      description:
        "Vergleichen Sie die tatsächliche Größe von Ländern und Regionen auf einer interaktiven Weltkarte.",
    },
  };

  return createMetadata({
    ...(
      translations[locale] || translations.en
    ),
    route: "/",
    locale,
  });
}

export default async function HomePage({ params }) {
  const { locale } = await params;

  setRequestLocale(locale);

  return <HomeMap />;
}
