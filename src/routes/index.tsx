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
    <section className="relative -mt-16 h-screen w-full overflow-hidden p-4 md:p-6 lg:p-10 pt-20 md:pt-24 lg:pt-28">
      <Link to="/works" className="absolute top-20 md:top-24 lg:top-28 inset-x-4 md:inset-x-6 lg:inset-x-10 bottom-4 md:bottom-6 lg:bottom-10 z-0">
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
