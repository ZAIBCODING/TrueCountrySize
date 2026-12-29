import SiteFooter from "@/components/Footer";
import { useTranslations } from "next-intl";
import LocalizedLink from "@/components/LocalizedLink";
import Image from "next/image";

export default function About() {
  const t = useTranslations("About");

  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Hero */}
      <section className="relative min-h-[720px] overflow-hidden pt-24 text-white">
        <div
          className="absolute inset-0 bg-contain bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/hero-image.png')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-950/55 to-slate-900/20" />
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative z-10 mx-auto max-w-6xl px-8 py-25">
          <p className="text-sm font-bold uppercase tracking-[0.35em] text-emerald-300">
            {t("eyebrow")}
          </p>

          <div className="mt-5 h-1 w-16 bg-emerald-300" />

          <h1 className="mt-10 max-w-3xl font-serif text-7xl leading-[0.95] tracking-tight drop-shadow-lg">
            {t("heroTitleLineOne")}
            <br />
            {t("heroTitleLineTwo")}
          </h1>

          <p className="mt-8 max-w-2xl text-xl leading-9 text-white drop-shadow-md">
            {t("heroDescription")}
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto grid max-w-6xl gap-14 px-8 py-20 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-emerald-700">
            {t("missionEyebrow")}
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">
            {t("missionTitle")}
          </h2>
          <p className="mt-6 leading-7 text-slate-600">
            {t("missionDescription")}
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          {[
            ["🗺️", t("interactiveMapsTitle"), t("interactiveMapsDescription")],
            ["🌐", t("truePerspectiveTitle"), t("truePerspectiveDescription")],
            ["📍", t("regionsIncludedTitle"), t("regionsIncludedDescription")],
            ["🏛️", t("historicalMapsTitle"), t("historicalMapsDescription")],
          ].map(([icon, title, text]) => (
            <div key={title}>
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-xl">
                {icon}
              </div>
              <h3 className="font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mercator */}
      <section className="bg-emerald-50/70">
        <div className="mx-auto grid max-w-6xl gap-14 px-8 py-20 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-emerald-700">
              {t("mapsEyebrow")}
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight">
              {t("mercatorTitle")}
            </h2>
            <p className="mt-6 leading-7 text-slate-700">
              {t("mercatorParagraphOne")}
            </p>
            <p className="mt-4 leading-7 text-slate-700">
              {t("mercatorParagraphTwo")}
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm">
            <Image
              src="/images/Worlds_animate.gif"
              alt={t("mercatorImageAlt")}
              width={600}
              height={400}
              unoptimized
              className="mx-auto h-auto max-h-72 w-auto max-w-[85%] object-contain"
            />
            <div className="border-t border-emerald-100 bg-white px-4 py-3 text-left">
              <p className="text-xs leading-5 text-slate-500">
                {t("mercatorAttribution")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Geography and History */}
      <section className="mx-auto grid max-w-6xl gap-14 px-8 py-20 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-emerald-700">
            {t("moreThanSizeEyebrow")}
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight">
            {t("explorationTitle")}
          </h2>

          <p className="mt-6 leading-7 text-slate-600">
            {t("explorationDescription")}
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {[
            [
              "🗺️",
              t("geographyTitle"),
              t("geographyDescription"),
              "/geography",
            ],
            [
              "🏛️",
              t("historicalMapsTitle"),
              t("historicalMapsDescription"),
              "/historical",
            ],
            [
              "👑",
              t("largestEmpiresTitle"),
              t("largestEmpiresDescription"),
              "/historical/largest-empires",
            ],
          ].map(([icon, title, text, href]) => (
            <LocalizedLink
              key={href}
              href={href}
              className="rounded-xl p-3 transition hover:bg-emerald-50"
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-xl">
                {icon}
              </div>

              <h3 className="font-bold text-slate-900">
                {title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {text}
              </p>
            </LocalizedLink>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-emerald-800 px-8 py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-bold">{t("ctaTitle")}</h2>
            <p className="mt-2 text-emerald-100">{t("ctaDescription")}</p>
          </div>

          <LocalizedLink
            href="/"
            className="rounded-lg bg-white px-5 py-3 font-bold text-emerald-900 transition hover:bg-emerald-50"
          >
            {t("ctaButton")}
          </LocalizedLink>
        </div>
      </section>

      <SiteFooter></SiteFooter>
    </main>
  );
}
