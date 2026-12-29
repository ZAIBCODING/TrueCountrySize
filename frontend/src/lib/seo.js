export const BASE_URL = "https://www.truecountrysize.ca";

export const LOCALES = ["en", "fr", "de"];

export function getLocalizedUrl(route, locale = "en") {
  const normalizedRoute = route === "/"
    ? ""
    : `/${route.replace(/^\/+|\/+$/g, "")}`;

  const prefix = locale === "en" ? "" : `/${locale}`;

  return `${BASE_URL}${prefix}${normalizedRoute}`;
}

export function getLanguageAlternates(route) {
  return {
    en: getLocalizedUrl(route, "en"),
    fr: getLocalizedUrl(route, "fr"),
    de: getLocalizedUrl(route, "de"),
    "x-default": getLocalizedUrl(route, "en"),
  };
}

export function createMetadata({
  title,
  description,
  route = "/",
  locale = "en",
}) {
  const canonical = getLocalizedUrl(route, locale);

  return {
    title,
    description,

    alternates: {
      canonical,
      languages: getLanguageAlternates(route),
    },

    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "TrueCountrySize",
      type: "website",
      locale: {
        en: "en_US",
        fr: "fr_FR",
        de: "de_DE",
      }[locale],
    },

    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}
