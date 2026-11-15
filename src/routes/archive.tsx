import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { BrandCard } from "@/components/maison/BrandCard";
import { cn } from "@/lib/utils";
import {
  BRANDS,
  CATEGORIES,
  COUNTRIES,
  filterBrands,
  type BrandFilters,
  type SortOrder,
} from "@/data/brands";

const str = (v: unknown) => (typeof v === "string" && v.trim() ? v : undefined);

export const Route = createFileRoute("/archive")({
  validateSearch: (search: Record<string, unknown>): BrandFilters => ({
    q: str(search["q"]),
    country: str(search["country"]),
    category: str(search["category"]),
    sort: search["sort"] === "za" ? "za" : search["sort"] === "az" ? "az" : undefined,
  }),
  head: () => ({
    meta: [
      { title: "The Archive — Maison Herbarium" },
      {
        name: "description",
        content:
          "Browse the catalogue of luxury and fashion houses by country, category and name.",
      },
      { property: "og:title", content: "The Archive — Maison Herbarium" },
      {
        property: "og:description",
        content: "A catalogue of the great luxury and fashion houses, filtered by country and craft.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArchivePage,
});

function FilterChip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "label-caps border px-4 py-2 transition-colors duration-500",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-primary/25 text-muted-foreground hover:border-accent hover:text-accent",
      )}
    >
      {children}
    </button>
  );
}

function ArchivePage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/archive" });
  const results = filterBrands(BRANDS, search);
  const sort: SortOrder = search.sort ?? "az";

  const update = (patch: Partial<BrandFilters>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch }), replace: true });

  const hasFilters = Boolean(search.q || search.country || search["category"]);

  return (
    <div className="mx-auto max-w-6xl px-6">
      <section className="pt-20 pb-12 text-center">
        <p className="eyebrow">Catalogue raisonné</p>
        <h1 className="mt-2 text-5xl md:text-6xl">The Archive</h1>
        <p className="mx-auto mt-5 max-w-lg text-muted-foreground">
          A growing register of the houses that shaped luxury — catalogued by country, craft
          and name.
        </p>
      </section>

      {/* Filter panel */}
      <section className="bg-card px-6 py-8 md:px-10" aria-label="Filters">
        <div className="flex items-center border-b border-primary/30 focus-within:border-accent">
          <Search className="size-4 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            value={search.q ?? ""}
            onChange={(e) => update({ q: e.target.value || undefined })}
            placeholder="Search by house name"
            aria-label="Search by house name"
            className="flex-1 bg-transparent px-4 py-3 font-serif text-xl placeholder:text-muted-foreground/70 focus:outline-none"
          />
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1fr_auto]">
          <div>
            <p className="label-caps text-muted-foreground">Country</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <FilterChip active={!search.country} onClick={() => update({ country: undefined })}>
                All
              </FilterChip>
              {COUNTRIES.map((c) => (
                <FilterChip
                  key={c}
                  active={search.country === c}
                  onClick={() => update({ country: search.country === c ? undefined : c })}
                >
                  {c}
                </FilterChip>
              ))}
            </div>
          </div>
          <div>
            <p className="label-caps text-muted-foreground">Category</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <FilterChip
                active={!search.category}
                onClick={() => update({ category: undefined })}
              >
                All
              </FilterChip>
              {CATEGORIES.map((c) => (
                <FilterChip
                  key={c}
                  active={search.category === c}
                  onClick={() => update({ category: search.category === c ? undefined : c })}
                >
                  {c}
                </FilterChip>
              ))}
            </div>
          </div>
          <div>
            <p className="label-caps text-muted-foreground">Order</p>
            <div className="mt-3 flex gap-2">
              <FilterChip active={sort === "az"} onClick={() => update({ sort: undefined })}>
                A – Z
              </FilterChip>
              <FilterChip active={sort === "za"} onClick={() => update({ sort: "za" })}>
                Z – A
              </FilterChip>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-10 flex items-center justify-between border-b border-border pb-4">
        <p className="label-caps text-muted-foreground">
          {results.length} {results.length === 1 ? "House" : "Houses"} catalogued
        </p>
        {hasFilters && (
          <Link
            to="/archive"
            search={{ sort: search.sort }}
            className="label-caps text-primary transition-colors hover:text-accent"
          >
            Clear filters
          </Link>
        )}
      </div>

      {results.length > 0 ? (
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((b) => (
            <BrandCard key={b.slug} brand={b} />
          ))}
        </div>
      ) : (
        <div className="mt-12 border border-dashed border-primary/30 bg-card px-6 py-20 text-center">
          <p className="font-serif text-3xl">No houses under this selection — yet.</p>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
            The archive is still being assembled. New houses will be added to these shelves soon.
          </p>
        </div>
      )}
    </div>
  );
}
