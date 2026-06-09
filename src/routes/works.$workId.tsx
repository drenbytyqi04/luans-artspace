import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { getWork } from "@/lib/works";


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
          <div key={i} className="bg-muted overflow-hidden">
            <img
              src={src}
              alt={`${work.title}, ${work.year} — view ${i + 1}`}
              className="w-full h-full object-cover aspect-[4/3]"
              loading={i === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </div>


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
    </article>
  );
}

