import { createMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const translations = {
    en: {
      title: "About",
      description:
        "Learn how TrueCountrySize helps you compare the true size of countries, regions, and historical empires through interactive maps and geographical rankings.",
    },

    fr: {
      title: "À propos",
      description:
        "Découvrez comment TrueCountrySize permet de comparer la taille réelle des pays, des régions et des empires historiques grâce à des cartes interactives et des classements géographiques.",
    },

    de: {
      title: "Über uns",
      description:
        "Erfahren Sie, wie TrueCountrySize die tatsächliche Größe von Ländern, Regionen und historischen Reichen mithilfe interaktiver Karten und geografischer Ranglisten vergleichbar macht.",
    },
  };

  return createMetadata({
    ...(translations[locale] || translations.en),
    route: "/about",
    locale,
  });
}

export default function AboutLayout({ children }) {
  return children;
}
