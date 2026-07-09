"use client";

import { useState } from "react";

export default function Header() {
  const [headerVisible, setHeaderVisible] = useState(true);
  const [infoOpen, setInfoOpen] = useState(false);

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-50 w-full transition-transform duration-300 ease-out ${
          headerVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <nav className="flex items-center justify-between border-b border-gray-200/80 bg-white/85 px-4 py-3 shadow-sm backdrop-blur-xl sm:px-8">
          <a href="/" className="text-lg font-bold text-gray-900 sm:text-xl">
            TrueCountrySize
          </a>

          <div className="flex items-center gap-4 text-sm sm:gap-8 sm:text-base">
            <a
              href="/"
              className="font-semibold text-gray-800 hover:text-green-600"
            >
              Map
            </a>

            <div className="relative">
              <button
                onClick={() => setInfoOpen((current) => !current)}
                className="font-semibold text-gray-800 hover:text-green-600"
              >
                Country Info ▼
              </button>

              {infoOpen && (
                <div className="absolute right-0 mt-3 w-64 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl sm:left-1/2 sm:right-auto sm:w-72 sm:-translate-x-1/2">
                  <a
                    href="/country"
                    className="block px-5 py-4 hover:bg-gray-50"
                  >
                    <h3 className="font-semibold text-gray-900">
                      All Countries
                    </h3>
                    <p className="text-sm text-gray-500">
                      Search and browse country profiles.
                    </p>
                  </a>
                  <a
                    href="/economy"
                    className="block border-t border-gray-100 px-5 py-4 hover:bg-gray-50"
                  >
                    <h3 className="font-semibold text-gray-900">Economy</h3>
                    <p className="text-sm text-gray-500">
                      GDP, GDP per capita, etc.
                    </p>
                  </a>

                  <a
                    href="/geography"
                    className="block border-t border-gray-100 px-5 py-4 hover:bg-gray-50"
                  >
                    <h3 className="font-semibold text-gray-900">Geography</h3>
                    <p className="text-sm text-gray-500">
                      Area, coastline, etc.
                    </p>
                  </a>

                  <a
                    href="/general"
                    className="block border-t border-gray-100 px-5 py-4 hover:bg-gray-50"
                  >
                    <h3 className="font-semibold text-gray-900">
                      General Info
                    </h3>
                    <p className="text-sm text-gray-500">
                      Capital, population, etc.
                    </p>
                  </a>
                </div>
              )}
            </div>

            <a
              href="/about"
              className="font-semibold text-gray-800 hover:text-green-600"
            >
              About
            </a>
          </div>

          <button
            onClick={() => setHeaderVisible(false)}
            className="hidden rounded-md border border-gray-300 px-3 py-1 text-sm text-gray-700 hover:bg-gray-100 sm:block"
          >
            Hide ↑
          </button>
        </nav>
      </header>

      {!headerVisible && (
        <button
          onClick={() => setHeaderVisible(true)}
          className="fixed right-12 top-2 z-50 rounded-full border border-gray-300 bg-white/90 px-3 py-1 text-sm shadow-md hover:bg-gray-100"
        >
          ↓
        </button>
      )}
    </>
  );
}
