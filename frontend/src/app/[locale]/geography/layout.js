import { createMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const translations = {
    en: {
      title: "Geography by Country",
      description:
        "Explore world geography and compare countries by total area, coastline length, land borders, and neighboring countries.",
    },
    fr: {
      title: "Géographie par pays",
      description:
        "Explorez la géographie mondiale et comparez les pays selon leur superficie, leur littoral, leurs frontières terrestres et leurs pays voisins.",
    },
    de: {
      title: "Geografie nach Ländern",
      description:
        "Entdecken Sie die Geografie der Welt und vergleichen Sie Länder nach Fläche, Küstenlänge, Landgrenzen und Nachbarländern.",
    },
  };

  return createMetadata({
    ...(translations[locale] || translations.en),
    route: "/geography",
    locale,
  });
}

export default function GeographyLayout({ children }) {
  return children;
}