import { Link } from "@tanstack/react-router";
import { LogoMark } from "./Logo";

const navLinkClass =
  "label-caps text-muted-foreground transition-colors duration-500 hover:text-accent";

export function SiteHeader() {
  return (
    <header className="border-b border-border/80">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-3 px-6 py-5 lg:grid-cols-3">
        <nav className="flex items-center gap-4 sm:gap-8" aria-label="Main navigation">
          <Link
            to="/"
            className={navLinkClass}
            activeProps={{ className: "text-primary" }}
            activeOptions={{ exact: true }}
          >
            Home
          </Link>
          <Link
            to="/archive"
            className={navLinkClass}
            activeProps={{ className: "text-primary" }}
          >
            Archive
          </Link>
          <Link
            to="/editions"
            className={navLinkClass}
            activeProps={{ className: "text-primary" }}
          >
            Editions
          </Link>
        </nav>
        <Link to="/" className="flex items-center justify-center gap-3" aria-label="Maison Herbarium home">
          <LogoMark className="w-6" />
          <span className="hidden font-serif text-xl tracking-[0.18em] sm:inline">
            MAISON HERBARIUM
          </span>
        </Link>
        <p className="label-caps hidden text-right text-muted-foreground lg:block">
          Est. MMXXVI
        </p>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-14 text-center">
        <LogoMark className="w-8" />
        <p className="font-serif text-lg tracking-[0.18em]">MAISON HERBARIUM</p>
        <p className="eyebrow">Intellectual. Immortal. Impeccable.</p>
        <p className="label-caps mt-4 text-muted-foreground">
          The Global Archive of Luxury & Fashion Houses
        </p>
      </div>
    </footer>
  );
}
