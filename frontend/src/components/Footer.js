import { useTranslations } from "next-intl";

export default function SiteFooter() {
  const t = useTranslations("Footer");

  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50 px-8 py-10">
      <div className="mx-auto grid max-w-6xl gap-8 text-center sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
            {t("Countries")}
          </h3>

          <div className="mt-4 space-y-3 text-sm">
            <a
              href="/country"
              className="block text-slate-600 hover:text-emerald-700"
            >
              {t("All Countries")}
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
            {t("Historical")}
          </h3>

          <div className="mt-4 space-y-3 text-sm">
            <a
              href="/historical/largest-empires"
              className="block text-slate-600 hover:text-emerald-700"
            >
              {t("Largest Empires")}
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
            {t("Economy")}
          </h3>

          <div className="mt-4 space-y-3 text-sm">
            <a
              href="/economy/gdp"
              className="block text-slate-600 hover:text-emerald-700"
            >
              {t("GDP")}
            </a>
            <a
              href="/economy/gdp-per-capita"
              className="block text-slate-600 hover:text-emerald-700"
            >
              {t("GDP per Capita")}
            </a>
            <a
              href="/economy/imports"
              className="block text-slate-600 hover:text-emerald-700"
            >
              {t("Imports")}
            </a>
            <a
              href="/economy/exports"
              className="block text-slate-600 hover:text-emerald-700"
            >
              {t("Exports")}
            </a>
            <a
              href="/economy/inflation"
              className="block text-slate-600 hover:text-emerald-700"
            >
              {t("Inflation")}
            </a>
            <a
              href="/economy/unemployment"
              className="block text-slate-600 hover:text-emerald-700"
            >
              {t("Unemployment")}
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
            {t("Geography")}
          </h3>

          <div className="mt-4 space-y-3 text-sm">
            <a
              href="/geography/area"
              className="block text-slate-600 hover:text-emerald-700"
            >
              {t("Area")}
            </a>
            <a
              href="/geography/borders"
              className="block text-slate-600 hover:text-emerald-700"
            >
              {t("Borders")}
            </a>
            <a
              href="/geography/coastline"
              className="block text-slate-600 hover:text-emerald-700"
            >
              {t("Coastline")}
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
            {t("General")}
          </h3>

          <div className="mt-4 space-y-3 text-sm">
            <a
              href="/general/capital"
              className="block text-slate-600 hover:text-emerald-700"
            >
              {t("Capital")}
            </a>
            <a
              href="/general/population"
              className="block text-slate-600 hover:text-emerald-700"
            >
              {t("Population")}
            </a>
            <a
              href="/general/density"
              className="block text-slate-600 hover:text-emerald-700"
            >
              {t("Population Density")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
