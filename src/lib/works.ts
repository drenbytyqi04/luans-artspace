import identita1 from "@/assets/identita-1.jpg.asset.json";
import identita2 from "@/assets/identita-2.jpg.asset.json";
import identita3 from "@/assets/identita-3.jpg.asset.json";
import untitled2013a from "@/assets/untitled-2013-1.jpg.asset.json";
import untitled2013b from "@/assets/untitled-2013-2.jpg.asset.json";
import untitled2013c from "@/assets/untitled-2013-3.jpg.asset.json";
import nationalHero1 from "@/assets/national-hero-1.jpg.asset.json";
import nationalHero2 from "@/assets/national-hero-2.jpg.asset.json";
import huni1 from "@/assets/huni-1.jpg.asset.json";
import huni2 from "@/assets/huni-2.jpg.asset.json";
import huni3 from "@/assets/huni-3.jpg.asset.json";
import tasteAccident1 from "@/assets/taste-accident-1.jpg.asset.json";
import tasteAccident2 from "@/assets/taste-accident-2.jpg.asset.json";
import tasteAccident3 from "@/assets/taste-accident-3.jpg.asset.json";
import speca1 from "@/assets/speca-1.jpg.asset.json";
import speca2 from "@/assets/speca-2.jpg.asset.json";
import speca3 from "@/assets/speca-3.jpg.asset.json";
import wallet1 from "@/assets/wallet-1.jpg.asset.json";
import wallet2 from "@/assets/wallet-2.jpg.asset.json";
import wallet3 from "@/assets/wallet-3.jpg.asset.json";
import brick1 from "@/assets/brick-1.jpg.asset.json";
import brick2 from "@/assets/brick-2.jpg.asset.json";
import brick3 from "@/assets/brick-3.jpg.asset.json";
import topi from "@/assets/topi.jpg.asset.json";
import installation1 from "@/assets/installation-1.jpg.asset.json";
import installation2 from "@/assets/installation-2.jpg.asset.json";
import installation3 from "@/assets/installation-3.jpg.asset.json";
import installation4 from "@/assets/installation-4.jpg.asset.json";
import installation5 from "@/assets/installation-5.jpg.asset.json";
import installation6 from "@/assets/installation-6.jpg.asset.json";
import field1 from "@/assets/field-1.jpg.asset.json";
import field2 from "@/assets/field-2.jpg.asset.json";
import field3 from "@/assets/field-3.jpg.asset.json";
import ladder1 from "@/assets/ladder-1.jpg.asset.json";
import ladder2 from "@/assets/ladder-2.jpg.asset.json";
import ladder3 from "@/assets/ladder-3.jpg.asset.json";
import miloti1 from "@/assets/miloti-1.jpg.asset.json";
import miloti2 from "@/assets/miloti-2.jpg.asset.json";
import miloti3 from "@/assets/miloti-3.jpg.asset.json";
import miloti4 from "@/assets/miloti-4.jpg.asset.json";
import milotsBrotherNew1 from "@/assets/milots-brother-new-1.jpg.asset.json";
import milotsBrotherNew2 from "@/assets/milots-brother-new-2.jpg.asset.json";
import milotsBrotherNew3 from "@/assets/milots-brother-new-3.jpg.asset.json";
import milotsBrotherNew4 from "@/assets/milots-brother-new-4.jpg.asset.json";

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
  photoCredit?: string;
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
    id: "untitled-2013",
    title: "Untitled (Parallel Vienna)",
    year: 2013,
    medium: "Wire",
    dimensions: "500 × 300 cm",
    image: untitled2013a.url,
    images: [untitled2013a.url, untitled2013b.url, untitled2013c.url],
    orientation: "landscape",
    description:
      "Luan Bajraktari has created an additional space in the former post office building in Vienna, which resembles a monarchist labyrinth with long corridors and countless rooms. A space in the space made with fences and pliers. A space confined by wire mesh. A non-accessible space. Not a cage — it is open at the top. Sky is allowed. One cannot enter, but one can see inside the confined. Into the delimitation. Does one find oneself inside or outside? And of what? His ‘fenced space’ fills the exhibition space completely; it is transparent and creates the idea of imprisonment. It remains unclear if the viewer outside is not the prisoner and if it would not be preferable to be inside Luan Bajraktari’s ‘fenced space’. Two ropes of barbed wire complete the fence on the top. One is tempted to forget the metaphor of the border, the camp and the prison and to move into the freedom of this enclosure.",
    credit: "Text by Marina Faust — Parallel Vienna, 2015",
  },
  {
    id: "miloti",
    title: "Miloti",
    year: 2015,
    medium: "Bronze",
    dimensions: "112 × 35 × 15 cm",
    image: miloti1.url,
    images: [miloti1.url, miloti2.url, miloti3.url, miloti4.url],
    orientation: "portrait",
    description:
      "Miloti is a bronze sculpture of a young boy, exhibited at the National Gallery of Kosovo. Standing alone in the gallery space, the figure occupies the room with a quiet, unassuming presence — a child rendered as a monument, reversing the conventional scale and gravitas of public statuary. The work reflects on childhood, memory, and the way personal figures can carry the weight usually reserved for national heroes.",
  },
  {
    id: "milots-brother",
    title: "Milot's brother",
    year: 2018,
    medium: "Chalk",
    dimensions: "112 × 35 × 15 cm",
    image: milotsBrotherNew1.url,
    images: [milotsBrotherNew1.url, milotsBrotherNew2.url, milotsBrotherNew3.url, milotsBrotherNew4.url],
    orientation: "portrait",
    description:
      "The work corresponds with a previous sculpture by the artist, Miloti, that was also shown at the National Gallery of Kosovo a few years ago. Unlike Miloti that was made of bronze, Bajraktari's current sculpture is made of gypsum, and thus not only challenges the conception of monuments but also enables the boy to be at one and the same time an accuser, a spectator and a witness.",
    credit: "Text by Avi Lubin",
  },
  {
    id: "national-hero",
    title: "National Hero",
    year: 2009,
    medium: "Chalk, color",
    dimensions: "100 × 90 cm",
    image: nationalHero1.url,
    images: [nationalHero1.url, nationalHero2.url],
    orientation: "portrait",
    description:
      "How do we represent a hero today? Perhaps only through absence: a pedestal bearing two broken legs. Standing guard outside the gallery, this fragment evokes the ruins of fallen regimes, echoing images of the past while hinting at uncertain futures.",
    credit: "Text by Galit Eliat — 2008–2009",
  },
  {
    id: "huni",
    title: "Huni",
    year: 2016,
    medium: "Bronze",
    dimensions: "170 × 4 × 4 cm",
    image: huni1.url,
    images: [huni1.url, huni2.url, huni3.url],
    orientation: "portrait",
    description:
      "Huni derives from a simple stick once used in the garden to support tomato plants. It becomes a monument to care, memory, and return.",
  },
  {
    id: "taste-accident",
    title: "Taste Accident",
    year: 2024,
    medium: "Bronze, wood, rope",
    dimensions: "93 × 40 × 10 cm",
    image: tasteAccident1.url,
    images: [tasteAccident1.url, tasteAccident2.url, tasteAccident3.url],
    orientation: "portrait",
    description:
      "Drawing inspiration from forms deeply rooted in his personal space and childhood, Luan Bajraktari reimagines them through different materials, seeking to uncover their deeper significance. The artist's work reflects on the notion of home from a diasporic perspective, transforming everyday objects to examine our connections to them. His sculptural installations challenge conventional binaries, such as usefulness versus uselessness and materiality versus immateriality, prompting a reevaluation of the meanings we attach to ordinary items. Objects once infused with emotional attachment — through memory, use, or heritage — transcend their functional roles to inhabit a new conceptual space. Taste Accident invites reflection, encouraging a heightened awareness of one's surroundings and the layers of meaning within familiar forms. In exploring the intersection of personal and collective experiences, Bajraktari's work engages with cultural practices and traditions that shape our understanding of identity and belonging.",
    credit: "Text by Salome Zelic — Galleria Continua, Paris",
  },
  {
    id: "speca",
    title: "Speca",
    year: 2015,
    medium: "Bronze",
    dimensions: "12 × 8 × 8 cm",
    image: speca1.url,
    images: [speca1.url, speca2.url, speca3.url],
    orientation: "portrait",
    description:
      "The work carries the memory of home, transforming this humble vegetable into a monument of memory and belonging, a symbol of nourishment that shapes both body and identity.",
    photoCredit: "PHOTOS BY TAMARA RAMETSTEINER",
  },
  {
    id: "wallet",
    title: "Wallet",
    year: 2019,
    medium: "Bronze",
    dimensions: "10 × 12 × 3 cm",
    image: wallet1.url,
    images: [wallet1.url, wallet2.url, wallet3.url],
    orientation: "landscape",
    description:
      "A worn wallet cast in bronze and placed under a vitrine — an intimate everyday object elevated to the status of a relic. Stripped of its function, it becomes a quiet monument to labour, memory, and the weight of what we carry.",
  },
  {
    id: "brick",
    title: "Brick",
    year: 2020,
    medium: "Bronze",
    dimensions: "22 × 11 × 6 cm",
    image: brick1.url,
    images: [brick1.url, brick2.url, brick3.url],
    orientation: "landscape",
    description:
      "An ordinary brick cast in bronze — a humble building block transformed into a quiet monument. Stripped of its utilitarian role, it speaks to labour, construction, and the weight of memory embedded in the most common materials of home.",
  },
  {
    id: "loja",
    title: "Loja",
    year: 2018,
    medium: "Grass, wood, net",
    dimensions: "700 × 720 cm",
    image: field1.url,
    images: [field1.url, field2.url, field3.url],
    orientation: "landscape",
    description:
      "Loja presents a soccer field with three white goals — a metaphor for political conflict. The work asks whether opposing sides could confront each other directly, like in a game, while also opening the possibility of a third perspective that disrupts binary divisions.",
    credit: "Text by Avi Lubin — Installation view: National Gallery of Kosovo",
  },
  {
    id: "accident-of-emotion",
    title: "Accident of Emotion",
    year: 2014,
    medium: "Wood, iron",
    dimensions: "500 × 450 cm",
    image: ladder1.url,
    images: [ladder1.url, ladder2.url, ladder3.url],
    orientation: "portrait",
    description:
      "Installed in the public square of Skopje, the work confronts the surrounding monuments of power with a temporary, precarious structure. It reflects on ambition, instability, and the contradictions of collective memory.",
    credit: "Installation view: Skopje",
  },
  {
    id: "topi",
    title: "Topi",
    year: 2010,
    medium: "Ceramic",
    dimensions: "22 × 22 cm",
    image: topi.url,
    orientation: "square",
    description:
      "A familiar object of play and encounter is transformed into sculpture, evoking both tension and beauty. \"This strange object, primed for an impossible match, suggests a clash of cultures and materials while nevertheless anticipating a beautiful game.\"",
    credit: "Text by Charles Esche",
  },
  {
    id: "space-for-memories-unmade",
    title: "Space for Memories Unmade",
    year: 2022,
    medium: "Ready-made furniture and domestic objects",
    dimensions: "Variable dimensions",
    image: installation1.url,
    images: [
      installation1.url,
      installation2.url,
      installation3.url,
      installation4.url,
      installation5.url,
      installation6.url,
    ],
    orientation: "landscape",
    description:
      "Luan Bajraktari’s work investigates quotidian lived experiences by changing the character of an object and analyzing our relationship to it. His sculptural installations reconsider the binaries of usefulness and uselessness, the material and immaterial, and question the normative associations of everyday items. For the exhibition Space for Memories Unmade, he presented a newly commissioned work that transformed the gallery into a living room created from remnants of previous interiors. Through architectural and interior design interventions, the artist produces a quintessential domestic environment by using his childhood home as a primary reference. The exhibition aimed to subvert the institutional structures, and create a space that invites reflection and dialogue.\n\nExploring the notion of home from a diasporic perspective, for this exhibition Bajraktari uses ready-made furniture and domestic objects that constitute a ubiquitous living room interior of Kosovar homes and the larger region. Although the basic arrangement of a living room tends to be similar across the globe, the patterns and aesthetics of the carpet, sofa, curtains, and heater amongst other objects presented, tacitly reflect an embodied affectivity. The objects Bajraktari brings into his gallery living room were all sourced from his own house and other homes, embodying their memories of previous lives and the environments they were used in. These objects were selected randomly to convey and emphasize the general feeling, rather than igniting special ideas on their own. Through architectural intervention, the exhibition draws attention to memories embedded in objects and spaces and examines spatial experiences as a signifier of social and economic classes.\n\nGiving a public dimension to a private sphere, and vice versa, the exhibition aimed to activate the installation beyond its tangibility. The conceived environment by Bajraktari invited discussion on the gender dynamics and social norms that play out in Kosovar households and beyond, home interactions and cultural practices that shape the individual and collective experiences, and the role of the living room as an architectural element.",
    credit: "Text by Hana Halilaj",
    photoCredit: "Photos by Atdhe Mulla",
  },
];

export const getWork = (id: string) => works.find((w) => w.id === id);
