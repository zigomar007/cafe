
import { useEffect, useState } from 'react';
import { DEFAULT_COVER, getRepositoryCover } from '@/data/coverFallbacks';

interface iTunesResult {
  results: Array<{
    artworkUrl100?: string;
    artworkUrl60?: string;
  }>;
}

function upscaleArtwork(url: string): string {
  return url.replace('100x100', '600x600').replace('60x60', '600x600');
}

export function useAlbumArt(query: string | null, preferredArt: string | null = null): string | null {
  const [art, setArt] = useState<string | null>(preferredArt ?? DEFAULT_COVER);

  useEffect(() => {
    if (preferredArt) {
      setArt(preferredArt);
      return;
    }

    if (!query) {
      setArt(DEFAULT_COVER);
      return;
    }

    let cancelled = false;

    // Le dépôt cafe/pochettes est le dernier recours si les sources internet
    // ne renvoient pas de pochette pour le titre demandé.
    const repositoryCover = getRepositoryCover(query) ?? DEFAULT_COVER;

    // Utiliser l'image par défaut pendant la recherche internet.
    setArt(DEFAULT_COVER);

    // Les sources internet habituelles sont prioritaires.
    fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&limit=1&entity=song`,
    )
      .then((response) => response.json() as Promise<iTunesResult>)
      .then((data) => {
        if (cancelled) return;

        const artwork =
          data.results?.[0]?.artworkUrl100 ??
          data.results?.[0]?.artworkUrl60;

        setArt(artwork ? upscaleArtwork(artwork) : repositoryCover);
      })
      .catch(() => {
        if (!cancelled) {
          setArt(repositoryCover);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [query, preferredArt]);

  return art;
}
