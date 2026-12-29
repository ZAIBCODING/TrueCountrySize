import { createMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const translations = {
    en: {
      title: "Coastline Length by Country",
      description:
        "Compare coastline lengths around the world. Explore country rankings and discover which countries have the longest and shortest coastlines.",
    },
    fr: {
      title: "Longueur du littoral par pays",
      description:
        "Comparez la longueur des littoraux dans le monde. Découvrez le classement des pays possédant les côtes les plus longues et les plus courtes.",
    },
    de: {
      title: "Küstenlänge nach Ländern",
      description:
        "Vergleichen Sie die Küstenlängen weltweit. Entdecken Sie die Rangliste der Länder mit den längsten und kürzesten Küsten.",
    },
  };

  return createMetadata({
    ...(translations[locale] || translations.en),
    route: "/geography/coastline",
    locale,
  });
}

export default function CoastlineLayout({ children }) {
  return children;
}