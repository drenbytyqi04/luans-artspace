import { createFileRoute, Link } from "@tanstack/react-router";
import { works } from "@/lib/works";

export const Route = createFileRoute("/works/")({
  head: () => ({
    meta: [
      { title: "Works — Luan Bajraktari" },
      { name: "description", content: "Selected works by Luan Bajraktari: paintings, sculpture and installation, 2021–2024." },
      { property: "og:title", content: "Works — Luan Bajraktari" },
      { property: "og:description", content: "Selected works, 2021–2024." },
      { property: "og:url", content: "/works" },
    ],
    links: [{ rel: "canonical", href: "/works" }],
  }),
  component: WorksPage,
});

function WorksPage() {
  const visibleWorks = works.filter((w) => w.image);
  return (
    <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-16 md:py-24">
      <header className="mb-10 md:mb-16 flex items-baseline justify-between border-b border-border pb-6">
        <h1 className="font-serif text-3xl md:text-5xl">Works</h1>
        <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
          {visibleWorks.length} pieces — 2021–2024
        </span>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
        {visibleWorks.map((w, idx) => (
          <Link
            key={w.id}
            to="/works/$workId"
            params={{ workId: w.id }}
            className="group block"
          >
            <div className="overflow-hidden bg-muted aspect-square">
              <img
                src={w.image}
                alt={`${w.title}, ${w.year}`}
                loading={idx < 4 ? "eager" : "lazy"}
                decoding="async"
                fetchPriority={idx < 4 ? "high" : "low"}
                width="600"
                height="600"
                sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-[1.02]"
              />

            </div>
            <div className="mt-4 flex items-baseline justify-between opacity-70 group-hover:opacity-100 transition-opacity">
              <h2 className="font-serif text-lg italic">{w.title}</h2>
              <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {w.year}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
