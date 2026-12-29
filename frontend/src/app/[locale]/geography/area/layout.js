import { createMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const translations = {
    en: {
      title: "Countries Ranked by Total Area",
      description:
        "Compare the total area of countries and territories around the world using United Nations data. Explore rankings from the largest to the smallest countries.",
    },
    fr: {
      title: "Classement des pays par superficie",
      description:
        "Comparez la superficie totale des pays et territoires du monde à partir des données des Nations Unies. Découvrez les plus grands et les plus petits pays.",
    },
    de: {
      title: "Länder nach Gesamtfläche",
      description:
        "Vergleichen Sie die Gesamtfläche von Ländern und Gebieten weltweit anhand von Daten der Vereinten Nationen. Entdecken Sie die größten und kleinsten Länder.",
    },
  };

  return createMetadata({
    ...(translations[locale] || translations.en),
    route: "/geography/area",
    locale,
  });
}

export default function AreaLayout({ children }) {
  return children;
}