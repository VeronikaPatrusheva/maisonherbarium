export type Country = "France" | "Italy" | "USA" | "United Kingdom" | "Japan";
export type Category = "Perfume" | "Clothing" | "Cosmetics" | "Jewellery";

export const COUNTRIES: Country[] = ["France", "Italy", "USA", "United Kingdom", "Japan"];
export const CATEGORIES: Category[] = ["Perfume", "Clothing", "Cosmetics", "Jewellery"];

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
  /** Young houses of the new generation receive the "New Heritage" mark. */
  newHeritage?: boolean;
}

export const BRANDS: Brand[] = [
  {
    slug: "ralph-lauren",
    name: "Ralph Lauren",
    monogram: "RL",
    country: "USA",
    city: "New York",
    categories: ["Clothing", "Perfume"],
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
    categories: ["Clothing", "Perfume", "Cosmetics", "Jewellery"],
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
    categories: ["Clothing", "Perfume", "Cosmetics", "Jewellery"],
    founded: 1837,
    founder: "Thierry Hermès",
    creativeDirector: "Pierre-Alexis Dumas (Artistic Director)",
    epithet: "The saddler's patience, raised to an art.",
    history: [
      "Thierry Hermès established a harness workshop in Paris in 1837, serving the carriages of European nobility. When the automobile replaced the horse, the house carried its saddle-stitching mastery into bags, silk and leather goods.",
      "Still family-controlled, Hermès is defined by restraint and time: each Kelly or Birkin bag is made largely by a single artisan, the silk carré is engraved by hand, and the house's discretion has become its most recognisable signature.",
    ],
  },
  {
    slug: "burberry",
    name: "Burberry",
    monogram: "TB",
    country: "United Kingdom",
    city: "London",
    categories: ["Clothing", "Perfume"],
    founded: 1856,
    founder: "Thomas Burberry",
    creativeDirector: "Daniel Lee",
    epithet: "Weatherproof elegance, born of the English rain.",
    history: [
      "Thomas Burberry opened his outfitter's shop in Basingstoke in 1856 and soon invented gabardine — a breathable, weatherproof cloth that dressed explorers, aviators and, during the First World War, the officers whose coats gave the trench coat its name.",
      "From its London home, Burberry built a language of enduring outerwear: the trench coat, the camel, black, red and white check, and the Equestrian Knight emblem. Its codes speak of British pragmatism refined into quiet ceremony.",
    ],
  },
  {
    slug: "armani",
    name: "Armani",
    monogram: "GA",
    country: "Italy",
    city: "Milan",
    categories: ["Clothing", "Perfume", "Cosmetics", "Jewellery"],
    founded: 1975,
    founder: "Giorgio Armani & Sergio Galeotti",
    creativeDirector: "Silvana Armani & Leo Dell'Orco",
    epithet: "The art of softness, cut with Milanese precision.",
    history: [
      "Giorgio Armani and Sergio Galeotti founded the house in Milan in 1975. Armani deconstructed the jacket — removing its stiff padding and lining — and gave men and women a new, relaxed authority that came to define power dressing.",
      "Its signature lies in restraint: greige and muted neutrals, fluid tailoring and an absence of excess. Independent throughout its founder's lifetime, the house carried his vision forward after his passing in 2025, from couture to beauty.",
    ],
  },
  {
    slug: "saint-laurent",
    name: "Saint Laurent",
    monogram: "YSL",
    country: "France",
    city: "Paris",
    categories: ["Clothing", "Perfume", "Cosmetics", "Jewellery"],
    founded: 1961,
    founder: "Yves Saint Laurent & Pierre Bergé",
    creativeDirector: "Anthony Vaccarello",
    epithet: "Parisian audacity, worn with nonchalance.",
    history: [
      "Yves Saint Laurent and Pierre Bergé founded the house in Paris in 1961. Saint Laurent borrowed from the masculine wardrobe to liberate women's dress, and in 1966 Rive Gauche made couture spirit available in ready-to-wear.",
      "Its codes remain sharp and nocturnal: Le Smoking tuxedo, the safari jacket, the sheer blouse and the Cassandre monogram. Saint Laurent stands for a lean silhouette and an attitude of effortless, rebellious elegance.",
    ],
  },
  {
    slug: "alo",
    name: "Alo",
    monogram: "ALO",
    country: "USA",
    city: "Los Angeles",
    categories: ["Clothing"],
    founded: 2007,
    founder: "Danny Harris & Marco DeGeorge",
    creativeDirector: "Danny Harris & Marco DeGeorge (Co-CEOs)",
    epithet: "Mindful movement, dressed for the street.",
    history: [
      "Danny Harris and Marco DeGeorge founded Alo — short for Air, Land, Ocean — in Los Angeles in 2007, beginning with yoga apparel made to move from the studio into daily life. The house grew alongside the rise of wellness culture, dressing a generation that treats movement as a way of living.",
      "Its codes are calm and considered: clean silhouettes, muted palettes and technical fabrics that blur the line between activewear and ready-to-wear. From yoga mats to its Alo Wellness Clubs, the house has built a complete world around mindful movement.",
    ],
    newHeritage: true,
  },
  {
    slug: "cartier",
    name: "Cartier",
    monogram: "C",
    country: "France",
    city: "Paris",
    categories: ["Jewellery", "Perfume"],
    founded: 1847,
    founder: "Louis-François Cartier",
    creativeDirector: "Marie-Laure Cérède (Jewellery & Watchmaking)",
    epithet: "The jeweller of kings, the king of jewellers.",
    history: [
      "Louis-François Cartier took over his master's jewellery workshop in Paris in 1847. Under his grandsons Louis, Pierre and Jacques, the house opened in London and New York and became jeweller to the royal courts of Europe — King Edward VII called it “the jeweller of kings, the king of jewellers”.",
      "Cartier's codes are architectural and bold: the Panthère, the Tank and Santos watches, the Love bracelet and the Trinity ring. Its signature lies in pure lines, precious materials and a daring sense of form that turned jewellery into modern design.",
    ],
  },
  {
    slug: "prada",
    name: "Prada",
    monogram: "P",
    country: "Italy",
    city: "Milan",
    categories: ["Clothing", "Perfume", "Cosmetics", "Jewellery"],
    founded: 1913,
    founder: "Mario Prada",
    creativeDirector: "Miuccia Prada & Raf Simons (Co-Creative Directors)",
    epithet: "Intellectual elegance, made in Milan.",
    history: [
      "Mario Prada opened a leather goods shop in Milan's Galleria Vittorio Emanuele II in 1913, selling fine trunks, bags and travel accessories, and soon became an official supplier to the Italian royal household.",
      "His granddaughter Miuccia Prada transformed the house from the late 1970s with the black nylon backpack and a cerebral, unconventional idea of beauty. Prada's codes — the triangle logo, Re-Nylon and a taste for the ‘ugly chic’ — make it fashion's most thoughtful voice.",
    ],
  },
  {
    slug: "bvlgari",
    name: "Bvlgari",
    monogram: "B",
    country: "Italy",
    city: "Rome",
    categories: ["Jewellery", "Perfume"],
    founded: 1884,
    founder: "Sotirios Voulgaris",
    creativeDirector: "Lucia Silvestri (Executive Creative Director)",
    epithet: "Roman grandeur, set in colour and gold.",
    history: [
      "Sotirios Voulgaris, a Greek silversmith, opened his first shop on Rome's Via Sistina in 1884, later moving to Via dei Condotti, where the flagship still stands. The house's name, written with a classical Latin ‘V’, pays tribute to the Eternal City.",
      "Bvlgari's codes draw on Roman architecture and antiquity: the Serpenti, the B.zero1 ring inspired by the Colosseum, ancient coins set in gold and bold combinations of coloured gemstones. Its jewellery speaks of opulence, colour and Mediterranean joy.",
    ],
  },
  {
    slug: "miumiu",
    name: "Miu Miu",
    monogram: "MM",
    country: "Italy",
    city: "Milan",
    categories: ["Clothing", "Perfume"],
    founded: 1993,
    founder: "Miuccia Prada",
    creativeDirector: "Miuccia Prada",
    epithet: "Feminine intelligence, with a deliberate wink.",
    history: [
      "Miu Miu was founded in Milan in 1993 by Miuccia Prada, who took the house's name from her own family nickname. Conceived as the more instinctive, experimental counterpoint to Prada, it was never a diffusion line but a second voice — one allowed to be quicker, younger and openly contradictory.",
      "Its codes are knowingly off-kilter: virgin-knit cardigans, low-slung waistbands, silk bows, crystal embroidery and leather worn soft by use. Miu Miu's signature is a feminine intelligence that refuses to be polished into agreement, and a taste for the ‘wrong’ detail that becomes right.",
    ],
    newHeritage: true,
  },
  {
    slug: "etro",
    name: "Etro",
    monogram: "E",
    country: "Italy",
    city: "Milan",
    categories: ["Clothing", "Perfume"],
    founded: 1968,
    founder: "Gerolamo Etro",
    creativeDirector: "To be announced (vacant since March 2026)",
    epithet: "Paisley, printed with the memory of travel.",
    history: [
      "Gerolamo ‘Gimmo’ Etro founded a textile house in Milan in 1968, and in 1981 introduced the paisley motif that became the house's enduring signature. The family's Paisley archive — a working library of historic prints, textiles and costume — still anchors its design studio.",
      "Etro's language is decorative and nomadic: saturated colour, jacquard, fringe and the Pegaso winged horse embossed across leather. A house of fabrics before it was a house of fashion, it has kept the printed square and the travel-worn pattern at the centre of its identity.",
    ],
  },
  {
    slug: "louis-vuitton",
    name: "Louis Vuitton",
    monogram: "LV",
    country: "France",
    city: "Paris",
    categories: ["Clothing", "Perfume", "Cosmetics", "Jewellery"],
    founded: 1854,
    founder: "Louis Vuitton",
    creativeDirector: "Nicolas Ghesquière (Women's) & Pharrell Williams (Men's)",
    epithet: "The trunk-maker's ethic, extended to everything.",
    history: [
      "Louis Vuitton opened as a trunk-maker in Paris in 1854, packing the luggage of Napoleon III's court and perfecting the flat-topped, stackable trunk that made modern travel possible. His son Georges gave the house the Monogram canvas in 1896, designed against imitation.",
      "From the trunk, the house extended its craft across ready-to-wear, fragrance, a full cosmetics line and fine jewellery. Its signature remains the trunk-maker's ethic — objects built to be used, to travel, to be repaired, and to outlive their owner.",
    ],
  },
  {
    slug: "chanel",
    name: "Chanel",
    monogram: "CC",
    country: "France",
    city: "Paris",
    categories: ["Clothing", "Perfume", "Cosmetics", "Jewellery"],
    founded: 1910,
    founder: "Gabrielle ‘Coco’ Chanel",
    creativeDirector: "Matthieu Blazy (Artistic Director)",
    epithet: "Black, beige and the courage of the bare line.",
    history: [
      "Gabrielle ‘Coco’ Chanel opened a millinery shop in Paris in 1910 and soon moved her work to the Rue Cambon, where she began dressing women in soft jersey — a humble fabric until then used for men's undergarments — freed from corsets, lace and ornament. In 1921 she presented No. 5, the first fragrance built from abstract aldehydes rather than a single flower, and named only by number.",
      "The house's codes were fixed in those decades and have been reinterpreted ever since: the tweed suit with its trim-less edges, the little black dress, the 2.55 flap bag, the two-tone shoe, the camellia and the strand of pearls. Still owned by the Wertheimer family, Chanel was turned into a global language of accessories and spectacle under Karl Lagerfeld from 1983, and since 2025 Matthieu Blazy has led the house back toward the quiet, practical elegance with which it began.",
    ],
  },
  {
    slug: "lacoste",
    name: "Lacoste",
    monogram: "L",
    country: "France",
    city: "Paris",
    categories: ["Clothing", "Perfume"],
    founded: 1933,
    founder: "René Lacoste & André Gillier",
    creativeDirector: "Pelagia Kolotouros (Creative Director)",
    epithet: "Sportsmanship, worn as everyday elegance.",
    history: [
      "René Lacoste — the tennis champion nicknamed ‘the Crocodile’ — and André Gillier founded the house in Paris in 1933, launching the short-sleeved piqué cotton shirt that freed players from stiff flannels and long sleeves. The crocodile embroidered on the chest was among the first marks ever placed on the outside of a garment.",
      "Its DNA is the ease of the court carried into daily life: the polo shirt, the white flannel, the tennis skirt, the René blazer and a palette of clean primaries. From footwear and leather goods to its fragrances, Lacoste has built a complete world around French sporting elegance, held to the same standard of fair play that gave the house its name.",
    ],
  },
  {
    slug: "dior",
    name: "Dior",
    monogram: "CD",
    country: "France",
    city: "Paris",
    categories: ["Clothing", "Perfume", "Cosmetics", "Jewellery"],
    founded: 1946,
    founder: "Christian Dior",
    creativeDirector: "Jonathan Anderson (Women's, Men's & Haute Couture)",
    epithet: "The line that keeps renewing itself.",
    history: [
      "Christian Dior opened his house in Paris in 1946 and in February 1947 presented the ‘New Look’ — the rounded shoulder, nipped waist and full skirt of the Bar suit — a silhouette that reasserted Paris's authority over fashion after the war and was named as much by the press that watched it arrive.",
      "Its codes — the Bar jacket, the cannage stitching, the pleated skirt, the Miss Dior and Sauvage fragrances, Rouge Dior colour and the high jewellery of the ateliers — have been reinterpreted by each successive creative director, from Yves Saint Laurent to John Galliano and Maria Grazia Chiuri. Since 2025 Jonathan Anderson has held women's, men's and haute couture in a single vision, the first designer to do so since the founder himself.",
    ],
  },
  {
    slug: "us-polo-assn",
    name: "U.S. Polo Assn",
    monogram: "USPA",
    country: "USA",
    city: "West Palm Beach",
    categories: ["Clothing", "Perfume"],
    founded: 1981,
    founder: "United States Polo Association",
    creativeDirector: "In-house design studio (USPA Global Licensing)",
    epithet: "The sport's own label, worn off the field.",
    history: [
      "U.S. Polo Assn. was incorporated in 1981 as the official brand of the United States Polo Association, the governing body of the sport in the United States since 1890. Its two-player logo is the sport's own mark: the garments it licenses, from polo shirts to outerwear and footwear, are sanctioned by the Association itself.",
      "Its language is the American sporting wardrobe — the piqué polo, the striped rugby, the varsity jacket, canvas and leather accessories, and fragrances for men and women. Sold in more than 130 countries through its own stores and licensing partners, the brand turns the heritage of polo into everyday sportswear and returns its proceeds to the sport that named it.",
    ],
  },
  {
    slug: "dolce-gabbana",
    name: "Dolce & Gabbana",
    monogram: "D&G",
    country: "Italy",
    city: "Milan",
    categories: ["Clothing", "Perfume", "Cosmetics", "Jewellery"],
    founded: 1985,
    founder: "Domenico Dolce & Stefano Gabbana",
    creativeDirector: "Domenico Dolce & Stefano Gabbana",
    epithet: "Sicily and Milan, worn without apology.",
    history: [
      "Domenico Dolce and Stefano Gabbana met in Milan in 1982, opened their design studio soon after and showed their first women's collection in 1985, with the first store following the next year. The house was built on two memories: Dolce's Sicily — the black dress, the widow's veil, the saint's gold — and Gabbana's Milan of cinema and the open street.",
      "Its codes remain unmistakable: the corseted hourglass jacket, the micro-print, the rose and the leopard, the black lace and the Sicilian cart gold, in campaigns alternately devotional and provocative. The house extends from ready-to-wear and Alta Moda couture to fragrance, makeup and fine jewellery; in 2026 Stefano Gabbana stepped down as chairman while continuing as co-creative director with Domenico Dolce.",
    ],
  },
  {
    slug: "versace",
    name: "Versace",
    monogram: "V",
    country: "Italy",
    city: "Milan",
    categories: ["Clothing", "Perfume", "Jewellery"],
    founded: 1978,
    founder: "Gianni Versace",
    creativeDirector: "Pieter Mulier (Chief Creative Officer)",
    epithet: "Baroque gold, worn at full volume.",
    history: [
      "Gianni Versace founded the house in Milan in 1978, showing his first women's collection in March of that year — a study in leather that announced a new kind of glamour. Trained in his mother's tailor shop in Reggio Calabria, he brought Magna Graecia into fashion: the Medusa head of Greek myth became the house's emblem, with the Greca border and the Baroque print beside it.",
      "After his death in 1997 his sister Donatella held the creative vision for nearly three decades, making Versace a house of pop culture as much as of tailoring — the safety-pin dress, the gold chain, the Eros and Bright Crystal fragrances. Since December 2025 the brand belongs to the Prada Group, and from July 2026 Pieter Mulier leads it as Chief Creative Officer, while Donatella Versace remains the house's brand ambassador.",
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
