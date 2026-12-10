import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { BackToTop } from "@/components/maison/BackToTop";
import { LogoMark } from "@/components/maison/Logo";
import { EmptySection } from "@/components/maison/Placeholder";
import { CATEGORIES, COUNTRIES } from "@/data/brands";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison Herbarium — The Global Archive of Luxury & Fashion Houses" },
      {
        name: "description",
        content:
          "Explore a quiet, curated archive of the great luxury and fashion houses — their histories, founders and enduring codes.",
      },
      { property: "og:title", content: "Maison Herbarium — The Global Archive of Luxury Houses" },
      {
        property: "og:description",
        content: "A private digital library of the world's luxury and fashion houses.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const VALUES = [
  { word: "Intellectual.", note: "Every house is studied, sourced and written with care." },
  { word: "Immortal.", note: "Heritage preserved as a living record, not a passing trend." },
  { word: "Impeccable.", note: "A collection curated with the discretion of a private library." },
];

const chipClass =
  "label-caps border border-primary/30 px-5 py-2.5 text-primary transition-colors duration-500 hover:border-accent hover:text-accent";

function Index() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [placeholder, setPlaceholder] = useState("Search a house — Hermès, Gucci, Ralph Lauren…");

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 767px)");
    const update = () =>
      setPlaceholder(mql.matches ? "Search a house" : "Search a house — Hermès, Gucci, Ralph Lauren…");
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-6">
      {/* Conceptual header */}
      <section className="flex flex-col items-center pt-20 pb-20 text-center md:pt-28">
        <LogoMark className="w-24 animate-rise md:w-28" />
        <h1
          className="mt-10 animate-rise text-5xl tracking-[0.16em] md:text-7xl"
          style={{ animationDelay: "120ms" }}
        >
          MAISON HERBARIUM
        </h1>
        <p
          className="label-caps mt-6 animate-rise text-muted-foreground"
          style={{ animationDelay: "240ms" }}
        >
          The Global Archive of Luxury & Fashion Houses
        </p>

        <form
          role="search"
          className="mt-14 flex w-full max-w-xl animate-rise items-stretch border-b border-primary/40 focus-within:border-accent"
          style={{ animationDelay: "360ms" }}
          onSubmit={(e) => {
            e.preventDefault();
            navigate({ to: "/archive", search: { q: query.trim() || undefined } });
          }}
        >
          <Search className="my-auto size-4 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            aria-label="Search brands"
            className="min-w-0 flex-1 bg-transparent px-4 py-4 font-serif text-xl placeholder:text-muted-foreground/70 focus:outline-none"
          />
          <Button type="submit" variant="sage" size="tall" className="my-2 shrink-0 px-4 sm:px-8">
            Search
          </Button>
        </form>
      </section>

      {/* Core values */}
      <section className="py-16">
        <div className="ornament-rule">
          <span className="text-xs">◆</span>
        </div>
        <div className="grid gap-12 py-16 text-center md:grid-cols-3 md:gap-0 md:divide-x md:divide-primary/20">
          {VALUES.map((v) => (
            <div key={v.word} className="px-8">
              <p className="font-serif text-4xl md:text-5xl">{v.word}</p>
              <p className="mx-auto mt-4 max-w-56 text-sm text-muted-foreground">{v.note}</p>
            </div>
          ))}
        </div>
        <div className="ornament-rule">
          <span className="text-xs">◆</span>
        </div>
      </section>

      {/* Quick navigation */}
      <section className="py-16 text-center">
        <p className="eyebrow">Wander the collection</p>
        <h2 className="mt-2 text-4xl md:text-5xl">Browse the Archive</h2>

        <div className="mt-12 space-y-10">
          <div>
            <p className="label-caps text-muted-foreground">By country</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {COUNTRIES.map((c) => (
                <Link key={c} to="/archive" search={{ country: c }} className={chipClass}>
                  {c}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="label-caps text-muted-foreground">By category</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {CATEGORIES.map((c) => (
                <Link key={c} to="/archive" search={{ category: c }} className={chipClass}>
                  {c}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <Link
          to="/archive"
          className={buttonVariants({ variant: "hairline", size: "tall", className: "mt-14" })}
        >
          Enter the full archive
        </Link>
      </section>

      {/* Selected editions */}
      <EmptySection
        eyebrow="From the ateliers"
        title={
          <Link to="/editions" className="transition-colors duration-500 hover:text-accent">
            Selected Editions
          </Link>
        }
        note="New collections and notable releases from emerging houses."
      />

      <BackToTop />
    </div>
  );
}
