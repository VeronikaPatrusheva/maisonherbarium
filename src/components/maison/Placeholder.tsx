import { cn } from "@/lib/utils";

interface PlaceholderProps {
  className?: string;
  label?: string;
}

/** Parchment-toned image placeholder; size it with an aspect-* class. */
export function ImagePlate({ className, label = "Image forthcoming" }: PlaceholderProps) {
  return (
    <div className={cn("plate flex items-center justify-center", className)} aria-hidden="true">
      {label && <span className="label-caps bg-plate px-3 py-1 text-muted-foreground">{label}</span>}
    </div>
  );
}

interface EmptySectionProps {
  eyebrow?: string;
  title: React.ReactNode;
  note?: string;
  className?: string;
  children?: React.ReactNode;
}

/** A structured, intentionally empty archive section awaiting content. */
export function EmptySection({
  eyebrow,
  title,
  note = "This chapter of the archive is being prepared. Entries will be added soon.",
  className,
  children,
}: EmptySectionProps) {
  return (
    <section className={cn("py-16 md:py-20", className)}>
      <div className="text-center">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="mt-2 text-4xl md:text-5xl">{title}</h2>
      </div>
      <div className="mt-10 border border-dashed border-primary/30 bg-card px-6 py-14 text-center">
        {children}
        <p className="label-caps text-primary">Forthcoming</p>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">{note}</p>
      </div>
    </section>
  );
}
