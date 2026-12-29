import { createMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const translations = {
    en: {
      title: "Land Borders by Country",
      description:
        "Compare countries by total land border length and number of neighboring countries. Discover which countries have the longest borders and the most neighbors.",
    },
    fr: {
      title: "Frontières terrestres par pays",
      description:
        "Comparez les pays selon la longueur de leurs frontières terrestres et leur nombre de pays voisins. Découvrez les pays ayant le plus de frontières.",
    },
    de: {
      title: "Landgrenzen nach Ländern",
      description:
        "Vergleichen Sie Länder nach der Gesamtlänge ihrer Landgrenzen und der Anzahl ihrer Nachbarländer. Entdecken Sie die Länder mit den längsten Grenzen.",
    },
  };

  return createMetadata({
    ...(translations[locale] || translations.en),
    route: "/geography/borders",
    locale,
  });
}

export default function BordersLayout({ children }) {
  return children;
}