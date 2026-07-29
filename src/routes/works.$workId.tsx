import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { getWork } from "@/lib/works";
import { PictureImg } from "@/components/PictureImg";


export const Route = createFileRoute("/works/$workId")({
  loader: ({ params }) => {
    const work = getWork(params.workId);
    if (!work) throw notFound();
    return { work };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.work.title} (${loaderData.work.year}) — Luan Bajraktari` },
          { name: "description", content: loaderData.work.description },
          { property: "og:title", content: `${loaderData.work.title} — Luan Bajraktari` },
          { property: "og:description", content: loaderData.work.description },
          { property: "og:type", content: "article" },
          { property: "og:image", content: loaderData.work.image },
        ]
      : [],
    links: loaderData
      ? [{ rel: "canonical", href: `/works/${loaderData.work.id}` }]
      : [],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-24 text-center">
      <p className="text-sm text-muted-foreground">Work not found.</p>
      <Link to="/works" className="mt-4 inline-block text-xs uppercase tracking-[0.18em] border-b border-foreground pb-1">
        Back to works
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-24 text-center">
      <p className="text-sm text-muted-foreground">Could not load this work.</p>
    </div>
  ),
  component: WorkDetail,
});

function WorkDetail() {
  const { work } = Route.useLoaderData();
  const images = work.images ?? [work.image];
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const open = (i: number) => setLightboxIndex(i);
  const close = () => setLightboxIndex(null);
  const prev = () =>
    setLightboxIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length));
  const next = () =>
    setLightboxIndex((i) => (i === null ? i : (i + 1) % images.length));

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, images.length]);

  return (
    <article className="mx-auto max-w-[1100px] px-6 md:px-10 py-12 md:py-16">
      <Link
        to="/works"
        className="text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground"
      >
        ← Works
      </Link>

      <header className="mt-10 md:mt-14">
        <h1 className="font-serif text-3xl md:text-5xl leading-tight">{work.title}</h1>
        <p className="mt-6 text-sm font-semibold">{work.year}</p>
        <p className="mt-4 text-sm font-semibold">
          {[work.medium, work.dimensions].filter(Boolean).join(", ")}
        </p>
      </header>

      <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {images.map((src: string, i: number) => (
          <button
            key={i}
            type="button"
            onClick={() => open(i)}
            className="bg-muted overflow-hidden group cursor-zoom-in"
            aria-label={`Open image ${i + 1}`}
          >
            <PictureImg
              src={src}
              alt={`${work.title}, ${work.year} — view ${i + 1}`}
              className="w-full h-full object-cover aspect-[4/3] transition-transform duration-300 group-hover:scale-[1.02]"
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={i === 0 ? "high" : "low"}
              width={800}
              height={600}
              sizes="(min-width: 768px) 33vw, 50vw"
            />
          </button>
        ))}
      </div>

      {work.photoCredit && (
        <p className="mt-10 md:mt-14 text-left text-xs uppercase tracking-[0.18em] text-muted-foreground">
          {work.photoCredit}
        </p>
      )}

      <div className="mt-12 md:mt-16 max-w-3xl">
        <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
          {work.description}
        </p>
        {work.credit && (
          <p className="mt-6 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {work.credit}
          </p>
        )}
      </div>

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex flex-col"
          role="dialog"
          aria-modal="true"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute top-4 right-4 z-10 p-2 text-foreground hover:opacity-70"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>

          <div
            className="relative flex-1 flex items-center justify-center px-12 md:px-20 py-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={prev}
              className="absolute left-2 md:left-6 p-2 text-foreground hover:opacity-70"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-8 w-8 md:h-10 md:w-10" />
            </button>

            <PictureImg
              src={images[lightboxIndex]}
              alt={`${work.title} — view ${lightboxIndex + 1}`}
              decoding="async"
              fetchPriority="high"
              sizes="100vw"
              className="max-h-[calc(100vh-12rem)] max-w-full object-contain"
            />

            <button
              type="button"
              onClick={next}
              className="absolute right-2 md:right-6 p-2 text-foreground hover:opacity-70"
              aria-label="Next image"
            >
              <ChevronRight className="h-8 w-8 md:h-10 md:w-10" />
            </button>
          </div>

          {images.length > 1 && (
            <div
              className="shrink-0 pb-6 pt-2 px-4 overflow-x-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex gap-2 justify-center min-w-min">
                {images.map((src: string, i: number) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setLightboxIndex(i)}
                    className={`shrink-0 h-16 w-20 md:h-20 md:w-28 overflow-hidden border-2 transition-opacity ${
                      i === lightboxIndex
                        ? "border-foreground opacity-100"
                        : "border-transparent opacity-50 hover:opacity-80"
                    }`}
                    aria-label={`Go to image ${i + 1}`}
                  >
                    <img src={src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </article>
  );
}


