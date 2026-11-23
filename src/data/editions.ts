export interface PartnerEdition {
  id: string;
  name: string;
  country: string;
  description: string;
  website: string;
}

// Fictional partner features for the MVP. Replace copy and URLs before publication.
export const EDITIONS: readonly PartnerEdition[] = [
  {
    id: "atelier-serein",
    name: "Atelier Serein",
    country: "France",
    description:
      "A debut fragrance collection tracing iris, cedar and wild botanicals through three intimate compositions, blended in small batches in Grasse.",
    website: "https://example.com/?partner=atelier-serein",
  },
  {
    id: "studio-avel",
    name: "Studio Avel",
    country: "Denmark",
    description:
      "The first collection of considered wardrobe essentials: fluid tailoring, crisp cotton and fine merino, shaped for a quieter everyday rhythm.",
    website: "https://example.com/?partner=studio-avel",
  },
  {
    id: "forma-gioielli",
    name: "Forma Gioielli",
    country: "Italy",
    description:
      "An inaugural jewellery edition pairing sculptural recycled gold with hand-selected freshwater pearls, made to order in a family-run Italian atelier.",
    website: "https://example.com/?partner=forma-gioielli",
  },
];