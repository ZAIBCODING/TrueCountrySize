// scripts/all-country-info.js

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
  "China, People's Republic of": "China",
  "West Bank and Gaza": "Palestine",
  "State of Palestine": "Palestine",
  "Holy See (Vatican City State)": "Holy See",
  "Vatican City": "Holy See",
  "Türkiye, Republic of": "Turkey",
  Turkiye: "Turkey",
  "Korea, Republic of": "South Korea",
  "Korea, Dem. People's Rep. of": "North Korea",
  Curacao: "Curaçao",
  Reunion: "Réunion",
  "U.S.": "United States of America",
  "U.S.A.": "United States of America",
  America: "United States of America",
  "People's Republic of China": "China",
  PRC: "China",
  "Hong Kong SAR China": "Hong Kong",
  "Hong Kong, China": "Hong Kong",
  "Macao SAR China": "Macau",
  "Macau SAR, China": "Macau",
  "Islamic Republic of Iran": "Iran",
  "Iran (Islamic Republic of)": "Iran",
  "Republic of Moldova": "Moldova",
  "Moldova, Republic of": "Moldova",
  "Moldova, Rep.": "Moldova",
  "Republic of the Congo": "Congo",
  "Congo Republic": "Congo",
  "Congo-Brazzaville": "Congo",
  "DR Congo": "Democratic Republic of the Congo",
  DRC: "Democratic Republic of the Congo",
  "Dem. Rep. Congo": "Democratic Republic of the Congo",
  "Congo-Kinshasa": "Democratic Republic of the Congo",
  "The Bahamas": "Bahamas",
  "The Gambia": "Gambia",
  "Republic of North Macedonia": "North Macedonia",
  "FYR Macedonia": "North Macedonia",
  "Myanmar (Burma)": "Myanmar",
  Burma: "Myanmar",
  "Bolivia, Plurinational State of": "Bolivia",
  "Bolivia (Plurinational State of)": "Bolivia",
  "Venezuela, RB": "Venezuela",
  "Venezuela, Bolivarian Republic of": "Venezuela",
  "Venezuela (Bolivarian Republic of)": "Venezuela",
  "Tanzania, United Republic of": "Tanzania",
  "United Republic of Tanzania": "Tanzania",
  "Palestinian Territories": "Palestine",
  "Palestine, State of": "Palestine",
  "Sao Tome & Principe": "São Tomé and Príncipe",
  "São Tomé & Príncipe": "São Tomé and Príncipe",
  "St Lucia": "Saint Lucia",
  "Saint Kitts & Nevis": "Saint Kitts and Nevis",
  "St Kitts and Nevis": "Saint Kitts and Nevis",
  "Saint Vincent & the Grenadines": "Saint Vincent and the Grenadines",
  "St Vincent and the Grenadines": "Saint Vincent and the Grenadines",
  "Trinidad & Tobago": "Trinidad and Tobago",
  "Virgin Islands (British)": "British Virgin Islands",
  "United States Virgin Islands": "U.S. Virgin Islands",
  "US Virgin Islands": "U.S. Virgin Islands",
  "Faeroe Islands": "Faroe Islands",
  "Cocos (Keeling) Islands": "Cocos Islands",
  "Pitcairn Islands": "Pitcairn",
  "Saint Pierre & Miquelon": "Saint Pierre and Miquelon",
  "Wallis & Futuna": "Wallis and Futuna",
  "Turks & Caicos Islands": "Turks and Caicos Islands",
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
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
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
addData(countries, bordersData, "borderLength", (item) => item.borderLength);
addData(countries, bordersData, "borderCount", (item) => item.borderCount);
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
