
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

    // 1. Vérifier d'abord la bibliothèque officielle Zigomar
    const customCover = getRepositoryCover(query);

    // 2. Si une pochette Zigomar existe, elle est prioritaire
    if (customCover) {
      setArt(customCover);
      return () => {
        cancelled = true;
      };
    }

    // 3. Sinon, utiliser l'image par défaut pendant la recherche
    setArt(DEFAULT_COVER);

    // 4. Recherche Internet uniquement pour les autres titres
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
        if (!cancelled) {
          setArt(DEFAULT_COVER);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [query]);

  return art;
}
