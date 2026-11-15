export type Country = "France" | "Italy" | "USA" | "United Kingdom" | "Japan";
export type Category =
  | "Fashion"
  | "Ready-to-Wear"
  | "Leather Goods"
  | "Haute Couture"
  | "Lifestyle";

export const COUNTRIES: Country[] = ["France", "Italy", "USA", "United Kingdom", "Japan"];
export const CATEGORIES: Category[] = [
  "Fashion",
  "Ready-to-Wear",
  "Leather Goods",
  "Haute Couture",
  "Lifestyle",
];

export type SortOrder = "az" | "za";

export interface Brand {
  slug: string;
  name: string;
  monogram: string;
  country: Country;
  city: string;
  categories: Category[];
  founded: number;
  founder: string;
  creativeDirector: string;
  epithet: string;
  history: string[];
}

export const BRANDS: Brand[] = [
  {
    slug: "ralph-lauren",
    name: "Ralph Lauren",
    monogram: "RL",
    country: "USA",
    city: "New York",
    categories: ["Fashion", "Lifestyle"],
    founded: 1967,
    founder: "Ralph Lauren",
    creativeDirector: "Ralph Lauren",
    epithet: "The American dream, tailored.",
    history: [
      "Founded in New York in 1967 with a line of wide neckties, Ralph Lauren grew into one of the defining houses of American style — a world of Ivy League tailoring, equestrian heritage and the open landscapes of the American West.",
      "Its DNA rests on timeless classics rather than passing trends: the Polo shirt, navy blazers, cable-knit sweaters and the quiet confidence of a well-kept country estate. Ralph Lauren sells not merely clothing, but a complete way of living.",
    ],
  },
  {
    slug: "gucci",
    name: "Gucci",
    monogram: "G",
    country: "Italy",
    city: "Florence",
    categories: ["Fashion", "Leather Goods"],
    founded: 1921,
    founder: "Guccio Gucci",
    creativeDirector: "Demna",
    epithet: "Florentine craft, perpetually reinvented.",
    history: [
      "Guccio Gucci opened his first leather goods shop in Florence in 1921, inspired by the luggage of the grand hotels of London. Florentine artisans and equestrian motifs shaped the house from its earliest days.",
      "Gucci's codes — the Horsebit, the Web stripe in green and red, the bamboo handle and the interlocking GG — form a vocabulary each creative director has reinterpreted, keeping the house both rooted and restless.",
    ],
  },
  {
    slug: "hermes",
    name: "Hermès",
    monogram: "H",
    country: "France",
    city: "Paris",
    categories: ["Leather Goods", "Haute Couture"],
    founded: 1837,
    founder: "Thierry Hermès",
    creativeDirector: "Pierre-Alexis Dumas (Artistic Director)",
    epithet: "The saddler's patience, raised to an art.",
    history: [
      "Thierry Hermès established a harness workshop in Paris in 1837, serving the carriages of European nobility. When the automobile replaced the horse, the house carried its saddle-stitching mastery into bags, silk and leather goods.",
      "Still family-controlled, Hermès is defined by restraint and time: each Kelly or Birkin bag is made largely by a single artisan, the silk carré is engraved by hand, and the house's discretion has become its most recognisable signature.",
    ],
  },
];

export function getBrand(slug: string): Brand | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

export interface BrandFilters {
  q?: string | undefined;
  country?: string | undefined;
  category?: string | undefined;
  sort?: SortOrder | undefined;
}

/** Filters by name search, country and category, then sorts alphabetically. */
export function filterBrands(brands: Brand[], filters: BrandFilters): Brand[] {
  const q = filters.q?.trim().toLocaleLowerCase();
  const normalize = (s: string) =>
    s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();
  const result = brands.filter((b) => {
    if (q && !normalize(b.name).includes(normalize(q))) return false;
    if (filters.country && b.country !== filters.country) return false;
    if (filters.category && !b.categories.includes(filters.category as Category)) return false;
    return true;
  });
  const dir = filters.sort === "za" ? -1 : 1;
  return result.sort((a, b) => dir * a.name.localeCompare(b.name, "en"));
}
