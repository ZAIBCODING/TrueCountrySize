import {
  LOCALES,
  getLocalizedUrl,
  getLanguageAlternates,
} from "@/lib/seo";

function createLocalizedEntries(route) {
  return LOCALES.map((locale) => ({
    url: getLocalizedUrl(route, locale),

    alternates: {
      languages: getLanguageAlternates(route),
    },
  }));
}

export default function sitemap() {
  const staticRoutes = [
    "/",
    "/about",
    "/historical",
    "/historical/largest-empires",
    "/geography",
    "/geography/area",
    "/geography/coastline",
    "/geography/borders",
    "/games",
    "/games/country-size",
    "/games/country-shape",
  ];

  return staticRoutes.flatMap(createLocalizedEntries);
}
