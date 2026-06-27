import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "True Country Size",
  description: "Compare the real size of countries and regions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <header>
          <nav className="sticky top-0 z-50 flex items-center justify-center gap-10 border-b border-gray-200 bg-white/90 px-8 py-4 backdrop-blur-md shadow-sm">
            <a
              href="/"
              className="absolute left-6 text-xl font-bold tracking-tight text-gray-900"
            >
              🌍TrueCountrySize
            </a>
            <a
              href="/"
              className="rounded-md px-3 py-2 font-semibold text-gray-800 transition-colors hover:bg-gray-100 hover:text-green-600"
            >
              Map
            </a>

            <div className="relative group">
              <button className="rounded-md px-3 py-2 font-semibold text-gray-800 transition-colors hover:bg-gray-100 hover:text-green-600">
                Country Info ▼
              </button>

              <div className="absolute left-1/2 hidden w-72 -translate-x-1/2 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl group-hover:block">
                <div className="transition-colors hover:bg-gray-50">
                  <a href="/" className="block px-5 py-4">
                    <h3 className="font-semibold text-gray-900 hover:text-green-600">
                      Economy
                      <p className="mt-1 text-sm text-gray-500">
                        GDP, GDP per capita, etc.
                      </p>
                    </h3>
                  </a>
                </div>

                <div className="border-t border-gray-100 transition-colors hover:bg-gray-50">
                  <a href="/" className="block px-5 py-4">
                    <h3 className="font-semibold text-gray-900 hover:text-green-600">
                      Geography
                      <p className="mt-1 text-sm text-gray-500">
                        Area, Coastline, etc.
                      </p>
                    </h3>
                  </a>
                </div>

                <div className="border-t border-gray-100 transition-colors hover:bg-gray-50">
                  <a href="/" className="block px-5 py-4">
                    <h3 className="font-semibold text-gray-900 hover:text-green-600">
                      General Info
                      <p className="mt-1 text-sm text-gray-500">
                        Capital City, Population, etc.
                      </p>
                    </h3>
                  </a>
                </div>
              </div>
            </div>

            <a
              href="/"
              className="rounded-md px-3 py-2 font-semibold text-gray-800 transition-colors hover:bg-gray-100 hover:text-green-600"
            >
              About
            </a>
          </nav>
        </header>

        {children}
      </body>
    </html>
  );
}
