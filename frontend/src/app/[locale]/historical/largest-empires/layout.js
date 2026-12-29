import { createMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const translations = {
    en: {
      title: "Largest Empires in History – Ranked by Size",
      description:
        "Discover the largest empires in human history ranked by maximum land area. Compare the British Empire, Mongol Empire, Roman Empire, and many more.",
    },
    fr: {
      title: "Les plus grands empires de l'histoire – Classement",
      description:
        "Découvrez les plus grands empires de l'histoire classés selon leur superficie maximale. Comparez les empires britannique, mongol, romain et bien d'autres.",
    },
    de: {
      title: "Die größten Reiche der Geschichte – Rangliste",
      description:
        "Entdecken Sie die größten Reiche der Weltgeschichte nach ihrer maximalen Fläche. Vergleichen Sie das Britische Weltreich, das Mongolische Reich, das Römische Reich und viele weitere.",
    },
  };

  return createMetadata({
    ...(translations[locale] || translations.en),
    route: "/historical/largest-empires",
    locale,
  });
}

export default function LargestEmpiresLayout({ children }) {
  return children;
}