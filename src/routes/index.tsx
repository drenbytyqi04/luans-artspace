import { createFileRoute, Link } from "@tanstack/react-router";
import heroAsset from "@/assets/hero-identita.png.asset.json";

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
    <section className="relative -mt-16 h-screen w-full overflow-hidden p-4 md:p-6 lg:p-10">
      <Link to="/works" className="absolute inset-4 md:inset-6 lg:inset-10 z-0">
        <img
          src={heroImage}
          alt="Untitled work by Luan Bajraktari"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
      </Link>

      <div className="pointer-events-none absolute inset-4 md:inset-6 lg:inset-10 z-10 flex flex-col justify-end px-6 md:px-10 pb-16 md:pb-20">
        <div className="max-w-xl">
          <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] text-white text-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
            Luan Bajraktari
          </h1>
        </div>
      </div>
    </section>
  );
}
