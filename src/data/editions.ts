export interface PartnerEdition {
  id: string;
  name: string;
  country: string;
  description: string;
  website: string;
}

// Layout placeholders for the MVP. Replace copy and URLs before publication.
export const EDITIONS: readonly PartnerEdition[] = [
  {
    id: "atelier-serein",
    name: "Name of brand",
    country: "country",
    description: "Description goes here.",
    website: "https://example.com/?partner=atelier-serein",
  },
  {
    id: "studio-avel",
    name: "Name of brand",
    country: "country",
    description: "Description goes here.",
    website: "https://example.com/?partner=studio-avel",
  },
  {
    id: "forma-gioielli",
    name: "Name of brand",
    country: "country",
    description: "Description goes here.",
    website: "https://example.com/?partner=forma-gioielli",
  },
];