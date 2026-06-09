import { createFileRoute, Link } from "@tanstack/react-router";
import heroAsset from "@/assets/boots-sculpture.png.asset.json";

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
    <section className="relative -mt-16 h-screen w-full overflow-hidden">
      <Link to="/works" className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Untitled work by Luan Bajraktari"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
      </Link>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/10 via-transparent to-background/40" />
      <div className="pointer-events-none relative z-10 flex h-full flex-col justify-end px-6 md:px-10 pb-16 md:pb-20">
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-[0.24em] text-foreground/70 mb-4">
            Selected work — 2021–2024
          </p>
          <h1 className="font-serif text-4xl md:text-6xl leading-[1.05] text-foreground">
            Luan Bajraktari
          </h1>
          <Link
            to="/biography"
            className="pointer-events-auto mt-8 inline-block text-xs uppercase tracking-[0.24em] border-b border-foreground pb-1"
          >
            Learn more
          </Link>
        </div>
      </div>
    </section>
  );
}
