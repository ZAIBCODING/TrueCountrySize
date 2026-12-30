
import { createMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const translations = {
    en: {
      title: "Free Geography Games and Country Quizzes",
      description:
        "Play free geography games. Compare country sizes, guess countries by their silhouettes, and test your knowledge with three difficulty levels.",
    },
    fr: {
      title: "Jeux de géographie et quiz gratuits sur les pays",
      description:
        "Jouez gratuitement à des jeux de géographie. Comparez la superficie des pays et reconnaissez les pays grâce à leurs silhouettes.",
    },
    de: {
      title: "Kostenlose Geografie-Spiele und Länderquiz",
      description:
        "Spiele kostenlose Geografie-Spiele. Vergleiche Ländergrößen, erkenne Länder anhand ihrer Umrisse und teste dein Wissen.",
    },
  };

  return createMetadata({
    ...(translations[locale] || translations.en),
    route: "/games",
    locale,
  });
}

export default function GamesLayout({ children }) {
  return children;
}
