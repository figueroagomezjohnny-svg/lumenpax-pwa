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
  artworkSrc?: string;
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
 * Hook para la reproducción coral del Santo Rosario con Media Session API.
 * Patrón de "Instancia Única Persistente": un solo HTMLAudioElement vive durante toda
 * la sesión (crítico en iOS Safari con pantalla bloqueada); al cambiar de cuenta solo
 * se actualiza `audio.src` y se llama a `.play()` sobre el mismo elemento.
 */
export function useRosaryAudio({
  locale,
  audioKey,
  prayerName,
  albumTitle = 'Santo Rosario',
  artworkSrc = '/icons/icon-512.png',
  beadIndex = 0,
  totalBeads = 1,
  onAdvance,
  onPrevious,
  onComplete,
}: UseRosaryAudioOptions): UseRosaryAudioReturn {
  const [audioOn, setAudioOn] = useState(false);
  const [audioError, setAudioError] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentSrcRef = useRef<string>('');
  const audioOnRef = useRef(audioOn);
  const beadIndexRef = useRef(beadIndex);
  const totalBeadsRef = useRef(totalBeads);
  const onAdvanceRef = useRef(onAdvance);
  const onPreviousRef = useRef(onPrevious);
  const onCompleteRef = useRef(onComplete);
  const localeRef = useRef(locale);
  const audioKeyRef = useRef(audioKey);

  useEffect(() => {
    audioOnRef.current = audioOn;
    beadIndexRef.current = beadIndex;
    totalBeadsRef.current = totalBeads;
    onAdvanceRef.current = onAdvance;
    onPreviousRef.current = onPrevious;
    onCompleteRef.current = onComplete;
    localeRef.current = locale;
    audioKeyRef.current = audioKey;
  });

  // Obtiene (o crea una única vez) la instancia persistente de audio
  const getAudio = useCallback((): HTMLAudioElement | null => {
    if (typeof window === 'undefined') return null;
    if (audioRef.current) return audioRef.current;
    const audio = new Audio();
    audio.preload = 'auto';
    audio.setAttribute('playsinline', '');
    audio.setAttribute('webkit-playsinline', '');
    audio.onended = () => {
      if (!audioOnRef.current) return;
      if (beadIndexRef.current < totalBeadsRef.current - 1) {
        onAdvanceRef.current?.();
      } else {
        setAudioOn(false);
        onCompleteRef.current?.();
      }
    };
    audioRef.current = audio;
    return audio;
  }, []);

  // Carga la pista actual en la instancia única y reproduce (sin recrear el objeto Audio)
  const loadAndPlay = useCallback((audio: HTMLAudioElement, isCancelled: () => boolean = () => false) => {
    const key = audioKeyRef.current as PrayerAudioKey | undefined;
    if (!key) return;

    const giveUp = () => {
      if (isCancelled()) return;
      audio.pause();
      setAudioError(true);
      setAudioOn(false);
    };

    const attempt = () => {
      if (isCancelled()) return;
      const src = nextAvailableAudio(localeRef.current, key);
      if (!src) return giveUp();

      audio.onerror = () => {
        markAudioMissing(src);
        currentSrcRef.current = '';
        attempt();
      };

      if (currentSrcRef.current !== src) {
        currentSrcRef.current = src;
        audio.src = src;
      }
      audio.play().then(() => {
        if (isCancelled()) return;
        setAudioError(false);
        try {
          if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'playing';
        } catch {}
      }).catch((err: unknown) => {
        if ((err as DOMException)?.name === 'NotAllowedError') giveUp();
      });
    };

    attempt();
  }, []);

  // Alternar audio: primea el elemento dentro del gesto del usuario (requisito de iOS)
  const toggleAudio = useCallback(() => {
    const audio = getAudio();
    if (audio && !audioOnRef.current) {
      loadAndPlay(audio);
    }
    setAudioOn(prev => !prev);
  }, [getAudio, loadAndPlay]);

  // Reproducción por cuenta sobre la misma instancia
  useEffect(() => {
    const audio = getAudio();
    if (!audio) return;

    if (!audioOn || !audioKey) {
      audio.pause();
      try {
        if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'paused';
      } catch {}
      return;
    }

    let cancelled = false;
    loadAndPlay(audio, () => cancelled);

    return () => {
      cancelled = true;
    };
  }, [audioOn, audioKey, locale, loadAndPlay, getAudio]);

  // Metadatos de pantalla de bloqueo (título de oración, misterio e imagen sacra)
  useEffect(() => {
    if (!audioOn) return;
    if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined' || !prayerName) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: prayerName,
        artist: 'LumenPax',
        album: `${albumTitle} · ${beadIndex + 1}/${totalBeads}`,
        artwork: [
          { src: artworkSrc, sizes: '512x512', type: 'image/png' },
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        ],
      });
    } catch {
      // Ignorar fallos opcionales de metadatos
    }
  }, [audioOn, prayerName, albumTitle, artworkSrc, beadIndex, totalBeads]);

  // Handlers de controles del sistema (pantalla de bloqueo / AirPods)
  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    const ms = navigator.mediaSession;
    const safeSet = (action: MediaSessionAction, handler: MediaSessionActionHandler | null) => {
      try {
        ms.setActionHandler(action, handler);
      } catch {
        // Acción no soportada
      }
    };

    safeSet('play', () => {
      const audio = getAudio();
      if (audio && audio.src) void audio.play().catch(() => {});
      setAudioOn(true);
    });
    safeSet('pause', () => {
      audioRef.current?.pause();
      setAudioOn(false);
    });
    safeSet('nexttrack', () => onAdvanceRef.current?.());
    safeSet('previoustrack', () => onPreviousRef.current?.());

    return () => {
      (['play', 'pause', 'nexttrack', 'previoustrack'] as const).forEach(a => safeSet(a, null));
    };
  }, [getAudio]);

  // Limpieza única al desmontar la página
  useEffect(() => {
    return () => {
      const audio = audioRef.current;
      if (audio) {
        audio.onended = null;
        audio.onerror = null;
        audio.pause();
        audio.removeAttribute('src');
      }
      audioRef.current = null;
      currentSrcRef.current = '';
    };
  }, []);

  return {
    audioOn,
    audioError,
    toggleAudio,
    setAudioOn,
  };
}
