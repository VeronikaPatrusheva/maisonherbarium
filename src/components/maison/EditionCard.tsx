import type { PartnerEdition } from "@/data/editions";
import { ImagePlate } from "./Placeholder";

export function EditionCard({ edition }: { edition: PartnerEdition }) {
  return (
    <a
      href={edition.website}
      target="_blank"
      rel="noopener noreferrer"
      className="group block h-full bg-card p-5 shadow-plate transition-transform duration-700 hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <ImagePlate className="aspect-[4/5]" label="Paid Advertisement" />
      <div className="pt-6 pb-2 text-center">
        <p className="label-caps text-muted-foreground">Partner Feature</p>
        <h2 className="mt-3 text-3xl transition-colors duration-500 group-hover:text-accent">
          {edition.name}
        </h2>
        <p className="label-caps mt-3 text-muted-foreground">{edition.country}</p>
        <div className="mx-auto mt-5 h-px w-10 bg-primary/40" />
        <p className="mt-5 text-sm text-muted-foreground">{edition.description}</p>
      </div>
    </a>
  );
}