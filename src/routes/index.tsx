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

    </section>
  );
}
