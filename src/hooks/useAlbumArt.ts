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
  const repositoryFallback = query ? getRepositoryCover(query) : null;
  const [art, setArt] = useState<string | null>(repositoryFallback ?? DEFAULT_COVER);

  useEffect(() => {
    if (!query) {
      setArt(DEFAULT_COVER);
      return;
    }

    let cancelled = false;
    const fallback = getRepositoryCover(query) ?? DEFAULT_COVER;
    setArt(fallback);

    fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&limit=1&entity=song`,
    )
      .then((response) => response.json() as Promise<iTunesResult>)
      .then((data) => {
        if (cancelled) return;
        const artwork = data.results?.[0]?.artworkUrl100 ?? data.results?.[0]?.artworkUrl60;
        setArt(artwork ? upscaleArtwork(artwork) : fallback);
      })
      .catch(() => {
        if (!cancelled) setArt(fallback);
      });

    return () => {
      cancelled = true;
    };
  }, [query]);

  return art;
}
