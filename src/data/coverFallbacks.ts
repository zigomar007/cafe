
const REPOSITORY_COVER_BASE =
  'https://github.com/zigomar007/cafe/tree/main/pochettes';

const repositoryCover = (filename: string) =>
  `${REPOSITORY_COVER_BASE}/${encodeURIComponent(filename)}`;

export const DEFAULT_COVER = repositoryCover('zigomar.jpg');

const PROGRAM_COVERS: Array<{ names: string[]; url: string }> = [
  {
    names: ['destination pop', 'destinationpop', 'dj clara nova'],
    url: repositoryCover('Destination POP (épisode 1).jpg'),
  },
  {
    names: ['Waiting.1', 'Waiting1', 'dj dali'],
    url: repositoryCover('Waiting.1.jpg'),
  },
{
    names: ['Waiting.2', 'Waiting2', 'dj dali'],
    url: repositoryCover('Waiting.2.jpg'),
  },
  {
    names: ['Avant-Minuit', 'avantminuit', 'dj dali'],
    url: repositoryCover('Avant-Minuit !.jpg'),
  },
{
    names: ['Rai - Pop Non Stop', 'raipopnonStop', 'dj dali'],
    url: repositoryCover('Rai - Pop Non Stop.jpg'),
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
  names: ['the album', 'the album -2-', 'dj milo santoro', 'milo santoro'],
  url: repositoryCover('The Album -2-.jpg'),
},
{
  names: ['la 3 heure', 'la 3 heures'],
  url: repositoryCover('La 3 Heure (musique non stop).jpg'),
},
  {
    names: ['la 21 heure', 'la 21 heures'],
    url: repositoryCover('La 21 Heure (musique non stop).jpg'),
  },
{
    names: ['La 20 Heure (musique non stop)', 'la 20 heures'],
    url: repositoryCover('La 20 Heure (musique non stop).jpg'),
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
