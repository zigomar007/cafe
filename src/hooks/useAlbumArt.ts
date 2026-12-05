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

export function useAlbumArt(query: string | null): string | null {
  const [art, setArt] = useState<string | null>(DEFAULT_COVER);

  useEffect(() => {
    if (!query) {
      setArt(DEFAULT_COVER);
      return;
    }

    let cancelled = false;

    // Priorité aux pochettes officielles de Radio Zigomar
    const customCover = getRepositoryCover(query);

    if (customCover) {
      setArt(customCover);
      return () => {
        cancelled = true;
      };
    }

    // Recherche Internet uniquement si aucune pochette Zigomar n'existe
    setArt(DEFAULT_COVER);

    fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&limit=1&entity=song`,
    )
      .then((response) => response.json() as Promise<iTunesResult>)
      .then((data) => {
        if (cancelled) return;

        const artwork =
          data.results?.[0]?.artworkUrl100 ??
          data.results?.[0]?.artworkUrl60;

        setArt(artwork ? upscaleArtwork(artwork) : DEFAULT_COVER);
      })
      .catch(() => {
        if (!cancelled) setArt(DEFAULT_COVER);
      });

    return () => {
      cancelled = true;
    };
  }, [query]);

  return art;
}
