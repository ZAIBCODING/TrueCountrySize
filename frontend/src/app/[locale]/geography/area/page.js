"use client";

import { useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import SiteFooter from "@/components/Footer";

function formatArea(value) {
  if (value == null) return "No data";

  return `${new Intl.NumberFormat("en-US").format(value)} km²`;
}

export default function AreaPage() {
  const t = useTranslations("AreaPage");
  const [areaData, setAreaData] = useState([]);
  const [sortOrder, setSortOrder] = useState("desc");

  useEffect(() => {
    fetch("/data/area.json")
      .then((res) => res.json())
      .then((data) => setAreaData(data));
  }, []);

  const sortedData = useMemo(() => {
    return [...areaData]
      .filter((country) => country.area != null)
      .sort((a, b) => {
        return sortOrder === "desc" ? b.area - a.area : a.area - b.area;
      });
  }, [areaData, sortOrder]);

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="bg-emerald-950 px-8 pt-32 pb-20 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-300">
            {t("Geography")}
          </p>

          <h1 className="mt-5 text-5xl font-bold tracking-tight">
            {t("Area by country")}
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-emerald-50">
            {t(
              "Compare the total surface area of countries and territories around the world",
            )}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-8 py-12">
        <div className="mb-6">
          <h2 className="text-3xl font-bold tracking-tight">
            {t("Countries ranked by total area")}
          </h2>

          <p className="mt-3 max-w-3xl text-slate-600">
            {t(
              "Total area refers to the full surface area of a country or territory, including land area and inland waters",
            )}
          </p>

          <div className="mt-4 space-y-2 text-sm text-slate-500">
            <p>
              <span className="font-semibold text-slate-700">{t("Note:")}</span>{" "}
              {t(
                "Some countries or territories may not be included due to missing area data",
              )}
            </p>

            <p>
              <span className="font-semibold text-slate-700">
                {t("Data Source:")}
              </span>
              {t("United Nations")}
            </p>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-4">
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-700">
              {t("Sort")}
            </label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="border border-slate-300 bg-white px-4 py-3 font-semibold text-slate-900 outline-none focus:border-emerald-500"
            >
              <option value="desc">{t("Largest to Smallest")}</option>
              <option value="asc">{t("Smallest to Largest")}</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto border border-slate-200 shadow-sm">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead className="bg-emerald-950 text-white">
              <tr>
                <th className="px-5 py-4 text-sm font-bold">#</th>
                <th className="px-5 py-4 text-sm font-bold">{t("Country")}</th>
                <th className="px-5 py-4 text-sm font-bold">{t("Area")}</th>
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
                    {formatArea(country.area)}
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
