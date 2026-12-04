"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CircleMarker,
  MapContainer,
  TileLayer,
  Tooltip,
  useMap,
} from "react-leaflet";
import type { ImpactCity } from "@/lib/stats-data";
import "leaflet/dist/leaflet.css";

function InitialFit({ cities }: { cities: ImpactCity[] }) {
  const map = useMap();
  const didFit = useRef(false);

  useEffect(() => {
    if (didFit.current || cities.length === 0) return;
    didFit.current = true;
    const lats = cities.map((c) => c.lat);
    const lngs = cities.map((c) => c.lng);
    map.fitBounds(
      [
        [Math.min(...lats) - 6, Math.min(...lngs) - 10],
        [Math.max(...lats) + 6, Math.max(...lngs) + 10],
      ],
      { padding: [36, 36], animate: false },
    );
  }, [cities, map]);

  return null;
}

/** Soft pan toward selection without stealing the user's zoom level. */
function PanToSelection({
  cities,
  focusId,
}: {
  cities: ImpactCity[];
  focusId: string | null;
}) {
  const map = useMap();
  const prev = useRef<string | null>(null);

  useEffect(() => {
    if (!focusId || focusId === prev.current) return;
    prev.current = focusId;
    const city = cities.find((c) => c.id === focusId);
    if (!city) return;
    map.panTo([city.lat, city.lng], { animate: true, duration: 0.45 });
  }, [cities, focusId, map]);

  return null;
}

function ZoomControls() {
  const map = useMap();
  return (
    <div className="absolute bottom-3 right-3 z-[1100] flex flex-col gap-1.5">
      {[
        { label: "+", action: () => map.zoomIn() },
        { label: "−", action: () => map.zoomOut() },
        {
          label: "⟲",
          action: () => {
            map.setView([20, 10], 2);
          },
        },
      ].map((btn) => (
        <button
          key={btn.label}
          type="button"
          onClick={btn.action}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[18px] font-semibold text-[var(--mm-ink)] shadow-[var(--mm-shadow)] ring-1 ring-black/[0.06] transition hover:scale-105 active:scale-95"
          aria-label={btn.label === "+" ? "Zoom in" : btn.label === "−" ? "Zoom out" : "Reset map"}
        >
          {btn.label}
        </button>
      ))}
    </div>
  );
}

function CityMarker({
  city,
  active,
  onSelect,
}: {
  city: ImpactCity;
  active: boolean;
  onSelect: (id: string) => void;
}) {
  const radius = 6 + Math.min(14, (city.shared + city.needed) / 80);
  return (
    <CircleMarker
      key={`${city.id}-${active ? "on" : "off"}`}
      center={[city.lat, city.lng]}
      radius={radius}
      pathOptions={{
        color: active ? "#0071e3" : "#1d1d1f",
        weight: active ? 3 : 1.5,
        fillColor: active ? "#0071e3" : "#34c759",
        fillOpacity: active ? 0.9 : 0.55,
        className: "mm-map-marker",
      }}
      eventHandlers={{
        click: () => onSelect(city.id),
      }}
    >
      <Tooltip direction="top" offset={[0, -8]} opacity={1}>
        <span className="text-[12px] font-semibold">
          {city.city} · {city.shared} shared
        </span>
      </Tooltip>
    </CircleMarker>
  );
}

export function WorldImpactMap({
  cities,
  selectedId,
  onSelect,
  className = "",
}: {
  cities: ImpactCity[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  className?: string;
}) {
  const [ready, setReady] = useState(false);
  const selected = useMemo(
    () => cities.find((c) => c.id === selectedId) ?? null,
    [cities, selectedId],
  );

  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready) {
    return (
      <div
        className={`flex items-center justify-center rounded-[28px] bg-gradient-to-br from-[#dce8f5] via-[#c9dceb] to-[#d5e4d8] ${className}`}
      >
        <div className="h-10 w-10 rounded-full border-2 border-[var(--mm-blue)]/30 border-t-[var(--mm-blue)] animate-spin" />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-[28px] ring-1 ring-black/[0.06] ${className}`}>
      <MapContainer
        center={[20, 10]}
        zoom={2}
        minZoom={2}
        maxZoom={8}
        scrollWheelZoom
        className="relative z-0 h-full w-full [&_.leaflet-control-attribution]:text-[10px] [&_.leaflet-control-zoom]:hidden"
        style={{ background: "#d7e4f0" }}
      >
        <TileLayer
          attribution="Tiles &copy; Esri — Source: Esri, TomTom, FAO, NOAA, USGS"
          url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}"
        />
        <InitialFit cities={cities} />
        <PanToSelection cities={cities} focusId={selectedId} />
        <ZoomControls />
        {cities.map((city) => (
          <CityMarker
            key={city.id}
            city={city}
            active={city.id === selectedId}
            onSelect={onSelect}
          />
        ))}
      </MapContainer>

      <div className="pointer-events-none absolute left-3 top-3 z-[1200] rounded-full bg-white/95 px-3 py-1.5 text-[12px] font-semibold text-[var(--mm-ink)] shadow-sm backdrop-blur">
        World · zoom &amp; pan · fuzzy cities
      </div>

      {selected && (
        <div className="pointer-events-none absolute bottom-3 left-3 z-[1200] max-w-[220px] rounded-2xl bg-white/95 px-3 py-2.5 shadow-[var(--mm-shadow)] ring-1 ring-black/[0.06] backdrop-blur">
          <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--mm-blue)]">
            Hotspot
          </div>
          <div className="text-[15px] font-semibold tracking-tight">
            {selected.city}, {selected.country}
          </div>
          <div className="mt-1 flex gap-3 text-[12px] text-[var(--mm-muted)]">
            <span>{selected.shared} shared</span>
            <span>{selected.needed} need</span>
          </div>
        </div>
      )}
    </div>
  );
}
