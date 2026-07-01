"use client";

import { useState } from "react";

export default function Header() {
  const [headerVisible, setHeaderVisible] = useState(true);

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-50 w-full transition-transform duration-300 ease-out ${
          headerVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <nav className="flex items-center justify-between border-b border-gray-200/80 bg-white/85 px-8 py-3 shadow-sm backdrop-blur-xl">
          <a href="/" className="text-xl font-bold text-gray-900">
            TrueCountrySize
          </a>
          <div className="flex items-center gap-8">
            <a
              href="/"
              className="font-semibold text-gray-800 hover:text-green-600"
              target="_blank"
              rel="noopener noreferrer"
            >
              Map
            </a>

            <div className="relative group">
              <button className="font-semibold text-gray-800 hover:text-green-600">
                Country Info ▼
              </button>

              <div className="absolute left-1/2 hidden w-72 -translate-x-1/2 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl group-hover:block">
                <a
                  href="/economy"
                  className="block px-5 py-4 hover:bg-gray-50"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <h3 className="font-semibold text-gray-900 hover:text-green-600">
                    Economy
                    <p className="text-sm text-gray-500">
                      GDP, GDP per capita, etc.
                    </p>
                  </h3>
                </a>

                <a
                  href="/geography"
                  className="block border-t border-gray-100 px-5 py-4 hover:bg-gray-50"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <h3 className="font-semibold text-gray-900 hover:text-green-600">
                    Geography
                    <p className="text-sm text-gray-500">
                      Area, coastline, etc.
                    </p>
                  </h3>
                </a>

                <a
                  href="/general"
                  className="block border-t border-gray-100 px-5 py-4 hover:bg-gray-50"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <h3 className="font-semibold text-gray-900 hover:text-green-600">
                    General Info
                    <p className="text-sm text-gray-500">
                      Capital, population, etc.
                    </p>
                  </h3>
                </a>
              </div>
            </div>

            <a
              href="/about"
              className="font-semibold text-gray-800 hover:text-green-600"
              target="_blank"
              rel="noopener noreferrer"
            >
              About
            </a>
          </div>
          <button
            onClick={() => setHeaderVisible(false)}
            className="rounded-md border border-gray-300 px-3 py-1 text-sm text-gray-700 hover:bg-gray-100"
          >
            Hide ↑
          </button>
        </nav>
      </header>

      {!headerVisible && (
        <button
          onClick={() => setHeaderVisible(true)}
          className="fixed top-2 right-12 z-50 rounded-full border border-gray-300 bg-white/90 px-3 py-1 text-sm shadow-md hover:bg-gray-100"
        >
          ↓
        </button>
      )}
    </>
  );
}
