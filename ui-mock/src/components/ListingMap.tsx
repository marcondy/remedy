"use client";

import type { Listing } from "@/lib/mock-data";

/** Relative positions on a stylized Beirut map mock (no exact home pins). */
export const AREA_COORDS: Record<string, { x: number; y: number }> = {
  Hamra: { x: 42, y: 48 },
  "Ras Beirut": { x: 28, y: 42 },
  Achrafieh: { x: 72, y: 55 },
  Verdun: { x: 38, y: 62 },
  Gemmayzeh: { x: 68, y: 40 },
};

export function ListingMap({
  listings,
  selectedId,
  onSelect,
  fuzzyCenter,
  fuzzyRadiusPct = 12,
  className = "",
}: {
  listings?: Listing[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  fuzzyCenter?: { x: number; y: number; label: string };
  fuzzyRadiusPct?: number;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[24px] ring-1 ring-black/[0.06] ${className}`}
      style={{
        background:
          "linear-gradient(160deg, #d7e6f4 0%, #c5d9ea 35%, #b7d0c8 70%, #cfd8c4 100%)",
      }}
    >
      {/* Soft street grid */}
      <svg className="absolute inset-0 h-full w-full opacity-40" aria-hidden>
        <defs>
          <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(30,58,80,0.18)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <path
          d="M0 55 Q 40 40 70 58 T 120 50"
          fill="none"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="10"
        />
        <path
          d="M20 0 Q 35 40 30 100"
          fill="none"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="8"
        />
      </svg>

      <div className="absolute left-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-[var(--mm-ink)] shadow-sm backdrop-blur">
        Beirut · approx
      </div>

      {fuzzyCenter && (
        <div
          className="pointer-events-none absolute rounded-full border-2 border-[var(--mm-blue)]/50 bg-[rgba(0,113,227,0.18)]"
          style={{
            width: `${fuzzyRadiusPct * 2}%`,
            height: `${fuzzyRadiusPct * 2}%`,
            left: `${fuzzyCenter.x}%`,
            top: `${fuzzyCenter.y}%`,
            transform: "translate(-50%, -50%)",
          }}
        />
      )}

      {(listings ?? []).map((l) => {
        const pos = AREA_COORDS[l.area] ?? { x: 50, y: 50 };
        const active = selectedId === l.id;
        return (
          <button
            key={l.id}
            type="button"
            onClick={() => onSelect?.(l.id)}
            className="absolute -translate-x-1/2 -translate-y-full"
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            title={`${l.brand} · ${l.area}`}
          >
            <span
              className={`flex flex-col items-center ${active ? "scale-110" : ""}`}
            >
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold shadow-sm ${
                  active ? "bg-[var(--mm-blue)] text-white" : "bg-white text-[var(--mm-ink)]"
                }`}
              >
                {l.brand}
              </span>
              <span
                className={`mt-0.5 h-3 w-3 rotate-45 rounded-sm ${
                  active ? "bg-[var(--mm-blue)]" : "bg-[#1d1d1f]"
                }`}
              />
            </span>
          </button>
        );
      })}

      {fuzzyCenter && (
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${fuzzyCenter.x}%`, top: `${fuzzyCenter.y}%` }}
        >
          <div className="h-3 w-3 rounded-full bg-[var(--mm-blue)] ring-4 ring-white/80" />
        </div>
      )}
    </div>
  );
}
