import fs from "fs";
import path from "path";

const baseUrl = "https://www.truecountrysize.ca";

const locales = ["en", "fr", "de"];

function getLocalizedUrl(route, locale) {
  if (locale === "en") {
    return route === "/" ? baseUrl : `${baseUrl}${route}`;
  }

  return route === "/"
    ? `${baseUrl}/${locale}`
    : `${baseUrl}/${locale}${route}`;
}

function createLocalizedEntries(route) {
  const languageAlternates = {
    en: getLocalizedUrl(route, "en"),
    fr: getLocalizedUrl(route, "fr"),
    de: getLocalizedUrl(route, "de"),
    "x-default": getLocalizedUrl(route, "en"),
  };

  return locales.map((locale) => ({
    url: getLocalizedUrl(route, locale),
    lastModified: new Date(),
    alternates: {
      languages: languageAlternates,
    },
  }));
}

export default function sitemap() {
  const staticRoutes = [
    "/",
    "/about",
    "/historical",
    "/historical/largest-empires",
    "/economy",
    "/economy/gdp",
    "/economy/gdp-per-capita",
    "/economy/inflation",
    "/economy/exports",
    "/economy/imports",
    "/economy/unemployment",
    "/geography",
    "/geography/area",
    "/geography/coastline",
    "/geography/borders",
    "/general",
    "/general/capital",
    "/general/population",
    "/general/density",
    "/country",
  ];

  const staticUrls = staticRoutes.flatMap((route) =>
    createLocalizedEntries(route),
  );

  const countriesDir = path.join(process.cwd(), "public", "data", "countries");

  const countryUrls = fs
    .readdirSync(countriesDir)
    .filter((file) => file.endsWith(".json"))
    .flatMap((file) => {
      const countrySlug = file.replace(".json", "");

      return createLocalizedEntries(`/country/${countrySlug}`);
    });

  return [...staticUrls, ...countryUrls];
}
