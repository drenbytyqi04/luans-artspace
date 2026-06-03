import { createFileRoute, Link, notFound } from "@tanstack/react-router";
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
  return (
    <article className="mx-auto max-w-[1400px] px-6 md:px-10 py-12 md:py-20">
      <Link
        to="/works"
        className="text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground"
      >
        ← Works
      </Link>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-12 lg:gap-20 items-start">
        <div className="space-y-6">
          {(work.images ?? [work.image]).map((src: string, i: number) => (
            <div key={i} className="bg-muted">
              <img
                src={src}
                alt={`${work.title}, ${work.year} — view ${i + 1}`}
                className="w-full h-auto"
                loading={i === 0 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>
        <aside className="lg:sticky lg:top-28">
          <h1 className="font-serif text-3xl md:text-4xl italic">{work.title}</h1>
          <dl className="mt-8 space-y-3 text-sm">
            <Row label="Year" value={String(work.year)} />
            <Row label="Medium" value={work.medium} />
            <Row label="Dimensions" value={work.dimensions} />
          </dl>
          <p className="mt-10 text-sm leading-relaxed text-muted-foreground max-w-md">
            {work.description}
          </p>
          {work.credit && (
            <p className="mt-6 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {work.credit}
            </p>
          )}
        </aside>
      </div>
    </article>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-6 border-b border-border pb-3">
      <dt className="w-28 text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</dt>
      <dd className="flex-1">{value}</dd>
    </div>
  );
}
