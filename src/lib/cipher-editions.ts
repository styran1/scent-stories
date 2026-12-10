export type CipherStatus = "available" | "coming" | "sold_out";

export type CipherSymbolKey =
  | "circle"
  | "flame"
  | "seed"
  | "wave"
  | "eye"
  | "key";

export interface CipherEdition {
  number: number;
  slug: string;
  title: string;
  symbols: CipherSymbolKey[];
  codedStory: string;
  clues: string[];
  answers: string[];
  notes: string[];
  inspiration: string;
  price: number;
  stock: number;
  status: CipherStatus;
  revealCode: string;
}

export function formatINR(value: number) {
  return `₹${value.toLocaleString("en-IN")}`;
}

export const cipherEditions: CipherEdition[] = [
  {
    number: 1,
    slug: "cipher-001",
    title: "The First Mark",
    symbols: ["circle", "flame", "seed", "wave"],
    codedStory:
      "It begins where the light bends. Four marks were pressed into the wax before the glass was filled. Read them in the order of the moon: what returns, what consumes, what waits, what moves.",
    clues: [
      "Something that burns without fire.",
      "Something that grows without sunlight.",
      "Something that disappears when you name it.",
    ],
    answers: ["Incense", "Dark soil", "An unusual mineral accord"],
    notes: [
      "Smoke of frankincense and black pepper",
      "Wet soil, iris root and vetiver",
      "Grey amber, salt and cold stone",
    ],
    inspiration:
      "A monastery garden after rain: warm smoke in the air, soil still dark, stone holding the last of the cold.",
    price: 3499,
    stock: 60,
    status: "available",
    revealCode: "CIPHER-001-EMBER",
  },
  {
    number: 2,
    slug: "cipher-002",
    title: "The Salt Room",
    symbols: ["wave", "eye", "key", "circle", "seed"],
    codedStory:
      "A door with no handle. Salt on the sill. Someone counted the waves and left before the count finished. The fifth mark is not a word; it is a direction.",
    clues: [
      "A room that holds no walls.",
      "A voice that leaves no echo.",
      "A season that never ends.",
    ],
    answers: ["Open air", "Silence", "A held breath"],
    notes: [
      "Sea salt, bergamot and white pepper",
      "Driftwood, ambergris and dry moss",
      "Cedar, incense and warm skin",
    ],
    inspiration:
      "A coastal house in late winter. Windows open, salt on every surface, the sea heard from another room.",
    price: 3499,
    stock: 0,
    status: "coming",
    revealCode: "CIPHER-002-TIDE",
  },
  {
    number: 3,
    slug: "cipher-003",
    title: "The Quiet Letter",
    symbols: ["key", "eye", "flame"],
    codedStory:
      "It was written but never sent. The ink has faded where the thumb rested. Three marks remain, and one of them was added later by a different hand.",
    clues: [
      "Something you keep without holding it.",
      "Something that is louder when it is absent.",
      "Something that ends the moment it is read.",
    ],
    answers: ["A secret", "Silence", "A letter"],
    notes: [
      "Paper, orris and a trace of ink",
      "Tonka, vanilla husk and almond",
      "Leather, oud and quiet smoke",
    ],
    inspiration:
      "A stack of unsent letters in a drawer. Paper, old leather, and the sweetness of something kept too long.",
    price: 3499,
    stock: 0,
    status: "coming",
    revealCode: "CIPHER-003-LETTER",
  },
];

export function getEdition(slug: string) {
  return cipherEditions.find((edition) => edition.slug === slug);
}

export const statusLabel: Record<CipherStatus, string> = {
  available: "Available",
  coming: "Coming soon",
  sold_out: "Sold out",
};
