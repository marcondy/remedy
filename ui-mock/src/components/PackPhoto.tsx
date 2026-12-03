import type { Listing } from "@/lib/mock-data";

const TONES: Record<string, string> = {
  Febradol: "from-[#0f6b5c] to-[#1a8f7a]",
  Adol: "from-[#1d4ed8] to-[#3b82f6]",
  Doliprane: "from-[#b45309] to-[#f59e0b]",
  Brufen: "from-[#7c3aed] to-[#a78bfa]",
  "ORS Lemon": "from-[#ca8a04] to-[#facc15]",
  Panadol: "from-[#0e7490] to-[#22d3ee]",
};

export function PackPhoto({
  listing,
  size = "md",
}: {
  listing: Listing;
  size?: "sm" | "md" | "lg";
}) {
  const height = size === "sm" ? "h-16 w-16" : size === "lg" ? "h-44 w-full" : "h-20 w-20";
  const tone = TONES[listing.brand] ?? "from-[#334155] to-[#64748b]";

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br ${tone} ${height} shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18)]`}
      aria-label={`${listing.brand} pack photo watermarked with ${listing.publisherNpub}`}
    >
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage:
          "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.45), transparent 40%), linear-gradient(135deg, transparent 40%, rgba(0,0,0,0.2))",
      }} />
      <div className="relative flex h-full flex-col justify-between p-2.5 text-white">
        <div className={`font-semibold leading-tight ${size === "lg" ? "text-[18px]" : "text-[10px]"}`}>
          {listing.brand}
        </div>
        {size !== "sm" && (
          <div className={`${size === "lg" ? "text-[13px]" : "text-[9px]"} text-white/80`}>
            {listing.inn}
            <br />
            {listing.strength}
          </div>
        )}
      </div>

      {/* Diagonal npub watermark over original pack image */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        aria-hidden
      >
        <div
          className={`rotate-[-28deg] whitespace-nowrap font-semibold tracking-[0.08em] text-white/45 ${
            size === "lg" ? "text-[13px]" : "text-[8px]"
          }`}
        >
          {listing.publisherNpub}
          <span className="mx-3 opacity-50">·</span>
          {listing.publisherNpub}
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-1.5 right-1.5 rounded bg-black/35 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wide text-white/90">
        Watermarked
      </div>
    </div>
  );
}
