# Remedy — Developer Suggestion Book

**For the builders sitting with Marcel at AI Hack for Freedom IV**  
**Tone:** vision first · you are co-authors · suggestions, not orders  

---

## Why you’re here

You’re not shipping a weekend toy. You’re helping a pharmacist from Lebanon turn a collapse he lived — empty banks, empty shelves, Facebook black markets — into **freedom infrastructure** that families can open on any phone.

HRF announced nine captains. Some will build the next Agora, the next Nima, the next investigation engine. **Our lane is different:** when the system fails, people still need a fever medicine — and the only board they have gets banned or poisoned by fakes.

If we get this right, the tool leaves San Francisco in activists’ and communities’ hands. That’s the bar.

**Tagline we want the room to repeat:**  
*Facebook finds a box. Remedy finds the molecule.*

---

## The vision (not just this weekend)

### Near — what we prove in ~30 hours
A **working webapp** (no install) where:
- someone photographs sealed surplus OTC  
- AI standardizes it  
- a listing lives on a **censorship-resistant** board (Nostr) with expiry + fuzzy area  
- someone who needs Panadol finds **Febradol** — same molecule — nearby  
- they contact via WhatsApp or in-app  
- a **PharmCheck** human badge (`name@org`) signals trust  

One indelible demo. One public URL. That’s how we compete with returning winners.

### Mid — what we want to become after SF
- Seeded with real Lebanese / diaspora mutual-aid energy (not an empty marketplace)  
- Volunteer pharmacists and doctors as `@org` identities, vetted with partners  
- A board Meta cannot delete; a trust layer Facebook never offered  
- Clear honesty: we don’t replace insulin cold-chain or oncology imports — we fix **acute OTC gaps** without feeding the black market  

### Far — the north star
**Mutual aid for basic care under repression and collapse** — portable across countries where shelves fail, platforms censor, and predators fill the vacuum. Pharmacist-grade equivalence as a public good. Freedom tech that protects dignity in the medicine cabinet, not only in the wallet and the feed.

You’re not “implementing tickets.” You’re inventing the first honest version of that future.

---

## Principles (how we decide together)

1. **Demo molecule > architecture purity**  
2. **Safety is product** — OTC, sealed, free/gift, fuzzy location  
3. **Suggestions > dogma** — if you know a better path that still hits the demo, propose it in 2 minutes, then we pick  
4. **Photo never needs to live on Nostr** — AI extracts; relays carry text  
5. **Captain owns formulary truth & story** — you own craft, speed, and taste  
6. **Forks are guilty until bootable in 60 minutes**  

---

## Suggested shape (you may improve this)

| Layer | Suggestion | Why |
| --- | --- | --- |
| App | Next.js + TS + Tailwind webapp | One URL on iOS/Android |
| Host | Vercel | Pitchable HTTPS fast |
| Publish | `nostr-tools` + NIP-40 expiry | Freedom-tech DNA; Meta can’t kill the board |
| AI | Vision → JSON → Post/Retake | Zero forms on Have; still safe |
| Match | `formulary.json` first | Panadol↔Febradol must not depend on flaky APIs |
| Map | Fuzzy circles + radius | Privacy; “approx area” |
| Contact | WhatsApp and/or in-app | Frictionless handoff |

**Alternate ideas welcome** (Remix, plain Vite, thin Supabase index, etc.) — as long as Friday’s happy path is alive.

---

## Suggested roles (self-organize)

Not assignments carved in stone — pick what you’re strongest at and cover the gaps:

- **Have / publish** — camera, AI extract, Nostr event, expiry, fuzzy geo  
- **Need / match** — search/photo need, formulary match, radius, “why equivalent”  
- **Trust / ship** — PharmCheck `@org` UI, contact, seed data, Vercel, blocked-item UX  

Marcel: story, formulary, safety language, pitch, seed reality checks.

---

## Suggested Friday proof (definition of proud)

We’re proud if judges can *feel* this:

1. Live or clearly real: **Panadol → Febradol** with explanation  
2. PharmCheck badge that looks human (`name@org`)  
3. Approximate area + radius — never a pin on someone’s door  
4. Contact works  
5. A bad listing is refused with a plain reason  
6. A **public URL** anyone in the room can open on their phone  

---

## If time gets tight — suggested cuts

Keep the soul: match · trust badge · safety gates · fuzzy area · URL  

Loosen first: perfect barcode · fancy chat · perfect maps · live drug APIs · Arabic UI · full MedCheck queue  

---

## How to work with Marcel

- Challenge the “how.” Align on the “why.”  
- Two-minute proposals beat silent disagreement.  
- Ask for formulary / medical truth — don’t invent substitutions.  
- If something feels like Uber-for-pills, say so — we’ll reframe or cut.  

---

## Closing

This weekend you get rare ingredients: an activist captain with a real wound, a clear unfair advantage (pharmacy), a stack the room respects (AI + Nostr + ship), and a category nobody else owns.

Build like the people who need this will open the link on a bad connection, in a bad month, and still find the right molecule.

**Welcome to Remedy. Let’s make the room say the line back to us.**
