"use client";

import { useEffect, useMemo, useState } from "react";
import { AREA_OPTIONS, DEMO_SHARE, LISTINGS, normalizeNeed } from "@/lib/mock-data";
import { AREA_COORDS, ListingMap } from "@/components/ListingMap";
import {
  NostrLoginBar,
  NostrLoginSheet,
  type NostrSession,
} from "@/components/NostrLogin";
import { PackPhoto } from "@/components/PackPhoto";
import { StatsDashboard } from "@/components/StatsDashboard";
import {
  Card,
  Field,
  PhoneShell,
  Pill,
  PrimaryButton,
  SecondaryButton,
  TopBar,
} from "@/components/ui";

type Screen =
  | "home"
  | "stats"
  | "share-capture"
  | "share-analyzing"
  | "share-review"
  | "share-location"
  | "share-done"
  | "browse"
  | "need-search"
  | "need-scan"
  | "need-analyzing"
  | "need-results"
  | "need-detail"
  | "in-app-chat";

function CameraIcon({ className = "h-7 w-7 text-white" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M4 8.5h3.2l1.3-2h7l1.3 2H20a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18v-8A1.5 1.5 0 0 1 4 8.5Z" />
      <circle cx="12" cy="13.5" r="3.2" />
    </svg>
  );
}

export default function RemedyApp() {
  const [screen, setScreen] = useState<Screen>("home");
  const [query, setQuery] = useState("Panadol");
  const [needSource, setNeedSource] = useState<"type" | "scan">("type");
  const [selectedId, setSelectedId] = useState("1");
  const [radius, setRadius] = useState(5);
  const [detailFrom, setDetailFrom] = useState<"need-results" | "browse">("browse");
  const [browseFilter, setBrowseFilter] = useState<"all" | "paracetamol" | "other">("all");
  const [browseView, setBrowseView] = useState<"list" | "map">("list");
  const [nostrSession, setNostrSession] = useState<NostrSession | null>(null);
  const [nostrLoginOpen, setNostrLoginOpen] = useState(false);
  const [shareArea, setShareArea] = useState<string>("Hamra");
  const [shareFuzzyKm, setShareFuzzyKm] = useState(1.5);
  const [gpsStatus, setGpsStatus] = useState<"idle" | "locating" | "ready" | "denied">("idle");

  const normalized = useMemo(() => normalizeNeed(query), [query]);
  const matches = useMemo(() => {
    if (!normalized || normalized.inn !== "paracetamol") return [];
    return LISTINGS.filter((l) => l.inn === "paracetamol" && l.distanceKm <= radius);
  }, [normalized, radius]);
  const browseListings = useMemo(() => {
    const sorted = [...LISTINGS].sort((a, b) => a.distanceKm - b.distanceKm);
    if (browseFilter === "paracetamol") return sorted.filter((l) => l.inn === "paracetamol");
    if (browseFilter === "other") return sorted.filter((l) => l.inn !== "paracetamol");
    return sorted;
  }, [browseFilter]);
  const selected = LISTINGS.find((l) => l.id === selectedId) ?? LISTINGS[0];

  useEffect(() => {
    if (screen === "share-analyzing") {
      const t = setTimeout(() => setScreen("share-review"), 1600);
      return () => clearTimeout(t);
    }
    if (screen === "need-analyzing") {
      const t = setTimeout(() => {
        setQuery("Panadol");
        setNeedSource("scan");
        setScreen("need-results");
      }, 1600);
      return () => clearTimeout(t);
    }
  }, [screen]);

  const openDetail = (id: string, from: "need-results" | "browse") => {
    setSelectedId(id);
    setDetailFrom(from);
    setScreen("need-detail");
  };

  if (screen === "stats") {
    return (
      <div className="min-h-screen pb-8">
        <StatsDashboard onBack={() => setScreen("home")} />
      </div>
    );
  }

  return (
    <div className="px-4 py-8 sm:py-12">
      <div className="mx-auto mb-8 max-w-xl text-center mm-enter">
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--mm-muted)]">
          Interactive mock
        </p>
        <h1 className="mt-2 text-[34px] font-semibold tracking-tight text-[var(--mm-ink)] sm:text-[40px]">
          Remedy
        </h1>
        <p className="mx-auto mt-2 max-w-md text-[17px] leading-snug text-[var(--mm-muted)]">
          Share sealed surplus, browse the board, or find the same molecule nearby.
        </p>
        <button
          type="button"
          onClick={() => setScreen("stats")}
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[14px] font-semibold text-[var(--mm-blue)] shadow-[var(--mm-shadow)] ring-1 ring-black/[0.04] transition hover:-translate-y-0.5"
        >
          Impact dashboard →
        </button>
      </div>

      <PhoneShell
        topSlot={
          <NostrLoginBar
            session={nostrSession}
            onOpenLogin={() => setNostrLoginOpen(true)}
            onLogout={() => setNostrSession(null)}
          />
        }
      >
        {screen === "home" && (
          <Home
            nostrSession={nostrSession}
            onConnectNostr={() => setNostrLoginOpen(true)}
            onShare={() => setScreen("share-capture")}
            onNeed={() => setScreen("need-search")}
            onBrowse={() => setScreen("browse")}
            onStats={() => setScreen("stats")}
          />
        )}
        {screen === "share-capture" && (
          <ShareCapture
            onBack={() => setScreen("home")}
            onCapture={() => setScreen("share-analyzing")}
          />
        )}
        {screen === "share-analyzing" && <ShareAnalyzing />}
        {screen === "share-review" && (
          <ShareReview
            loggedIn={Boolean(nostrSession)}
            onBack={() => setScreen("share-capture")}
            onRetake={() => setScreen("share-capture")}
            onNeedLogin={() => setNostrLoginOpen(true)}
            onContinue={() => {
              setGpsStatus("idle");
              setScreen("share-location");
            }}
          />
        )}
        {screen === "share-location" && (
          <ShareLocation
            area={shareArea}
            setArea={setShareArea}
            fuzzyKm={shareFuzzyKm}
            setFuzzyKm={setShareFuzzyKm}
            gpsStatus={gpsStatus}
            setGpsStatus={setGpsStatus}
            loggedIn={Boolean(nostrSession)}
            onBack={() => setScreen("share-review")}
            onNeedLogin={() => setNostrLoginOpen(true)}
            onPost={() => setScreen("share-done")}
          />
        )}
        {screen === "share-done" && (
          <ShareDone
            identity={nostrSession?.display}
            area={`${shareArea} · ~${shareFuzzyKm.toFixed(1)} km approx`}
            onHome={() => setScreen("home")}
            onNeed={() => setScreen("need-search")}
            onBrowse={() => setScreen("browse")}
          />
        )}
        {screen === "browse" && (
          <BrowseListings
            listings={browseListings}
            filter={browseFilter}
            setFilter={setBrowseFilter}
            view={browseView}
            setView={setBrowseView}
            onBack={() => setScreen("home")}
            onSelect={(id) => openDetail(id, "browse")}
          />
        )}
        {screen === "need-search" && (
          <NeedSearch
            query={query}
            setQuery={setQuery}
            radius={radius}
            setRadius={setRadius}
            onBack={() => setScreen("home")}
            onScan={() => setScreen("need-scan")}
            onSearch={() => {
              setNeedSource("type");
              setScreen("need-results");
            }}
          />
        )}
        {screen === "need-scan" && (
          <NeedScan
            onBack={() => setScreen("need-search")}
            onCapture={() => setScreen("need-analyzing")}
          />
        )}
        {screen === "need-analyzing" && (
          <ShareAnalyzing
            title="Reading your old pack…"
            subtitle="AI finds the molecule so we can match surplus nearby."
          />
        )}
        {screen === "need-results" && (
          <NeedResults
            query={query}
            source={needSource}
            normalizedLabel={normalized?.label ?? query}
            note={normalized?.note}
            matches={matches}
            onBack={() => setScreen("need-search")}
            onSelect={(id) => openDetail(id, "need-results")}
          />
        )}
        {screen === "need-detail" && (
          <NeedDetail
            listing={selected}
            needLabel={detailFrom === "need-results" ? normalized?.label ?? "Panadol" : undefined}
            onBack={() => setScreen(detailFrom)}
            onHome={() => setScreen("home")}
            onInAppChat={() => setScreen("in-app-chat")}
          />
        )}
        {screen === "in-app-chat" && (
          <InAppChat
            listing={selected}
            onBack={() => setScreen("need-detail")}
            onHome={() => setScreen("home")}
          />
        )}
      </PhoneShell>

      <NostrLoginSheet
        open={nostrLoginOpen}
        onClose={() => setNostrLoginOpen(false)}
        onLogin={setNostrSession}
      />

      <FaqAndDisclaimer />
    </div>
  );
}

function FaqAndDisclaimer() {
  const faqs = [
    {
      q: "Is Remedy a pharmacy?",
      a: "No. It’s a mutual-aid board to find sealed surplus nearby. You meet in person and verify the pack yourself.",
    },
    {
      q: "Why approximate location?",
      a: "We never show your exact home. GPS can suggest a neighborhood name; listings use a fuzzy area circle only.",
    },
    {
      q: "What does the photo watermark mean?",
      a: "The pack photo is marked with the poster’s npub so the image stays tied to their Nostr identity.",
    },
    {
      q: "Is this medical advice?",
      a: "No. Remedy does not diagnose, prescribe, or replace a pharmacist or doctor. When unsure, ask a professional.",
    },
  ];

  return (
    <section className="mx-auto mt-12 w-full max-w-xl px-1 pb-10 mm-enter">
      <h2 className="text-center text-[28px] font-semibold tracking-tight text-[var(--mm-ink)]">
        FAQ
      </h2>
      <div className="mt-5 space-y-3">
        {faqs.map((item) => (
          <details
            key={item.q}
            className="group rounded-[22px] bg-white p-4 shadow-[var(--mm-shadow)] ring-1 ring-black/[0.04] open:pb-4"
          >
            <summary className="cursor-pointer list-none text-[16px] font-semibold tracking-tight text-[var(--mm-ink)] marker:content-none [&::-webkit-details-marker]:hidden">
              <span className="flex items-center justify-between gap-3">
                {item.q}
                <span className="text-[var(--mm-muted)] transition group-open:rotate-45">+</span>
              </span>
            </summary>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--mm-muted)]">{item.a}</p>
          </details>
        ))}
      </div>

      <div className="mt-8 rounded-[22px] bg-[#1d1d1f] px-5 py-5 text-white">
        <h3 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white/55">
          Disclaimer
        </h3>
        <p className="mt-3 text-[14px] leading-relaxed text-white/80">
          Remedy is a demo mutual-aid tool, not a pharmacy, marketplace, or medical service. Listings
          are gifts between neighbors — no sales. Always check seal, expiry, and suitability in person.
          Approximate areas protect privacy; never share your home address in-app. Photos may carry an
          npub watermark. You are responsible for complying with local law. If you need urgent care,
          contact emergency services or a licensed clinician.
        </p>
      </div>
    </section>
  );
}

function Home({
  nostrSession,
  onConnectNostr,
  onShare,
  onNeed,
  onBrowse,
  onStats,
}: {
  nostrSession: NostrSession | null;
  onConnectNostr: () => void;
  onShare: () => void;
  onNeed: () => void;
  onBrowse: () => void;
  onStats: () => void;
}) {
  return (
    <div className="flex min-h-full flex-col px-5 pb-8">
      <TopBar />
      <div className="mm-enter mt-4 flex flex-1 flex-col">
        {!nostrSession && (
          <button
            type="button"
            onClick={onConnectNostr}
            className="mb-4 flex w-full items-center justify-between rounded-2xl bg-white px-4 py-3 text-left shadow-[var(--mm-shadow)] ring-1 ring-black/[0.04]"
          >
            <span>
              <span className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--mm-blue)]">
                Nostr
              </span>
              <span className="text-[15px] font-semibold">Connect to publish listings</span>
            </span>
            <span className="text-[var(--mm-blue)]">Connect →</span>
          </button>
        )}
        <p className="text-[15px] font-medium text-[var(--mm-muted)]">When shelves empty</p>
        <h2 className="mt-1 text-[28px] font-semibold leading-[1.1] tracking-tight">
          Find the molecule.
          <br />
          Not just the brand.
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--mm-muted)]">
          Crisis breaks the supply chain. Surplus sits at home. Remedy helps willing neighbors share sealed packs safely.
        </p>

        <div className="mt-6 space-y-3 mm-enter-delay">
          <button
            type="button"
            onClick={onShare}
            className="group w-full rounded-[28px] bg-white p-4 text-left shadow-[var(--mm-shadow)] ring-1 ring-black/[0.04] transition hover:-translate-y-0.5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--mm-blue)]">
                  Share
                </div>
                <div className="mt-1 text-[20px] font-semibold tracking-tight">I have surplus</div>
                <p className="mt-1 text-[14px] text-[var(--mm-muted)]">
                  Photo a sealed pack. AI reads it. Post to the board.
                </p>
              </div>
              <span className="mt-1 text-[22px] text-[var(--mm-blue)] transition group-hover:translate-x-0.5">
                →
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onBrowse}
            className="group w-full rounded-[28px] bg-white p-4 text-left shadow-[var(--mm-shadow)] ring-1 ring-black/[0.04] transition hover:-translate-y-0.5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--mm-blue)]">
                  Browse
                </div>
                <div className="mt-1 text-[20px] font-semibold tracking-tight">See listings nearby</div>
                <p className="mt-1 text-[14px] text-[var(--mm-muted)]">
                  Scroll the board — sealed packs with fuzzy areas.
                </p>
              </div>
              <span className="mt-1 text-[22px] text-[var(--mm-blue)] transition group-hover:translate-x-0.5">
                →
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onNeed}
            className="group w-full rounded-[28px] bg-[#1d1d1f] p-4 text-left text-white shadow-[var(--mm-shadow-lg)] transition hover:-translate-y-0.5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-white/55">
                  Need
                </div>
                <div className="mt-1 text-[20px] font-semibold tracking-tight">I need medicine</div>
                <p className="mt-1 text-[14px] text-white/65">
                  Scan an old pack or type — match the molecule nearby.
                </p>
              </div>
              <span className="mt-1 text-[22px] text-white/80 transition group-hover:translate-x-0.5">
                →
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onStats}
            className="group w-full rounded-[28px] bg-gradient-to-br from-[rgba(0,113,227,0.12)] to-white p-4 text-left shadow-[var(--mm-shadow)] ring-1 ring-black/[0.04] transition hover:-translate-y-0.5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--mm-blue)]">
                  Impact
                </div>
                <div className="mt-1 text-[20px] font-semibold tracking-tight">Dashboard &amp; achievements</div>
                <p className="mt-1 text-[14px] text-[var(--mm-muted)]">
                  World map · who shared · who needs · celebrate wins.
                </p>
              </div>
              <span className="mt-1 text-[22px] text-[var(--mm-blue)] transition group-hover:translate-x-0.5">
                →
              </span>
            </div>
          </button>
        </div>

        <p className="mt-auto pt-6 text-center text-[12px] text-[var(--mm-muted)]">
          Not Rx · Not sales · Fuzzy area · Pharmacist trust
        </p>
      </div>
    </div>
  );
}

function ShareCapture({
  onBack,
  onCapture,
}: {
  onBack: () => void;
  onCapture: () => void;
}) {
  return (
    <div className="flex min-h-full flex-col px-5 pb-8">
      <TopBar title="Share" onBack={onBack} />
      <div className="mm-enter mt-4 flex flex-1 flex-col">
        <div className="relative overflow-hidden rounded-[28px] bg-[#111] shadow-[var(--mm-shadow-lg)]">
          <div className="aspect-[3/4] bg-[radial-gradient(circle_at_30%_20%,#2a3340,transparent_45%),linear-gradient(160deg,#1a1f27,#0d0f13)] p-5">
            <div className="flex h-full flex-col items-center justify-center rounded-[22px] border border-dashed border-white/25 bg-white/[0.03]">
              <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 mm-pulse">
                <CameraIcon />
              </div>
              <p className="text-[17px] font-semibold text-white">Point at a sealed box</p>
              <p className="mt-1 max-w-[16rem] text-center text-[14px] text-white/55">
                Demo capture uses Febradol · paracetamol 500 mg
              </p>
            </div>
          </div>
        </div>
        <div className="mt-auto space-y-3 pt-6">
          <PrimaryButton onClick={onCapture}>Capture photo</PrimaryButton>
          <SecondaryButton onClick={onBack}>Cancel</SecondaryButton>
        </div>
      </div>
    </div>
  );
}

function ShareAnalyzing({
  title = "Reading the pack…",
  subtitle = "AI extracts brand, molecule, strength, form, and expiry.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className="flex min-h-full flex-col items-center justify-center px-8 text-center">
      <div className="relative mb-6 h-16 w-16">
        <div className="absolute inset-0 rounded-full bg-[rgba(0,113,227,0.15)] mm-pulse" />
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-[var(--mm-shadow)]">
          <div className="h-7 w-7 rounded-full border-2 border-[var(--mm-blue)] border-t-transparent animate-spin" />
        </div>
      </div>
      <h2 className="text-[24px] font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 text-[15px] text-[var(--mm-muted)]">{subtitle}</p>
      <div className="mt-8 w-full max-w-xs space-y-2">
        <div className="h-3 rounded-full mm-shimmer" />
        <div className="h-3 w-4/5 rounded-full mm-shimmer" />
        <div className="h-3 w-2/3 rounded-full mm-shimmer" />
      </div>
    </div>
  );
}

function ShareReview({
  loggedIn,
  onBack,
  onRetake,
  onNeedLogin,
  onContinue,
}: {
  loggedIn: boolean;
  onBack: () => void;
  onRetake: () => void;
  onNeedLogin: () => void;
  onContinue: () => void;
}) {
  const rows = [
    ["Medicine", DEMO_SHARE.brand],
    ["Molecule", `${DEMO_SHARE.inn} ${DEMO_SHARE.strength}`],
    ["Form", DEMO_SHARE.form],
    ["Expiry", DEMO_SHARE.expiry],
    ["Pack", "Sealed"],
  ];

  return (
    <div className="flex min-h-full flex-col px-5 pb-8">
      <TopBar title="Confirm" onBack={onBack} trailing={<Pill tone="green">Ready</Pill>} />
      <div className="mm-enter mt-3 flex flex-1 flex-col gap-4">
        <div className="overflow-hidden rounded-[24px] bg-gradient-to-br from-[#d8e8f8] to-[#eef3f8] p-4 ring-1 ring-black/[0.04]">
          <div className="rounded-2xl bg-white/70 p-4 backdrop-blur">
            <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--mm-muted)]">
              Photo preview
            </div>
            <div className="mt-2 text-[28px] font-semibold tracking-tight">{DEMO_SHARE.brand}</div>
            <div className="text-[15px] text-[var(--mm-muted)]">
              {DEMO_SHARE.inn} · {DEMO_SHARE.strength} · {DEMO_SHARE.form}
            </div>
          </div>
        </div>

        <Card className="!p-0 overflow-hidden">
          {rows.map(([label, value], i) => (
            <div
              key={label}
              className={`flex items-center justify-between px-4 py-3.5 ${
                i < rows.length - 1 ? "border-b border-black/[0.06]" : ""
              }`}
            >
              <span className="text-[15px] text-[var(--mm-muted)]">{label}</span>
              <span className="text-[15px] font-semibold">{value}</span>
            </div>
          ))}
        </Card>

        <p className="text-[13px] leading-relaxed text-[var(--mm-muted)]">
          Next: add an approximate area from GPS (never exact home). Photo gets your npub watermark.
        </p>

        {!loggedIn && (
          <button
            type="button"
            onClick={onNeedLogin}
            className="rounded-2xl bg-[rgba(0,113,227,0.08)] px-4 py-3 text-left text-[14px] font-semibold text-[var(--mm-blue)]"
          >
            Connect Nostr to continue →
          </button>
        )}

        <div className="mt-auto grid grid-cols-2 gap-3 pt-2">
          <SecondaryButton onClick={onRetake}>Retake</SecondaryButton>
          <PrimaryButton onClick={loggedIn ? onContinue : onNeedLogin}>
            {loggedIn ? "Add location" : "Login"}
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}

function ShareLocation({
  area,
  setArea,
  fuzzyKm,
  setFuzzyKm,
  gpsStatus,
  setGpsStatus,
  loggedIn,
  onBack,
  onNeedLogin,
  onPost,
}: {
  area: string;
  setArea: (a: string) => void;
  fuzzyKm: number;
  setFuzzyKm: (n: number) => void;
  gpsStatus: "idle" | "locating" | "ready" | "denied";
  setGpsStatus: (s: "idle" | "locating" | "ready" | "denied") => void;
  loggedIn: boolean;
  onBack: () => void;
  onNeedLogin: () => void;
  onPost: () => void;
}) {
  const center = AREA_COORDS[area] ?? { x: 50, y: 50 };

  const useGps = () => {
    setGpsStatus("locating");
    window.setTimeout(() => {
      setArea("Hamra");
      setGpsStatus("ready");
    }, 1200);
  };

  return (
    <div className="flex min-h-full flex-col px-5 pb-8">
      <TopBar title="Location" onBack={onBack} trailing={<Pill tone="gray">Approx</Pill>} />
      <div className="mm-enter mt-3 flex flex-1 flex-col gap-4">
        <h2 className="text-[24px] font-semibold tracking-tight">Approximate area</h2>
        <p className="text-[14px] text-[var(--mm-muted)]">
          GPS fills a neighborhood name — we only publish a fuzzy circle, never your exact pin.
        </p>

        <ListingMap
          className="h-48"
          fuzzyCenter={{ ...center, label: area }}
          fuzzyRadiusPct={8 + fuzzyKm * 4}
        />

        <PrimaryButton onClick={useGps} disabled={gpsStatus === "locating"}>
          {gpsStatus === "locating"
            ? "Reading GPS…"
            : gpsStatus === "ready"
              ? "Refresh GPS area"
              : "Use GPS for area name"}
        </PrimaryButton>

        {gpsStatus === "ready" && (
          <Card className="bg-[rgba(52,199,89,0.1)]">
            <div className="text-[13px] font-semibold text-[#248a3d]">GPS suggested</div>
            <div className="mt-1 text-[20px] font-semibold tracking-tight">{area}</div>
            <div className="mt-1 text-[13px] text-[var(--mm-muted)]">
              Populated from approximate coordinates · not exact home
            </div>
          </Card>
        )}

        <div>
          <div className="mb-2 text-[13px] font-semibold text-[var(--mm-muted)]">Or pick area</div>
          <div className="flex flex-wrap gap-2">
            {AREA_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setArea(opt);
                  setGpsStatus("ready");
                }}
                className={`rounded-full px-3.5 py-2 text-[14px] font-semibold ${
                  area === opt
                    ? "bg-[var(--mm-ink)] text-white"
                    : "bg-white text-[var(--mm-ink)] shadow-[var(--mm-shadow)] ring-1 ring-black/[0.05]"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <Card>
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-semibold">Fuzzy radius</span>
            <span className="text-[15px] text-[var(--mm-blue)]">~{fuzzyKm.toFixed(1)} km</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={3}
            step={0.1}
            value={fuzzyKm}
            onChange={(e) => setFuzzyKm(Number(e.target.value))}
            className="mt-4 w-full accent-[var(--mm-blue)]"
          />
          <p className="mt-2 text-[12px] text-[var(--mm-muted)]">
            Listing shows “{area} · approx” — circle only, no street address.
          </p>
        </Card>

        <div className="mt-auto space-y-3 pt-2">
          <PrimaryButton
            onClick={loggedIn ? onPost : onNeedLogin}
            disabled={gpsStatus === "locating"}
          >
            {loggedIn ? "Post listing" : "Login to post"}
          </PrimaryButton>
          <SecondaryButton onClick={onBack}>Back</SecondaryButton>
        </div>
      </div>
    </div>
  );
}

function ShareDone({
  identity,
  area,
  onHome,
  onNeed,
  onBrowse,
}: {
  identity?: string;
  area: string;
  onHome: () => void;
  onNeed: () => void;
  onBrowse: () => void;
}) {
  return (
    <div className="flex min-h-full flex-col px-5 pb-8">
      <TopBar title="Shared" trailing={<Pill tone="green">Live</Pill>} />
      <div className="mm-enter flex flex-1 flex-col items-center justify-center text-center">
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[rgba(52,199,89,0.15)] text-3xl text-[#248a3d]">
          ✓
        </div>
        <h2 className="text-[28px] font-semibold tracking-tight">Listing posted</h2>
        <p className="mt-2 max-w-xs text-[16px] text-[var(--mm-muted)]">
          {DEMO_SHARE.brand} is on the board for 14 days near {area}.
        </p>
        <Card className="mt-6 w-full text-left">
          <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--mm-muted)]">
            Visible as
          </div>
          <div className="mt-1 text-[20px] font-semibold">
            {DEMO_SHARE.inn} {DEMO_SHARE.strength} · {DEMO_SHARE.form}
          </div>
          <div className="mt-1 text-[14px] text-[var(--mm-muted)]">Brand: {DEMO_SHARE.brand}</div>
          {identity && (
            <div className="mt-2 text-[13px] font-semibold text-[var(--mm-blue)]">
              Posted by {identity}
            </div>
          )}
        </Card>
      </div>
      <div className="space-y-3">
        <PrimaryButton onClick={onBrowse}>Browse listings</PrimaryButton>
        <SecondaryButton onClick={onNeed}>Try Need flow</SecondaryButton>
        <SecondaryButton onClick={onHome}>Back home</SecondaryButton>
      </div>
    </div>
  );
}

function BrowseListings({
  listings,
  filter,
  setFilter,
  view,
  setView,
  onBack,
  onSelect,
}: {
  listings: typeof LISTINGS;
  filter: "all" | "paracetamol" | "other";
  setFilter: (f: "all" | "paracetamol" | "other") => void;
  view: "list" | "map";
  setView: (v: "list" | "map") => void;
  onBack: () => void;
  onSelect: (id: string) => void;
}) {
  const chips: { id: typeof filter; label: string }[] = [
    { id: "all", label: "All" },
    { id: "paracetamol", label: "Paracetamol" },
    { id: "other", label: "Other" },
  ];

  return (
    <div className="flex min-h-full flex-col px-5 pb-8">
      <TopBar title="Browse" onBack={onBack} trailing={<Pill tone="gray">{listings.length}</Pill>} />
      <div className="mm-enter mt-2 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[24px] font-semibold tracking-tight">Listings nearby</h2>
            <p className="mt-1 text-[14px] text-[var(--mm-muted)]">
              Approximate areas only — sealed packs on the board.
            </p>
          </div>
          <div className="flex shrink-0 rounded-full bg-black/[0.06] p-1">
            <button
              type="button"
              onClick={() => setView("list")}
              className={`rounded-full px-3 py-1.5 text-[13px] font-semibold ${
                view === "list" ? "bg-white shadow-sm" : "text-[var(--mm-muted)]"
              }`}
            >
              List
            </button>
            <button
              type="button"
              onClick={() => setView("map")}
              className={`rounded-full px-3 py-1.5 text-[13px] font-semibold ${
                view === "map" ? "bg-white shadow-sm" : "text-[var(--mm-muted)]"
              }`}
            >
              Map
            </button>
          </div>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {chips.map((chip) => {
            const active = filter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setFilter(chip.id)}
                className={`shrink-0 rounded-full px-3.5 py-2 text-[14px] font-semibold transition ${
                  active
                    ? "bg-[var(--mm-ink)] text-white"
                    : "bg-white text-[var(--mm-ink)] shadow-[var(--mm-shadow)] ring-1 ring-black/[0.05]"
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        {view === "map" ? (
          <div className="mt-4 flex flex-1 flex-col gap-3">
            <ListingMap
              className="min-h-[280px] flex-1"
              listings={listings}
              onSelect={onSelect}
            />
            <p className="text-center text-[12px] text-[var(--mm-muted)]">
              Pins are neighborhood centroids — tap a label to open the listing.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {listings.length === 0 && (
              <Card>
                <p className="text-[15px] text-[var(--mm-muted)]">No listings in this filter.</p>
              </Card>
            )}
            {listings.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelect(m.id)}
                className="w-full rounded-[22px] bg-white p-3 text-left shadow-[var(--mm-shadow)] ring-1 ring-black/[0.04] transition hover:-translate-y-0.5"
              >
                <div className="flex items-start gap-3">
                  <PackPhoto listing={m} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="text-[18px] font-semibold tracking-tight">{m.brand}</div>
                    <div className="mt-0.5 text-[13px] text-[var(--mm-muted)]">
                      {m.inn} · {m.strength} · {m.form}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <Pill tone="gray">
                        {m.area} · {m.distanceKm} km
                      </Pill>
                      {m.pharmCheck && <Pill tone="green">PharmCheck</Pill>}
                    </div>
                    <div className="mt-2 truncate text-[11px] text-[var(--mm-muted)]">
                      Photo · {m.publisherNpub}
                    </div>
                  </div>
                  <span className="text-[var(--mm-blue)]">›</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function NeedSearch({
  query,
  setQuery,
  radius,
  setRadius,
  onBack,
  onScan,
  onSearch,
}: {
  query: string;
  setQuery: (v: string) => void;
  radius: number;
  setRadius: (v: number) => void;
  onBack: () => void;
  onScan: () => void;
  onSearch: () => void;
}) {
  return (
    <div className="flex min-h-full flex-col px-5 pb-8">
      <TopBar title="Need" onBack={onBack} trailing={<Pill tone="gray">Demo</Pill>} />
      <div className="mm-enter mt-4 flex flex-1 flex-col">
        <h2 className="text-[28px] font-semibold tracking-tight">What are you looking for?</h2>
        <p className="mt-2 text-[15px] text-[var(--mm-muted)]">
          Scan an old pack or type a brand — we’ll match the molecule.
        </p>

        <button
          type="button"
          onClick={onScan}
          className="mt-5 flex w-full items-center gap-4 rounded-[24px] bg-[#1d1d1f] p-4 text-left text-white shadow-[var(--mm-shadow-lg)] transition active:scale-[0.99]"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10">
            <CameraIcon className="h-6 w-6 text-white" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-white/55">
              Camera
            </span>
            <span className="mt-0.5 block text-[18px] font-semibold tracking-tight">
              Scan old medicine
            </span>
            <span className="mt-0.5 block text-[13px] text-white/60">
              Photo the empty box you used to buy.
            </span>
          </span>
          <span className="text-white/70">→</span>
        </button>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-black/10" />
          <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--mm-muted)]">
            or type
          </span>
          <div className="h-px flex-1 bg-black/10" />
        </div>

        <div>
          <Field
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Panadol"
            aria-label="Medicine search"
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Panadol", "Paracetamol", "Febradol"].map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setQuery(chip)}
              className="rounded-full bg-white px-3.5 py-2 text-[14px] font-medium shadow-[var(--mm-shadow)] ring-1 ring-black/[0.05]"
            >
              {chip}
            </button>
          ))}
        </div>

        <Card className="mt-5">
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-semibold">Search radius</span>
            <span className="text-[15px] text-[var(--mm-blue)]">{radius} km</span>
          </div>
          <input
            type="range"
            min={1}
            max={25}
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="mt-4 w-full accent-[var(--mm-blue)]"
          />
          <div className="mt-1 flex justify-between text-[12px] text-[var(--mm-muted)]">
            <span>1 km</span>
            <span>25 km</span>
          </div>
        </Card>

        <div className="mt-auto pt-6">
          <PrimaryButton onClick={onSearch} disabled={!query.trim()}>
            Find matches
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}

function NeedScan({ onBack, onCapture }: { onBack: () => void; onCapture: () => void }) {
  return (
    <div className="flex min-h-full flex-col px-5 pb-8">
      <TopBar title="Scan need" onBack={onBack} trailing={<Pill>Camera</Pill>} />
      <div className="mm-enter mt-4 flex flex-1 flex-col">
        <div className="relative overflow-hidden rounded-[28px] bg-[#111] shadow-[var(--mm-shadow-lg)]">
          <div className="aspect-[3/4] bg-[radial-gradient(circle_at_70%_20%,#2a3340,transparent_45%),linear-gradient(160deg,#1a1f27,#0d0f13)] p-5">
            <div className="flex h-full flex-col items-center justify-center rounded-[22px] border border-dashed border-white/25 bg-white/[0.03]">
              <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 mm-pulse">
                <CameraIcon />
              </div>
              <p className="text-[17px] font-semibold text-white">Scan the old pack</p>
              <p className="mt-1 max-w-[16rem] text-center text-[14px] text-white/55">
                Demo reads Panadol → matches Febradol nearby (same molecule)
              </p>
            </div>
          </div>
        </div>
        <div className="mt-auto space-y-3 pt-6">
          <PrimaryButton onClick={onCapture}>Capture photo</PrimaryButton>
          <SecondaryButton onClick={onBack}>Type instead</SecondaryButton>
        </div>
      </div>
    </div>
  );
}

function NeedResults({
  query,
  source,
  normalizedLabel,
  note,
  matches,
  onBack,
  onSelect,
}: {
  query: string;
  source: "type" | "scan";
  normalizedLabel: string;
  note?: string;
  matches: typeof LISTINGS;
  onBack: () => void;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="flex min-h-full flex-col px-5 pb-8">
      <TopBar title="Matches" onBack={onBack} />
      <div className="mm-enter mt-2 flex flex-1 flex-col">
        <Card className="bg-gradient-to-br from-white to-[#f2f7fd]">
          <div className="flex items-center justify-between gap-2">
            <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--mm-muted)]">
              {source === "scan" ? "Scanned pack" : "You typed"}
            </div>
            {source === "scan" && <Pill tone="blue">Camera</Pill>}
          </div>
          <div className="mt-1 text-[22px] font-semibold tracking-tight">{query}</div>
          <div className="mt-1 text-[15px] text-[var(--mm-blue)]">{normalizedLabel}</div>
          {note && <p className="mt-2 text-[13px] text-[var(--mm-muted)]">{note}</p>}
        </Card>

        <div className="mt-5 space-y-3">
          {matches.length === 0 && (
            <Card>
              <p className="text-[15px] text-[var(--mm-muted)]">
                No demo matches in this radius. Try “Panadol” and a wider radius.
              </p>
            </Card>
          )}
          {matches.map((m, i) => (
            <button
              key={m.id}
              type="button"
              onClick={() => onSelect(m.id)}
              className="w-full rounded-[22px] bg-white p-3 text-left shadow-[var(--mm-shadow)] ring-1 ring-black/[0.04] transition hover:-translate-y-0.5"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <div className="flex items-start gap-3">
                <PackPhoto listing={m} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="text-[18px] font-semibold tracking-tight">{m.brand}</div>
                  <div className="mt-0.5 text-[13px] text-[var(--mm-muted)]">
                    {m.inn} · {m.strength} · {m.form}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Pill tone="gray">
                      {m.area} · {m.distanceKm} km
                    </Pill>
                    {m.pharmCheck && <Pill tone="green">PharmCheck</Pill>}
                  </div>
                  <div className="mt-2 truncate text-[11px] text-[var(--mm-muted)]">
                    Photo · {m.publisherNpub}
                  </div>
                </div>
                <span className="text-[var(--mm-blue)]">›</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function NeedDetail({
  listing,
  needLabel,
  onBack,
  onHome,
  onInAppChat,
}: {
  listing: (typeof LISTINGS)[number];
  needLabel?: string;
  onBack: () => void;
  onHome: () => void;
  onInAppChat: () => void;
}) {
  const waMessage = needLabel
    ? `Hi — I saw your ${listing.brand} listing on Remedy (same as ${needLabel}). Can we meet in a public place?`
    : `Hi — I saw your ${listing.brand} listing on Remedy. Can we meet in a public place?`;
  const wa = `https://wa.me/?text=${encodeURIComponent(waMessage)}`;

  return (
    <div className="flex min-h-full flex-col px-5 pb-8">
      <TopBar
        title={needLabel ? "Match" : "Listing"}
        onBack={onBack}
        trailing={<Pill tone="green">{needLabel ? "Equivalent" : "Sealed"}</Pill>}
      />
      <div className="mm-enter mt-3 flex flex-1 flex-col gap-4">
        <PackPhoto listing={listing} size="lg" />
        <p className="text-[12px] text-[var(--mm-muted)]">
          Original pack photo with owner npub watermark — {listing.publisherNpub}
        </p>

        {needLabel ? (
          <Card>
            <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--mm-muted)]">
              Why this matches
            </div>
            <p className="mt-2 text-[17px] leading-snug">
              You need <span className="font-semibold">{needLabel}</span>. This listing is{" "}
              <span className="font-semibold">{listing.brand}</span> — same active ingredient, strength, and form.
            </p>
          </Card>
        ) : (
          <Card className="bg-gradient-to-br from-white to-[#f2f7fd]">
            <div className="text-[28px] font-semibold tracking-tight">{listing.brand}</div>
            <p className="mt-1 text-[15px] text-[var(--mm-muted)]">
              {listing.inn} · {listing.strength} · {listing.form}
            </p>
          </Card>
        )}

        <Card className="!p-0 overflow-hidden">
          {[
            ["Brand", listing.brand],
            ["Molecule", `${listing.inn} ${listing.strength}`],
            ["Form", listing.form],
            ["Expiry", listing.expiry],
            ["Pack", listing.sealed ? "Sealed" : "Opened"],
            ["Area", `${listing.area} · ~${listing.distanceKm} km`],
            ["Poster", listing.publisherDisplay],
            ["Trust", listing.pharmCheck ?? "Community listing"],
          ].map(([label, value], i, arr) => (
            <div
              key={label}
              className={`flex items-center justify-between px-4 py-3.5 ${
                i < arr.length - 1 ? "border-b border-black/[0.06]" : ""
              }`}
            >
              <span className="text-[15px] text-[var(--mm-muted)]">{label}</span>
              <span className="max-w-[58%] truncate text-right text-[15px] font-semibold">{value}</span>
            </div>
          ))}
        </Card>

        <div className="mt-auto space-y-3 pt-2">
          <PrimaryButton onClick={onInAppChat}>Contact in app</PrimaryButton>
          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center justify-center rounded-full bg-black/[0.06] px-5 py-3.5 text-[17px] font-semibold text-[var(--mm-ink)] transition active:scale-[0.98]"
          >
            Contact on WhatsApp
          </a>
          <SecondaryButton onClick={onHome}>Done</SecondaryButton>
        </div>
      </div>
    </div>
  );
}

function InAppChat({
  listing,
  onBack,
  onHome,
}: {
  listing: (typeof LISTINGS)[number];
  onBack: () => void;
  onHome: () => void;
}) {
  const [draft, setDraft] = useState(
    `Hi — interested in your sealed ${listing.brand}. Can we meet somewhere public?`,
  );
  const [sent, setSent] = useState(false);

  return (
    <div className="flex min-h-full flex-col px-5 pb-8">
      <TopBar title="In-app" onBack={onBack} trailing={<Pill tone="blue">Nostr</Pill>} />
      <div className="mm-enter mt-3 flex flex-1 flex-col gap-4">
        <Card className="flex items-center gap-3">
          <PackPhoto listing={listing} size="sm" />
          <div className="min-w-0">
            <div className="truncate text-[16px] font-semibold">{listing.brand}</div>
            <div className="truncate text-[13px] text-[var(--mm-muted)]">
              {listing.publisherDisplay} · {listing.publisherNpub}
            </div>
          </div>
        </Card>

        <div className="flex flex-1 flex-col gap-3 rounded-[22px] bg-white p-4 shadow-[var(--mm-shadow)] ring-1 ring-black/[0.04]">
          <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-black/[0.05] px-3.5 py-2.5 text-[14px] text-[var(--mm-ink)]">
            Listing is still available near {listing.area}. Prefer a café meetup.
          </div>
          {sent && (
            <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-[var(--mm-blue)] px-3.5 py-2.5 text-[14px] text-white">
              {draft}
            </div>
          )}
        </div>

        {!sent ? (
          <>
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={3}
              className="w-full resize-none rounded-2xl border border-transparent bg-white px-4 py-3 text-[15px] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08)] outline-none focus:shadow-[inset_0_0_0_2px_var(--mm-blue)]"
            />
            <PrimaryButton onClick={() => setSent(true)} disabled={!draft.trim()}>
              Send in-app message
            </PrimaryButton>
          </>
        ) : (
          <>
            <p className="text-center text-[13px] text-[var(--mm-muted)]">
              Message sent on Nostr DM (demo). Suggest a public meetup.
            </p>
            <PrimaryButton onClick={onHome}>Done</PrimaryButton>
          </>
        )}
      </div>
    </div>
  );
}
