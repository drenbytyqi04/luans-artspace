import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/biography")({
  head: () => ({
    meta: [
      { title: "Biography — Luan Bajraktari" },
      { name: "description", content: "CV of Luan Bajraktari: education, residencies, solo and group exhibitions, public projects and teaching." },
      { property: "og:title", content: "Biography — Luan Bajraktari" },
      { property: "og:description", content: "Education, residencies, exhibitions and teaching." },
      { property: "og:url", content: "/biography" },
    ],
    links: [{ rel: "canonical", href: "/biography" }],
  }),
  component: Biography,
});

interface Entry { year: string; text: string; place?: string }

const education: Entry[] = [
  { year: "2014–2016", text: "MFA, Fine Art", place: "Universität der Künste, Berlin" },
  { year: "2010–2014", text: "BA, Painting", place: "University of Prishtina, Faculty of Arts" },
];

const residencies: Entry[] = [
  { year: "2023", text: "Künstlerhaus Bethanien", place: "Berlin" },
  { year: "2021", text: "Rijksakademie van beeldende kunsten — research visit", place: "Amsterdam" },
  { year: "2019", text: "Cité Internationale des Arts", place: "Paris" },
];

const solo: Entry[] = [
  { year: "2024", text: "Quiet Horizons", place: "Galerie Sophia Vonier, Salzburg" },
  { year: "2023", text: "Notations", place: "LambdaLambdaLambda, Prishtina" },
  { year: "2022", text: "Thresholds", place: "Schaufenster, Berlin" },
  { year: "2020", text: "Interval", place: "Stacion — Center for Contemporary Art, Prishtina" },
];

const group: Entry[] = [
  { year: "2024", text: "Material as Memory", place: "KW Institute for Contemporary Art, Berlin" },
  { year: "2023", text: "After the Archive", place: "Kunsthalle Wien" },
  { year: "2022", text: "Common Ground", place: "Manifesta Biennial, Prishtina" },
  { year: "2021", text: "New Geographies", place: "Haus der Kulturen der Welt, Berlin" },
  { year: "2019", text: "Younger than Yesterday", place: "National Gallery of Kosovo" },
];

const publicProjects: Entry[] = [
  { year: "2024", text: "Monument IV — permanent installation", place: "Charlottenburg, Berlin" },
  { year: "2022", text: "Suspended Archive — public commission", place: "Documenta fifteen, Kassel" },
];

const teaching: Entry[] = [
  { year: "2023–", text: "Visiting tutor, MFA Fine Art", place: "Weißensee Kunsthochschule, Berlin" },
  { year: "2022", text: "Lecture: On Slowness in Practice", place: "Royal College of Art, London" },
  { year: "2021", text: "Workshop: Drawing as Notation", place: "Sandberg Instituut, Amsterdam" },
];

export default function Biography() {
  return (
    <div className="mx-auto max-w-3xl px-6 md:px-10 py-16 md:py-28">
      <header className="mb-16 md:mb-24">
        <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Biography</p>
        <h1 className="mt-4 font-serif text-4xl md:text-6xl leading-tight">Luan Bajraktari</h1>
        <p className="mt-8 text-base md:text-lg leading-relaxed text-foreground/80">
          b. 1989, Prishtina. Lives and works in Berlin. Bajraktari's practice spans
          painting, sculpture and installation. His work explores memory, material and the
          quiet architecture of everyday life, and has been exhibited internationally since 2018.
        </p>
      </header>

      <Section title="Education" entries={education} />
      <Section title="Residencies" entries={residencies} />
      <Section title="Solo Exhibitions" entries={solo} />
      <Section title="Group Exhibitions" entries={group} />
      <Section title="Public Projects" entries={publicProjects} />
      <Section title="Lectures & Teaching" entries={teaching} />
    </div>
  );
}

function Section({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <section className="mb-16 md:mb-20">
      <h2 className="font-serif text-xl md:text-2xl mb-6 pb-3 border-b border-border">
        {title}
      </h2>
      <ul className="space-y-4">
        {entries.map((e, i) => (
          <li key={i} className="grid grid-cols-[6rem_1fr] md:grid-cols-[8rem_1fr] gap-4 md:gap-8 text-sm md:text-base">
            <span className="text-muted-foreground tabular-nums">{e.year}</span>
            <span>
              <span className="text-foreground">{e.text}</span>
              {e.place && <span className="text-muted-foreground">, {e.place}</span>}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export { Biography };
