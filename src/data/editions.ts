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
    name: "Brand name",
    country: "country",
    description: "Partner notes on the product or launch",
    website: "https://example.com/?partner=atelier-serein",
  },
  {
    id: "studio-avel",
    name: "Brand name",
    country: "country",
    description: "Partner notes on the product or launch",
    website: "https://example.com/?partner=studio-avel",
  },
  {
    id: "forma-gioielli",
    name: "Brand name",
    country: "country",
    description: "Partner notes on the product or launch",
    website: "https://example.com/?partner=forma-gioielli",
  },
];