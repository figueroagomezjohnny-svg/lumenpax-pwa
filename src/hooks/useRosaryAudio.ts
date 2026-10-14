import { useState, useEffect, useRef, useCallback } from 'react';
import { 
  nextAvailableAudio, 
  markAudioMissing, 
  type PrayerAudioKey 
} from '@/lib/audioMap';

export interface UseRosaryAudioOptions {
  locale: string;
  audioKey?: PrayerAudioKey | string;
  prayerName?: string;
  albumTitle?: string;
  beadIndex?: number;
  totalBeads?: number;
  onAdvance?: () => void;
  onPrevious?: () => void;
  onComplete?: () => void;
}

export interface UseRosaryAudioReturn {
  audioOn: boolean;
  audioError: boolean;
  toggleAudio: () => void;
  setAudioOn: (on: boolean) => void;
}

/**
 * Hook para la reproducción coral del Santo Rosario con Media Session API
 * y degradación elegante (idioma activo -> latín -> silencio sin romper la UI).
 */
export function useRosaryAudio({
  locale,
  audioKey,
  prayerName,
  albumTitle = 'Santo Rosario',
  beadIndex = 0,
  totalBeads = 1,
  onAdvance,
  onPrevious,
  onComplete,
}: UseRosaryAudioOptions): UseRosaryAudioReturn {
  const [audioOn, setAudioOn] = useState(false);
  const [audioError, setAudioError] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioOnRef = useRef(audioOn);
  const beadIndexRef = useRef(beadIndex);
  const totalBeadsRef = useRef(totalBeads);

  useEffect(() => { audioOnRef.current = audioOn; }, [audioOn]);
  useEffect(() => { beadIndexRef.current = beadIndex; }, [beadIndex]);
  useEffect(() => { totalBeadsRef.current = totalBeads; }, [totalBeads]);

  const toggleAudio = useCallback(() => {
    setAudioOn(prev => !prev);
  }, []);

  // Inicialización del elemento de audio
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'auto';
    audioRef.current = audio;

    audio.onended = () => {
      if (!audioOnRef.current) return;
      if (beadIndexRef.current < totalBeadsRef.current - 1) {
        onAdvance?.();
      } else {
        setAudioOn(false);
        onComplete?.();
      }
    };

    return () => {
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
      audio.removeAttribute('src');
      audioRef.current = null;
    };
  }, [onAdvance, onComplete]);

  // Reproducción por cuenta y degradación elegante
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audioOn || !audioKey) {
      audio.pause();
      if ('mediaSession' in navigator) {
        navigator.mediaSession.playbackState = 'paused';
      }
      return;
    }

    let cancelled = false;
    const key = audioKey as PrayerAudioKey;

    const giveUp = () => {
      if (cancelled) return;
      audio.pause();
      setAudioError(true);
      setAudioOn(false);
    };

    const attempt = () => {
      if (cancelled) return;
      const src = nextAvailableAudio(locale, key);
      if (!src) return giveUp();

      audio.onerror = () => {
        markAudioMissing(src);
        attempt();
      };

      audio.src = src;
      audio.play().then(() => {
        if (cancelled) return;
        setAudioError(false);
        if ('mediaSession' in navigator) {
          navigator.mediaSession.playbackState = 'playing';
        }
      }).catch((err: unknown) => {
        if ((err as DOMException)?.name === 'NotAllowedError') {
          giveUp();
        }
      });
    };

    attempt();

    // Media Session API para pantalla de bloqueo
    if ('mediaSession' in navigator && typeof MediaMetadata !== 'undefined' && prayerName) {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: prayerName,
          artist: 'LumenPax',
          album: `${albumTitle} · ${beadIndex + 1}/${totalBeads}`,
          artwork: [
            { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          ],
        });
      } catch {
        // Ignorar fallos opcionales de metadatos en navegadores antiguos
      }
    }

    return () => {
      cancelled = true;
    };
  }, [audioOn, audioKey, locale, prayerName, albumTitle, beadIndex, totalBeads]);

  // Handlers para controles del sistema
  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    const ms = navigator.mediaSession;

    ms.setActionHandler('play', () => setAudioOn(true));
    ms.setActionHandler('pause', () => setAudioOn(false));
    if (onAdvance) {
      ms.setActionHandler('nexttrack', () => onAdvance());
    }
    if (onPrevious) {
      ms.setActionHandler('previoustrack', () => onPrevious());
    }

    return () => {
      (['play', 'pause', 'nexttrack', 'previoustrack'] as const).forEach(a => {
        try {
          ms.setActionHandler(a, null);
        } catch {
          // No-op
        }
      });
    };
  }, [onAdvance, onPrevious]);

  return {
    audioOn,
    audioError,
    toggleAudio,
    setAudioOn,
  };
}
