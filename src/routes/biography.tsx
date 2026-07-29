import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/biography")({
  head: () => ({
    meta: [
      { title: "Biography — Luan Bajraktari" },
      { name: "description", content: "CV of Luan Bajraktari: education, residencies, solo and group exhibitions, awards and public sculpture." },
      { property: "og:title", content: "Biography — Luan Bajraktari" },
      { property: "og:description", content: "Education, residencies, exhibitions, awards." },
      { property: "og:url", content: "/biography" },
    ],
    links: [{ rel: "canonical", href: "/biography" }],
  }),
  component: Biography,
});

interface Entry { year: string; text: string; place?: string }

const education: Entry[] = [
  { year: "2008–2011", text: "MFA", place: "Academy of Fine Arts, Perugia, Italy" },
  { year: "2007–2008", text: "Master in Sculpture", place: "Academy of Fine Arts, Prishtina" },
  { year: "2001–2005", text: "Degree in Sculpture", place: "Academy of Fine Arts, Prishtina" },
];

const solo: Entry[] = [
  { year: "2026", text: "Rigo Gallery", place: "Museo Lapidarium, Novigrad–Cittanova, Croatia" },
  { year: "2023", text: "Space for Memories Unmade — curated by Hana Halilaj", place: "Gallery of the Ministry of Culture, Prishtina" },
  { year: "2022", text: "Skulpturgarten Margareten — curated by Albert Allgaier", place: "Vienna" },
  { year: "2018", text: "Nën braza të kohës — curated by Lulzim Zeqiri", place: "Strellc, Kosovo; Büro X, Embassy of Kosovo, Vienna" },
  { year: "2016", text: "Identità in Mutazione", place: "Future II, Vienna" },
  { year: "2015", text: "Parallel Vienna", place: "Vienna" },
  { year: "2014", text: "Accident of Emotions", place: "Macedonian Cultural Center, Skopje" },
  { year: "2013", text: "Backpack", place: "ArtPoint Gallery, KulturKontakt, Vienna" },
  { year: "2012", text: "La Borsa — curated by Saverio Verini", place: "Fremocco's House Gallery, Deruta, Italy" },
];

const group: Entry[] = [
  { year: "2026", text: "Krinzinger / AiR Kuberton: 10 Years — curated by Jerica Ziherl", place: "Kuberton, Croatia" },
  { year: "2026", text: "This is Mine Too — curated by AWCP", place: "Zeta Center for Contemporary Art" },
  { year: "2026", text: "Krinzinger Residency Exhibition", place: "Galerie Krinzinger, Vienna" },
  { year: "2025", text: "Silent Threads — curated by Sislej Xhafa", place: "Galleria Continua, Paris" },
  { year: "2022", text: "Economy of Means — 25th Gabrovo Biennale", place: "Jury: Diana Campbell Betancourt, Luca Lo Pinto, Yung Ma" },
  { year: "2021", text: "OPAK — curated by Stella Reinhold-Rudas", place: "Leerstand Gallery, Vienna" },
  { year: "2021", text: "Art During the Pandemic", place: "National Gallery of Kosovo" },
  { year: "2020", text: "Opfer Ihrer Zeit", place: "Leerstand Gallery, Vienna" },
  { year: "2019", text: "Fog — curated by Avi Lubin", place: "Mala Stanica, Skopje" },
  { year: "2019", text: "Neofyten", place: "Kras Gallery, Vienna" },
  { year: "2018", text: "Fog — curated by Avi Lubin", place: "National Gallery of Kosovo" },
  { year: "2017", text: "Young Kosovo Artists", place: "National Gallery of Macedonia" },
  { year: "2016", text: "Young Artists Prize", place: "National Gallery of Kosovo" },
  { year: "2016", text: "Balkanization, Human Wanted", place: "Friday Exit, Vienna" },
  { year: "2016", text: "KosovArt — curated by Penesa Dika", place: "Lukas Feichtner Gallery, Vienna" },
  { year: "2013", text: "Artists in Residence, KulturKontakt", place: "ArtPoint Gallery, Vienna" },
  { year: "2013", text: "Artist of Tomorrow Prize — curated by Erzen Shkololli", place: "National Gallery of Kosovo" },
  { year: "2012", text: "Muslim Mulliqi Prize; Artist of Tomorrow Prize", place: "National Gallery of Kosovo" },
  { year: "2011", text: "Ariane de Rothschild Prize — curated by Laura Barreca and Marcello Smarrelli", place: "Palazzo Reale, Milan" },
  { year: "2011", text: "Natività — curated by Andrea Baffoni", place: "Regional Museum of Ceramics, Deruta, Italy" },
  { year: "2008", text: "Art is a Hammer is not a Mirror — curated by Shkelzen Maliqi", place: "Rizoma Gallery" },
];

const residencies: Entry[] = [
  { year: "2025", text: "Artist in Residence, Krinzinger Gallery", place: "Kuberton, Croatia" },
  { year: "2013", text: "KulturKontakt Austria", place: "Vienna" },
  { year: "2013", text: "MAMA Collection", place: "Berlin" },
  { year: "2009", text: "AreaOdeon", place: "Italy" },
  { year: "2007", text: "Ceramica Biagioli", place: "Gubbio, Italy" },
];

const awards: Entry[] = [
  { year: "2016", text: "Shortlisted, Young Artists of Kosovo" },
  { year: "2014", text: "Shortlisted, Pavilion of Kosovo", place: "Venice Biennale" },
  { year: "2013", text: "Artist of Tomorrow Award", place: "National Gallery of Kosovo" },
  { year: "2013", text: "Backpack — public sculpture for Italian military base", place: "Prishtina, Kosovo" },
  { year: "2011", text: "Shortlisted, Ariane de Rothschild Prize", place: "Palazzo Reale, Milan" },
  { year: "2010", text: "Edgardo Mannucci Sculpture Prize", place: "Arcevia, Italy" },
];

export default function Biography() {
  return (
    <div className="mx-auto max-w-3xl px-6 md:px-10 py-16 md:py-28">
      <header className="mb-16 md:mb-24">
        <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Biography</p>
        <h1 className="mt-4 font-serif text-4xl md:text-6xl leading-tight">Luan Bajraktari</h1>
        <p className="mt-8 text-base md:text-lg leading-relaxed text-foreground/80">
          Lives and works between Vienna and Prishtina. Bajraktari's practice explores the
          fragile line between the visible and the invisible — between the weight of daily life
          and the tensions hidden within it. Working with bronze, fences, pliers, wire and
          everyday materials, he reconfigures ordinary objects into sculptural installations
          that question how identity is shaped, confined, and continually transformed. Objects
          are never neutral. They carry the memory of labour, division, protection and desire.
          Once displaced into new contexts they become at once familiar and strange — open yet
          inaccessible, inviting yet unsettling. At the core of his work lies the conviction that
          identity is never fixed but always in flux, reshaped by environments, relationships and
          shared spaces.
        </p>
      </header>

      <Section title="Education" entries={education} />
      <Section title="Selected Solo Exhibitions" entries={solo} />
      <Section title="Selected Group Exhibitions" entries={group} />
      <Section title="Residencies" entries={residencies} />
      <Section title="Awards, Recognitions & Public Sculpture" entries={awards} />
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
