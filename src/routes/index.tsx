import { createFileRoute, Link } from "@tanstack/react-router";
import heroAsset from "@/assets/identita-2.jpg.asset.json";
import { PictureImg } from "@/components/PictureImg";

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
    <section className="relative h-[calc(100vh-4rem)] w-full overflow-hidden px-8 md:px-12 lg:px-20 pt-6 md:pt-8 lg:pt-10 pb-0 flex flex-col">
      <Link
        to="/works"
        className="relative block flex-1 w-full overflow-hidden mb-6 md:mb-8 lg:mb-10"
      >
        <PictureImg
          src={heroImage}
          alt="Untitled work by Luan Bajraktari"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          sizes="100vw"
          className="h-full w-full object-contain object-center"
        />
      </Link>

      <footer className="bg-[#e6e6e6] border-t border-border -mx-8 md:-mx-12 lg:-mx-20 py-10 text-xs uppercase tracking-[0.18em] text-muted-foreground">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 flex flex-col md:flex-row gap-4 md:gap-0 md:items-end md:justify-between">
          <span>© {new Date().getFullYear()} Luan Bajraktari</span>
          <span>Studio — Vienna & Prishtina</span>
        </div>
      </footer>
    </section>
  );
}
