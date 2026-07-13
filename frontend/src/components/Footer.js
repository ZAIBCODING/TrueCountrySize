export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50 px-8 py-10">
      <div className="mx-auto grid max-w-6xl gap-8 text-center sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
            Countries
          </h3>

          <div className="mt-4 space-y-3 text-sm">
            <a
              href="/country"
              className="block text-slate-600 hover:text-emerald-700"
            >
              All Countries
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
            Historical
          </h3>

          <div className="mt-4 space-y-3 text-sm">
            <a
              href="/historical/largest-empires"
              className="block text-slate-600 hover:text-emerald-700"
            >
              Largest Empires
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
            Economy
          </h3>

          <div className="mt-4 space-y-3 text-sm">
            <a
              href="/economy/gdp"
              className="block text-slate-600 hover:text-emerald-700"
            >
              GDP
            </a>
            <a
              href="/economy/gdp-per-capita"
              className="block text-slate-600 hover:text-emerald-700"
            >
              GDP per Capita
            </a>
            <a
              href="/economy/imports"
              className="block text-slate-600 hover:text-emerald-700"
            >
              Imports
            </a>
            <a
              href="/economy/exports"
              className="block text-slate-600 hover:text-emerald-700"
            >
              Exports
            </a>
            <a
              href="/economy/inflation"
              className="block text-slate-600 hover:text-emerald-700"
            >
              Inflation
            </a>
            <a
              href="/economy/unemployment"
              className="block text-slate-600 hover:text-emerald-700"
            >
              Unemployment
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
            Geography
          </h3>

          <div className="mt-4 space-y-3 text-sm">
            <a
              href="/geography/area"
              className="block text-slate-600 hover:text-emerald-700"
            >
              Area
            </a>
            <a
              href="/geography/borders"
              className="block text-slate-600 hover:text-emerald-700"
            >
              Borders
            </a>
            <a
              href="/geography/coastline"
              className="block text-slate-600 hover:text-emerald-700"
            >
              Coastline
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
            General
          </h3>

          <div className="mt-4 space-y-3 text-sm">
            <a
              href="/general/capital"
              className="block text-slate-600 hover:text-emerald-700"
            >
              Capital
            </a>
            <a
              href="/general/population"
              className="block text-slate-600 hover:text-emerald-700"
            >
              Population
            </a>
            <a
              href="/general/density"
              className="block text-slate-600 hover:text-emerald-700"
            >
              Population Density
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
