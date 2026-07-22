"use client";

import { useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import SiteFooter from "@/components/Footer";

function formatExports(value) {
  if (value == null) return "No data";

  if (value >= 1_000_000_000_000) {
    return `$${(value / 1_000_000_000_000).toFixed(2)} trillion`;
  }

  if (value >= 1_000_000_000) {
    return `$${(value / 1_000_000_000).toFixed(2)} billion`;
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function ExportsPage() {
  const t = useTranslations("ExportsPage");

  const [exportsData, setExportsData] = useState([]);
  const [selectedYear, setSelectedYear] = useState("2023");
  const [sortOrder, setSortOrder] = useState("desc");

  useEffect(() => {
    fetch("/data/exports.json")
      .then((res) => res.json())
      .then((data) => setExportsData(data));
  }, []);

  const years = useMemo(() => {
    if (!exportsData.length) return [];

    return Object.keys(exportsData[0].exports).sort(
      (a, b) => Number(b) - Number(a),
    );
  }, [exportsData]);

  const sortedData = useMemo(() => {
    return [...exportsData]
      .filter((country) => country.exports[selectedYear] != null)
      .sort((a, b) => {
        const aValue = a.exports[selectedYear];
        const bValue = b.exports[selectedYear];

        return sortOrder === "desc" ? bValue - aValue : aValue - bValue;
      });
  }, [exportsData, selectedYear, sortOrder]);

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="bg-emerald-950 px-8 pt-32 pb-20 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-300">
            {t("Economy")}
          </p>

          <h1 className="mt-5 text-5xl font-bold tracking-tight">
            {t("Exports by country")}
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-emerald-50">
            {t(
              "Compare the total value of goods and services exported by countries around the world",
            )}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-8 py-12">
        <div className="mb-6">
          <h2 className="text-3xl font-bold tracking-tight">
            {t("Countries ranked by exports in")} {selectedYear}
          </h2>

          <p className="mt-3 max-w-3xl text-slate-600">
            {t(
              "Exports measure the total value of goods and services a country sells to the rest of the world",
            )}
          </p>

          <div className="mt-4 space-y-2 text-sm text-slate-500">
            <p>
              <span className="font-semibold text-slate-700">{t("Note:")}</span>
              {t("Some countries or territories")}
            </p>

            <p>
              <span className="font-semibold text-slate-700">
                {t("Data source:")}
              </span>
              {t("World Bank World Development Indicators")}
            </p>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-4">
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-700">
              {t("Year")}
            </label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="border border-slate-300 bg-white px-4 py-3 font-semibold text-slate-900 outline-none focus:border-emerald-500"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-slate-700">
              {t("Sort")}
            </label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="border border-slate-300 bg-white px-4 py-3 font-semibold text-slate-900 outline-none focus:border-emerald-500"
            >
              <option value="desc">{t("Highest to lowest")}</option>
              <option value="asc">{t("Lowest to highest")}</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto border border-slate-200 shadow-sm">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead className="bg-emerald-950 text-white">
              <tr>
                <th className="px-5 py-4 text-sm font-bold">#</th>
                <th className="px-5 py-4 text-sm font-bold">{t("Country")}</th>
                <th className="px-5 py-4 text-sm font-bold">{t("Exports")}</th>
              </tr>
            </thead>

            <tbody>
              {sortedData.map((country, index) => {
                const exportsValue = country.exports[selectedYear];

                return (
                  <tr
                    key={country.country}
                    className="border-b border-slate-200 transition hover:bg-emerald-50"
                  >
                    <td className="px-5 py-4 font-semibold text-slate-700">
                      {index + 1}
                    </td>

                    <td className="px-5 py-4 font-bold text-slate-900">
                      {country.country}
                    </td>

                    <td className="px-5 py-4 text-slate-700">
                      {formatExports(exportsValue)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <SiteFooter></SiteFooter>
    </main>
  );
}
