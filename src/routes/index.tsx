import { createFileRoute, Link } from "@tanstack/react-router";
import heroAsset from "@/assets/identita-2.jpg.asset.json";

const heroImage = heroAsset.url;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Luan Bajraktari — Contemporary Artist" },
      { name: "description", content: "Contemporary artist based in Berlin. Paintings, sculpture and installation." },
      { property: "og:title", content: "Luan Bajraktari — Contemporary Artist" },
      { property: "og:description", content: "Contemporary artist based in Berlin." },
      { property: "og:url", content: "/" },
      { property: "og:image", content: heroImage },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <section className="relative -mt-16 h-screen w-full overflow-hidden px-8 md:px-12 lg:px-20 pt-24 md:pt-28 lg:pt-32 pb-8 md:pb-10 flex flex-col">
      <Link
        to="/works"
        className="relative block flex-1 w-full overflow-hidden mb-4 md:mb-6"
      >
        <img
          src={heroImage}
          alt="Untitled work by Luan Bajraktari"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="h-full w-full object-contain object-center"
        />
      </Link>

      <footer className="bg-[rgb(219,219,217)] border-t border-border/50 -mx-8 md:-mx-12 lg:-mx-20 py-5 text-xs uppercase tracking-[0.18em] text-muted-foreground">
        <div className="px-8 md:px-12 lg:px-20 flex flex-col md:flex-row gap-2 md:gap-0 md:items-end md:justify-between">
          <span>© {new Date().getFullYear()} Luan Bajraktari</span>
          <span>Studio — Berlin, Charlottenburg</span>
        </div>
      </footer>
    </section>
  );
}
