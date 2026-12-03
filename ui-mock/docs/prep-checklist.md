# Remedy — Captain Prep Checklist

**Before Dec 2 welcome dinner · AI Hack for Freedom IV · SF**  
Do these so Day 1 is product + story, not scavenging data.

---

## 1. Legal & safety one-pager (print + PDF)

- [ ] One page titled **Remedy — OTC Surplus Matching**
- [ ] Bullets: OTC only · sealed only · unexpired · free/gift only · approximate location · not medical advice · not a pharmacy · public meetup  
- [ ] Explicit **non-goals:** no Rx, no controlled, no sales MVP, no exact home GPS  
- [ ] Short disclaimer for demo UI copy  

Keep this in the pitch appendix and paste a shortened version into the app footer.

---

## 2. Formulary stub (`formulary.json`)

- [ ] ~30–50 SKUs max for MVP  
- [ ] Fields: `brand`, `inn`, `strength`, `unit`, `form`, `otc`, `aliases[]`, `blocked`, `notes`  
- [ ] **Hero cluster — paracetamol 500 mg tablet:**  
  Panadol, Febradol, Adol, Doliprane, Dolopan, generic Paracetamol  
- [ ] Explicit row: **Panadol Extra** → not equivalent to plain paracetamol (combo)  
- [ ] 1–2 other pairs (e.g. ibuprofen brands; ORS) so judges see generality  
- [ ] **Blocklist:** opioids, benzos, stimulants, codeine syrups, antibiotics, injectables, fridge  

Source refs (read-only, for credibility):
- Lebanon MoPH National OTC list  
- MoPH drug pages (e.g. Febradol)  

Captain owns truth — developers do not invent substitutions.

---

## 3. Demo kit (photos & seed listings)

- [ ] Clear photos of **sealed** Panadol and Febradol boxes (real packs if you have them)  
- [ ] 2–3 extra OTC box photos for variety  
- [ ] 8–12 **seed listings** for demo (fuzzy SF / Presidio neighborhoods OK for hackathon geography, or Lebanese neighborhood names if pitching homeland use)  
  - Each: brand, inn, strength, form, sealed, pack expiry, approx area, contact stub  
- [ ] 1–2 **blocked** examples ready to show fail path  
- [ ] 1 expired listing to show NIP-40 hide behavior  

---

## 4. Pitch materials

- [ ] Memorize **90s** + **60s recruiter** ([SPEAKER-CARD.md](./SPEAKER-CARD.md))  
- [ ] Practice **7 min Lewin formula** — Background 25% / **Demo 50%** / Review 25%  
- [ ] Practice **3 min** cut-short version  
- [ ] Memorize **human-rights beat** (Review block)  
- [ ] Dinner **30s hook** (below)  
- [ ] One printed line for judges:  
  *Facebook finds a box. Remedy finds the molecule.*  
- [ ] Read stack vs win guide: [H4F-WIN-STACK.md](./H4F-WIN-STACK.md)

### Dinner hook (30 seconds)

“I’m a Lebanese pharmacist. After 2019, the medicine supply chain broke — people stocked months at home, pharmacies looked empty, Facebook mutual aid got banned or flooded with fakes. Remedy: one photo of sealed surplus OTC — AI standardizes — Nostr listing with fuzzy area — match Panadol to Febradol — WhatsApp or in-app. Volunteer PharmCheck as `name@org`. Not Rx. Not sales. Freedom tech for when collapse traps care in cabinets.”

---

## 4b. Testimonials (Lewin BONUS — do this)

Queue **2–3 short quotes** (15–25 words) that qualify the problem for judges:

- [ ] Lebanese pharmacist / colleague — empty shelves + patients stuck on brand names  
- [ ] Mutual-aid organizer / neighbor — Facebook ban → opaque WhatsApp / fakes  
- [ ] Optional diaspora or HRF-adjacent — care access as freedom when institutions fail  
- [ ] Permission to use name or “Lebanese pharmacist, Beirut” attribution  
- [ ] One quote on a pitch slide; one spoken in Review

---

## 5. Trust / org ask (at dinner or with mentors)

HRF does not ship a public MD registry today. Ask for a **pilot allowlist**:

- [ ] Ask AI Freedom Lab / HRF mentors:  
  “Can we badge volunteer clinicians/pharmacists as `name@org` on an allowlist you endorse for the hackathon — short OTC confirmations only, not prescribing?”  
- [ ] Prepare fallback: seed `marcel@remedy.app` + 1–2 friendly `@remedy.app` volunteers for demo  
- [ ] Write 5-line **vetting stub** (name, role pharmacist/MD, org, license jurisdiction, pubkey)

---

## 6. Accounts & repo

- [ ] GitHub repo ready (this project or team fork)  
- [ ] Vercel (or Netlify) account for public demo URL  
- [ ] Optional Supabase/Firebase if Track B wants a thin match index  
- [ ] Star (do not deep-fork): `nbd-wtf/nostr-tools`, Quagga2, Shareish, Vexl (patterns only)  
- [ ] Nostr test keys for demo Have/Need/PharmCheck personas  

---

## 7. Design brief for UI (one page or Excalidraw)

Three screens only:
1. **Have** — camera → summary card → Post / Retake  
2. **Need** — search / camera → results with radius slider  
3. **Match detail** — why equivalent · fuzzy map · Contact  

Tone: calm clinic + street resilience. No crypto-bro purple. Arabic later; English demo first.  
Primary CTAs: **Share sealed surplus** / **Find equivalent**.

---

## 8. Day 0 / Day 1 captain operating list

### Dec 2 dinner
- [ ] Deliver 30s hook; recruit for web full-stack, vision/OCR, matching — not “let’s fork Vexl”  
- [ ] Share [dev-brief.md](./dev-brief.md) link or printout  
- [ ] Confirm who owns Tracks A / B / C  

### Dec 3 (build)
- [ ] 09:00 scope lock + architecture = greenfield default  
- [ ] Seed formulary + photos into repo first hour  
- [ ] Live-test Panadol→Febradol by afternoon  
- [ ] Evening rehearsal against acceptance criteria in dev brief  
- [ ] Public URL up before sleep  

### Dec 4 (pitch)
- [ ] Freeze core path ~12:30  
- [ ] Dry-run pitch twice  
- [ ] Cut features per brief cut-order — never cut hero match  

---

## 9. Packing list (physical)

- [ ] Laptop + charger  
- [ ] Phone with demo photos  
- [ ] Printed one-pager + 7 slide titles on one sheet  
- [ ] Optional: real sealed Febradol/Panadol boxes for table prop  

---

## 10. Done when

You can answer yes to all:
1. I can pitch Remedy in 90 seconds without notes.  
2. Developers have a single brief with non-goals and acceptance tests.  
3. Formulary + photos + seed listings exist before coding starts.  
4. I know the HRF/`@org` ask and the fallback seeded badges.  
5. The hero demo is Panadol → Febradol with PharmCheck and fuzzy area.
