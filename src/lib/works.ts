import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";
import work4 from "@/assets/work-4.jpg";
import work5 from "@/assets/work-5.jpg";
import work6 from "@/assets/work-6.jpg";
import identita1 from "@/assets/identita-1.jpg.asset.json";
import identita2 from "@/assets/identita-2.jpg.asset.json";
import identita3 from "@/assets/identita-3.jpg.asset.json";
import untitled2013a from "@/assets/untitled-2013-1.jpg.asset.json";
import untitled2013b from "@/assets/untitled-2013-2.jpg.asset.json";
import untitled2013c from "@/assets/untitled-2013-3.jpg.asset.json";

export interface Work {
  id: string;
  title: string;
  year: number;
  medium: string;
  dimensions: string;
  image: string;
  images?: string[];
  orientation: "portrait" | "landscape" | "square";
  description: string;
  credit?: string;
}

export const works: Work[] = [
  {
    id: "identita-in-mutazione",
    title: "Identita in mutazione",
    year: 2016,
    medium: "Wire",
    dimensions: "1300 × 185 × 50 cm",
    image: identita1.url,
    images: [identita1.url, identita2.url, identita3.url],
    orientation: "landscape",
    description:
      "There are two doorways leading into the exhibition space. By connecting the two entrances via a slim pathway consisting of a garden fence, Luan Bajraktari renders the rest of the room unusable. The narrow route is entered from both sides, making space scarce and forcing movement in relation to others. The work reacts directly to the given space, absorbing it and shaping how bodies move within it, creating a sense of proximity, control, and constraint.",
    credit: "Text by Sandra Petrasevic",
  },
  {
    id: "untitled-i",
    title: "Untitled I",
    year: 2024,
    medium: "Oil on linen",
    dimensions: "180 × 140 cm",
    image: work1,
    orientation: "portrait",
    description:
      "Part of an ongoing series investigating the residue of memory through layered fields of pigment.",
  },
  {
    id: "interval",
    title: "Interval",
    year: 2023,
    medium: "Mixed media on canvas",
    dimensions: "150 × 200 cm",
    image: work2,
    orientation: "landscape",
    description:
      "A study on geometry and erasure, balancing graphite gesture with monochrome restraint.",
  },
  {
    id: "monument-iv",
    title: "Monument IV",
    year: 2023,
    medium: "Concrete, steel",
    dimensions: "Variable",
    image: work3,
    orientation: "portrait",
    description:
      "Sculptural installation exploring weight and architectural memory in post-industrial space.",
  },
  {
    id: "thresholds",
    title: "Thresholds",
    year: 2022,
    medium: "Oil and pigment on linen",
    dimensions: "160 × 160 cm",
    image: work4,
    orientation: "square",
    description:
      "Gestural fields of sienna and warm grey that propose a quiet horizon line.",
  },
  {
    id: "suspended-archive",
    title: "Suspended Archive",
    year: 2022,
    medium: "Paper, thread, light",
    dimensions: "Site-specific",
    image: work5,
    orientation: "landscape",
    description:
      "An immersive installation of suspended sheets responding to natural light throughout the day.",
  },
  {
    id: "notations",
    title: "Notations",
    year: 2021,
    medium: "Ink and graphite on paper",
    dimensions: "70 × 50 cm",
    image: work6,
    orientation: "portrait",
    description:
      "Working drawings made daily — a private grammar of marks and intervals.",
  },
];

export const getWork = (id: string) => works.find((w) => w.id === id);
