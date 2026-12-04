export type ImpactCity = {
  id: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  shared: number;
  needed: number;
  matched: number;
};

export type CountryShare = {
  country: string;
  code: string;
  pct: number;
  users: number;
};

export type Achievement = {
  id: string;
  title: string;
  detail: string;
  tone: "blue" | "green" | "orange";
  unlocked: boolean;
};

export const IMPACT_STATS = {
  medsShared: 2847,
  medsNeeded: 1923,
  matchesMade: 1456,
  activeCities: 38,
  countries: 24,
  sharedDelta: 18.4,
  neededDelta: 12.1,
  matchesDelta: 22.6,
  periodLabel: "Dec 2026",
};

/** Mock global activity — fuzzy areas only, no exact homes. */
export const IMPACT_CITIES: ImpactCity[] = [
  { id: "bei", city: "Beirut", country: "Lebanon", lat: 33.89, lng: 35.5, shared: 642, needed: 511, matched: 418 },
  { id: "tyr", city: "Tyre", country: "Lebanon", lat: 33.27, lng: 35.2, shared: 118, needed: 94, matched: 71 },
  { id: "trip", city: "Tripoli", country: "Lebanon", lat: 34.43, lng: 35.84, shared: 156, needed: 132, matched: 98 },
  { id: "par", city: "Paris", country: "France", lat: 48.86, lng: 2.35, shared: 210, needed: 88, matched: 142 },
  { id: "ber", city: "Berlin", country: "Germany", lat: 52.52, lng: 13.4, shared: 164, needed: 71, matched: 109 },
  { id: "ams", city: "Amsterdam", country: "Netherlands", lat: 52.37, lng: 4.9, shared: 97, needed: 41, matched: 63 },
  { id: "nyc", city: "New York", country: "USA", lat: 40.71, lng: -74.0, shared: 288, needed: 120, matched: 176 },
  { id: "la", city: "Los Angeles", country: "USA", lat: 34.05, lng: -118.24, shared: 176, needed: 82, matched: 101 },
  { id: "sao", city: "São Paulo", country: "Brazil", lat: -23.55, lng: -46.63, shared: 143, needed: 119, matched: 88 },
  { id: "cai", city: "Cairo", country: "Egypt", lat: 30.04, lng: 31.24, shared: 201, needed: 188, matched: 134 },
  { id: "nai", city: "Nairobi", country: "Kenya", lat: -1.29, lng: 36.82, shared: 89, needed: 102, matched: 54 },
  { id: "lag", city: "Lagos", country: "Nigeria", lat: 6.52, lng: 3.38, shared: 112, needed: 141, matched: 67 },
  { id: "del", city: "Delhi", country: "India", lat: 28.61, lng: 77.21, shared: 167, needed: 155, matched: 98 },
  { id: "man", city: "Manila", country: "Philippines", lat: 14.6, lng: 120.98, shared: 134, needed: 121, matched: 79 },
  { id: "bue", city: "Buenos Aires", country: "Argentina", lat: -34.6, lng: -58.38, shared: 76, needed: 58, matched: 44 },
  { id: "ist", city: "Istanbul", country: "Türkiye", lat: 41.01, lng: 28.98, shared: 121, needed: 97, matched: 72 },
];

export const USERS_BY_COUNTRY: CountryShare[] = [
  { country: "Lebanon", code: "LB", pct: 34, users: 1284 },
  { country: "USA", code: "US", pct: 18, users: 682 },
  { country: "France", code: "FR", pct: 11, users: 416 },
  { country: "Egypt", code: "EG", pct: 9, users: 341 },
  { country: "Germany", code: "DE", pct: 8, users: 303 },
  { country: "India", code: "IN", pct: 7, users: 265 },
  { country: "Brazil", code: "BR", pct: 6, users: 227 },
  { country: "Other", code: "—", pct: 7, users: 265 },
];

/** Weekly shared vs needed (last 8 weeks). */
export const WEEKLY_ACTIVITY = [
  { week: "W1", shared: 210, needed: 180 },
  { week: "W2", shared: 248, needed: 196 },
  { week: "W3", shared: 266, needed: 214 },
  { week: "W4", shared: 291, needed: 228 },
  { week: "W5", shared: 318, needed: 241 },
  { week: "W6", shared: 342, needed: 255 },
  { week: "W7", shared: 371, needed: 268 },
  { week: "W8", shared: 401, needed: 281 },
];

export const TOP_MOLECULES = [
  { name: "Paracetamol", shares: 894, color: "#0071e3" },
  { name: "Ibuprofen", shares: 412, color: "#34c759" },
  { name: "ORS", shares: 287, color: "#ff9f0a" },
  { name: "Antihistamine", shares: 198, color: "#5ac8fa" },
  { name: "Antacid", shares: 156, color: "#64d2ff" },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "a1",
    title: "First molecule match",
    detail: "Panadol ↔ Febradol live path shipped",
    tone: "blue",
    unlocked: true,
  },
  {
    id: "a2",
    title: "1,000 packs shared",
    detail: "Sealed surplus posted to the board",
    tone: "green",
    unlocked: true,
  },
  {
    id: "a3",
    title: "24 countries live",
    detail: "Diaspora + local need on one map",
    tone: "orange",
    unlocked: true,
  },
  {
    id: "a4",
    title: "PharmCheck network",
    detail: "Volunteer pharmacists verifying equivalence",
    tone: "blue",
    unlocked: true,
  },
  {
    id: "a5",
    title: "10,000 matches",
    detail: "Next milestone — keep the board humming",
    tone: "green",
    unlocked: false,
  },
];
