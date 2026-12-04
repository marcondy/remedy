"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import {
  ACHIEVEMENTS,
  IMPACT_CITIES,
  IMPACT_STATS,
  TOP_MOLECULES,
  USERS_BY_COUNTRY,
  WEEKLY_ACTIVITY,
} from "@/lib/stats-data";
import { Pill } from "@/components/ui";

const WorldImpactMap = dynamic(
  () => import("@/components/WorldImpactMap").then((m) => m.WorldImpactMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[320px] items-center justify-center rounded-[28px] bg-gradient-to-br from-[#dce8f5] to-[#d5e4d8]">
        <div className="h-10 w-10 rounded-full border-2 border-[var(--mm-blue)]/30 border-t-[var(--mm-blue)] animate-spin" />
      </div>
    ),
  },
);

function useCountUp(target: number, durationMs = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, durationMs]);
  return value;
}

function Delta({ value, up }: { value: number; up?: boolean }) {
  const positive = up ?? value >= 0;
  return (
    <span
      className={`inline-flex items-center gap-0.5 text-[13px] font-semibold ${
        positive ? "text-[#248a3d]" : "text-[var(--mm-red)]"
      }`}
    >
      {positive ? "↑" : "↓"} {Math.abs(value).toFixed(1)}%
    </span>
  );
}

function Donut({ pct, label, delay = 0 }: { pct: number; label: string; delay?: number }) {
  const r = 36;
  const c = 2 * Math.PI * r;
  const [drawn, setDrawn] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setDrawn(pct), 80 + delay);
    return () => clearTimeout(t);
  }, [pct, delay]);
  const offset = c - (drawn / 100) * c;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-[96px] w-[96px]">
        <svg viewBox="0 0 96 96" className="h-full w-full -rotate-90">
          <circle cx="48" cy="48" r={r} fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="10" />
          <circle
            cx="48"
            cy="48"
            r={r}
            fill="none"
            stroke="var(--mm-blue)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.22,1,0.36,1)" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[18px] font-semibold tracking-tight">{pct}%</span>
        </div>
      </div>
      <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--mm-muted)]">
        {label}
      </span>
    </div>
  );
}

function ActivityChart() {
  const max = Math.max(...WEEKLY_ACTIVITY.flatMap((w) => [w.shared, w.needed]));
  const w = 360;
  const h = 140;
  const pad = 8;
  const sharedPath = WEEKLY_ACTIVITY.map((pt, i) => {
    const x = pad + (i / (WEEKLY_ACTIVITY.length - 1)) * (w - pad * 2);
    const y = h - pad - (pt.shared / max) * (h - pad * 2);
    return `${i === 0 ? "M" : "L"}${x},${y}`;
  }).join(" ");
  const neededPath = WEEKLY_ACTIVITY.map((pt, i) => {
    const x = pad + (i / (WEEKLY_ACTIVITY.length - 1)) * (w - pad * 2);
    const y = h - pad - (pt.needed / max) * (h - pad * 2);
    return `${i === 0 ? "M" : "L"}${x},${y}`;
  }).join(" ");
  const area = `${sharedPath} L${w - pad},${h - pad} L${pad},${h - pad} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id="sharedFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(0,113,227,0.28)" />
          <stop offset="100%" stopColor="rgba(0,113,227,0)" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#sharedFill)" className="mm-enter" />
      <path
        d={sharedPath}
        fill="none"
        stroke="var(--mm-blue)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={neededPath}
        fill="none"
        stroke="var(--mm-orange)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="6 5"
      />
    </svg>
  );
}

function MoleculeBars() {
  const max = TOP_MOLECULES[0]?.shares ?? 1;
  return (
    <div className="space-y-3">
      {TOP_MOLECULES.map((m, i) => (
        <div key={m.name} className="mm-enter" style={{ animationDelay: `${i * 0.05}s` }}>
          <div className="mb-1 flex items-center justify-between text-[13px]">
            <span className="font-semibold">{m.name}</span>
            <span className="tabular-nums text-[var(--mm-muted)]">{m.shares}</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-black/[0.06]">
            <div
              className="h-full rounded-full transition-all duration-1000 ease-out"
              style={{
                width: `${(m.shares / max) * 100}%`,
                background: m.color,
                transitionDelay: `${i * 80}ms`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function StatsDashboard({ onBack }: { onBack: () => void }) {
  const [selectedCity, setSelectedCity] = useState<string | null>("bei");
  const shared = useCountUp(IMPACT_STATS.medsShared);
  const needed = useCountUp(IMPACT_STATS.medsNeeded);
  const matched = useCountUp(IMPACT_STATS.matchesMade);
  const cities = useCountUp(IMPACT_STATS.activeCities);
  const countries = useCountUp(IMPACT_STATS.countries);

  const topCountries = useMemo(() => USERS_BY_COUNTRY.slice(0, 3), []);
  const city = IMPACT_CITIES.find((c) => c.id === selectedCity);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 mm-enter">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="mb-3 rounded-full px-1 py-1 text-[15px] font-medium text-[var(--mm-blue)] transition hover:opacity-70"
          >
            ‹ Back to app
          </button>
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--mm-muted)]">
            {IMPACT_STATS.periodLabel} · Impact
          </p>
          <h1 className="mt-1 text-[34px] font-semibold tracking-tight text-[var(--mm-ink)] sm:text-[42px]">
            Remedy dashboard
          </h1>
          <p className="mt-1 max-w-xl text-[16px] text-[var(--mm-muted)]">
            Flashy mock of global surplus, need, and matches — zoom the world, celebrate the wins.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Pill tone="green">Live mock</Pill>
          <Pill>No exact home pins</Pill>
        </div>
      </div>

      {/* Hero metrics */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mm-enter-delay">
        {[
          {
            label: "Meds shared",
            value: shared,
            delta: IMPACT_STATS.sharedDelta,
            accent: "from-[rgba(0,113,227,0.14)] to-white",
          },
          {
            label: "People need meds",
            value: needed,
            delta: IMPACT_STATS.neededDelta,
            accent: "from-[rgba(255,159,10,0.16)] to-white",
          },
          {
            label: "Matches made",
            value: matched,
            delta: IMPACT_STATS.matchesDelta,
            accent: "from-[rgba(52,199,89,0.16)] to-white",
          },
          {
            label: "Cities · countries",
            value: `${cities} · ${countries}`,
            delta: null as number | null,
            accent: "from-black/[0.04] to-white",
          },
        ].map((card) => (
          <div
            key={card.label}
            className={`rounded-[28px] bg-gradient-to-br ${card.accent} p-5 shadow-[var(--mm-shadow)] ring-1 ring-black/[0.04]`}
          >
            <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--mm-muted)]">
              {card.label}
            </div>
            <div className="mt-2 text-[36px] font-semibold tracking-tight tabular-nums leading-none">
              {typeof card.value === "number" ? card.value.toLocaleString() : card.value}
            </div>
            {card.delta != null && (
              <div className="mt-2">
                <Delta value={card.delta} up />
                <span className="ml-1 text-[12px] text-[var(--mm-muted)]">vs last month</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Map + country donuts */}
      <div className="mt-4 grid gap-4 lg:grid-cols-[1.6fr_1fr] lg:items-stretch">
        <div className="flex min-h-[420px] flex-col overflow-hidden rounded-[28px] bg-white p-3 shadow-[var(--mm-shadow)] ring-1 ring-black/[0.04] sm:p-4 lg:min-h-0">
          <div className="mb-3 flex shrink-0 items-center justify-between px-1">
            <div>
              <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--mm-blue)]">
                World
              </div>
              <div className="text-[18px] font-semibold tracking-tight">Where Remedy is humming</div>
            </div>
            <span className="text-[12px] text-[var(--mm-muted)]">Scroll to zoom · drag to pan</span>
          </div>
          <WorldImpactMap
            cities={IMPACT_CITIES}
            selectedId={selectedCity}
            onSelect={setSelectedCity}
            className="min-h-[360px] flex-1 sm:min-h-[400px]"
          />
        </div>

        <div className="rounded-[28px] bg-white p-5 shadow-[var(--mm-shadow)] ring-1 ring-black/[0.04]">
          <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--mm-blue)]">
            Where users are from
          </div>
          <div className="mt-1 text-[18px] font-semibold tracking-tight">Top countries</div>
          <div className="mt-6 flex justify-around">
            {topCountries.map((c, i) => (
              <Donut key={c.code} pct={c.pct} label={c.code} delay={i * 120} />
            ))}
          </div>
          <div className="mt-6 space-y-2.5">
            {USERS_BY_COUNTRY.map((c) => (
              <button
                key={c.country}
                type="button"
                onClick={() => {
                  const hit = IMPACT_CITIES.find((x) => x.country === c.country);
                  if (hit) setSelectedCity(hit.id);
                }}
                className="flex w-full items-center justify-between rounded-2xl bg-[var(--mm-bg)] px-3 py-2.5 text-left transition hover:bg-[rgba(0,113,227,0.08)]"
              >
                <span className="text-[14px] font-semibold">{c.country}</span>
                <span className="text-[13px] tabular-nums text-[var(--mm-muted)]">
                  {c.users.toLocaleString()} · {c.pct}%
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Activity + molecules + city detail */}
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="rounded-[28px] bg-white p-5 shadow-[var(--mm-shadow)] ring-1 ring-black/[0.04] lg:col-span-1">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--mm-blue)]">
                Activity
              </div>
              <div className="text-[18px] font-semibold tracking-tight">Shared vs need</div>
            </div>
            <div className="flex gap-3 text-[11px] font-semibold">
              <span className="text-[var(--mm-blue)]">● Shared</span>
              <span className="text-[var(--mm-orange)]">● Need</span>
            </div>
          </div>
          <div className="mt-4 h-[160px]">
            <ActivityChart />
          </div>
        </div>

        <div className="rounded-[28px] bg-white p-5 shadow-[var(--mm-shadow)] ring-1 ring-black/[0.04]">
          <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--mm-blue)]">
            Molecules
          </div>
          <div className="mt-1 text-[18px] font-semibold tracking-tight">Most shared</div>
          <div className="mt-4">
            <MoleculeBars />
          </div>
        </div>

        <div className="rounded-[28px] bg-[#1d1d1f] p-5 text-white shadow-[var(--mm-shadow-lg)]">
          <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-white/50">
            Selected city
          </div>
          <div className="mt-1 text-[22px] font-semibold tracking-tight">
            {city ? `${city.city}` : "Pick a pin"}
          </div>
          <p className="text-[14px] text-white/55">{city?.country ?? "Zoom the map"}</p>
          {city && (
            <div className="mt-6 grid grid-cols-3 gap-2">
              {[
                { label: "Shared", n: city.shared },
                { label: "Need", n: city.needed },
                { label: "Matched", n: city.matched },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl bg-white/10 px-2 py-3 text-center">
                  <div className="text-[20px] font-semibold tabular-nums">{s.n}</div>
                  <div className="text-[11px] text-white/55">{s.label}</div>
                </div>
              ))}
            </div>
          )}
          <p className="mt-5 text-[13px] leading-relaxed text-white/60">
            Approximate city hubs only — same privacy rule as Share: never exact home GPS.
          </p>
        </div>
      </div>

      {/* Achievements */}
      <div className="mt-4 rounded-[28px] bg-white p-5 shadow-[var(--mm-shadow)] ring-1 ring-black/[0.04] sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--mm-blue)]">
              Achievements
            </div>
            <div className="text-[22px] font-semibold tracking-tight">Wins worth celebrating</div>
          </div>
          <p className="text-[13px] text-[var(--mm-muted)]">Mock milestones for the hackathon story</p>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((a, i) => {
            const tones = {
              blue: "bg-[rgba(0,113,227,0.1)] text-[var(--mm-blue)]",
              green: "bg-[rgba(52,199,89,0.14)] text-[#248a3d]",
              orange: "bg-[rgba(255,159,10,0.16)] text-[#b86e00]",
            };
            return (
              <div
                key={a.id}
                className={`rounded-[22px] p-4 ring-1 ring-black/[0.04] mm-enter ${
                  a.unlocked ? "bg-[var(--mm-bg)]" : "bg-white opacity-55"
                }`}
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${tones[a.tone]}`}>
                    {a.unlocked ? "Unlocked" : "Locked"}
                  </span>
                  <span className="text-[18px]">{a.unlocked ? "★" : "☆"}</span>
                </div>
                <div className="mt-3 text-[16px] font-semibold tracking-tight">{a.title}</div>
                <p className="mt-1 text-[13px] text-[var(--mm-muted)]">{a.detail}</p>
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-8 text-center text-[12px] text-[var(--mm-muted)]">
        Demo numbers for presentation · Not live relay stats · Remedy · molecule not brand
      </p>
    </div>
  );
}
