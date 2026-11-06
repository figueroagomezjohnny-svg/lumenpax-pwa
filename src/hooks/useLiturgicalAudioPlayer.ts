"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { AUDIO_FILES, type PrayerAudioKey } from "@/lib/audioMap";
import { useWakeLock } from "@/hooks/useWakeLock";

interface UseLiturgicalAudioOptions {
  id: string;
  title: string;
  album: string;
  textToSpeak: string;
  locale: string;
  useLatin?: boolean;
}

const LANGUAGE_SPEECH_MAP: Record<string, string[]> = {
  es: ["es-ES", "es-MX", "es-US", "es"],
  en: ["en-US", "en-GB", "en-CA", "en"],
  pt: ["pt-BR", "pt-PT", "pt"],
  it: ["it-IT", "it"],
  fr: ["fr-FR", "fr-CA", "fr"],
  pl: ["pl-PL", "pl"],
  de: ["de-DE", "de-AT", "de-CH", "de"],
  tl: ["fil-PH", "tl-PH", "en-US", "es-ES"],
  ko: ["ko-KR", "ko"],
  vi: ["vi-VN", "vi"],
  ml: ["ml-IN", "ml"],
  id: ["id-ID", "id"],
  sw: ["sw-KE", "sw-TZ", "sw"],
  hr: ["hr-HR", "hr"],
  ht: ["ht-HT", "fr-CA", "fr-FR", "ht"],
  la: ["it-IT", "la", "es-ES"] // El latín eclesiástico se pronuncia con dicción clásica italiana
};

export function useLiturgicalAudioPlayer({
  id,
  title,
  album,
  textToSpeak,
  locale,
  useLatin = false
}: UseLiturgicalAudioOptions) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const modeRef = useRef<"audio" | "tts" | null>(null);

  const audioLocale = useLatin ? "la" : locale;

  // Screen Wake Lock API: Mantiene la pantalla encendida durante la reproducción litúrgica
  useWakeLock(isPlaying);

  const stopAll = useCallback(() => {
    // 1. Detener elemento de audio HTML
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.removeAttribute("src");
    }

    // 2. Detener síntesis de voz del navegador
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }

    utteranceRef.current = null;
    modeRef.current = null;
    setIsPlaying(false);

    if (typeof navigator !== "undefined" && "mediaSession" in navigator) {
      try {
        navigator.mediaSession.playbackState = "none";
      } catch {}
    }
  }, []);

  // Función para reproducir vía SpeechSynthesis (Fallback de Calidad)
  const playSpeechSynthesis = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setIsPlaying(false);
      return;
    }

    try {
      window.speechSynthesis.cancel();

      // Limpieza de texto litúrgico (eliminar citas o símbolos)
      const cleanText = textToSpeak
        .replace(/["«»]/g, "")
        .replace(/\n+/g, ". ")
        .trim();

      if (!cleanText) {
        setIsPlaying(false);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utteranceRef.current = utterance;
      modeRef.current = "tts";

      // Ritmo solemne, reverente y pausado (0.92)
      utterance.rate = 0.92;
      utterance.pitch = 1.0;

      // Selección de voz natural en el idioma activo
      const targetLangTags = LANGUAGE_SPEECH_MAP[audioLocale] || [audioLocale];
      const availableVoices = window.speechSynthesis.getVoices();
      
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
        utterance.lang = targetLangTags[0] || "es-ES";
      }

      utterance.onstart = () => {
        setIsPlaying(true);
        if ("mediaSession" in navigator) {
          navigator.mediaSession.playbackState = "playing";
        }
      };

      utterance.onend = () => {
        setIsPlaying(false);
        modeRef.current = null;
        if ("mediaSession" in navigator) {
          navigator.mediaSession.playbackState = "none";
        }
      };

      utterance.onerror = (e) => {
        // En navegadores cuando se cancela manualmente da error 'canceled'
        if ((e as SpeechSynthesisErrorEvent).error !== "canceled" && (e as SpeechSynthesisErrorEvent).error !== "interrupted") {
          console.warn("[LiturgicalAudio] TTS notice:", e);
        }
        setIsPlaying(false);
        modeRef.current = null;
      };

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.error("[LiturgicalAudio] Error in SpeechSynthesis:", err);
      setIsPlaying(false);
    }
  }, [audioLocale, textToSpeak]);

  const startPlayback = useCallback(() => {
    const filename = AUDIO_FILES[id as PrayerAudioKey];
    if (!filename) {
      // Si no hay archivo estático mapeado, reproducir de inmediato por síntesis de voz dentro del gesto del usuario
      playSpeechSynthesis();
      return;
    }

    // Candidatos estáticos en disco
    const candidates = [
      `/audio/rosario/${audioLocale}/${filename}`,
      `/audio/rosario/la/${filename}`,
      `/audio/rosario/en/${filename}`
    ];

    let currentCandidateIndex = 0;

    let audio = audioRef.current;
    if (!audio) {
      audio = new Audio();
      audioRef.current = audio;
    }

    const tryNextCandidate = () => {
      if (currentCandidateIndex >= candidates.length) {
        // Ningún archivo de audio estático disponible -> Fallback inmediato con SpeechSynthesis
        playSpeechSynthesis();
        return;
      }

      const src = candidates[currentCandidateIndex];
      currentCandidateIndex++;

      audio!.src = src;
      audio!.onerror = () => {
        tryNextCandidate();
      };

      audio!.onended = () => {
        setIsPlaying(false);
        modeRef.current = null;
        if ("mediaSession" in navigator) {
          navigator.mediaSession.playbackState = "none";
        }
      };

      audio!.play()
        .then(() => {
          modeRef.current = "audio";
          setIsPlaying(true);
          if ("mediaSession" in navigator) {
            navigator.mediaSession.playbackState = "playing";
          }
        })
        .catch(() => {
          tryNextCandidate();
        });
    };

    tryNextCandidate();
  }, [audioLocale, id, playSpeechSynthesis]);

  const toggleAudio = useCallback(() => {
    if (isPlaying) {
      stopAll();
    } else {
      setIsPlaying(true);
      startPlayback();
    }
  }, [isPlaying, startPlayback, stopAll]);

  // Actualizar metadatos de Media Session API
  useEffect(() => {
    if (typeof navigator !== "undefined" && "mediaSession" in navigator && typeof MediaMetadata !== "undefined") {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title,
          artist: "LumenPax",
          album,
          artwork: [
            { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
            { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" }
          ]
        });

        navigator.mediaSession.setActionHandler("play", () => {
          if (!isPlaying) startPlayback();
        });
        navigator.mediaSession.setActionHandler("pause", () => {
          stopAll();
        });
        navigator.mediaSession.setActionHandler("stop", () => {
          stopAll();
        });
      } catch {}
    }
  }, [title, album, isPlaying, startPlayback, stopAll]);

  // Limpieza total al desmontar o cambiar de oración
  useEffect(() => {
    return () => {
      stopAll();
    };
  }, [id, stopAll]);

  return {
    isPlaying,
    toggleAudio,
    stopAudio: stopAll
  };
}

