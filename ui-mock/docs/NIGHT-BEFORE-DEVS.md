# Remedy — Night-Before Brief for Developers

**Read this tonight (~8 minutes). Build starts tomorrow.**  
**Captain:** Marcel Younes · AI Hack for Freedom IV · Presidio Bitcoin · ~30 hours  
**Prize:** $25k BTC pool · 1st $10k / 2nd $5k / 3rd $3k  

---

## What we are building (one breath)

**Remedy** = sealed **OTC** surplus matching when pharmacies empty and Facebook mutual aid fails.

1. **Have:** take one photo → AI standardizes → Post/Retake → **Nostr text listing** (no photo on relays) + expiry + **fuzzy area**  
2. **Need:** type brand / generic / or photo → match **same molecule + strength + form** within **radius**  
3. **Contact:** WhatsApp or in-app  
4. **Trust:** PharmCheck badge as `name@org` (captain/volunteers)  

**Not:** Rx sharing · paid marketplace · exact GPS home pin · Lightning escrow · forking Vexl/Mostro  

**Tagline:** *Facebook finds a box. Remedy finds the molecule.*

---

## Why this wins in this room

- Marcel is announced by HRF for **Lebanon collapse + Bitcoin du Liban** — pitch connects: collapse breaks **care** as well as money.  
- Returning captains built Agora / Nima / Corruption Disrespector — we need a **sharp demo**, not architecture tourism.  
- Stack judges like: **AI + human trust + censorship-resistant publish + shippable URL**.

---

## Stack (locked)

| Layer | Choice |
| --- | --- |
| App | **Next.js + TypeScript + Tailwind** (PWA-friendly webapp) |
| Host | **Vercel** → public HTTPS URL |
| Nostr | **`nostr-tools`** + NIP-40 `expiration` |
| AI | Vision model → JSON fields (brand, INN, strength, form, expiry, sealed) |
| Match | **`formulary.json`** first (Panadol ↔ Febradol cluster) |
| Maps | Leaflet/MapLibre **fuzzy circles** + radius slider |
| Contact | `wa.me` + simple in-app if time |

**Rule:** if a fork isn’t listing-ready in 60 minutes → stay greenfield.

---

## Tracks (pick one)

| Track | Own this |
| --- | --- |
| **A — Have + Nostr** | Camera → AI extract stub → Post/Retake → publish event + expiry + fuzzy geo |
| **B — Need + match** | Type/photo need → normalize → formulary match → radius filter → result cards |
| **C — Trust + contact + ship** | PharmCheck `@org` badge · WhatsApp/in-app · deploy URL · seed data · blocked-item UI |

Captain owns: formulary truth, safety copy, pitch, seed listings. **Not** primary coder.

---

## Definition of done (Friday demo)

Must work live:

- [ ] Photo Have → Post Febradol (or seed listing)  
- [ ] Need “Panadol” → match Febradol with **why equivalent**  
- [ ] PharmCheck badge visible  
- [ ] Radius changes results · area is approximate  
- [ ] WhatsApp (or in-app) contact works  
- [ ] Bad listing blocked with plain reason  
- [ ] **Public Vercel URL**  

---

## Cut order if behind

**Never cut:** Panadol→Febradol · PharmCheck · OTC/sealed/expiry gates · fuzzy area · demo URL  

**Cut first:** barcode → in-app chat (keep WhatsApp) → fancy maps → live RxNorm → Arabic UI → MedCheck queue  

---

## Safety rails (non-negotiable)

- OTC sealed free/gift only  
- No controlled / antibiotics / injectables / fridge  
- Panadol Extra ≠ plain paracetamol  
- Photo discarded after AI — text only on Nostr  
- Disclaimer: not a pharmacy, not medical advice  

---

## Hero formulary seed (must exist Day 1 hour 1)

`paracetamol | 500 mg | tablet` ← Panadol, Febradol, Adol, Doliprane, Dolopan, generic  
Flag combos (e.g. Panadol Extra) as non-equivalent.

---

## Kickoff tomorrow (first 30 min)

1. Marcel reads product lock aloud (2 min)  
2. Assign A / B / C  
3. Scaffold Next.js + push empty deploy  
4. Drop `formulary.json` + seed listings  
5. No new features until happy path is green  

**Questions tonight?** Reply in the team chat with blockers only (API keys, Nostr lib, Vercel access).

---

*Full detail if needed: `docs/dev-brief.md` · Pitch: `docs/pitch/Remedy-H4F-IV-Pitch.pptx`*
