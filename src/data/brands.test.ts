import { describe, expect, it } from "vitest";
import { BRANDS, filterBrands } from "./brands";

const names = (filters: Parameters<typeof filterBrands>[1]) =>
  filterBrands(BRANDS, filters).map((b) => b.name);

describe("archive filters", () => {
  it("ships exactly the seven sample houses", () => {
    expect(BRANDS.map((b) => b.name).sort()).toEqual([
      "Alo",
      "Armani",
      "Burberry",
      "Gucci",
      "Hermès",
      "Ralph Lauren",
      "Saint Laurent",
    ]);
  });

  it("marks only Alo as New Heritage", () => {
    expect(BRANDS.filter((b) => b.newHeritage).map((b) => b.name)).toEqual(["Alo"]);
  });

  it("filters by country", () => {
    expect(names({ country: "Italy" })).toEqual(["Armani", "Gucci"]);
    expect(names({ country: "France" })).toEqual(["Hermès", "Saint Laurent"]);
    expect(names({ country: "United Kingdom" })).toEqual(["Burberry"]);
    expect(names({ country: "USA" })).toEqual(["Alo", "Ralph Lauren"]);
  });

  it("filters by category", () => {
    expect(names({ category: "Perfume" })).toEqual([
      "Armani",
      "Burberry",
      "Gucci",
      "Hermès",
      "Ralph Lauren",
      "Saint Laurent",
    ]);
    expect(names({ category: "Clothing" })).toHaveLength(7);
    expect(names({ category: "Cosmetics" })).toEqual(["Armani", "Gucci", "Hermès", "Saint Laurent"]);
    expect(names({ category: "Jewellery" })).toEqual(["Armani", "Gucci", "Hermès", "Saint Laurent"]);
  });

  it("sorts alphabetically in both directions", () => {
    expect(names({})).toEqual([
      "Alo",
      "Armani",
      "Burberry",
      "Gucci",
      "Hermès",
      "Ralph Lauren",
      "Saint Laurent",
    ]);
    expect(names({ sort: "za" })[0]).toBe("Saint Laurent");
  });

  it("search ignores accents and case", () => {
    expect(names({ q: "hermes" })).toEqual(["Hermès"]);
  });
});
