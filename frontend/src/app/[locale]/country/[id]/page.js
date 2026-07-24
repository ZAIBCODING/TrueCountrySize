import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import fs from "fs/promises";
import path from "path";
import SiteFooter from "@/components/Footer";

// [id]/page.js
export async function generateStaticParams() {
  const countriesDirectory = path.join(
    process.cwd(),
    "public",
    "data",
    "countries",
  );

  const files = await fs.readdir(countriesDirectory);

  return files
    .filter((file) => file.endsWith(".json"))
    .map((file) => ({
      id: file.replace(".json", ""),
    }));
}

function formatNumber(value) {
  if (value === null || value === undefined) return "Unknown";

  if (typeof value === "number") {
    return value.toLocaleString();
  }

  return value;
}

function latestValue(series) {
  if (!series || typeof series !== "object") {
    return { value: "Unknown", year: null };
  }

  const MAX_YEAR = 2026;

  const years = Object.keys(series)
    .filter((year) => Number(year) <= MAX_YEAR)
    .filter((year) => series[year] !== null && series[year] !== undefined)
    .sort((a, b) => Number(b) - Number(a));

  if (years.length === 0) {
    return { value: "Unknown", year: null };
  }

  const latestYear = years[0];

  return {
    value: formatNumber(series[latestYear]),
    year: latestYear,
  };
}

function withYear(stat, unit = "") {
  const unitText = unit ? ` ${unit}` : "";
  const yearText = stat.year ? ` (${stat.year})` : "";

  return `${stat.value}${unitText}${yearText}`;
}

function DataSection({ title, icon, items }) {
  return (
    <section className="border-t border-emerald-100 py-8">
      <div className="grid gap-6 md:grid-cols-[220px_1fr]">
        <div>
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-xl">
            {icon}
          </div>

          <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
        </div>

        <div className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {items.map(([label, value]) => (
            <div key={label}>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
                {label}
              </p>
              <p className="mt-2 text-lg leading-7 text-slate-700">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function CountryPage({ params }) {
  const { id } = await params;
  const t = await getTranslations("CountriesIndividualPage");

  const filePath = path.join(
    process.cwd(),
    "public",
    "data",
    "countries",
    `${id}.json`,
  );

  let data;

  try {
    const file = await fs.readFile(filePath, "utf8");
    data = JSON.parse(file);
  } catch (error) {
    console.error("COUNTRY_PAGE_FILE_ERROR", {
      id,
      filePath,
      cwd: process.cwd(),
      error:
        error instanceof Error
          ? {
              name: error.name,
              message: error.message,
              code: error.code,
              stack: error.stack,
            }
          : String(error),
    });

    notFound();
  }

  const population = latestValue(data.population);
  const density = latestValue(data.density);
  const gdp = latestValue(data.gdp);
  const gdpPerCapita = latestValue(data.gdpPerCapita);
  const imports = latestValue(data.imports);
  const exports = latestValue(data.exports);
  const inflation = latestValue(data.inflation);
  const unemployment = latestValue(data.unemployment);

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="relative overflow-hidden bg-emerald-950 px-8 pt-32 pb-24 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(52,211,153,0.22),transparent_35%),linear-gradient(135deg,rgba(6,78,59,1),rgba(15,23,42,1))]" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[0.35em] text-emerald-300">
            {t("Country Profile")}
          </p>

          <div className="mt-5 h-1 w-16 bg-emerald-300" />

          <h1 className="mt-10 font-serif text-6xl leading-[0.95] tracking-tight drop-shadow-lg md:text-7xl">
            {data.country}
          </h1>

          <p className="mt-8 max-w-2xl text-xl leading-9 text-emerald-50">
            {t("Explore key information about")} {data.country}"
            {t(
              ", including population, area, coastline, borders, economy, and major indicators",
            )}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-8 py-16">
        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-emerald-700">
            {t("Country Data")}
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight">
            {t("Quick facts and statistics")}
          </h2>
        </div>

        <div className="rounded-3xl border border-emerald-100 bg-white px-6 py-2 shadow-sm md:px-10">
          <DataSection
            title={t("General")}
            icon="👥"
            items={[
              [t("Capital City"), data.capital ?? t("Unknown")],
              [t("Population"), withYear(population, t("people"))],
              [t("Population Density"), withYear(density, t("people per km²"))],
            ]}
          />

          <DataSection
            title={t("Geography")}
            icon="🌍"
            items={[
              [t("Total Area"), `${formatNumber(data.area)} km²`],
              [t("Coastline Length"), `${formatNumber(data.coastline)} km`],
              [
                t("Land Border Length"),
                `${formatNumber(data.borderLength)} km`,
              ],
              [
                t("Number of Bordering Countries"),
                formatNumber(data.borderCount),
              ],
            ]}
          />

          <DataSection
            title={t("Economy")}
            icon="📈"
            items={[
              [t("GDP"), withYear(gdp, t("billion USD"))],
              [t("gdpPerCapita"), withYear(gdpPerCapita, t("USD per person"))],
              [t("Imports"), withYear(imports, "USD")],
              [t("Exports"), withYear(exports, "USD")],
            ]}
          />

          <DataSection
            title={t("Economic Indicators")}
            icon="📊"
            items={[
              [t("Inflation Rate"), withYear(inflation, "%")],
              [t("Unemployment Rate"), withYear(unemployment, "%")],
            ]}
          />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
