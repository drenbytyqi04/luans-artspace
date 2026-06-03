import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Luan Bajraktari" },
      { name: "description", content: "Studio contact and address. Berlin, Charlottenburg." },
      { property: "og:title", content: "Contact — Luan Bajraktari" },
      { property: "og:description", content: "Studio contact, Berlin." },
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
          <Block label="Studio">
            Schlüterstraße 38<br />
            10629 Berlin — Charlottenburg<br />
            Germany
          </Block>
          <Block label="Email">
            <a href="mailto:studio@luanbajraktari.com" className="underline underline-offset-4 decoration-border hover:decoration-foreground">
              studio@luanbajraktari.com
            </a>
          </Block>
          <Block label="Telephone">
            <a href="tel:+493012345678" className="hover:text-foreground">+49 30 1234 5678</a>
          </Block>
          <Block label="Representation">
            For sales and exhibition inquiries, please contact the studio directly.
          </Block>
        </div>

        <div className="aspect-square md:aspect-auto md:h-[500px] border border-border overflow-hidden bg-muted">
          <iframe
            title="Studio location — Charlottenburg, Berlin"
            src="https://www.openstreetmap.org/export/embed.html?bbox=13.296%2C52.502%2C13.318%2C52.512&layer=mapnik&marker=52.507%2C13.307"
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
