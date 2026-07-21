import { useTranslations } from "next-intl";

export default function Geography() {
  const t = useTranslations("Geography");

  const geographyPages = [
    {
      title: t("Area"),
      description: t("Compare the total surface area of every country"),
      href: "/geography/area",
    },
    {
      title: t("Borders"),
      description: t(
        "Explore land border length and the number of countries each country borders",
      ),
      href: "/geography/borders",
    },
    {
      title: t("Coastline"),
      description: t("Compare coastline length across countries"),
      href: "/geography/coastline",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section
        className="relative bg-emerald-950 bg-cover bg-center px-8 pt-40 pb-28 text-white"
        style={{
          backgroundImage: "url('/images/geography-image.png')",
        }}
      >
        <div className="absolute inset-0 bg-emerald-950/75" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-300">
            {t("Country Info")}
          </p>

          <h1 className="mt-5 max-w-3xl text-5xl font-bold tracking-tight">
            {t("Geography by country")}
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-emerald-50">
            {t(
              "Explore area, borders, and coastlines for countries around the world",
            )}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-8 py-16">
        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
            {t("Geography Topics")}
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight">
            {t("Choose a statistic to explore")}
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {geographyPages.map((page) => (
            <a
              key={page.title}
              href={page.href}
              className="group block border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-emerald-400 hover:shadow-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                →
              </div>

              <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700">
                {page.title}
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                {page.description}
              </p>

              <p className="mt-5 text-sm font-bold text-emerald-700">
                {t("View page")} →
              </p>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
