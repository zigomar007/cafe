const REPOSITORY_COVER_BASE =
  'https://raw.githubusercontent.com/zigomar007/cafe/main/pochettes';

const PUBLIC_COVER_BASE =
  'https://raw.githubusercontent.com/zigomar007/cafe/main/public/covers';

const repositoryCover = (filename: string) =>
  `${REPOSITORY_COVER_BASE}/${encodeURIComponent(filename)}`;

const publicCover = (filename: string) =>
  `${PUBLIC_COVER_BASE}/${encodeURIComponent(filename)}`;

export const DEFAULT_COVER = publicCover('radio-zigomar.svg');

const PROGRAM_COVERS: Array<{ names: string[]; url: string }> = [
  {
    names: ['destination pop', 'destinationpop', 'dj clara nova'],
    url: repositoryCover('Destination POP (épisode 1).jpg'),
  },
  {
    names: ['نوّار عشيّة', 'nawar achia'],
    url: repositoryCover('نوّار عشيّة (الحلقة 1) (Replay).jpg'),
  },
  {
    names: ['les nuits latino on air', 'les nuits latino', 'lesnuitslatinoonair'],
    url: repositoryCover('Les Nuits Latino On air.jpg'),
  },
  {
    names: ['la 21 heure', 'la 21 heures'],
    url: repositoryCover('La 21 Heure (musique non stop).jpg'),
  },
  {
    names: [
      "le monde est plus petit qu'on le croit",
      "monde est plus petit qu'on le croit",
      'dj panjit bhaskar',
    ],
    url: repositoryCover("Le monde est plus petit qu'on le croit ! (Replay) (2).jpg"),
  },
  {
    names: ["l'aventure du jazz", 'aventure du jazz', 'dj lionel'],
    url: repositoryCover("L'Aventure du Jazz (ép 1) (Replay.jpg"),
  },
  {
    names: ['avant-minuit', 'dj mama g', 'mama g', 'avantminuit'],
    url: repositoryCover('Avant-Minuit !.jpg'),
  },
  {
    names: ['chronique', 'format intime', 'radio zigomar', 'zigomar fm'],
    url: publicCover('chroniques-zigomar.svg'),
  },
];

function normalize(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function getRepositoryCover(query: string): string | null {
  const normalizedQuery = normalize(query);

  return (
    PROGRAM_COVERS.find(({ names }) =>
      names.some((name) => normalizedQuery.includes(normalize(name))),
    )?.url ?? null
  );
}
