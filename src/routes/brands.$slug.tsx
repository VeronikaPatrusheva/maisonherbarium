import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { EmptySection, ImagePlate } from "@/components/maison/Placeholder";
import { getBrand } from "@/data/brands";

export const Route = createFileRoute("/brands/$slug")({
  loader: ({ params }) => {
    const brand = getBrand(params.slug);
    if (!brand) throw notFound();
    return { brand };
  },
  head: ({ loaderData }) => {
    const brand = loaderData?.brand;
    if (!brand) {
      return {
        meta: [
          { title: "House not found — Maison Herbarium" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `${brand.name} — Dossier · Maison Herbarium`;
    const description = `${brand.name}, founded in ${brand.city} in ${brand.founded} by ${brand.founder}. History, codes and DNA of the house.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-6 py-32 text-center">
      <h1 className="text-5xl">This house is not yet archived</h1>
      <p className="mt-4 text-muted-foreground">It may be added to the collection soon.</p>
      <Link to="/archive" className="label-caps mt-8 inline-block text-primary hover:text-accent">
        Return to the archive
      </Link>
    </div>
  ),
  component: BrandDossier,
});

function BrandDossier() {
  const { brand } = Route.useLoaderData();

  const facts = [
    { label: "Founded", value: String(brand.founded) },
    { label: "Country", value: `${brand.city}, ${brand.country}` },
    { label: "Founder", value: brand.founder },
    { label: "Creative Director", value: brand.creativeDirector },
  ];

  return (
    <article className="mx-auto max-w-6xl px-6">
      <div className="pt-10">
        <Link
          to="/archive"
          className="label-caps inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-accent"
        >
          <ArrowLeft className="size-3.5" /> The Archive
        </Link>
      </div>

      {/* Header */}
      <header className="pt-10">
        <div className="relative">
          <ImagePlate className="aspect-[21/9] w-full" label="Cover image forthcoming" />
          <div className="absolute -bottom-14 left-1/2 flex size-28 -translate-x-1/2 items-center justify-center rounded-full border border-primary/40 bg-background shadow-plate">
            <span className="font-serif text-4xl text-primary">{brand.monogram}</span>
          </div>
        </div>

        <div className="pt-24 text-center">
          <p className="label-caps text-muted-foreground">Dossier · {brand.categories.join(" / ")}</p>
          {brand.newHeritage && (
            <p className="mt-5">
              <span className="inline-flex items-center gap-1.5 border border-accent/35 px-2.5 py-1 font-sans text-[0.5625rem] font-medium uppercase tracking-[0.22em] text-accent/80">
                <span aria-hidden="true" className="text-[0.375rem]">◆</span>
                New Heritage
                <span aria-hidden="true" className="text-[0.375rem]">◆</span>
              </span>
            </p>
          )}
          <h1 className="mt-4 text-6xl md:text-7xl">{brand.name}</h1>
          <p className="mt-4 font-serif text-2xl italic text-muted-foreground">{brand.epithet}</p>
        </div>

        <dl className="mt-14 grid border-y border-primary/20 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.label}
              className={
                "px-6 py-8 text-center" +
                (i > 0 ? " border-t border-primary/20 sm:border-t-0 lg:border-l" : "") +
                (i === 1 || i === 3 ? " sm:border-l" : "") +
                (i >= 2 ? " sm:border-t lg:border-t-0" : "")
              }
            >
              <dt className="label-caps text-muted-foreground">{f.label}</dt>
              <dd className="mt-3 font-serif text-2xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* History & DNA */}
      <section className="py-20">
        <div className="text-center">
          <p className="eyebrow">Chapter I</p>
          <h2 className="mt-2 text-4xl md:text-5xl">History & DNA</h2>
        </div>
        <div className="mx-auto mt-10 max-w-2xl space-y-6 text-lg leading-relaxed text-foreground/85">
          {brand.history.map((p, i) => (
            <p key={i} className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-primary" : undefined}>
              {p}
            </p>
          ))}
        </div>
      </section>

      <div className="ornament-rule">
        <span className="text-xs">◆</span>
      </div>

      <EmptySection
        eyebrow="Chapter II"
        title="Short Facts"
        note="Key figures, milestones and signature creations of the house will be recorded here."
      />

      <EmptySection
        eyebrow="Chapter III"
        title="Brand Faces & Ambassadors"
        note="The muses, ambassadors and campaign faces of the house will be catalogued soon."
      >
        <div className="mx-auto mb-10 grid max-w-xl grid-cols-3 gap-4">
          {[0, 1, 2].map((i) => (
            <ImagePlate key={i} className="aspect-[3/4]" label="Portrait" />
          ))}
        </div>
      </EmptySection>

      <EmptySection
        eyebrow="Chapter IV"
        title="Visual Gallery"
        note="Archival photography, campaigns and atelier imagery will be added to this gallery."
      >
        <div className="mx-auto mb-10 grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
          <ImagePlate className="col-span-2 row-span-2 aspect-square" label="Plate I" />
          <ImagePlate className="aspect-square" label="II" />
          <ImagePlate className="aspect-square" label="III" />
          <ImagePlate className="aspect-square" label="IV" />
          <ImagePlate className="aspect-square" label="V" />
        </div>
      </EmptySection>

      <EmptySection
        eyebrow="Chapter V"
        title={`Fresh Releases from ${brand.name}`}
        note="The latest collections and releases from this house will appear here soon."
      />
    </article>
  );
}
