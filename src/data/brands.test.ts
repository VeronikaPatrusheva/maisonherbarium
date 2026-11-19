import { describe, expect, it } from "vitest";
import { BRANDS, filterBrands } from "./brands";

const names = (filters: Parameters<typeof filterBrands>[1]) =>
  filterBrands(BRANDS, filters).map((b) => b.name);

describe("archive filters", () => {
  it("ships exactly the fourteen sample houses", () => {
    expect(BRANDS.map((b) => b.name).sort()).toEqual([
      "Alo",
      "Armani",
      "Burberry",
      "Bvlgari",
      "Cartier",
      "Chanel",
      "Etro",
      "Gucci",
      "Hermès",
      "Louis Vuitton",
      "Miu Miu",
      "Prada",
      "Ralph Lauren",
      "Saint Laurent",
    ]);
  });

  it("marks only Alo and Miu Miu as New Heritage", () => {
    expect(BRANDS.filter((b) => b.newHeritage).map((b) => b.name)).toEqual(["Alo", "Miu Miu"]);
  });

  it("filters by country", () => {
    expect(names({ country: "Italy" })).toEqual([
      "Armani",
      "Bvlgari",
      "Etro",
      "Gucci",
      "Miu Miu",
      "Prada",
    ]);
    expect(names({ country: "France" })).toEqual([
      "Cartier",
      "Chanel",
      "Hermès",
      "Louis Vuitton",
      "Saint Laurent",
    ]);
    expect(names({ country: "United Kingdom" })).toEqual(["Burberry"]);
    expect(names({ country: "USA" })).toEqual(["Alo", "Ralph Lauren"]);
  });

  it("filters by category", () => {
    expect(names({ category: "Perfume" })).toEqual([
      "Armani",
      "Burberry",
      "Bvlgari",
      "Cartier",
      "Chanel",
      "Etro",
      "Gucci",
      "Hermès",
      "Louis Vuitton",
      "Miu Miu",
      "Prada",
      "Ralph Lauren",
      "Saint Laurent",
    ]);
    expect(names({ category: "Clothing" })).toEqual([
      "Alo",
      "Armani",
      "Burberry",
      "Chanel",
      "Etro",
      "Gucci",
      "Hermès",
      "Louis Vuitton",
      "Miu Miu",
      "Prada",
      "Ralph Lauren",
      "Saint Laurent",
    ]);
    expect(names({ category: "Clothing" })).not.toContain("Cartier");
    expect(names({ category: "Clothing" })).not.toContain("Bvlgari");
    expect(names({ category: "Cosmetics" })).toEqual([
      "Armani",
      "Chanel",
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
      "Gucci",
      "Hermès",
      "Louis Vuitton",
      "Prada",
      "Saint Laurent",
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
      "Etro",
      "Gucci",
      "Hermès",
      "Louis Vuitton",
      "Miu Miu",
      "Prada",
      "Ralph Lauren",
      "Saint Laurent",
    ]);
    expect(names({ sort: "za" })[0]).toBe("Saint Laurent");
  });

  it("search ignores accents and case", () => {
    expect(names({ q: "hermes" })).toEqual(["Hermès"]);
  });
});
