export default function About() {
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
            About TrueCountrySize
          </p>

          <div className="mt-5 h-1 w-16 bg-emerald-300" />

          <h1 className="mt-10 max-w-3xl font-serif text-7xl leading-[0.95] tracking-tight drop-shadow-lg">
            See the world
            <br />
            as it really is.
          </h1>

          <p className="mt-8 max-w-2xl text-xl leading-9 text-white drop-shadow-md">
            TrueCountrySize helps you compare the real size of countries,
            states, provinces, and regions by letting you move them across the
            map.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto grid max-w-6xl gap-14 px-8 py-20 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-emerald-700">
            Our Mission
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">
            Make geography easier to understand.
          </h2>
          <p className="mt-6 leading-7 text-slate-600">
            Many world maps distort size, especially near the poles. This site
            turns that distortion into something you can see, drag, and compare.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          {[
            [
              "🗺️",
              "Interactive Maps",
              "Drag countries and regions around the world.",
            ],
            [
              "🌐",
              "True Perspective",
              "Understand how map projections distort size.",
            ],
            [
              "📍",
              "Regions Included",
              "Compare countries, states, provinces, and major regions.",
            ],
            [
              "📊",
              "Country Data",
              "Explore economy, geography, population, and general info.",
            ],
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
              How Maps Work
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight">
              Why Mercator distorts size.
            </h2>
            <p className="mt-6 leading-7 text-slate-700">
              Most online maps use the Mercator projection. It preserves local
              shapes and angles, which made it useful for navigation, but it
              stretches land more and more as you move away from the equator.
            </p>
            <p className="mt-4 leading-7 text-slate-700">
              Near the poles, this stretching becomes extreme. That is why
              Greenland can appear close in size to Africa on many maps, even
              though Africa is much larger in real land area.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm">
            <img
              src="/images/Worlds_animate.gif"
              alt="Animation showing how the Mercator projection distorts the relative size of countries"
              className="mx-auto max-h-72 max-w-[85%] object-contain"
            />
            <div className="border-t border-emerald-100 bg-white px-4 py-3 text-left">
              <p className="text-xs leading-5 text-slate-500">
                Mercator projection animation by Jakub Nowosad, via Wikimedia
                Commons. Licensed under CC BY-SA 4.0.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Country Info */}
      <section className="mx-auto grid max-w-6xl gap-14 px-8 py-20 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-emerald-700">
            More Than Size
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight">
            Country information in one place.
          </h2>
          <p className="mt-6 leading-7 text-slate-600">
            TrueCountrySize is also built as a country information hub, with
            useful data about economies, geography, governments, population, and
            more.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {[
            [
              "📈",
              "Economy",
              "GDP, GDP per capita, trade, industries, and currency.",
            ],
            [
              "⛰️",
              "Geography",
              "Area, borders, coastline, terrain, climate, and density.",
            ],
            [
              "🏛️",
              "General Info",
              "Capital, population, government, languages, and major facts.",
            ],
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

      {/* Final CTA */}
      <section className="bg-emerald-800 px-8 py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-bold">Explore the world clearly.</h2>
            <p className="mt-2 text-emerald-100">
              Start comparing countries, regions, and real-world size.
            </p>
          </div>

          <a
            href="/"
            className="rounded-lg bg-white px-5 py-3 font-bold text-emerald-900 transition hover:bg-emerald-50"
          >
            Go to Map →
          </a>
        </div>
      </section>
    </main>
  );
}
