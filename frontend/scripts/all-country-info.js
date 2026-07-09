// src/data/scripts/all-country-info.js

import fs from "fs";
import path from "path";

import areaData from "../public/data/area.json" assert { type: "json" };
import populationData from "../public/data/population.json" assert { type: "json" };
import densityData from "../public/data/density.json" assert { type: "json" };
import capitalData from "../public/data/capital.json" assert { type: "json" };
import bordersData from "../public/data/borders.json" assert { type: "json" };
import coastlineData from "../public/data/coastline.json" assert { type: "json" };
import gdpData from "../public/data/gdp.json" assert { type: "json" };
import gdpPerCapitaData from "../public/data/gdp-per-capita.json" assert { type: "json" };
import importsData from "../public/data/imports.json" assert { type: "json" };
import exportsData from "../public/data/exports.json" assert { type: "json" };
import inflationData from "../public/data/inflation.json" assert { type: "json" };
import unemploymentData from "../public/data/unemployment.json" assert { type: "json" };

const COUNTRY_ALIASES = {
  "United States": "United States of America",
  USA: "United States of America",
  US: "United States of America",
  "Russian Federation": "Russia",
  "Korea, Rep.": "South Korea",
  "Republic of Korea": "South Korea",
  "Korea, Dem. People's Rep.": "North Korea",
  "Democratic People's Republic of Korea": "North Korea",
  "Iran, Islamic Rep.": "Iran",
  "Syrian Arab Republic": "Syria",
  "Viet Nam": "Vietnam",
  "Lao PDR": "Laos",
  "Czech Republic": "Czechia",
  Türkiye: "Turkey",
  "Congo, Rep.": "Congo",
  "Congo, Dem. Rep.": "Democratic Republic of the Congo",
  "Côte d'Ivoire": "Ivory Coast",
  "Cote d'Ivoire": "Ivory Coast",
  "Bahamas, The": "Bahamas",
  "Gambia, The": "Gambia",
  "Egypt, Arab Rep.": "Egypt",
  "Yemen, Rep.": "Yemen",
  "Slovak Republic": "Slovakia",
  "Kyrgyz Republic": "Kyrgyzstan",
  Macedonia: "North Macedonia",
  Swaziland: "Eswatini",
  "Cape Verde": "Cabo Verde",
  "Timor Leste": "Timor-Leste",
  "East Timor": "Timor-Leste",
  "Brunei Darussalam": "Brunei",
  "Micronesia, Fed. Sts.": "Federated States of Micronesia",
  "Sao Tome and Principe": "São Tomé and Príncipe",
  "St. Lucia": "Saint Lucia",
  "St. Kitts and Nevis": "Saint Kitts and Nevis",
  "St. Vincent and the Grenadines": "Saint Vincent and the Grenadines",
  "Virgin Islands (U.S.)": "U.S. Virgin Islands",
  "Hong Kong SAR, China": "Hong Kong",
  "Macao SAR, China": "Macau",
  Macao: "Macau",
  "West Bank and Gaza": "Palestine",
  "State of Palestine": "Palestine",
  "Holy See (Vatican City State)": "Holy See",
  "Vatican City": "Holy See",
  Curacao: "Curaçao",
  Reunion: "Réunion",
};

const REGION_NAMES = new Set([
  "Africa Eastern and Southern",
  "Africa Western and Central",
  "Arab World",
  "Caribbean small states",
  "Central Europe and the Baltics",
  "East Asia & Pacific",
  "Euro area",
  "Europe & Central Asia",
  "European Union",
  "High income",
  "Low income",
  "Middle income",
  "North America",
  "OECD members",
  "South Asia",
  "Sub-Saharan Africa",
  "World",
]);

function normalizeCountryName(name) {
  if (!name || typeof name !== "string") return null;

  const cleaned = name.trim();

  if (REGION_NAMES.has(cleaned)) return null;

  return COUNTRY_ALIASES[cleaned] || cleaned;
}

function slugifyCountryName(name) {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function addData(countries, data, fieldName, valueGetter) {
  for (const item of data) {
    const country = normalizeCountryName(item.country);
    if (!country) continue;

    if (!countries[country]) {
      countries[country] = {
        country,
      };
    }

    countries[country][fieldName] = valueGetter(item);
  }
}

const countries = {};

addData(countries, areaData, "area", (item) => item.area);
addData(countries, populationData, "population", (item) => item.population);
addData(countries, densityData, "density", (item) => item.density);
addData(countries, capitalData, "capital", (item) => item.capital);
addData(countries, bordersData, "borders", (item) => item.borders);
addData(countries, coastlineData, "coastline", (item) => item.coastline);
addData(countries, gdpData, "gdp", (item) => item.gdp);
addData(
  countries,
  gdpPerCapitaData,
  "gdpPerCapita",
  (item) => item.gdpPerCapita,
);
addData(countries, importsData, "imports", (item) => item.imports);
addData(countries, exportsData, "exports", (item) => item.exports);
addData(countries, inflationData, "inflation", (item) => item.inflation);
addData(
  countries,
  unemploymentData,
  "unemployment",
  (item) => item.unemployment,
);

const outputDir = path.join(process.cwd(), "public/data/countries");

fs.mkdirSync(outputDir, { recursive: true });

for (const country of Object.values(countries)) {
  const fileName = `${slugifyCountryName(country.country)}.json`;
  const filePath = path.join(outputDir, fileName);

  fs.writeFileSync(filePath, JSON.stringify(country, null, 2));
}

console.log(`Created ${Object.keys(countries).length} country files.`);
