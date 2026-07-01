"use client";

import { useEffect, useMemo, useState } from "react";
import SiteFooter from "@/components/Footer";

function formatGDPPerCapita(value) {
  if (!value) return "No data";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function GDPPerCapitaPage() {
  const [gdpPerCapitaData, setGdpPerCapitaData] = useState([]);
  const [selectedYear, setSelectedYear] = useState("2026");
  const [sortOrder, setSortOrder] = useState("desc");

  useEffect(() => {
    fetch("/data/gdp-per-capita.json")
      .then((res) => res.json())
      .then((data) => setGdpPerCapitaData(data));
  }, []);

  const years = useMemo(() => {
    if (!gdpPerCapitaData.length) return [];

    return Object.keys(gdpPerCapitaData[0].gdpPerCapita).sort(
      (a, b) => Number(b) - Number(a),
    );
  }, [gdpPerCapitaData]);

  const sortedData = useMemo(() => {
    return [...gdpPerCapitaData]
      .filter((country) => country.gdpPerCapita[selectedYear] != null)
      .sort((a, b) => {
        const aValue = a.gdpPerCapita[selectedYear];
        const bValue = b.gdpPerCapita[selectedYear];

        return sortOrder === "desc" ? bValue - aValue : aValue - bValue;
      });
  }, [gdpPerCapitaData, selectedYear, sortOrder]);

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="bg-emerald-950 px-8 pt-32 pb-20 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-300">
            Economy
          </p>

          <h1 className="mt-5 text-5xl font-bold tracking-tight">
            GDP per capita by country.
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-emerald-50">
            Compare average economic output per person across countries around
            the world.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-8 py-12">
        <div className="mb-6">
          <h2 className="text-3xl font-bold tracking-tight">
            Countries ranked by GDP per capita in {selectedYear}
          </h2>

          <p className="mt-3 max-w-3xl text-slate-600">
            Nominal GDP per capita divides a country&apos;s total GDP by its
            population, giving a rough measure of average economic output per
            person. Values are expressed in current U.S. dollars and are{" "}
            <strong>not adjusted for purchasing power parity (PPP)</strong>.
          </p>

          <div className="mt-4 space-y-2 text-sm text-slate-500">
            <p>
              <span className="font-semibold text-slate-700">Note:</span> Some
              countries or territories may not be included for certain years due
              to missing GDP per capita data.
            </p>

            <p>
              <span className="font-semibold text-slate-700">Data source:</span>{" "}
              International Monetary Fund (IMF) World Economic Outlook (WEO)
              Database. Values are IMF estimates in current U.S. dollars.
            </p>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-4">
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-700">
              Year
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
              Sort
            </label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="border border-slate-300 bg-white px-4 py-3 font-semibold text-slate-900 outline-none focus:border-emerald-500"
            >
              <option value="desc">Highest to lowest</option>
              <option value="asc">Lowest to highest</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto border border-slate-200 shadow-sm">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead className="bg-emerald-950 text-white">
              <tr>
                <th className="px-5 py-4 text-sm font-bold">#</th>
                <th className="px-5 py-4 text-sm font-bold">Country</th>
                <th className="px-5 py-4 text-sm font-bold">GDP per Capita</th>
              </tr>
            </thead>

            <tbody>
              {sortedData.map((country, index) => {
                const gdpPerCapitaValue = country.gdpPerCapita[selectedYear];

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
                      {formatGDPPerCapita(gdpPerCapitaValue)}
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
