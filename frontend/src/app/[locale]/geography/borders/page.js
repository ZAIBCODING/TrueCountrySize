"use client";

import { useEffect, useMemo, useState } from "react";
import SiteFooter from "@/components/Footer";

function formatBorderLength(value) {
  if (value == null) return "No data";

  return `${new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 1,
  }).format(value)} km`;
}

function formatBorderCount(value) {
  if (value == null) return "No data";

  return new Intl.NumberFormat("en-US").format(value);
}

export default function BordersPage() {
  const [bordersData, setBordersData] = useState([]);
  const [sortBy, setSortBy] = useState("borderLength");
  const [sortOrder, setSortOrder] = useState("desc");

  useEffect(() => {
    fetch("/data/borders.json")
      .then((res) => res.json())
      .then((data) => setBordersData(data));
  }, []);

  const sortedData = useMemo(() => {
    return [...bordersData]
      .filter((country) => country[sortBy] != null)
      .sort((a, b) => {
        const aValue = a[sortBy];
        const bValue = b[sortBy];

        return sortOrder === "desc" ? bValue - aValue : aValue - bValue;
      });
  }, [bordersData, sortBy, sortOrder]);

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="bg-emerald-950 px-8 pt-32 pb-20 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-300">
            Geography
          </p>

          <h1 className="mt-5 text-5xl font-bold tracking-tight">
            Borders by country.
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-emerald-50">
            Compare total land border length and the number of countries each
            country borders.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-8 py-12">
        <div className="mb-6">
          <h2 className="text-3xl font-bold tracking-tight">
            Countries ranked by land borders
          </h2>

          <p className="mt-3 max-w-3xl text-slate-600">
            Border length measures the total length of a country&apos;s land
            borders. Border count is the number of countries that country shares
            a land border with.
          </p>

          <div className="mt-4 space-y-2 text-sm text-slate-500">
            <p>
              <span className="font-semibold text-slate-700">Note:</span>{" "}
              Island countries and countries with no land borders are shown with
              0 km of land borders and 0 bordering countries.
            </p>

            <p>
              <span className="font-semibold text-slate-700">Data source:</span>{" "}
              Wikipedia, list of countries and territories by land borders. Data
              has been cleaned and reformatted for this website.
            </p>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-4">
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-700">
              Sort by
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-slate-300 bg-white px-4 py-3 font-semibold text-slate-900 outline-none focus:border-emerald-500"
            >
              <option value="borderLength">Border length</option>
              <option value="borderCount">Border count</option>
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
          <table className="w-full min-w-[700px] border-collapse text-left">
            <thead className="bg-emerald-950 text-white">
              <tr>
                <th className="px-5 py-4 text-sm font-bold">#</th>
                <th className="px-5 py-4 text-sm font-bold">Country</th>
                <th className="px-5 py-4 text-sm font-bold">
                  Border Length
                </th>
                <th className="px-5 py-4 text-sm font-bold">
                  Countries Bordering
                </th>
              </tr>
            </thead>

            <tbody>
              {sortedData.map((country, index) => (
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
                    {formatBorderLength(country.borderLength)}
                  </td>

                  <td className="px-5 py-4 text-slate-700">
                    {formatBorderCount(country.borderCount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <SiteFooter></SiteFooter>
    </main>
  );
}