"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import Fuse from "fuse.js";
import * as turf from "@turf/turf";
import { useTranslations } from "next-intl";

const countryColors = [
  "#ef4444",
  "#dc2626",
  "#991b1b", // red
  "#f97316",
  "#ea580c",
  "#9a3412", // orange
  "#eab308",
  "#ca8a04",
  "#854d0e", // yellow
  "#22c55e",
  "#16a34a",
  "#166534", // green
  "#14b8a6",
  "#0d9488",
  "#115e59", // teal
  "#06b6d4",
  "#0891b2",
  "#155e75", // cyan
  "#3b82f6",
  "#2563eb",
  "#1e40af", // blue
  "#6366f1",
  "#4f46e5",
  "#3730a3", // indigo
  "#8b5cf6",
  "#7c3aed",
  "#5b21b6", // purple
  "#ec4899",
  "#db2777",
  "#9d174d", // pink
  "#64748b",
  "#475569",
  "#334155", // gray
  "#000000",
  "#ffffff",
  "#78350f", // black, white, brown
];

const searchPlaces = (query, places, setResults) => {
  const fuse = new Fuse(places, {
    keys: ["name", "country", "type", "aliases"],
    threshold: 0.35,
    includeScore: true,
  });

  console.log(query);
  const results =
    query.trim() === ""
      ? []
      : fuse
          .search(query)
          .slice(0, 10)
          .map((result) => result.item);

  console.log(results);

  setResults(results);
};

export default function Home() {
  const t = useTranslations("MainPage");

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const searchBoxRef = useRef(null);

  const mapContainer = useRef(null);
  const mapRef = useRef(null);
  const [mapReady, setMapReady] = useState(false);
  const startingCountriesAdded = useRef(false);
  const [countriesGeoJson, setCountriesGeoJson] = useState(null);
  const [regionsGeoJson, setRegionsGeoJson] = useState(null);

  const [places, setPlaces] = useState([]);

  const [selectedCountries, setSelectedCountries] = useState([]);
  const [selectedRegions, setSelectedRegions] = useState([]);

  const draggedCountryRef = useRef(null);

  const [showMapInfo, setShowMapInfo] = useState(false);

  const [colorMenu, setColorMenu] = useState({
    open: false,
    countryId: null,
    layerId: null,
  });

  const [showDragHint, setShowDragHint] = useState(true);
  const [fadeDragHint, setFadeDragHint] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setFadeDragHint(true);
    }, 2500);

    const hideTimer = setTimeout(() => {
      setShowDragHint(false);
    }, 3200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    if (!mapContainer.current) return;

    const map = new maplibregl.Map({
      container: mapContainer.current,
      style: "https://tiles.openfreemap.org/styles/liberty",
      center: [0, 20],
      zoom: 2,
      attributionControl: false,
    });

    map.addControl(
      new maplibregl.AttributionControl({
        compact: true,
      }),
      "bottom-left",
    );

    mapRef.current = map;

    map.once("load", () => {
      setMapReady(true);
    });

    Promise.all([
      fetch("/data/countries.geojson").then((res) => res.json()),
      fetch("/data/region-index.json").then((res) => res.json()),
    ]).then(([countriesData, regionIndex]) => {
      setCountriesGeoJson(countriesData);

      const countryPlaces = countriesData.features.map((feature) => ({
        id: feature.properties.adm0_a3,
        name: feature.properties.admin,
        type: "Country",
        country: feature.properties.admin,
        aliases: [],
      }));

      setPlaces([...countryPlaces, ...regionIndex]);
    });

    const moveDraggedCountry = (e) => {
      if (!draggedCountryRef.current) return;

      const originalFeature = draggedCountryRef.current.originalFeature;

      const newCenter = {
        lng: e.lngLat.lng - draggedCountryRef.current.clickOffsetLng,
        lat: e.lngLat.lat - draggedCountryRef.current.clickOffsetLat,
      };

      const center = turf.center(originalFeature).geometry.coordinates;
      const centerLng = center[0];
      const centerLat = center[1];

      const kmPerDegree = 111;

      const moveCoords = (coords) => {
        if (typeof coords[0] === "number") {
          const lng = coords[0];
          const lat = coords[1];

          const latOffsetKm = (lat - centerLat) * kmPerDegree;
          const lngOffsetKm =
            (lng - centerLng) *
            kmPerDegree *
            Math.cos((centerLat * Math.PI) / 180);

          const newLat = newCenter.lat + latOffsetKm / kmPerDegree;
          const newLng =
            newCenter.lng +
            lngOffsetKm /
              (kmPerDegree * Math.cos((newCenter.lat * Math.PI) / 180));

          return [newLng, newLat];
        }

        return coords.map(moveCoords);
      };

      const movedFeature = JSON.parse(JSON.stringify(originalFeature));

      movedFeature.geometry.coordinates = moveCoords(
        movedFeature.geometry.coordinates,
      );

      draggedCountryRef.current.latestFeature = movedFeature;

      map.getSource(draggedCountryRef.current.sourceId).setData(movedFeature);
    };

    const stopDraggingCountry = () => {
      if (!draggedCountryRef.current) return;

      map.dragPan.enable();
      map.touchZoomRotate.enable();

      if (draggedCountryRef.current.latestFeature) {
        draggedCountryRef.current.updateDisplayFeature(
          draggedCountryRef.current.latestFeature,
        );
      }

      draggedCountryRef.current = null;
      console.log("stopped");
    };

    map.on("mousemove", moveDraggedCountry);
    map.on("touchmove", moveDraggedCountry);

    map.on("mouseup", stopDraggingCountry);
    map.on("touchend", stopDraggingCountry);

    return () => {
      startingCountriesAdded.current = false;
      setMapReady(false);
      map.remove();
      mapRef.current = null;
    };
  }, []);

  function moveFeatureToCenter(originalFeature, newCenter) {
    const center = turf.center(originalFeature).geometry.coordinates;
    const centerLng = center[0];
    const centerLat = center[1];

    const kmPerDegree = 111;

    const moveCoords = (coords) => {
      if (typeof coords[0] === "number") {
        const lng = coords[0];
        const lat = coords[1];

        const latOffsetKm = (lat - centerLat) * kmPerDegree;
        const lngOffsetKm =
          (lng - centerLng) *
          kmPerDegree *
          Math.cos((centerLat * Math.PI) / 180);

        const newLat = newCenter.lat + latOffsetKm / kmPerDegree;
        const newLng =
          newCenter.lng +
          lngOffsetKm /
            (kmPerDegree * Math.cos((newCenter.lat * Math.PI) / 180));

        return [newLng, newLat];
      }

      return coords.map(moveCoords);
    };

    const movedFeature = JSON.parse(JSON.stringify(originalFeature));
    movedFeature.geometry.coordinates = moveCoords(
      movedFeature.geometry.coordinates,
    );

    return movedFeature;
  }

  const DisplayCountry = useCallback(async (country, options = {}) => {
    const map = mapRef.current;

    if (!map || !mapReady || !countriesGeoJson) return;

    let countryFeature;

    if (country.type === "Country") {
      countryFeature = countriesGeoJson.features.find(
        (feature) => feature.properties.adm0_a3 === country.id,
      );
    } else {
      const res = await fetch(country.file);
      countryFeature = await res.json();
    }

    if (!countryFeature) {
      console.log("Not found:", country.name);
      return;
    }

    let displayFeature = JSON.parse(JSON.stringify(countryFeature));

    if (options.center) {
      displayFeature = moveFeatureToCenter(displayFeature, options.center);
    }

    const copyId = `${country.id}-${Date.now()}`;
    const sourceId = `country-source-${copyId}`;
    const layerId = `country-fill-${copyId}`;

    map.addSource(sourceId, {
      type: "geojson",
      data: displayFeature,
    });

    map.addLayer({
      id: layerId,
      type: "fill",
      source: sourceId,
      paint: {
        "fill-color": options.color || "#0066ff",
        "fill-opacity": 0.4,
      },
    });

    map.addLayer({
      id: `${layerId}-outline`,
      type: "line",
      source: sourceId,
      paint: {
        "line-color": "#1e293b",
        "line-width": 1.5,
        "line-opacity": 0.8,
      },
    });

    setSelectedCountries((prev) => [
      ...prev,
      {
        ...country,
        copyId,
        sourceId,
        layerId,
      },
    ]);

    map.on("click", layerId, () => {
      console.log("Clicked", country.name);
    });

    map.on("dblclick", layerId, (e) => {
      e.preventDefault();
      setColorMenu({
        open: true,
        countryId: country.id,
        layerId,
      });
    });

    map.on("contextmenu", layerId, (e) => {
      console.log("adslkjfldsakfjlkdsajfkdajflkj");
      e.preventDefault();

      if (map.getLayer(`${layerId}-outline`))
        map.removeLayer(`${layerId}-outline`);
      if (map.getLayer(layerId)) map.removeLayer(layerId);
      if (map.getSource(sourceId)) map.removeSource(sourceId);

      setSelectedCountries((prev) =>
        prev.filter((selected) => selected.copyId !== copyId),
      );

      console.log("Right clicked", country.name);
    });

    map.on("mousedown", layerId, (e) => {
      if (e.originalEvent.button !== 0) return;
      e.preventDefault();

      const currentFeature = JSON.parse(JSON.stringify(displayFeature));

      const center = turf.center(currentFeature).geometry.coordinates;
      const centerLng = center[0];
      const centerLat = center[1];

      const clickOffsetLng = e.lngLat.lng - centerLng;
      const clickOffsetLat = e.lngLat.lat - centerLat;

      draggedCountryRef.current = {
        countryId: country.id,
        copyId,
        layerId,
        sourceId,
        originalFeature: currentFeature,
        latestFeature: null,
        clickOffsetLng,
        clickOffsetLat,
        updateDisplayFeature: (newFeature) => {
          displayFeature = newFeature;
        },
      };

      map.dragPan.disable();
      console.log("started dragging", country.name);
    });

    map.on("touchstart", layerId, (e) => {
      e.preventDefault();

      const currentFeature = JSON.parse(JSON.stringify(displayFeature));

      const center = turf.center(currentFeature).geometry.coordinates;
      const centerLng = center[0];
      const centerLat = center[1];

      const clickOffsetLng = e.lngLat.lng - centerLng;
      const clickOffsetLat = e.lngLat.lat - centerLat;

      draggedCountryRef.current = {
        countryId: country.id,
        copyId,
        layerId,
        sourceId,
        originalFeature: currentFeature,
        latestFeature: null,
        clickOffsetLng,
        clickOffsetLat,
        updateDisplayFeature: (newFeature) => {
          displayFeature = newFeature;
        },
      };

      map.dragPan.disable();
      map.touchZoomRotate.disable();

      console.log("started dragging", country.name);
    });

    setResults([]);

    const bbox = turf.bbox(countryFeature);

    if (options.fitToCountry !== false) {
      const bbox = turf.bbox(countryFeature);

      map.fitBounds(
        [
          [bbox[0], bbox[1]],
          [bbox[2], bbox[3]],
        ],
        {
          padding: 80,
          duration: 1000,
          maxZoom: 4,
        },
      );
    }
  }, [mapReady, countriesGeoJson]);

  useEffect(() => {
    if (
      !mapReady ||
      !countriesGeoJson ||
      places.length === 0 ||
      startingCountriesAdded.current
    ) {
      return;
    }

    const startingCountries = [
      {
        name: "United States of America",
        center: { lng: -20, lat: 18 },
        color: "#2563eb",
      },
      {
        name: "Canada",
        center: { lng: 15, lat: 20 },
        color: "#dc2626",
      },
      {
        name: "China",
        center: { lng: 0, lat: 0 },
        color: "#f59e0b",
      },
      {
        name: "India",
        center: { lng: 25, lat: 2 },
        color: "#16a34a",
      },
    ];

    const frameId = requestAnimationFrame(() => {
      startingCountriesAdded.current = true;

      for (const item of startingCountries) {
        const country = places.find(
          (place) =>
            place.type === "Country" &&
            place.name === item.name,
        );

        if (country) {
          DisplayCountry(country, {
            center: item.center,
            color: item.color,
            fitToCountry: false,
          });
        }
      }
    });

    return () => cancelAnimationFrame(frameId);
  }, [mapReady, countriesGeoJson, places, DisplayCountry]);


  function clearAllCountries() {
    const map = mapRef.current;

    if (!map || !countriesGeoJson) return;

    for (const country of selectedCountries) {
      const sourceId = `country-source-${country.copyId}`;
      const layerId = `country-fill-${country.copyId}`;

      if (map.getLayer(`${layerId}-outline`))
        map.removeLayer(`${layerId}-outline`);
      if (map.getLayer(layerId)) {
        map.removeLayer(layerId);
        map.removeSource(sourceId);
      }

      console.log("Removed", country.name);
    }

    setSelectedCountries([]);
  }

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setResults([]);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <main>
      <div style={{ position: "relative", width: "100vw", height: "100vh" }}>
        {showDragHint && (
          <div
            className={`pointer-events-none fixed left-1/2 top-70 z-50 -translate-x-1/2 rounded-full border border-slate-200/80 bg-white/85 px-4 py-2 text-center text-sm font-medium text-slate-600 shadow-md backdrop-blur-md transition-opacity duration-700 ${
              fadeDragHint ? "opacity-0" : "opacity-100"
            }`}
          >
            {t("Drag countries around to compare their true sizes")}
          </div>
        )}
        <div
          ref={mapContainer}
          style={{
            width: "100%",
            height: "100%",
          }}
        />
        <div
          ref={searchBoxRef}
          style={{
            position: "absolute",
            top: "70px",
            left: "20px",
            zIndex: 10,
            width: "320px",
            fontFamily: "Inter, Arial, sans-serif",
          }}
        >
          <form onSubmit={(e) => e.preventDefault()}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                background: "rgba(255,255,255,0.95)",
                border: "1px solid rgba(0,0,0,0.18)",
                borderRadius: "14px",
                padding: "10px 14px",
                boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
                backdropFilter: "blur(8px)",
              }}
            >
              <span style={{ fontSize: "15px", color: "#555" }}>⌕</span>

              <input
                type="text"
                value={query}
                placeholder={t("Search country/region")}
                onChange={(e) => {
                  const value = e.target.value;
                  setQuery(value);
                  searchPlaces(value, places, setResults);
                }}
                style={{
                  width: "100%",
                  border: "none",
                  outline: "none",
                  background: "transparent",
                  fontSize: "15px",
                  color: "#222",
                  fontWeight: "500",
                }}
              />
            </div>
          </form>

          {results.length > 0 && (
            <ul
              style={{
                width: "100%",
                background: "#ffffff",
                border: "1.5px solid #444",
                borderRadius: "14px",
                padding: "6px",
                margin: "8px",
                listStyle: "none",
                boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
                maxHeight: "320px",
                overflowY: "auto",
              }}
            >
              {results.map((result) => (
                <li key={result.id}>
                  <button
                    onClick={() => DisplayCountry(result)}
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderTop: "1px solid #e2e8f0",
                      borderBottom: "1px solid #e2e8f0",
                      background: "transparent",
                      textAlign: "left",
                      borderRadius: "10px",
                      cursor: "pointer",
                      color: "#222",
                      transition: "background 0.15s ease",
                    }}
                  >
                    <div>
                      <div>{result.name}</div>
                      <div
                        style={{
                          fontSize: "12px",
                          opacity: 0.65,
                          marginTop: "2px",
                          fontWeight: "500",
                        }}
                      >
                        {result.type}
                        {result.country ? ` · ${result.country}` : ""}
                      </div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      {colorMenu.open && (
        <div
          style={{
            position: "absolute",
            top: "90px",
            left: "20px",
            zIndex: 20,
            background: "rgba(255, 255, 255, 0.96)",
            padding: "16px",
            borderRadius: "14px",
            boxShadow: "0 8px 30px rgba(0,0,0,0.25)",
            border: "1px solid rgba(0,0,0,0.12)",
            width: "300px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "12px",
              fontWeight: "bold",
              fontSize: "16px",
            }}
          >
            <span> {t("Choose colour")}</span>

            <button
              onClick={() =>
                setColorMenu({ open: false, countryId: null, layerId: null })
              }
              style={{
                border: "none",
                background: "transparent",
                fontSize: "20px",
                cursor: "pointer",
              }}
            >
              ×
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(6, 1fr)",
              gap: "8px",
            }}
          >
            {countryColors.map((color) => (
              <button
                key={color}
                onClick={() => {
                  const map = mapRef.current;
                  map.setPaintProperty(colorMenu.layerId, "fill-color", color);
                  setColorMenu({ open: false, countryId: null, layerId: null });
                }}
                style={{
                  background: color,
                  width: "34px",
                  height: "34px",
                  borderRadius: "8px",
                  border:
                    color === "#ffffff" ? "1px solid #999" : "1px solid #ddd",
                  cursor: "pointer",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.18)",
                }}
              />
            ))}
          </div>
        </div>
      )}
      <button
        title={t("Reset Zoom")}
        style={{
          position: "absolute",
          bottom: "20px",
          right: "20px",
          zIndex: 10,
          width: "42px",
          height: "42px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          background: "white",
          cursor: "pointer",
          fontSize: "22px",
        }}
        onClick={() => {
          mapRef.current?.flyTo({
            center: [0, 20],
            zoom: 1.5,
            bearing: 0,
            pitch: 0,
            duration: 1000,
          });
        }}
      >
        🌎
      </button>
      <button
        title={t("Remove All Countries")}
        style={{
          position: "absolute",
          bottom: "70px",
          right: "20px",
          zIndex: 10,
          width: "42px",
          height: "42px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          background: "white",
          cursor: "pointer",
          fontSize: "22px",
        }}
        onClick={() => {
          clearAllCountries();
        }}
      >
        ❌
      </button>

      <div className="absolute bottom-4 left-4 z-50">
        {showMapInfo && (
          <div className="mb-3 w-80 rounded-xl border border-slate-200 bg-white p-5 text-slate-800 shadow-xl">
            <div className="mb-3 flex items-start justify-between gap-4">
              <h2 className="text-lg font-bold text-slate-900">
                {t("How this map works")}
              </h2>

              <button
                onClick={() => setShowMapInfo(false)}
                className="text-xl leading-none text-slate-400 hover:text-slate-700"
                aria-label="Close map help"
              >
                ×
              </button>
            </div>

            <p className="text-sm leading-6 text-slate-600">
              {t("TrueCountrySize lets you compare")}
            </p>

            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <p>
                <span className="font-bold text-slate-800">1.</span>{" "}
                {t("Search for a country or region")}
              </p>

              <p>
                <span className="font-bold text-slate-800">2.</span>{" "}
                {t("Select it to place its outline on the map")}
              </p>

              <p>
                <span className="font-bold text-slate-800">3.</span>{" "}
                {t(
                  "Drag it to different parts of the world to compare its true size",
                )}
              </p>
            </div>

            <p className="mt-4 text-xs leading-5 text-slate-500">
              {t("Countries can look larger or smaller")}
            </p>
          </div>
        )}

        <button
          onClick={() => setShowMapInfo((current) => !current)}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-950 text-xl font-bold text-white shadow-lg transition hover:scale-105 hover:bg-emerald-800"
          aria-label="Open map help"
        >
          ?
        </button>
      </div>
    </main>
  );
}
