export type Listing = {
  id: string;
  brand: string;
  inn: string;
  strength: string;
  form: string;
  expiry: string;
  sealed: boolean;
  area: string;
  distanceKm: number;
  publisherNpub: string;
  publisherDisplay: string;
  pharmCheck?: string;
};

export const DEMO_SHARE = {
  brand: "Febradol",
  inn: "paracetamol",
  strength: "500 mg",
  form: "tablet",
  expiry: "2027-03",
  sealed: true,
  area: "Hamra · approx",
  otc: true,
};

export const AREA_OPTIONS = [
  "Hamra",
  "Ras Beirut",
  "Achrafieh",
  "Verdun",
  "Gemmayzeh",
] as const;

export const LISTINGS: Listing[] = [
  {
    id: "1",
    brand: "Febradol",
    inn: "paracetamol",
    strength: "500 mg",
    form: "tablet",
    expiry: "2027-03",
    sealed: true,
    area: "Hamra",
    distanceKm: 1.2,
    publisherNpub: "npub1marcel…e4f9",
    publisherDisplay: "marcel@remedy.app",
    pharmCheck: "marcel@remedy.app",
  },
  {
    id: "2",
    brand: "Adol",
    inn: "paracetamol",
    strength: "500 mg",
    form: "tablet",
    expiry: "2026-11",
    sealed: true,
    area: "Ras Beirut",
    distanceKm: 2.4,
    publisherNpub: "npub1sara…9k2a",
    publisherDisplay: "sara@remedy.app",
  },
  {
    id: "3",
    brand: "Doliprane",
    inn: "paracetamol",
    strength: "500 mg",
    form: "tablet",
    expiry: "2027-01",
    sealed: true,
    area: "Achrafieh",
    distanceKm: 4.1,
    publisherNpub: "npub1clinic…7hrf",
    publisherDisplay: "clinic@hrf.org",
    pharmCheck: "clinic@hrf.org",
  },
  {
    id: "4",
    brand: "Brufen",
    inn: "ibuprofen",
    strength: "400 mg",
    form: "tablet",
    expiry: "2026-09",
    sealed: true,
    area: "Verdun",
    distanceKm: 3.0,
    publisherNpub: "npub1nabil…3m8q",
    publisherDisplay: "nabil@remedy.app",
  },
  {
    id: "5",
    brand: "ORS Lemon",
    inn: "oral rehydration salts",
    strength: "sachet",
    form: "powder",
    expiry: "2027-06",
    sealed: true,
    area: "Hamra",
    distanceKm: 0.8,
    publisherNpub: "npub1marcel…e4f9",
    publisherDisplay: "marcel@remedy.app",
    pharmCheck: "marcel@remedy.app",
  },
  {
    id: "6",
    brand: "Panadol",
    inn: "paracetamol",
    strength: "500 mg",
    form: "tablet",
    expiry: "2026-12",
    sealed: true,
    area: "Gemmayzeh",
    distanceKm: 5.2,
    publisherNpub: "npub1lina…2p0w",
    publisherDisplay: "lina@remedy.app",
  },
];

export function normalizeNeed(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return null;
  if (
    q.includes("panadol") ||
    q.includes("febradol") ||
    q.includes("adol") ||
    q.includes("doliprane") ||
    q.includes("paracetamol") ||
    q.includes("acetaminophen")
  ) {
    return {
      label: "Paracetamol 500 mg tablet",
      inn: "paracetamol",
      strength: "500 mg",
      form: "tablet",
      note: "Same molecule — brand names differ",
    };
  }
  return {
    label: query.trim(),
    inn: query.trim(),
    strength: "",
    form: "",
    note: "Demo formulary covers paracetamol brands only",
  };
}
