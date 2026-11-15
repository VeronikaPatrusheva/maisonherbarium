import { describe, expect, it } from "vitest";
import { BRANDS, filterBrands } from "./brands";

const names = (filters: Parameters<typeof filterBrands>[1]) =>
  filterBrands(BRANDS, filters).map((b) => b.name);

describe("archive filters", () => {
  it("ships exactly the three sample houses", () => {
    expect(BRANDS.map((b) => b.name).sort()).toEqual(["Gucci", "Hermès", "Ralph Lauren"]);
  });

  it("filters by country", () => {
    expect(names({ country: "Italy" })).toEqual(["Gucci"]);
    expect(names({ country: "USA" })).toEqual(["Ralph Lauren"]);
  });

  it("filters by category", () => {
    expect(names({ category: "Perfume" })).toEqual(["Gucci", "Hermès", "Ralph Lauren"]);
    expect(names({ category: "Jewellery" })).toEqual(["Gucci", "Hermès"]);
  });

  it("sorts alphabetically in both directions", () => {
    expect(names({})).toEqual(["Gucci", "Hermès", "Ralph Lauren"]);
    expect(names({ sort: "za" })).toEqual(["Ralph Lauren", "Hermès", "Gucci"]);
  });

  it("search ignores accents and case", () => {
    expect(names({ q: "hermes" })).toEqual(["Hermès"]);
  });
});
