import { createMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const translations = {
    en: {
      title: "Historical Empire Map – Compare True Sizes",
      description:
        "Explore and compare the true sizes of historical empires on an interactive world map. Move the Roman, Mongol, British, and Ottoman empires across the world.",
    },
    fr: {
      title: "Carte historique des empires – Comparez leurs tailles réelles",
      description:
        "Explorez et comparez la taille réelle des empires historiques sur une carte interactive. Déplacez les empires romain, mongol, britannique et ottoman.",
    },
    de: {
      title: "Historische Weltkarte – Die wahre Größe der Reiche",
      description:
        "Entdecken und vergleichen Sie die tatsächliche Größe historischer Reiche auf einer interaktiven Weltkarte. Verschieben Sie das Römische Reich, das Mongolische Reich und weitere Reiche.",
    },
  };

  return createMetadata({
    ...(translations[locale] || translations.en),
    route: "/historical",
    locale,
  });
}

export default function HistoricalLayout({ children }) {
  return children;
}