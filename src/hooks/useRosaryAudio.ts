import { useState, useEffect, useRef, useCallback } from 'react';
import { 
  nextAvailableAudio, 
  markAudioMissing, 
  type PrayerAudioKey 
} from '@/lib/audioMap';

const ROSARY_SPEECH_MAP: Record<string, string[]> = {
  es: ['es-MX', 'es-419', 'es-US', 'es', 'es-ES'],
  en: ['en-US', 'en-GB', 'en-CA', 'en'],
  pt: ['pt-BR', 'pt-PT', 'pt'],
  it: ['it-IT', 'it'],
  fr: ['fr-FR', 'fr-CA', 'fr'],
  pl: ['pl-PL', 'pl'],
  de: ['de-DE', 'de-AT', 'de-CH', 'de'],
  tl: ['fil-PH', 'tl-PH', 'en-US', 'es-ES'],
  ko: ['ko-KR', 'ko'],
  vi: ['vi-VN', 'vi'],
  ml: ['ml-IN', 'ml'],
  id: ['id-ID', 'id'],
  sw: ['sw-KE', 'sw-TZ', 'sw'],
  hr: ['hr-HR', 'hr'],
  ht: ['ht-HT', 'fr-CA', 'fr-FR', 'ht'],
  la: ['it-IT', 'la', 'es-ES'],
};

export interface UseRosaryAudioOptions {
  locale: string;
  audioKey?: PrayerAudioKey | string;
  prayerName?: string;
  prayerText?: string;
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
 * la sesión (estabilidad en iOS Safari); al cambiar de cuenta solo
 * se actualiza `audio.src` y se llama a `.play()` sobre el mismo elemento.
 */
export function useRosaryAudio({
  locale,
  audioKey,
  prayerName,
  prayerText,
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
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const justPrimedRef = useRef(false);
  const unmountedRef = useRef(false);
  const currentSrcRef = useRef<string>('');
  const audioOnRef = useRef(audioOn);
  const beadIndexRef = useRef(beadIndex);
  const totalBeadsRef = useRef(totalBeads);
  const onAdvanceRef = useRef(onAdvance);
  const onPreviousRef = useRef(onPrevious);
  const onCompleteRef = useRef(onComplete);
  const localeRef = useRef(locale);
  const audioKeyRef = useRef(audioKey);
  const prayerTextRef = useRef(prayerText);

  useEffect(() => {
    audioOnRef.current = audioOn;
    beadIndexRef.current = beadIndex;
    totalBeadsRef.current = totalBeads;
    onAdvanceRef.current = onAdvance;
    onPreviousRef.current = onPrevious;
    onCompleteRef.current = onComplete;
    localeRef.current = locale;
    audioKeyRef.current = audioKey;
    prayerTextRef.current = prayerText;
  });

  // Pre-cargar voces del sistema y escuchar onvoiceschanged (Safari WebKit devuelve [] en la primera invocación)
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    const loadVoices = () => {
      try {
        const list = synth.getVoices();
        if (list && list.length > 0) {
          voicesRef.current = list;
        }
      } catch {}
    };
    loadVoices();
    try {
      synth.addEventListener('voiceschanged', loadVoices);
      return () => synth.removeEventListener('voiceschanged', loadVoices);
    } catch {
      synth.onvoiceschanged = loadVoices;
      return () => {
        if (synth.onvoiceschanged === loadVoices) synth.onvoiceschanged = null;
      };
    }
  }, []);

  const cancelSpeech = useCallback(() => {
    if (utteranceRef.current) {
      utteranceRef.current.onstart = null;
      utteranceRef.current.onend = null;
      utteranceRef.current.onerror = null;
      utteranceRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        window.speechSynthesis.cancel();
      } catch {}
    }
  }, []);

  // Obtiene (o crea una única vez) la instancia persistente de audio
  const getAudio = useCallback((): HTMLAudioElement | null => {
    if (typeof window === 'undefined') return null;
    if (audioRef.current) return audioRef.current;
    const audio = new Audio();
    audio.preload = 'auto';
    audio.setAttribute('playsinline', '');
    audio.setAttribute('webkit-playsinline', '');
    audio.onended = () => {
      if (unmountedRef.current || !audioOnRef.current) return;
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
    if (!key || unmountedRef.current) return;

    // Detener cualquier síntesis de voz en curso antes de reproducir
    cancelSpeech();

    const speakFallback = () => {
      if (unmountedRef.current || isCancelled()) return;
      audio.pause();

      if (typeof window !== 'undefined' && 'speechSynthesis' in window && prayerTextRef.current) {
        try {
          cancelSpeech();
          const cleanText = prayerTextRef.current.replace(/["«»]/g, '').replace(/\n+/g, '. ').trim();
          if (cleanText) {
            const utterance = new SpeechSynthesisUtterance(cleanText);
            utteranceRef.current = utterance;
            utterance.rate = 0.92;
            utterance.pitch = 1.0;
            const targetLangTags = ROSARY_SPEECH_MAP[localeRef.current] || [localeRef.current];
            const liveVoices = window.speechSynthesis.getVoices();
            const availableVoices = liveVoices.length > 0 ? liveVoices : voicesRef.current;
            if (liveVoices.length > 0) voicesRef.current = liveVoices;

            let matchedVoice: SpeechSynthesisVoice | null = null;
            for (const tag of targetLangTags) {
              matchedVoice = availableVoices.find(
                (v) => v.lang.toLowerCase() === tag.toLowerCase() || v.lang.toLowerCase().startsWith(tag.toLowerCase())
              ) || null;
              if (matchedVoice) break;
            }
            if (matchedVoice) {
              utterance.voice = matchedVoice;
              utterance.lang = matchedVoice.lang;
            } else {
              utterance.lang = targetLangTags[0] || 'es-MX';
            }

            utterance.onstart = () => {
              if (unmountedRef.current || isCancelled()) return;
              try {
                if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'playing';
              } catch {}
            };

            utterance.onend = () => {
              if (unmountedRef.current || !audioOnRef.current || isCancelled()) return;
              if (beadIndexRef.current < totalBeadsRef.current - 1) {
                onAdvanceRef.current?.();
              } else {
                setAudioOn(false);
                onCompleteRef.current?.();
              }
            };

            utterance.onerror = () => {
              // Si falla la síntesis de voz, no apagar el audio; mantener estado activo
            };

            window.speechSynthesis.speak(utterance);
            setAudioError(false);
            return;
          }
        } catch {}
      }

      // Si no hay TTS o texto, no apagar audioOn bruscamente; mantenerlo listo para la siguiente cuenta
      setAudioError(false);
    };

    const attempt = () => {
      if (unmountedRef.current || isCancelled()) return;
      const src = nextAvailableAudio(localeRef.current, key);
      if (!src) return speakFallback();

      audio.onerror = () => {
        if (unmountedRef.current || isCancelled()) return;
        markAudioMissing(src);
        currentSrcRef.current = '';
        attempt();
      };

      if (currentSrcRef.current !== src) {
        currentSrcRef.current = src;
        audio.src = src;
      } else {
        try {
          audio.currentTime = 0;
        } catch {}
      }
      audio.play().then(() => {
        if (unmountedRef.current || isCancelled()) {
          audio.pause();
          return;
        }
        setAudioError(false);
        try {
          if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'playing';
        } catch {}
      }).catch((err: unknown) => {
        if (unmountedRef.current || isCancelled()) return;
        if ((err as DOMException)?.name === 'NotAllowedError') {
          // Bloqueo de auto-play por política de navegador
          audio.pause();
          setAudioOn(false);
        } else {
          speakFallback();
        }
      });
    };

    attempt();
  }, [cancelSpeech]);

  // Alternar audio: primea el elemento dentro del gesto del usuario (requisito de iOS)
  const toggleAudio = useCallback(() => {
    const audio = getAudio();
    if (audio && !audioOnRef.current) {
      justPrimedRef.current = true;
      loadAndPlay(audio);
    }
    setAudioOn(prev => !prev);
  }, [getAudio, loadAndPlay]);

  // Reproducción por cuenta sobre la misma instancia
  useEffect(() => {
    const audio = getAudio();
    if (!audio) return;

    if (!audioOn || !audioKey) {
      justPrimedRef.current = false;
      audio.pause();
      cancelSpeech();
      try {
        if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'paused';
      } catch {}
      return;
    }

    if (justPrimedRef.current) {
      justPrimedRef.current = false;
      return;
    }

    let cancelled = false;
    loadAndPlay(audio, () => cancelled);

    return () => {
      cancelled = true;
      cancelSpeech();
    };
  }, [audioOn, audioKey, beadIndex, locale, loadAndPlay, getAudio, cancelSpeech]);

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
      cancelSpeech();
      setAudioOn(false);
    });
    safeSet('stop', () => {
      audioRef.current?.pause();
      cancelSpeech();
      setAudioOn(false);
    });
    safeSet('nexttrack', () => onAdvanceRef.current?.());
    safeSet('previoustrack', () => onPreviousRef.current?.());

    return () => {
      (['play', 'pause', 'stop', 'nexttrack', 'previoustrack'] as const).forEach(a => safeSet(a, null));
    };
  }, [getAudio, cancelSpeech]);

  // Limpieza única al desmontar la página
  useEffect(() => {
    unmountedRef.current = false;
    return () => {
      unmountedRef.current = true;
      cancelSpeech();
      const audio = audioRef.current;
      if (audio) {
        audio.onended = null;
        audio.onerror = null;
        audio.oncanplay = null;
        audio.onplay = null;
        audio.pause();
        audio.src = '';
        audio.removeAttribute('src');
        audio.load();
      }
      audioRef.current = null;
      currentSrcRef.current = '';
      if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
        try {
          navigator.mediaSession.metadata = null;
          navigator.mediaSession.playbackState = 'none';
          (['play', 'pause', 'stop', 'nexttrack', 'previoustrack'] as const).forEach((action) => {
            try {
              navigator.mediaSession.setActionHandler(action, null);
            } catch {}
          });
        } catch {}
      }
    };
  }, [cancelSpeech]);

  return {
    audioOn,
    audioError,
    toggleAudio,
    setAudioOn,
  };
}
