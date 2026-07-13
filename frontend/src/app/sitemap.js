import fs from "fs";
import path from "path";

export default function sitemap() {
  const baseUrl = "https://www.truecountrysize.ca";

  const countriesDir = path.join(process.cwd(), "public", "data", "countries");

  const countryUrls = fs
    .readdirSync(countriesDir)
    .filter((file) => file.endsWith(".json"))
    .map((file) => ({
      url: `${baseUrl}/country/${file.replace(".json", "")}`,
      lastModified: new Date(),
    }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/historical`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/historical/largest-empires`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/economy`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/economy/gdp`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/economy/gdp-per-capita`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/economy/inflation`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/economy/exports`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/economy/imports`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/economy/unemployment`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/geography`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/geography/area`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/geography/coastline`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/geography/borders`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/general`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/general/capital`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/general/population`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/general/density`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/country`,
      lastModified: new Date(),
    },

    // Automatically add every country page
    ...countryUrls,
  ];
}
