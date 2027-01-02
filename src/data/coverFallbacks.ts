const REPOSITORY_COVER_BASE =
  "https://raw.githubusercontent.com/zigomar007/cafe/refs/heads/main/public/covers/";

const repositoryCover = (filename: string) =>
  `${REPOSITORY_COVER_BASE}/${encodeURIComponent(filename)}`;

export const DEFAULT_COVER = repositoryCover("zigomar.jpg");

const PROGRAM_COVERS: Array<{ names: string[]; url: string }> = [
  {
    names: ["destination pop", "destinationpop", "dj clara nova"],
    url: repositoryCover("DestinationPOPepisode1.jpg"),
  },
  {
    names: ["waiting.1", "waiting1", "dj dali"],
    url: repositoryCover("Waiting.1.jpg"),
  },
   {
    names: ["Ici Barbès", "ici Barbès", "DJ DALI"],
    url: repositoryCover("IciBarbès.jpg"),
  },
  {
    names: ["avant-minuit", "avantminuit", "dj dali", "dj mama g", "mama g"],
    url: repositoryCover("Avant-Minuit.jpg"),
  },
  {
    names: ["rai - pop non stop", "raipopnonstop", "dj dali"],
    url: repositoryCover("Rai-PopNonStop.jpg"),
  },
  {
    names: ["نوّار عشيّة", "nawar achia"],
    url: repositoryCover("نوّار عشيّة.jpg"),
  },
  {
    names: ["les nuits latino", "les nuits latino", "lesnuitslatino"],
    url: repositoryCover("LesNuitsLatino.jpg"),
  },
  {
    names: ["the album", "the album -2-", "dj milo santoro", "milo santoro"],
    url: repositoryCover("TheAlbum-2-.jpg"),
  },
  {
    names: ["la 3e heure", "la 3e heures"],
    url: repositoryCover("La3Heure.jpg"),
  },
  {
    names: ["la 21e heure", "la 21e heures"],
    url: repositoryCover("La21Heure.jpg"),
  },
  {
    names: ["la 20e heure", "la 20e heures"],
    url: repositoryCover("La20Heure.jpg"),
  },
  {
    names: [
      "le monde est plus petit qu'on ne le croit",
      "monde est plus petit qu'on le croit",
      "dj panjit bhaskar",
    ],
    url: repositoryCover("Lemondeestpluspetitquonlecroit.jpg"),
  },
  {
    names: ["laventure du jazz", "aventure du jazz", "dj lionel"],
    url: repositoryCover("LAventureduJazzEp1.jpg"),
  },
];

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export function getRepositoryCover(query: string): string | null {
  const normalizedQuery = normalize(query);

  let bestMatch: { url: string; length: number } | null = null;

  for (const { names, url } of PROGRAM_COVERS) {
    for (const name of names) {
      const normalizedName = normalize(name);
      if (
        normalizedQuery.includes(normalizedName) &&
        (!bestMatch || normalizedName.length > bestMatch.length)
      ) {
        bestMatch = { url, length: normalizedName.length };
      }
    }
  }

  return bestMatch?.url ?? null;
}
