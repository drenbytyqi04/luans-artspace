import { Link } from "@tanstack/react-router";

const links = [
  { to: "/", label: "Index" },
  { to: "/works", label: "Works" },
  { to: "/biography", label: "Biography" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 h-16 flex items-center justify-between">
        <Link to="/" className="font-serif text-lg tracking-tight">
          Luan Bajraktari
        </Link>
        <nav className="flex items-center gap-6 md:gap-10 text-xs uppercase tracking-[0.18em]">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-foreground" }}
              inactiveProps={{ className: "text-muted-foreground hover:text-foreground transition-colors" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-10 flex flex-col md:flex-row gap-4 md:items-end md:justify-between text-xs uppercase tracking-[0.18em] text-muted-foreground">
        <div>© {new Date().getFullYear()} Luan Bajraktari</div>
        <div>Studio — Berlin, Charlottenburg</div>
      </div>
    </footer>
  );
}
