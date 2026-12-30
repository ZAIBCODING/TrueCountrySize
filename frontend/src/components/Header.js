"use client";

import LocalizedLink from "@/components/LocalizedLink";
import { useEffect, useRef, useState } from "react";
import { useTranslations, useLocale } from "next-intl";

export default function Header() {
  const t = useTranslations("Header");
  const locale = useLocale();
  const games = ({en:["Games","All geography games","Which Country Is Bigger?","Guess the Country"],fr:["Jeux","Tous les jeux de géographie","Quel pays est le plus grand ?","Devinez le pays"],de:["Spiele","Alle Geografie-Spiele","Welches Land ist größer?","Errate das Land"]})[locale] || ["Games","All geography games","Which Country Is Bigger?","Guess the Country"];
  const gameLinks = ["/games","/games/country-size","/games/country-shape"];

  const [headerVisible, setHeaderVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  const headerRef = useRef(null);

  function toggleMenu(menuName) {
    setOpenMenu((current) => (current === menuName ? null : menuName));
  }

  function closeMenus() {
    setOpenMenu(null);
    setMobileMenuOpen(false);
  }

  useEffect(() => {
    function handleClickOutside(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpenMenu(null);
        setMobileMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed left-0 top-0 z-50 w-full transition-transform duration-300 ease-out ${
          headerVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <nav className="border-b border-gray-200/80 bg-white/90 shadow-sm backdrop-blur-xl">
          <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-4 py-3 sm:px-8">
            <LocalizedLink
              href="/"
              onClick={closeMenus}
              className="text-lg font-bold text-gray-900 sm:text-xl"
            >
              <span className="sm:hidden">TrueCountry</span>
              <span className="hidden sm:inline">TrueCountrySize</span>
            </LocalizedLink>

            <div className="hidden items-center gap-4 text-sm lg:gap-7 md:flex lg:text-base">
              <HeaderDropdown
                label={t("Maps")}
                open={openMenu === "maps"}
                onToggle={() => toggleMenu("maps")}
              >
                <DropdownLink
                  href="/"
                  title={t("True Size Map")}
                  description={t("map1Description")}
                  onClick={closeMenus}
                />

                <DropdownLink
                  href="/historical"
                  title={t("Historical Map")}
                  description={t("map2Description")}
                  onClick={closeMenus}
                />
              </HeaderDropdown>

              <LocalizedLink
                href="/geography"
                onClick={closeMenus}
                className="font-semibold text-gray-800 transition hover:text-emerald-700"
              >
                {t("Geography")}
              </LocalizedLink>

              <HeaderDropdown
                label={t("Empire Info")}
                open={openMenu === "empires"}
                onToggle={() => toggleMenu("empires")}
              >
                <DropdownLink
                  href="/historical/largest-empires"
                  title={t("Largest Empires")}
                  description={t("largestempiresdesription")}
                  onClick={closeMenus}
                />
              </HeaderDropdown>

              <HeaderDropdown label={<GameLabel label={games[0]} />} open={openMenu === "games"} onToggle={() => toggleMenu("games")}>
                {gameLinks.map((href,i) => <DropdownLink key={href} href={href} title={games[i+1]} onClick={closeMenus}/>)}
              </HeaderDropdown>

              <LocalizedLink
                href="/about"
                onClick={closeMenus}
                className="font-semibold text-gray-800 transition hover:text-emerald-700"
              >
                {t("About")}
              </LocalizedLink>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen((current) => !current);
                  setOpenMenu(null);
                }}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 text-xl text-gray-700 hover:bg-gray-100 md:hidden"
                aria-label="Toggle navigation"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? "×" : "☰"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setHeaderVisible(false);
                  setOpenMenu(null);
                  setMobileMenuOpen(false);
                }}
                className="hidden rounded-md border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 sm:block"
              >
                ↑
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="border-t border-gray-200 max-h-[calc(100dvh-64px)] overflow-y-auto bg-white px-4 py-4 shadow-lg md:hidden">
              <MobileSection title={t("Maps")}>
                <MobileLink
                  href="/"
                  label={t("True Size Map")}
                  onClick={closeMenus}
                />

                <MobileLink
                  href="/historical"
                  label={t("Historical Map")}
                  onClick={closeMenus}
                />
              </MobileSection>

              <MobileSection title={t("Geography")}>
                <MobileLink
                  href="/geography"
                  label={t("Geography")}
                  onClick={closeMenus}
                />
              </MobileSection>

              <MobileSection title={t("Empire Info")}>
                <MobileLink
                  href="/historical/largest-empires"
                  label={t("Largest Empires")}
                  onClick={closeMenus}
                />
              </MobileSection>

              <MobileSection title={<GameLabel label={games[0]} />}>
                {gameLinks.map((href,i) => <MobileLink key={href} href={href} label={games[i+1]} onClick={closeMenus}/>)}
              </MobileSection>

              <LocalizedLink
                href="/about"
                onClick={closeMenus}
                className="block border-t border-gray-200 py-3 font-semibold text-gray-800 hover:text-emerald-700"
              >
                {t("About")}
              </LocalizedLink>
            </div>
          )}
        </nav>
      </header>

      {!headerVisible && (
        <button
          type="button"
          onClick={() => setHeaderVisible(true)}
          className="fixed right-8 top-2 z-50 rounded-full border border-gray-300 bg-white/95 px-3 py-1.5 text-sm shadow-md hover:bg-gray-100"
        >
          ↓
        </button>
      )}
    </>
  );
}

function HeaderDropdown({ label, open, onToggle, children }) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        className="whitespace-nowrap font-semibold text-gray-800 transition hover:text-emerald-700"
        aria-expanded={open}
      >
        {label}
        <span className="ml-1 text-xs">{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <div className="absolute left-1/2 mt-4 w-80 -translate-x-1/2 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">
          {children}
        </div>
      )}
    </div>
  );
}

function DropdownLink({ href, title, description, onClick }) {
  return (
    <LocalizedLink
      href={href}
      onClick={onClick}
      className="block border-b border-gray-100 px-5 py-4 last:border-b-0 hover:bg-emerald-50"
    >
      <h3 className="font-semibold text-gray-900">{title}</h3>

      {description && <p className="mt-1 text-sm leading-5 text-gray-500">{description}</p>}
    </LocalizedLink>
  );
}

function MobileSection({ title, children }) {
  return (
    <div className="mb-4">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
        {title}
      </p>

      <div className="overflow-hidden rounded-xl border border-gray-200">
        {children}
      </div>
    </div>
  );
}

function MobileLink({ href, label, onClick }) {
  return (
    <LocalizedLink
      href={href}
      onClick={onClick}
      className="block border-b border-gray-100 px-4 py-3 font-semibold text-gray-800 last:border-b-0 hover:bg-emerald-50"
    >
      {label}
    </LocalizedLink>
  );
}

function GameLabel({ label }) {
  return (
    <span className="inline-flex items-center gap-1.5 align-middle">
      <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
        <path d="M6.2 6h11.6a4 4 0 0 1 3.9 3.2l1.1 5.6a3 3 0 0 1-5.1 2.7L14.5 14h-5l-3.2 3.5a3 3 0 0 1-5.1-2.7l1.1-5.6A4 4 0 0 1 6.2 6Z" />
        <path d="M7.5 9v5M5 11.5h5M16 10h.01M19 13h.01" />
      </svg>
      {label}
    </span>
  );
}
