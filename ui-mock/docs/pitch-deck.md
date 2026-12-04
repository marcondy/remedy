# Remedy — Pitch Deck Draft

**Event:** AI Hack for Freedom IV · Dec 2–4 2026 · Presidio Bitcoin, San Francisco  
**Captain:** Marcel Younes (pharmacist; Bitcoin du Liban)  
**Audience:** judges + room · ~3–5 min + live demo  

**Present visually:** open [`docs/pitch/index.html`](./pitch/index.html) (arrow keys to advance, `F` fullscreen).  
**Mocks:** [`docs/pitch/assets/`](./pitch/assets/) — Have / Need / Match screens + hook + flow.

**One sentence judges should remember:**  
*Sealed OTC surplus, pharmacist-verified equivalents on Nostr, fuzzy area + WhatsApp — Panadol to Febradol when shelves and Facebook fail.*

---

## Slides (7)

### Slide 1 — Hook

**Title:** Empty shelves. Full black markets.

**On slide:**
- Lebanon after 2019: pharmacies empty; prices explode; diaspora suitcases; Facebook groups
- Mutual aid already exists — Meta shuts pages; gougers and fakes rush in
- Photo of empty shelf vs black-market WhatsApp (contrast)

**Say:**  
“Authoritarians and collapsing systems don’t only censor speech. They break access to basic care, then leave people to Facebook black markets and counterfeit pills. I lived that in Lebanon — as a pharmacist and as a neighbor.”

---

### Slide 2 — Problem

**Title:** Facebook finds a box. It doesn’t find the molecule — or keep you safe.

**On slide:**
| What people do today | What goes wrong |
| --- | --- |
| Post “وين بنادول؟” on FB/WA | Brand-literal search; no generic match |
| Share surplus packs | Opened packs, wrong strength, sales creep in |
| Trust admins | FB bans; scammers infiltrate |
| Meet somehow | Exact home locations; no expiry rails |

**Say:**  
“The network is already there. The trust layer isn’t. Apps that try to replace Facebook die on cold start. We formalize what Facebook refuses to own.”

---

### Slide 3 — Solution

**Title:** Remedy

**On slide:**
1. **Have** — one photo of sealed OTC → AI assesses & standardizes → Post / Retake  
2. **Publish** — text-only Nostr listing + expiry (default 14 days) · approximate area only  
3. **Need** — type brand, type generic, or photo  
4. **Match** — same active ingredient + strength + form · within your radius  
5. **Contact** — WhatsApp or in-app  

**Tagline:** *Photo never goes on Nostr. AI extracts the molecule. Relays carry the offer.*

---

### Slide 4 — Trust

**Title:** Humans keep trust. Orgs mint identity.

**On slide:**
- **PharmCheck** — volunteer pharmacists · equivalence (same INN / strength / form) · OTC gates  
- **MedCheck** — volunteer MDs · short clinical confirm / alternative (optional ask)  
- Vetted by **HRF and/or local orgs**  
- UI shows `marcel@remedy.app` / `clinic@hrf.org` — **not** raw `npub…`  
- Automatic blocks: non-OTC, opened, expired, low AI confidence → Retake  

**Say:**  
“Substitution is pharmacy. Clinical fit is medicine. Both are volunteers with org-backed `@domain` names — the Behind the Jersey pattern: AI gathers, humans verify.”

---

### Slide 5 — Demo path

**Title:** Panadol need → Febradol surplus

**On slide (demo script beats):**
1. List sealed **Febradol** (photo → AI → Post) · Hamra-area circle  
2. Need **Panadol** (type or scan) → normalize to paracetamol 500 mg tablet  
3. Match card: same molecule / strength / form · PharmCheck badge · ~3 km  
4. Contact → WhatsApp  
5. Try to list blocked item → hard fail with reason  
6. Expired listing (NIP-40) → hidden  

**Never cut from demo:** this happy path.

---

### Slide 6 — Why us / why now

**Title:** Captain–product fit

**On slide:**
- Pharmacist (BPharm) — brand↔generic is the job, not a costume  
- Lived 2019 bank + medicine collapse; Bitcoin du Liban community  
- Distribution path: Lebanese mutual-aid groups + diaspora — not a blank cold start  
- 48h shippable: greenfield PWA + formulary stub + `nostr-tools`  
- Category white space vs past H4F winners (safety, speech, education, accountability)

**Say:**  
“Past winners owned speech, safety, education under bans. Nobody owned basic care when the market and Meta fail. That’s our lane.”

---

### Slide 7 — Close

**Title:** Freedom infrastructure for basic care

**On slide:**
- Selection email: freedom, safety, sometimes life  
- Not Uber-for-pills. Not a pharmacy.  
- Censorship-resistant board + pharmacist rails + fuzzy privacy  

**Close line:**  
“Right to basic care shouldn’t depend on a brand name on an empty shelf — or a Facebook page Meta can delete. Remedy makes sealed equivalents findable, safely.”

---

## Spoken scripts

### 90 seconds (dinner / elevator)

Empty shelves in Lebanon didn’t just mean inconvenience — they meant Facebook black markets and fakes while neighbors still had sealed Panadol at home. Remedy: take one photo of surplus OTC; AI standardizes it; we publish a text listing on Nostr with a fuzzy area and a two-week expiry. Need Panadol? Type it, type the generic, or scan the old box — we match Febradol as the same molecule, show distance, and you contact on WhatsApp or in-app. Volunteer pharmacists and doctors vetted by orgs appear as `name@hrf.org`, not crypto strings. I’m a pharmacist who lived this. We build the trust layer Facebook won’t.

### 3 minutes (standard pitch)

**[Hook]** Authoritarian and collapsing systems break care as well as speech. In Lebanon after 2019, pharmacies emptied. People posted on Facebook: who has Panadol? Meta banned pages. Gougers and counterfeit sellers filled the gap. I watched that as a pharmacist.

**[Problem]** Mutual aid works — and it’s unsafe and fragile. Brand-literal search misses generics. No sealed/expiry rails. Exact locations leak. The bulletin board can disappear overnight.

**[Solution]** Remedy. Have: one photo, AI assesses, Post or Retake — no forms. Photo is discarded; Nostr carries standardized fields only, with NIP-40 expiry and approximate area. Need: brand, generic, or photo. Match on active ingredient, strength, form, inside your radius. Contact via WhatsApp or in-app.

**[Trust]** PharmCheck and MedCheck volunteers, vetted by HRF or local organizations, shown as human `@org` names. AI multiplies; humans keep trust. Automatic blocks for non-OTC, opened packs, expiry, low confidence.

**[Demo]** Febradol surplus → Panadol need → match → contact. Blocked listing fails. That’s the product.

**[Why us]** Pharmacist captain, lived crisis, communities ready to seed, greenfield build in ~30 hours. Freedom tech for when shelves and Facebook fail.

### 5 minutes (with demo breathing room)

Use the 3-minute spine. Add:
- 90 seconds live demo (Slide 5 beats)  
- 30 seconds on what we cut (no Rx, no Lightning escrow, no Vexl fork)  
- 30 seconds on field honesty: we don’t replace insulin cold-chain or oncology imports — we fix acute OTC household gaps without feeding the black market  
- 20 seconds Q&A setup: “Ask us about formulary, Nostr expiry, or org verification”

---

## Appendix — product flow

```mermaid
flowchart LR
  HavePhoto[Have_Photo] --> AIExtract[AI_Standardize]
  AIExtract --> Confirm[Post_or_Retake]
  Confirm --> NostrEvent[Nostr_Listing_NIP40]
  NostrEvent --> FuzzyArea[Approximate_Area]
  NeedInput[Need_Type_or_Photo] --> AINeed[AI_Normalize]
  AINeed --> Match[Match_INN_Strength_Form]
  FuzzyArea --> Match
  Match --> Radius[Radius_Filter]
  Radius --> Contact[WhatsApp_or_InApp]
  PharmCheck[PharmCheck_at_org] --> Match
  MedCheck[MedCheck_at_org] --> Contact
```

---

## Judging alignment checklist

**Full stack vs Lewin “How to Win” deck:** [`H4F-WIN-STACK.md`](./H4F-WIN-STACK.md)

| Criterion (official A/B/C) | How this pitch hits it |
| --- | --- |
| **A** Clarity / significance | Five-whys supply-chain spine; lived Lebanon wound |
| **B** Solution / *does it work?* | Photo→AI→Nostr→match; **live Panadol→Febradol demo = 50% of stage** |
| **C** Effect / adoption | WhatsApp UX; seed via mutual-aid groups; testimonials qualify |
| AI integration | Vision extract + normalize; humans verify |
| Freedom / human rights | Explicit Review beat: care as freedom rail when systems fail |
| Human trust | PharmCheck / MedCheck `@org` |

---

## Anti-patterns (do not say)

- “Uber for leftover medicine”  
- “We invented mutual aid”  
- “AI doctor replaces pharmacists”  
- “Share any prescription from your cabinet”  
- Exact home GPS as a feature  
