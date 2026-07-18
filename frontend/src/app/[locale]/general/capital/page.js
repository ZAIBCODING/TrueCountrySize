"use client";

import { useEffect, useMemo, useState } from "react";
import SiteFooter from "@/components/Footer";

export default function CapitalPage() {
  const [capitalData, setCapitalData] = useState([]);
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    fetch("/data/capital.json")
      .then((res) => res.json())
      .then((data) => setCapitalData(data));
  }, []);

  const sortedData = useMemo(() => {
    return [...capitalData].sort((a, b) => {
      return sortOrder === "asc"
        ? a.country.localeCompare(b.country)
        : b.country.localeCompare(a.country);
    });
  }, [capitalData, sortOrder]);

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="bg-emerald-950 px-8 pt-32 pb-20 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-300">
            General Info
          </p>

          <h1 className="mt-5 text-5xl font-bold tracking-tight">
            Capital cities by country.
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-emerald-50">
            Explore the capital cities of countries around the world.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-8 py-12">
        <div className="mb-6">
          <h2 className="text-3xl font-bold tracking-tight">
            Countries and their capitals
          </h2>

          <p className="mt-3 max-w-3xl text-slate-600">
            This page lists each country alongside its capital city.
          </p>

          <div className="mt-4 space-y-2 text-sm text-slate-500">
            <p>
              <span className="font-semibold text-slate-700">Note:</span> Some
              countries have multiple official, administrative, or de facto
              capitals. This list uses one primary capital for each country.
            </p>

            <p>
              <span className="font-semibold text-slate-700">Data source:</span>{" "}
              Wikipedia country capital data, cleaned and reformatted for this
              website.
            </p>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-4">
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-700">
              Sort
            </label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="border border-slate-300 bg-white px-4 py-3 font-semibold text-slate-900 outline-none focus:border-emerald-500"
            >
              <option value="asc">A to Z</option>
              <option value="desc">Z to A</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto border border-slate-200 shadow-sm">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead className="bg-emerald-950 text-white">
              <tr>
                <th className="px-5 py-4 text-sm font-bold">#</th>
                <th className="px-5 py-4 text-sm font-bold">Country</th>
                <th className="px-5 py-4 text-sm font-bold">Capital</th>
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
                    {country.capital}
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
