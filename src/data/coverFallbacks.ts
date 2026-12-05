const REPOSITORY_COVER_BASE =
  'https://raw.githubusercontent.com/zigomar007/cafe/main/public/covers';
const repositoryCover = (filename: string) =>
  `${REPOSITORY_COVER_BASE}/${encodeURIComponent(filename)}`;

export const DEFAULT_COVER = `${REPOSITORY_COVER_BASE}/radio-zigomar.svg`;

const PROGRAM_COVERS: Array<{ names: string[]; url: string }> = [
  {
    names: ['la matinale', 'matinale avec dali', 'matinale dali', 'dj dali'],
    url: `${REPOSITORY_COVER_BASE}/la-matinale.svg`,
  },
  {
    names: ["l'aventure du jazz", 'aventure du jazz', 'dj lionel'],
    url: `${REPOSITORY_COVER_BASE}/aventure-du-jazz.svg`,
  },
  {
    names: ['le bistrot de zigomar', 'bistrot de zigomar', 'bistrot'],
    url: `${REPOSITORY_COVER_BASE}/bistrot-de-zigomar.svg`,
  },
  {
    names: ['dj mama g', 'mama g', 'la route du silence'],
    url: repositoryCover('La Route du Silence.jpg'),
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
