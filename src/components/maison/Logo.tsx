import mark from "@/assets/maison-herbarium-mark.png.asset.json";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src={mark.url}
      alt="Maison Herbarium emblem"
      width={270}
      height={290}
      className={cn("h-auto select-none", className)}
    />
  );
}
