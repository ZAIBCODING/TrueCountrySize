"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import Fuse from "fuse.js";
import * as turf from "@turf/turf";
import { useTranslations } from "next-intl";

const HISTORICAL_DATA_ROOT = "/data/historical-basemaps-master";
const HISTORICAL_INDEX_URL = `${HISTORICAL_DATA_ROOT}/index.json`;
const HISTORICAL_GEOJSON_ROOT = `${HISTORICAL_DATA_ROOT}/geojson`;

const shapeColors = [
  "#ef4444",
  "#dc2626",
  "#991b1b",
  "#f97316",
  "#ea580c",
  "#9a3412",
  "#eab308",
  "#ca8a04",
  "#854d0e",
  "#22c55e",
  "#16a34a",
  "#166534",
  "#14b8a6",
  "#0d9488",
  "#115e59",
  "#06b6d4",
  "#0891b2",
  "#155e75",
  "#3b82f6",
  "#2563eb",
  "#1e40af",
  "#6366f1",
  "#4f46e5",
  "#3730a3",
  "#8b5cf6",
  "#7c3aed",
  "#5b21b6",
  "#ec4899",
  "#db2777",
  "#9d174d",
  "#64748b",
  "#475569",
  "#334155",
  "#000000",
  "#ffffff",
  "#78350f",
];

function formatHistoricalYear(year) {
  if (year < 0) {
    return `${Math.abs(year).toLocaleString()} BC`;
  }

  return `${year} AD`;
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function asFeatureCollection(data) {
  if (!data) return null;

  if (data.type === "FeatureCollection") {
    return data;
  }

  if (data.type === "Feature") {
    return {
      type: "FeatureCollection",
      features: [data],
    };
  }

  return null;
}

function moveFeatureToCenter(originalData, newCenter) {
  const center = turf.center(originalData).geometry.coordinates;
  const centerLng = center[0];
  const centerLat = center[1];

  const kmPerDegree = 111;

  const moveCoords = (coords) => {
    if (typeof coords[0] === "number") {
      const lng = coords[0];
      const lat = coords[1];

      const latOffsetKm = (lat - centerLat) * kmPerDegree;

      const lngOffsetKm =
        (lng - centerLng) * kmPerDegree * Math.cos((centerLat * Math.PI) / 180);

      const newLat = newCenter.lat + latOffsetKm / kmPerDegree;

      const newLng =
        newCenter.lng +
        lngOffsetKm / (kmPerDegree * Math.cos((newCenter.lat * Math.PI) / 180));

      return [newLng, newLat];
    }

    return coords.map(moveCoords);
  };

  const movedData = JSON.parse(JSON.stringify(originalData));

  if (movedData.type === "FeatureCollection") {
    movedData.features = movedData.features.map((feature) => {
      if (!feature.geometry?.coordinates) {
        return feature;
      }

      return {
        ...feature,
        geometry: {
          ...feature.geometry,
          coordinates: moveCoords(feature.geometry.coordinates),
        },
      };
    });
  } else if (movedData.type === "Feature") {
    movedData.geometry.coordinates = moveCoords(movedData.geometry.coordinates);
  }

  return movedData;
}

export default function EmpirePage() {
  const t = useTranslations("HistoricalMainPage");

  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const searchBoxRef = useRef(null);
  const draggedShapeRef = useRef(null);

  const historicalFileCacheRef = useRef(new Map());
  const hasAddedStartingCountriesRef = useRef(false);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [places, setPlaces] = useState([]);

  const [countriesGeoJson, setCountriesGeoJson] = useState(null);
  const [selectedShapes, setSelectedShapes] = useState([]);

  const [loadingShapeId, setLoadingShapeId] = useState(null);
  const [loadError, setLoadError] = useState("");

  const [showMapInfo, setShowMapInfo] = useState(false);
  const [showDragHint, setShowDragHint] = useState(true);
  const [fadeDragHint, setFadeDragHint] = useState(false);

  const [colorMenu, setColorMenu] = useState({
    open: false,
    layerId: null,
  });

  const fuse = useMemo(() => {
    return new Fuse(places, {
      keys: [
        {
          name: "name",
          weight: 0.65,
        },
        {
          name: "aliases",
          weight: 0.15,
        },
        {
          name: "type",
          weight: 0.1,
        },
        {
          name: "yearLabel",
          weight: 0.1,
        },
      ],
      threshold: 0.32,
      includeScore: true,
      ignoreLocation: true,
    });
  }, [places]);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFadeDragHint(true);
    }, 2800);

    const hideTimer = window.setTimeout(() => {
      setShowDragHint(false);
    }, 3500);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    if (!mapContainerRef.current) return undefined;

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: "https://tiles.openfreemap.org/styles/liberty",
      center: [0, 20],
      zoom: 1.7,
      attributionControl: false,
    });

    map.addControl(
      new maplibregl.AttributionControl({
        compact: true,
      }),
      "bottom-left",
    );

    mapRef.current = map;

    const moveDraggedShape = (e) => {
      if (!draggedShapeRef.current) return;

      const originalData = draggedShapeRef.current.originalData;

      const newCenter = {
        lng: e.lngLat.lng - draggedShapeRef.current.clickOffsetLng,
        lat: e.lngLat.lat - draggedShapeRef.current.clickOffsetLat,
      };

      const movedData = moveFeatureToCenter(originalData, newCenter);

      draggedShapeRef.current.latestData = movedData;

      const source = map.getSource(draggedShapeRef.current.sourceId);

      if (source) {
        source.setData(movedData);
      }
    };

    const stopDraggingShape = () => {
      const drag = draggedShapeRef.current;

      if (!drag) return;

      map.dragPan.enable();
      map.touchZoomRotate.enable();

      if (drag.latestData) {
        drag.updateDisplayData(drag.latestData);
      }

      draggedShapeRef.current = null;
    };

    map.on("mousemove", moveDraggedShape);
    map.on("touchmove", moveDraggedShape);

    map.on("mouseup", stopDraggingShape);
    map.on("touchend", stopDraggingShape);

    map.once("load", async () => {
      try {
        const [countriesResponse, regionResponse, historyResponse] =
          await Promise.all([
            fetch("/data/countries.geojson"),
            fetch("/data/region-index.json"),
            fetch(HISTORICAL_INDEX_URL),
          ]);

        if (!countriesResponse.ok) {
          throw new Error("Could not load /data/countries.geojson");
        }

        if (!regionResponse.ok) {
          throw new Error("Could not load /data/region-index.json");
        }

        if (!historyResponse.ok) {
          throw new Error(`Could not load ${HISTORICAL_INDEX_URL}`);
        }

        const [countriesData, regionIndex, historicalIndex] = await Promise.all(
          [
            countriesResponse.json(),
            regionResponse.json(),
            historyResponse.json(),
          ],
        );

        setCountriesGeoJson(countriesData);

        const countryPlaces = countriesData.features.map((feature) => ({
          id: `country-${feature.properties.adm0_a3}`,
          sourceKey: feature.properties.adm0_a3,
          name: feature.properties.admin,
          type: "Country",
          aliases: [],
        }));

        const regionPlaces = regionIndex.map((region) => ({
          ...region,
          id: `region-${region.id}`,
          sourceKey: region.id,
          type: region.type || "Region",
        }));

        const years = Array.isArray(historicalIndex)
          ? historicalIndex
          : historicalIndex.years || [];

        const historicalPlaces = years.flatMap((entry) => {
          const names = Array.isArray(entry.countries) ? entry.countries : [];

          return names
            .map((name) => String(name || "").trim())
            .filter(Boolean)
            .map((name) => ({
              id: `history-${entry.year}-${entry.filename}-${name}`,
              sourceKey: name,
              name,
              type: "Empire / Historical state",
              year: Number(entry.year),
              yearLabel: formatHistoricalYear(Number(entry.year)),
              filename: entry.filename,
              aliases: [],
            }));
        });

        setPlaces([...countryPlaces, ...regionPlaces, ...historicalPlaces]);
      } catch (error) {
        console.error(error);

        setLoadError(error.message || "The map data could not be loaded.");
      }
    });

    return () => {
      draggedShapeRef.current = null;
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(event.target)
      ) {
        setResults([]);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const searchPlaces = (value) => {
    setQuery(value);

    if (!value.trim()) {
      setResults([]);
      return;
    }

    const searchResults = fuse
      .search(value)
      .slice(0, 12)
      .map((result) => result.item);

    setResults(searchResults);
  };

  const getHistoricalWorldFile = useCallback(async (filename) => {
    if (historicalFileCacheRef.current.has(filename)) {
      return historicalFileCacheRef.current.get(filename);
    }

    const response = await fetch(`${HISTORICAL_GEOJSON_ROOT}/${filename}`);

    if (!response.ok) {
      throw new Error(`Could not load historical file: ${filename}`);
    }

    const data = await response.json();

    historicalFileCacheRef.current.set(filename, data);

    return data;
  }, []);

  const getPlaceGeoJson = useCallback(async (place) => {
    if (place.type === "Country") {
      const feature = countriesGeoJson?.features.find(
        (item) => item.properties.adm0_a3 === place.sourceKey,
      );

      return feature ? asFeatureCollection(feature) : null;
    }

    if (place.type === "Empire / Historical state") {
      const worldData = await getHistoricalWorldFile(place.filename);

      const worldCollection = asFeatureCollection(worldData);

      if (!worldCollection) return null;

      const matchingFeatures = worldCollection.features.filter((feature) => {
        return (
          String(feature.properties?.NAME || "").trim() === place.sourceKey
        );
      });

      return {
        type: "FeatureCollection",
        features: matchingFeatures,
      };
    }

    const response = await fetch(place.file);

    if (!response.ok) {
      throw new Error(`Could not load ${place.name}`);
    }

    const data = await response.json();

    return asFeatureCollection(data);
  }, [countriesGeoJson, getHistoricalWorldFile]);

  const removeShape = useCallback((shape) => {
    const map = mapRef.current;

    if (!map) return;

    if (map.getLayer(`${shape.layerId}-outline`)) {
      map.removeLayer(`${shape.layerId}-outline`);
    }

    if (map.getLayer(shape.layerId)) {
      map.removeLayer(shape.layerId);
    }

    if (map.getSource(shape.sourceId)) {
      map.removeSource(shape.sourceId);
    }

    setSelectedShapes((current) =>
      current.filter((item) => item.copyId !== shape.copyId),
    );
  }, []);

  const displayPlace = useCallback(async (place, options = {}) => {
    const map = mapRef.current;

    if (!map || !countriesGeoJson) return;

    setLoadingShapeId(place.id);
    setLoadError("");

    try {
      const originalData = await getPlaceGeoJson(place);

      if (mapRef.current !== map) return;

      if (!originalData?.features?.length) {
        throw new Error(`No boundary was found for ${place.name}.`);
      }

      let displayData = clone(originalData);

      if (options.center) {
        displayData = moveFeatureToCenter(displayData, options.center);
      }

      const copyId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

      const sourceId = `shape-source-${copyId}`;
      const layerId = `shape-fill-${copyId}`;

      map.addSource(sourceId, {
        type: "geojson",
        data: displayData,
      });

      map.addLayer({
        id: layerId,
        type: "fill",
        source: sourceId,
        paint: {
          "fill-color": options.color || "#7c3aed",
          "fill-opacity": 0.42,
        },
      });

      map.addLayer({
        id: `${layerId}-outline`,
        type: "line",
        source: sourceId,
        paint: {
          "line-color": "#1e293b",
          "line-width": 1.6,
          "line-opacity": 0.9,
        },
      });

      const selectedShape = {
        ...place,
        copyId,
        sourceId,
        layerId,
      };

      setSelectedShapes((current) => [...current, selectedShape]);

      map.on("dblclick", layerId, (event) => {
        event.preventDefault();

        setColorMenu({
          open: true,
          layerId,
        });
      });

      map.on("contextmenu", layerId, (event) => {
        event.preventDefault();
        removeShape(selectedShape);
      });

      const startDragging = (e, isTouch = false) => {
        if (!isTouch && e.originalEvent.button !== 0) return;

        e.preventDefault();

        const currentData = JSON.parse(JSON.stringify(displayData));

        const center = turf.center(currentData).geometry.coordinates;
        const centerLng = center[0];
        const centerLat = center[1];

        const clickOffsetLng = e.lngLat.lng - centerLng;
        const clickOffsetLat = e.lngLat.lat - centerLat;

        draggedShapeRef.current = {
          sourceId,
          originalData: currentData,
          latestData: null,
          clickOffsetLng,
          clickOffsetLat,
          updateDisplayData: (newData) => {
            displayData = newData;
          },
        };

        map.dragPan.disable();

        if (isTouch) {
          map.touchZoomRotate.disable();
        }
      };

      map.on("mousedown", layerId, (event) => startDragging(event, false));

      map.on("touchstart", layerId, (event) => startDragging(event, true));

      setQuery("");
      setResults([]);

      if (options.fitToShape !== false) {
        const bounds = turf.bbox(originalData);

        map.fitBounds(
          [
            [bounds[0], bounds[1]],
            [bounds[2], bounds[3]],
          ],
          {
            padding: 70,
            duration: 900,
            maxZoom: 4.5,
          },
        );
      }
    } catch (error) {
      console.error(error);

      setLoadError(error.message || `Could not display ${place.name}.`);
    } finally {
      setLoadingShapeId(null);
    }
  }, [countriesGeoJson, getPlaceGeoJson, removeShape]);

  useEffect(() => {
    if (
      !countriesGeoJson ||
      places.length === 0 ||
      hasAddedStartingCountriesRef.current
    ) {
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      if (!mapRef.current || hasAddedStartingCountriesRef.current) {
        return;
      }

      hasAddedStartingCountriesRef.current = true;

      const startingCountries = [
        {
          name: "Roman Empire",
          year: 100,
          center: { lng: 19.5, lat: 39 },
          color: "#dc2626",
        },
        {
          name: "Mongol Empire",
          year: 1279,
          center: { lng: 10, lat: 15 },
          color: "#2563eb",
        },
        {
          name: "British Empire",
          year: 1920,
          center: { lng: 40, lat: 18 },
          color: "#16a34a",
        },
        {
          name: "Ottoman Empire",
          year: 1600,
          center: { lng: 24.5, lat: 31 },
          color: "#f59e0b",
        },
      ];

      for (const item of startingCountries) {
        const historicalPlace = places.find((place) => {
          return (
            place.type === "Empire / Historical state" &&
            place.name === item.name &&
            place.year === item.year
          );
        });

        if (historicalPlace) {
          displayPlace(historicalPlace, {
            center: item.center,
            color: item.color,
            fitToShape: false,
          });
        }
      }
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [countriesGeoJson, places, displayPlace]);

  const clearAllShapes = () => {
    const map = mapRef.current;

    if (!map) return;

    for (const shape of selectedShapes) {
      if (map.getLayer(`${shape.layerId}-outline`)) {
        map.removeLayer(`${shape.layerId}-outline`);
      }

      if (map.getLayer(shape.layerId)) {
        map.removeLayer(shape.layerId);
      }

      if (map.getSource(shape.sourceId)) {
        map.removeSource(shape.sourceId);
      }
    }

    setSelectedShapes([]);

    setColorMenu({
      open: false,
      layerId: null,
    });
  };

  return (
    <main className="relative h-screen w-screen overflow-hidden">
      <div ref={mapContainerRef} className="h-full w-full" />

      {showDragHint && (
        <div
          className={`pointer-events-none fixed left-1/2 top-50 z-50 -translate-x-1/2 rounded-full border border-slate-200/80 bg-white/90 px-4 py-2 text-center text-sm font-medium text-slate-600 shadow-md backdrop-blur-md transition-opacity duration-700 ${
            fadeDragHint ? "opacity-0" : "opacity-100"
          }`}
        >
          {t("Drag countries and empires around to compare their true sizes")}
        </div>
      )}

      <div
        ref={searchBoxRef}
        className="absolute left-4 top-[70px] z-20 w-[calc(100%-2rem)] max-w-sm font-sans sm:left-5 sm:w-96"
      >
        <form onSubmit={(event) => event.preventDefault()}>
          <div className="flex items-center gap-3 rounded-2xl border border-black/20 bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md">
            <span className="text-slate-500">⌕</span>

            <input
              type="text"
              value={query}
              placeholder={t("Search country, region, or empire")}
              onChange={(event) => searchPlaces(event.target.value)}
              className="w-full border-none bg-transparent text-[15px] font-medium text-slate-900 outline-none placeholder:text-slate-400"
            />
          </div>
        </form>

        {results.length > 0 && (
          <ul className="mt-2 max-h-[min(440px,60vh)] overflow-y-auto rounded-2xl border border-slate-300 bg-white p-1.5 shadow-xl">
            {results.map((result) => (
              <li key={result.id}>
                <button
                  type="button"
                  disabled={loadingShapeId === result.id}
                  onClick={() => displayPlace(result)}
                  className="w-full rounded-xl border-b border-slate-100 px-3 py-2.5 text-left text-slate-900 transition hover:bg-slate-50 disabled:cursor-wait disabled:opacity-60"
                >
                  <div className="font-medium">{result.name}</div>

                  <div className="mt-0.5 text-xs font-medium text-slate-500">
                    {result.type}

                    {result.yearLabel ? ` · ${result.yearLabel}` : ""}
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}

        {loadError && (
          <div className="mt-2 rounded-xl border border-red-200 bg-white px-4 py-3 text-sm text-red-700 shadow-lg">
            {loadError}
          </div>
        )}
      </div>

      {colorMenu.open && (
        <div className="absolute left-4 top-40 z-30 w-[calc(100%-2rem)] max-w-xs rounded-2xl border border-black/10 bg-white/95 p-4 shadow-2xl backdrop-blur-md sm:left-5">
          <div className="mb-3 flex items-center justify-between font-bold text-slate-900">
            <span>{t("Choose colour")}</span>

            <button
              type="button"
              onClick={() =>
                setColorMenu({
                  open: false,
                  layerId: null,
                })
              }
              className="text-xl text-slate-500 hover:text-slate-900"
              aria-label="Close colour menu"
            >
              ×
            </button>
          </div>

          <div className="grid grid-cols-6 gap-2">
            {shapeColors.map((color) => (
              <button
                type="button"
                key={color}
                aria-label={`Use ${color}`}
                onClick={() => {
                  const map = mapRef.current;

                  if (map?.getLayer(colorMenu.layerId)) {
                    map.setPaintProperty(
                      colorMenu.layerId,
                      "fill-color",
                      color,
                    );
                  }

                  setColorMenu({
                    open: false,
                    layerId: null,
                  });
                }}
                className="h-8 w-8 rounded-lg shadow-sm"
                style={{
                  background: color,
                  border:
                    color === "#ffffff" ? "1px solid #999" : "1px solid #ddd",
                }}
              />
            ))}
          </div>
        </div>
      )}

      <div className="absolute bottom-5 right-5 z-20 flex flex-col gap-2">
        <button
          type="button"
          title={t("Remove all shapes")}
          onClick={clearAllShapes}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-white text-xl shadow-md hover:bg-slate-50"
        >
          ❌
        </button>

        <button
          type="button"
          title={t("Reset zoom")}
          onClick={() =>
            mapRef.current?.flyTo({
              center: [0, 20],
              zoom: 1.7,
              bearing: 0,
              pitch: 0,
              duration: 900,
            })
          }
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-white text-xl shadow-md hover:bg-slate-50"
        >
          🌎
        </button>
      </div>

      <div className="absolute bottom-4 left-4 z-20">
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
                {t("Search for a country, region or empire")}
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
          type="button"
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
