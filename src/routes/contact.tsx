import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Luan Bajraktari" },
      { name: "description", content: "Contact Luan Bajraktari. Lives and works between Vienna and Prishtina." },
      { property: "og:title", content: "Contact — Luan Bajraktari" },
      { property: "og:description", content: "Studio inquiries — Vienna & Prishtina." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-16 md:py-24">
      <header className="mb-12 md:mb-16">
        <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Contact</p>
        <h1 className="mt-4 font-serif text-4xl md:text-5xl">Studio & Inquiries</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
        <div className="space-y-10 text-sm md:text-base">
          <Block label="Based in">
            Vienna &amp; Prishtina
          </Block>
          <Block label="Email">
            <a
              href="mailto:luanbajraktari@yahoo.com"
              className="underline underline-offset-4 decoration-border hover:decoration-foreground"
            >
              luanbajraktari@yahoo.com
            </a>
          </Block>
          <Block label="Inquiries">
            For exhibitions, commissions, press and sales, please write to the studio directly.
          </Block>
        </div>

        <div className="aspect-square md:aspect-auto md:h-[500px] border border-border overflow-hidden bg-muted">
          <iframe
            title="Vienna — studio location"
            src="https://www.openstreetmap.org/export/embed.html?bbox=16.30%2C48.18%2C16.43%2C48.23&layer=mapnik&marker=48.2082%2C16.3738"
            className="w-full h-full grayscale"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">{label}</p>
      <div className="leading-relaxed">{children}</div>
    </div>
  );
}
