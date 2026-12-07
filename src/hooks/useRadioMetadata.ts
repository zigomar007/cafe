import { useCallback, useEffect, useState } from 'react';

const PLAYLIST_URL = 'https://api.instant.audio/data/playlist/37/zigomar';
const POLL_INTERVAL_MS = 60_000;

export interface Track {
  artist: string;
  title: string;
  raw: string;
  artwork: string | null;
  startedAt: Date;
}

export interface RadioMetadata {
  current: Track | null;
  history: Track[];
  isLive: boolean;
}

interface InstantAudioTrack {
  track_artist?: string | null;
  track_title?: string | null;
  track_image?: string | null;
  track_played?: number | null;
}

function toTrack(item: InstantAudioTrack): Track | null {
  const artist = item.track_artist?.trim() ?? '';
  const title = item.track_title?.trim() ?? '';
  if (!artist && !title) return null;

  return {
    artist,
    title,
    raw: artist && title ? `${artist} - ${title}` : title || artist,
    artwork: item.track_image?.trim() || null,
    startedAt: item.track_played
      ? new Date(item.track_played * 1000)
      : new Date(),
  };
}

/**
 * Reproduit la logique de rz.html : l’API Instant Audio renvoie le titre
 * courant en première position, puis l’historique de diffusion. La page
 * d’origine rafraîchit cette playlist toutes les 60 secondes.
 */
export function useRadioMetadata(
  _mountPoint: string,
  maxHistory = 9,
): RadioMetadata {
  const [current, setCurrent] = useState<Track | null>(null);
  const [history, setHistory] = useState<Track[]>([]);
  const [isLive, setIsLive] = useState(false);

  const refreshPlaylist = useCallback(async () => {
    try {
      const response = await fetch(PLAYLIST_URL, { cache: 'no-store' });
      if (!response.ok) throw new Error(`Playlist HTTP ${response.status}`);

      const payload = (await response.json()) as {
        result?: InstantAudioTrack[];
      };
      const tracks = (payload.result ?? [])
        .map(toTrack)
        .filter((track): track is Track => track !== null);

      setCurrent(tracks[0] ?? null);
      setHistory(tracks.slice(1, maxHistory + 1));
      setIsLive(tracks.length > 0);
    } catch {
      // Conserver les derniers titres connus si l’API est temporairement
      // indisponible, au lieu d’effacer la playlist affichée.
      setIsLive((wasLive) => wasLive);
    }
  }, [maxHistory]);

  useEffect(() => {
    void refreshPlaylist();
    const interval = window.setInterval(() => void refreshPlaylist(), POLL_INTERVAL_MS);
    return () => window.clearInterval(interval);
  }, [refreshPlaylist]);

  return { current, history, isLive };
}
