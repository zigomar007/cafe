const REPOSITORY_COVER_BASE =
  'https://raw.githubusercontent.com/zigomar007/cafe/main/public/covers';
const repositoryCover = (filename: string) =>
  `${REPOSITORY_COVER_BASE}/${encodeURIComponent(filename)}`;

export const DEFAULT_COVER = `${REPOSITORY_COVER_BASE}/radio-zigomar.svg`;

const PROGRAM_COVERS: Array<{ names: string[]; url: string }> = [
{
    names: ['destination pop', 'destinationpop', 'dj clara nova'],
    url: `${REPOSITORY_COVER_BASE}/Destination%20POP%20(%C3%A9pisode%201).jpg`,
  },
  {
    names: [نوّار عشيّ', 'ة'ا', 'nawar achia', 'dj dali'],
    url: `${REPOSITORY_COVER_BASE}/%D9%86%D9%88%D9%91%D8%A7%D8%B1%20%D8%B9%D8%B4%D9%8A%D9%91%D8%A9%20(%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%201)%20(Replay).jpg`,
  },
  {
    names: ['les nuits latino on air', 'les nuits latino', 'lesnuitslatinoonair'],
    url: `${REPOSITORY_COVER_BASE}/Les%20Nuits%20Latino%20On%20air.jpg`,
  },
{
    names: ['la 21 heure', 'la 21 heures', 'dj dali'],
    url: `${REPOSITORY_COVER_BASE}/La%2021%20Heure%20(musique%20non%20stop).jpg`,
  },
{
    names: ['le monde est plus petit qu'on le croit', 'monde est plus petit qu'on le croit', 'dj panjit bhaskar'],
    url: `${REPOSITORY_COVER_BASE}/Le%20monde%20est%20plus%20petit%20qu%27on%20le%20croit%20!%20(Replay)%20(2).jpg`,
  },

{
    names: ['l'aventure du jazz', 'aventure du jazz', 'dj lionel'],
    url: `${REPOSITORY_COVER_BASE}/L'Aventure%20du%20Jazz%20(%C3%A9p%201)%20(Replay.jpg`,
  },

  {
    names: ['avant-minuit', 'dj mama g', 'mama g', 'avantminuit'],
    url: repositoryCover('Avant-Minuit%20!.jpg'),
  },
  {
    names: [
      'chronique',
      'format intime',
      'radio zigomar',
      'zigomar fm',
    ],
    url: `${REPOSITORY_COVER_BASE}/chroniques-zigomar.svg`,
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
