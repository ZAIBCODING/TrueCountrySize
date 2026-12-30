import { useTranslations, useLocale } from "next-intl";
import LocalizedLink from "@/components/LocalizedLink";

export default function SiteFooter() {
  const t = useTranslations("Footer");
  const locale = useLocale();
  const games = ({en:["Games","All geography games","Which Country Is Bigger?","Guess the Country"],fr:["Jeux","Tous les jeux de géographie","Quel pays est le plus grand ?","Devinez le pays"],de:["Spiele","Alle Geografie-Spiele","Welches Land ist größer?","Errate das Land"]})[locale] || ["Games","All geography games","Which Country Is Bigger?","Guess the Country"];
  const gameLinks = ["/games","/games/country-size","/games/country-shape"];

  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50 px-8 py-10">
      <div className="mx-auto grid max-w-5xl gap-8 text-center sm:grid-cols-3">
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
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">{games[0]}</h3>
          <div className="mt-4 space-y-3 text-sm">
            {gameLinks.map((href,i) => <LocalizedLink key={href} href={href} className="block text-slate-600 hover:text-emerald-700">{games[i+1]}</LocalizedLink>)}
          </div>
        </div>
      </div>
    </footer>
  );
}
