import { describe, expect, it } from "vitest";
import { BRANDS, filterBrands } from "./brands";

const names = (filters: Parameters<typeof filterBrands>[1]) =>
  filterBrands(BRANDS, filters).map((b) => b.name);

describe("archive filters", () => {
  it("ships exactly the nineteen sample houses", () => {
    expect(BRANDS.map((b) => b.name).sort()).toEqual([
      "Alo",
      "Armani",
      "Burberry",
      "Bvlgari",
      "Cartier",
      "Chanel",
      "Dior",
      "Dolce & Gabbana",
      "Etro",
      "Gucci",
      "Hermès",
      "Lacoste",
      "Louis Vuitton",
      "Miu Miu",
      "Prada",
      "Ralph Lauren",
      "Saint Laurent",
      "U.S. Polo Assn",
      "Versace",
    ]);
  });

  it("marks only Alo and Miu Miu as New Heritage", () => {
    expect(BRANDS.filter((b) => b.newHeritage).map((b) => b.name)).toEqual(["Alo", "Miu Miu"]);
  });

  it("filters by country", () => {
    expect(names({ country: "Italy" })).toEqual([
      "Armani",
      "Bvlgari",
      "Dolce & Gabbana",
      "Etro",
      "Gucci",
      "Miu Miu",
      "Prada",
      "Versace",
    ]);
    expect(names({ country: "France" })).toEqual([
      "Cartier",
      "Chanel",
      "Dior",
      "Hermès",
      "Lacoste",
      "Louis Vuitton",
      "Saint Laurent",
    ]);
    expect(names({ country: "United Kingdom" })).toEqual(["Burberry"]);
    expect(names({ country: "USA" })).toEqual(["Alo", "Ralph Lauren", "U.S. Polo Assn"]);
  });

  it("filters by category", () => {
    expect(names({ category: "Perfume" })).toEqual([
      "Armani",
      "Burberry",
      "Bvlgari",
      "Cartier",
      "Chanel",
      "Dior",
      "Dolce & Gabbana",
      "Etro",
      "Gucci",
      "Hermès",
      "Lacoste",
      "Louis Vuitton",
      "Miu Miu",
      "Prada",
      "Ralph Lauren",
      "Saint Laurent",
      "U.S. Polo Assn",
      "Versace",
    ]);
    expect(names({ category: "Perfume" })).not.toContain("Alo");
    expect(names({ category: "Clothing" })).toEqual([
      "Alo",
      "Armani",
      "Burberry",
      "Chanel",
      "Dior",
      "Dolce & Gabbana",
      "Etro",
      "Gucci",
      "Hermès",
      "Lacoste",
      "Louis Vuitton",
      "Miu Miu",
      "Prada",
      "Ralph Lauren",
      "Saint Laurent",
      "U.S. Polo Assn",
      "Versace",
    ]);
    expect(names({ category: "Clothing" })).not.toContain("Cartier");
    expect(names({ category: "Clothing" })).not.toContain("Bvlgari");
    expect(names({ category: "Cosmetics" })).toEqual([
      "Armani",
      "Chanel",
      "Dior",
      "Dolce & Gabbana",
      "Gucci",
      "Hermès",
      "Louis Vuitton",
      "Prada",
      "Saint Laurent",
    ]);
    expect(names({ category: "Jewellery" })).toEqual([
      "Armani",
      "Bvlgari",
      "Cartier",
      "Chanel",
      "Dior",
      "Dolce & Gabbana",
      "Gucci",
      "Hermès",
      "Louis Vuitton",
      "Prada",
      "Saint Laurent",
      "Versace",
    ]);
  });

  it("sorts alphabetically in both directions", () => {
    expect(names({})).toEqual([
      "Alo",
      "Armani",
      "Burberry",
      "Bvlgari",
      "Cartier",
      "Chanel",
      "Dior",
      "Dolce & Gabbana",
      "Etro",
      "Gucci",
      "Hermès",
      "Lacoste",
      "Louis Vuitton",
      "Miu Miu",
      "Prada",
      "Ralph Lauren",
      "Saint Laurent",
      "U.S. Polo Assn",
      "Versace",
    ]);
    expect(names({ sort: "za" })[0]).toBe("Versace");
  });

  it("search ignores accents and case", () => {
    expect(names({ q: "hermes" })).toEqual(["Hermès"]);
    expect(names({ q: "dolce" })).toEqual(["Dolce & Gabbana"]);
    expect(names({ q: "polo" })).toEqual(["U.S. Polo Assn"]);
    expect(names({ q: "ralph" })).toEqual(["Ralph Lauren"]);
    expect(names({ q: "versace" })).toEqual(["Versace"]);
  });
});
