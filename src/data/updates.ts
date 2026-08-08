/**
 * Reverse-chronological change log for the trip site. Each entry groups
 * a date with one or more items; items render as individual cards on /updates.
 *
 * Newest dates first. When adding a new entry, prepend it to the array.
 */

export type UpdateCategory = 'flight' | 'lodging' | 'transport' | 'car-rental' | 'general';

export interface UpdateItem {
  text: string;
  category?: UpdateCategory;
}

export interface UpdateEntry {
  /** ISO date (YYYY-MM-DD) the change went live. */
  date: string;
  items: UpdateItem[];
}

export const updates: UpdateEntry[] = [
  {
    date: '2026-05-20',
    items: [
      { text: "Added this Updates page (at David's request) — a running feed of changes to the trip site so it's easy to see what's new.", category: 'general' },
      { text: "Wheelocks' rental car in Mallorca (National — Seat Toledo with two child seats)", category: 'car-rental' },
      { text: "Vani's outbound flights ATL → Paris → PMI (Delta DL 84 / DL 8391)", category: 'flight' },
      { text: "Vani's return leg 1 PMI → Paris on Aug 14 (Delta DL 8408, operated by Air France) — CDG → ATL still pending", category: 'flight' },
    ],
  },
  {
    date: '2026-05-18',
    items: [
      { text: 'Sorianos car rental in Mallorca (Enterprise — Opel Vivaro, 7-seater)', category: 'car-rental' },
      { text: 'Train tickets Madrid ↔ Salamanca (Renfe ALVIA, 7 tickets)', category: 'transport' },
    ],
  },
  {
    date: '2026-05-17',
    items: [
      { text: "Hykers' hotel in Ibiza (Argos Hotel, Talamanca)", category: 'lodging' },
      { text: "Hykers' flights to and from Ibiza (Iberia IB 2522 / IB 2519)", category: 'flight' },
    ],
  },
  {
    date: '2026-05-15',
    items: [
      { text: 'Initial site implementation', category: 'general' },
      { text: 'Sorianos & Hykers flights ATL ↔ Madrid (Delta DL 108 / DL 109)', category: 'flight' },
      { text: 'Airbnb in Madrid for Aug 3–6 (hosted by Ramon)', category: 'lodging' },
      { text: 'Airbnb in Madrid for Aug 14–16 (hosted by Hui Min)', category: 'lodging' },
      { text: 'Cottage in Mallorca for Aug 9–14 (hosted by Agustín M.)', category: 'lodging' },
      { text: 'Castillo del Buen Amor in Salamanca for Aug 6–9', category: 'lodging' },
      { text: 'Sorianos / Hykers / Dev-Kev / Gemma flights MAD ↔ PMI (Air Europa UX 6079 / UX 6066)', category: 'flight' },
      { text: "Wheelocks' flights ATL ↔ PMI via Frankfurt (UA 8830 / 8999 / 8967 / 8831)", category: 'flight' },
    ],
  },
];

export function sortedUpdates(): UpdateEntry[] {
  // Newest first; items keep authored order within each day.
  return [...updates].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}
