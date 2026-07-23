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
    <section className="relative -mt-16 h-screen w-full overflow-hidden px-8 md:px-12 lg:px-20 pt-28 md:pt-32 lg:pt-36 pb-0">
      <Link
        to="/works"
        className="relative block h-full w-full overflow-hidden"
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
    </section>
  );
}
