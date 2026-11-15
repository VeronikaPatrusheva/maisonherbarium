import { Link } from "@tanstack/react-router";
import type { Brand } from "@/data/brands";
import { ImagePlate } from "./Placeholder";

export function BrandCard({ brand }: { brand: Brand }) {
  return (
    <Link
      to="/brands/$slug"
      params={{ slug: brand.slug }}
      className="group block bg-card p-5 shadow-plate transition-transform duration-700 hover:-translate-y-1"
    >
      <div className="relative">
        <ImagePlate className="aspect-[4/5]" label="" />
        <span className="absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary/40 bg-background font-serif text-2xl text-primary transition-colors duration-500 group-hover:border-accent group-hover:text-accent">
          {brand.monogram}
        </span>
      </div>
      <div className="pt-6 pb-2 text-center">
        <p className="label-caps text-muted-foreground">
          {brand.country} · Est. {brand.founded}
        </p>
        <h3 className="mt-3 text-3xl transition-colors duration-500 group-hover:text-accent">
          {brand.name}
        </h3>
        <p className="mt-2 font-serif text-lg italic text-muted-foreground">{brand.epithet}</p>
        <div className="mx-auto mt-5 h-px w-10 bg-primary/40" />
        <p className="label-caps mt-5 text-primary">{brand.categories.join(" / ")}</p>
      </div>
    </Link>
  );
}
