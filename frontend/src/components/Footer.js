import { useTranslations } from "next-intl";
import LocalizedLink from "@/components/LocalizedLink";

export default function SiteFooter() {
  const t = useTranslations("Footer");

  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50 px-8 py-10">
      <div className="mx-auto grid max-w-3xl gap-8 text-center sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
            {t("Historical")}
          </h3>

          <div className="mt-4 space-y-3 text-sm">
            <LocalizedLink
              href="/historical/largest-empires"
              className="block text-slate-600 hover:text-emerald-700"
            >
              {t("Largest Empires")}
            </LocalizedLink>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
            {t("Geography")}
          </h3>

          <div className="mt-4 space-y-3 text-sm">
            <LocalizedLink
              href="/geography/area"
              className="block text-slate-600 hover:text-emerald-700"
            >
              {t("Area")}
            </LocalizedLink>

            <LocalizedLink
              href="/geography/borders"
              className="block text-slate-600 hover:text-emerald-700"
            >
              {t("Borders")}
            </LocalizedLink>

            <LocalizedLink
              href="/geography/coastline"
              className="block text-slate-600 hover:text-emerald-700"
            >
              {t("Coastline")}
            </LocalizedLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
