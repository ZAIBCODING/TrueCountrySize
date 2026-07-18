import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fr", "de"],

  defaultLocale: "en",

  // English has normal URLs.
  // Other languages receive /fr, /de, etc.
  localePrefix: "as-needed",
});
