export default function GeneralInfo() {
  const generalPages = [
    {
      title: "Capital",
      description: "Find the capital city of every country.",
      href: "/general/capital",
    },
    {
      title: "Population",
      description: "Compare the population of countries around the world.",
      href: "/general/population",
    },
    {
      title: "Languages",
      description: "Explore the official and widely spoken languages by country.",
      href: "/general/languages",
    },
    {
      title: "Currency",
      description: "See what currency each country uses.",
      href: "/general/currency",
    },
    {
      title: "Government",
      description: "Compare government types and political systems.",
      href: "/general/government",
    },
    {
      title: "Time Zones",
      description: "Explore the time zones used in each country.",
      href: "/general/time-zones",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section
        className="relative bg-emerald-950 bg-cover bg-center px-8 pt-40 pb-28 text-white"
        style={{
          backgroundImage: "url('/images/general-image.png')",
        }}
      >
        <div className="absolute inset-0 bg-emerald-950/75" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-300">
            Country Info
          </p>

          <h1 className="mt-5 max-w-3xl text-5xl font-bold tracking-tight">
            General country information.
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-emerald-50">
            Explore capitals, population, languages, currencies, governments,
            time zones, and other basic facts for countries around the world.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-8 py-16">
        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
            General Topics
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight">
            Choose a topic to explore.
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {generalPages.map((page) => (
            <a
              key={page.title}
              href={page.href}
              className="group block border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-emerald-400 hover:shadow-lg"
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
                View page →
              </p>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}