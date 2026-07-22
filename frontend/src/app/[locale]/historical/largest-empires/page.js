"use client";

import { useEffect, useMemo, useState } from "react";
import SiteFooter from "@/components/Footer";
import { useTranslations } from "next-intl";

function parseNumber(value) {
  if (value == null || value === "") return null;

  const cleanedValue = String(value)
    .replace(/\[[^\]]*\]/g, "")
    .replace(/,/g, "")
    .trim();

  const firstNumber = cleanedValue.match(/-?\d+(\.\d+)?/);

  return firstNumber ? Number(firstNumber[0]) : null;
}

function normalizeKey(key) {
  return key
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeEmpireRow(row) {
  const normalizedRow = Object.fromEntries(
    Object.entries(row).map(([key, value]) => [normalizeKey(key), value]),
  );

  return {
    empire: String(normalizedRow.Empire || "").trim(),

    areaKm2: parseNumber(normalizedRow["Million km2"]),

    areaMi2: parseNumber(normalizedRow["Million mi2"]),

    worldPercent: parseNumber(normalizedRow["% of world"]),

    year: String(normalizedRow.Year || "").trim(),
  };
}

function formatMillionKm2(value, t) {
  if (value == null) return t("noData");

  const formattedValue = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 3,
  }).format(value);

  return t("millionKm2", { value: formattedValue });
}

function formatMillionMi2(value, t) {
  if (value == null) return t("noData");

  const formattedValue = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 3,
  }).format(value);

  return t("millionMi2", { value: formattedValue });
}

function formatPercent(value, t) {
  if (value == null) return t("noData");

  const formattedValue = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(value);

  return t("percent", { value: formattedValue });
}

export default function LargestEmpiresPage() {
  const t = useTranslations("LargestEmpires");

  const [empireData, setEmpireData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    fetch("/data/largest-empires.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Could not load largest-empires.json");
        }

        return res.json();
      })
      .then((data) => {
        const normalizedData = data
          .map(normalizeEmpireRow)
          .filter((empire) => empire.empire && empire.areaKm2 != null);

        setEmpireData(normalizedData);
      })
      .catch((error) => {
        console.error(error);
        setLoadError(t("loadErrorMessage"));
      })
      .finally(() => {
        setLoading(false);
      });
  }, [t]);

  const sortedData = useMemo(() => {
    return [...empireData].sort((a, b) => b.areaKm2 - a.areaKm2);
  }, [empireData]);

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="bg-emerald-950 px-6 pb-20 pt-32 text-white sm:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-300">
            {t("historyEyebrow")}
          </p>

          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            {t("heroTitle")}
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-emerald-50">
            {t("heroDescription")}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 sm:px-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold tracking-tight">
            {t("rankingTitle")}
          </h2>

          <p className="mt-3 max-w-3xl leading-7 text-slate-600">
            {t("rankingDescription")}
          </p>

          <div className="mt-4 space-y-2 text-sm text-slate-500">
            <p>
              <span className="font-semibold text-slate-700">
                {t("noteLabel")}
              </span>{" "}
              {t("noteText")}
            </p>

            <p>
              <span className="font-semibold text-slate-700">
                {t("dataSourceLabel")}
              </span>{" "}
              {t("dataSourceText")}
            </p>
          </div>
        </div>

        {loading && (
          <div className="border border-slate-200 bg-slate-50 px-5 py-6 text-slate-600">
            {t("loadingMessage")}
          </div>
        )}

        {loadError && (
          <div className="border border-red-200 bg-red-50 px-5 py-6 text-red-700">
            {loadError}
          </div>
        )}

        {!loading && !loadError && (
          <div className="overflow-x-auto border border-slate-200 shadow-sm">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead className="bg-emerald-950 text-white">
                <tr>
                  <th className="px-5 py-4 text-sm font-bold">
                    {t("rankColumn")}
                  </th>
                  <th className="px-5 py-4 text-sm font-bold">
                    {t("empireColumn")}
                  </th>
                  <th className="px-5 py-4 text-sm font-bold">
                    {t("areaKm2Column")}
                  </th>
                  <th className="px-5 py-4 text-sm font-bold">
                    {t("areaMi2Column")}
                  </th>
                  <th className="px-5 py-4 text-sm font-bold">
                    {t("worldShareColumn")}
                  </th>
                  <th className="px-5 py-4 text-sm font-bold">
                    {t("peakYearColumn")}
                  </th>
                </tr>
              </thead>

              <tbody>
                {sortedData.map((empire, index) => (
                  <tr
                    key={`${empire.empire}-${empire.year}`}
                    className="border-b border-slate-200 transition hover:bg-emerald-50"
                  >
                    <td className="px-5 py-4 font-semibold text-slate-700">
                      {index + 1}
                    </td>

                    <td className="px-5 py-4 font-bold text-slate-900">
                      {empire.empire}
                    </td>

                    <td className="px-5 py-4 text-slate-700">
                      {formatMillionKm2(empire.areaKm2, t)}
                    </td>

                    <td className="px-5 py-4 text-slate-700">
                      {formatMillionMi2(empire.areaMi2, t)}
                    </td>

                    <td className="px-5 py-4 text-slate-700">
                      {formatPercent(empire.worldPercent, t)}
                    </td>

                    <td className="px-5 py-4 font-semibold text-slate-700">
                      {empire.year || t("noData")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <SiteFooter />
    </main>
  );
}