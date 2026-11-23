import { createFileRoute } from "@tanstack/react-router";
import { EditionCard } from "@/components/maison/EditionCard";
import { EDITIONS } from "@/data/editions";

export const Route = createFileRoute("/editions")({
  head: () => ({
    meta: [
      { title: "The Conservatory — Editions · Maison Herbarium" },
      {
        name: "description",
        content: "Selected Editions: a curated collection of emerging houses, considered objects and new collections at Maison Herbarium.",
      },
      { property: "og:title", content: "The Conservatory — Maison Herbarium" },
      {
        property: "og:description",
        content: "Emerging houses and selected partner features in The Conservatory.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EditionsPage,
});

function EditionsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <section className="pt-20 pb-12 text-center">
        <h1 className="text-5xl md:text-6xl">The Conservatory</h1>
        <p className="eyebrow mt-5">Emerging Houses</p>
      </section>
      <div className="ornament-rule" aria-hidden="true">
        <span className="text-xs">◆</span>
      </div>
      <section aria-label="Selected Editions" className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {EDITIONS.map((edition) => (
          <EditionCard key={edition.id} edition={edition} />
        ))}
      </section>
    </div>
  );
}