# Remedy — Captain → Dev Team Brief

**Copy-paste this at kickoff (Day 1 morning).**  
**Captain:** Marcel Younes · AI Hack for Freedom IV · ~30 hours  

---

```text
REMEDY — HACK BRIEF (OTC SURPLUS MATCHING)
Captain: Marcel Younes (Lebanese pharmacist; Bitcoin du Liban)
Event: AI Hack for Freedom IV · Dec 2–4 2026 · SF · Presidio Bitcoin

════════════════════════════════════════
PRODUCT LOCK
════════════════════════════════════════
When pharmacies empty and Facebook mutual-aid gets banned or
infiltrated by black markets, households still hold sealed surplus
OTC while neighbors need the same molecule under another brand.

Remedy:
  HAVE  → one photo of sealed OTC → AI assesses & standardizes
          → Post / Retake only (no form fields) → Nostr text listing
          → NIP-40 expiry (default 14 days; user may pick 3/7/14/30)
          → approximate area only (never exact home GPS)
  NEED  → type brand OR type generic OR photo
          → same normalization (INN + strength + form)
          → match listings within chosen radius
          → contact via WhatsApp OR in-app
  TRUST → PharmCheck / MedCheck volunteers vetted by HRF or local orgs
          → UI shows name@org (NIP-05 style), never raw npub in UI
          → photo is for AI only — NEVER stored on Nostr relays

NOT Rx sharing. NOT paid marketplace. NOT medical advice.
NOT a pharmacy. NOT Uber-for-pills.

════════════════════════════════════════
NON-GOALS (do not build)
════════════════════════════════════════
- Prescription meds, controlled substances, antibiotics
- Custody / escrow of medicines or money
- Full Bitcoin / Lightning wallet or Mostro-style escrow
- Forking Vexl or Mostro as the product base
- Social graph / contact-import crypto
- Exact home addresses or precise GPS pins
- Full MD teleconsult product (MedCheck = short badge reply only)
- Blossom image hosting on MVP (text listings only)

════════════════════════════════════════
MVP USER FLOWS
════════════════════════════════════════
1) LIST (Have)
   - Camera → AI returns brand, generic (INN), strength, form,
     pack expiry, sealed confidence
   - Screen shows summary card → Post or Retake only
   - Auto-block: non-OTC, opened, expired/<90d, low confidence,
     blocked classes
   - On Post: publish structured Nostr event + expiration tag
     + fuzzy geo (geohash / neighborhood centroid)
   - Contact prefs: WhatsApp and/or in-app

2) NEED
   - Type brand ("Panadol") OR generic ("paracetamol") OR photo
   - Normalize to inn|strength|form
   - Query listings; filter radius (1 / 3 / 5 / 10 / 25 km)
   - Cards: equivalent explanation, approx area, distance band,
     PharmCheck badge if verified, Contact CTA

3) CONTACT
   - WhatsApp deep link and/or in-app thread
   - Prefer request-then-reveal if easy; else direct link for demo
   - Copy suggests public meetup (café) — no home delivery UX

4) TRUST UI
   - PharmCheck badge: name@org
   - Optional MedCheck: seeded volunteer reply "Confirmed"
   - Allowlist JSON for verified pubkeys → display names

════════════════════════════════════════
ACCEPTANCE CRITERIA (Friday demo — must pass)
════════════════════════════════════════
[ ] Panadol need matches Febradol surplus and explains WHY
    (same active ingredient / strength / form)
[ ] Have flow is photo → AI → Post/Retake (no typing form)
[ ] PharmCheck badge visible on verified equivalent
[ ] Sealed + expiry + OTC gates block bad listings with a reason
[ ] Approximate area on map/list (circle or neighborhood — not a pin on a door)
[ ] Radius filter changes visible results
[ ] Contact via WhatsApp and/or in-app works on happy path
[ ] Listing expiry respected (hide expired NIP-40 events)
[ ] Deployed public URL (or rock-solid local demo) with seed data
[ ] One-slide / one-liner: OTC only, not Rx, not advice

════════════════════════════════════════
TECH DEFAULTS (48h)
════════════════════════════════════════
- Greenfield: Next.js OR Vite + React PWA + Tailwind
- Hosting: Vercel
- Nostr: nostr-tools; publish + read; NIP-40 expiration tag
- Matching: formulary.json FIRST (Lebanon OTC stub)
  optional RxNorm later — do not block demo on live APIs
- Vision: team AI / vision LLM → JSON schema; confirm via Post/Retake
- Maps: MapLibre/Leaflet fuzzy circles OR neighborhood tags
- Auth: demo keys / lightweight — don’t boil identity
- Optional thin index (memory/SQLite/Supabase) for snappy match
  while still publishing real Nostr events

DECISION RULE (first 60–90 min):
If any “fork candidate” is not listing+chat ready in 60 minutes →
ABORT FORK → stay greenfield.

OSS — STEAL PATTERNS ONLY
- Vexl: offer → chat → public meetup UX only — DO NOT FORK AS BASE
- Mostro (“mastro”): SKIP (Lightning/Nostr escrow)
- Shareish / Freeport: UX ideas only unless bootable in <60m
- Quagga2 / BarcodeDetector: optional assist, not required
- MoPH OTC list / RxNorm / openFDA: data enrichment only

════════════════════════════════════════
DAY 1 TRACK SPLIT (2–3 DEVS)
════════════════════════════════════════
Track A — Have + Nostr publish
  Photo capture, AI extract stub, Post/Retake, event schema,
  NIP-40 expiry, fuzzy geo attach, seed 4+ Have listings

Track B — Need + match + radius
  Type/photo need, normalize, formulary match engine,
  radius filter, result cards, “why equivalent” copy

Track C — Trust + contact + map polish
  PharmCheck badge + @org allowlist, WhatsApp/in-app contact,
  fuzzy map circles, blocked-item fail UI, deploy URL

Captain owns: formulary truth, PharmCheck rules, seed data,
story/pitch, safety copy. Captain is NOT primary coder.

════════════════════════════════════════
CUT ORDER IF BEHIND (never cut the left column)
════════════════════════════════════════
KEEP ALWAYS              CUT FIRST → LATER
----------------         -------------------
Panadol→Febradol match   Real barcode → photo+AI only
PharmCheck badge         In-app chat → WhatsApp only
Sealed/OTC/expiry gates  Live maps → neighborhood tags
Approx area + radius     Full accounts → demo mode
Demo URL + seed data     Live RxNorm → formulary.json only
Freedom one-liner        Arabic UI → English + “i18n ready”
                         MedCheck queue → one seeded reply

════════════════════════════════════════
SAFETY CONSTRAINTS
════════════════════════════════════════
- Free / gift only in UI copy and data model (no sales)
- Public meetup default language
- No private home addresses in MVP
- Disclaimer: not a pharmacy, not advice; verify seal/expiry in person
- Captain approves formulary + blocklist changes
- Panadol Extra / combos ≠ plain paracetamol — flag in formulary

════════════════════════════════════════
HERO DEMO DATA (must be in formulary.json)
════════════════════════════════════════
Cluster: paracetamol 500 mg tablet
  Brands: Panadol, Febradol, Adol, Doliprane, Dolopan, generic
  Note: Panadol Extra (+caffeine) is NOT equivalent to plain Febradol

Blocklist stub: opioids, benzos, stimulants, codeine syrups,
antibiotics, injectables, fridge chain

════════════════════════════════════════
DEFINITION OF DONE
════════════════════════════════════════
Working Panadol→Febradol demo on a public URL, with PharmCheck,
fuzzy area, radius, WhatsApp/in-app contact, and safety rails,
that Marcel can pitch in 3–5 minutes without apologizing for a
missing core flow.

Demo molecule > architecture purity.
Formulary truth is the product.
Forks are guilty until proven bootable in 60 minutes.
```

---

## Kickoff script for Marcel (5 min)

1. Read **Product lock** aloud.  
2. Show box photos + formulary stub.  
3. Assign Tracks A/B/C.  
4. Whiteboard acceptance criteria.  
5. “Questions only on scope — no architecture tourism.”  
6. First deployable URL by end of Day 1 evening.
