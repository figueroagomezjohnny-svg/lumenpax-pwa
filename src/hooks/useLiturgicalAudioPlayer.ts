"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  AUDIO_FILES,
  nextAvailableAudio,
  markAudioMissing,
  type PrayerAudioKey,
} from "@/lib/audioMap";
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
  es: ["es-MX", "es-419", "es-US", "es", "es-ES"],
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
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const modeRef = useRef<"audio" | "tts" | null>(null);
  const sessionRef = useRef(0);
  const isPlayingRef = useRef(isPlaying);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Pre-cargar voces y escuchar onvoiceschanged (Safari WebKit devuelve [] en la primera llamada)
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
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
      synth.addEventListener("voiceschanged", loadVoices);
      return () => synth.removeEventListener("voiceschanged", loadVoices);
    } catch {
      synth.onvoiceschanged = loadVoices;
      return () => {
        if (synth.onvoiceschanged === loadVoices) synth.onvoiceschanged = null;
      };
    }
  }, []);

  const audioLocale = useLatin ? "la" : locale;

  // Screen Wake Lock API: Mantiene la pantalla encendida durante la reproducción litúrgica
  useWakeLock(isPlaying);

  const cancelSpeech = useCallback(() => {
    if (utteranceRef.current) {
      utteranceRef.current.onstart = null;
      utteranceRef.current.onend = null;
      utteranceRef.current.onerror = null;
      utteranceRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        window.speechSynthesis.cancel();
      } catch {}
    }
  }, []);

  const stopAll = useCallback((destroyAudio: boolean = false) => {
    sessionRef.current += 1;

    // 1. Detener elemento de audio HTML (preservando la instancia en iOS salvo al desmontar)
    if (audioRef.current) {
      const audio = audioRef.current;
      audio.onended = null;
      audio.onerror = null;
      audio.oncanplay = null;
      audio.onplay = null;
      audio.pause();
      try {
        audio.currentTime = 0;
      } catch {}
      if (destroyAudio) {
        audio.src = "";
        audio.removeAttribute("src");
        audio.load();
      }
    }

    // 2. Detener síntesis de voz del navegador
    cancelSpeech();

    modeRef.current = null;
    setIsPlaying(false);

    if (typeof navigator !== "undefined" && "mediaSession" in navigator) {
      try {
        navigator.mediaSession.playbackState = "none";
      } catch {}
    }
  }, [cancelSpeech]);

  // Función para reproducir vía SpeechSynthesis (Fallback de Calidad)
  const playSpeechSynthesis = useCallback(() => {
    const session = sessionRef.current;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setIsPlaying(false);
      return;
    }

    try {
      cancelSpeech();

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
        utterance.lang = targetLangTags[0] || "es-MX";
      }

      utterance.onstart = () => {
        if (sessionRef.current !== session) return;
        setIsPlaying(true);
        if (typeof navigator !== "undefined" && "mediaSession" in navigator) {
          try {
            navigator.mediaSession.playbackState = "playing";
          } catch {}
        }
      };

      utterance.onend = () => {
        if (sessionRef.current !== session) return;
        setIsPlaying(false);
        modeRef.current = null;
        if (typeof navigator !== "undefined" && "mediaSession" in navigator) {
          try {
            navigator.mediaSession.playbackState = "none";
          } catch {}
        }
      };

      utterance.onerror = (e) => {
        if (sessionRef.current !== session) return;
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
  }, [audioLocale, textToSpeak, cancelSpeech]);

  const startPlayback = useCallback(() => {
    const session = ++sessionRef.current;
    cancelSpeech();
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
    }

    const filename = AUDIO_FILES[id as PrayerAudioKey];
    if (!filename) {
      // Si no hay archivo estático mapeado, reproducir de inmediato por síntesis de voz dentro del gesto del usuario
      playSpeechSynthesis();
      return;
    }

    if (typeof window === "undefined") return;

    let audio = audioRef.current;
    if (!audio) {
      audio = new Audio();
      audio.preload = "auto";
      audio.setAttribute("playsinline", "");
      audio.setAttribute("webkit-playsinline", "");
      audioRef.current = audio;
    }

    const attempt = () => {
      if (sessionRef.current !== session) return;
      const src = nextAvailableAudio(audioLocale, id as PrayerAudioKey);
      if (!src) {
        // Sin audio MP3 disponible en este idioma -> Fallback inmediato con SpeechSynthesis (sin fallback a la/en)
        playSpeechSynthesis();
        return;
      }

      audio!.onerror = () => {
        if (sessionRef.current !== session) return;
        markAudioMissing(src);
        attempt();
      };

      audio!.onended = () => {
        if (sessionRef.current !== session) return;
        setIsPlaying(false);
        modeRef.current = null;
        if ("mediaSession" in navigator) {
          try {
            navigator.mediaSession.playbackState = "none";
          } catch {}
        }
      };

      audio!.src = src;
      audio!.play()
        .then(() => {
          if (sessionRef.current !== session) {
            audio?.pause();
            return;
          }
          modeRef.current = "audio";
          setIsPlaying(true);
          if ("mediaSession" in navigator) {
            try {
              navigator.mediaSession.playbackState = "playing";
            } catch {}
          }
        })
        .catch(() => {
          if (sessionRef.current !== session) return;
          playSpeechSynthesis();
        });
    };

    attempt();
  }, [audioLocale, id, playSpeechSynthesis, cancelSpeech]);

  const toggleAudio = useCallback(() => {
    if (isPlaying) {
      stopAll(false);
    } else {
      setIsPlaying(true);
      startPlayback();
    }
  }, [isPlaying, startPlayback, stopAll]);

  // Actualizar metadatos y handlers de Media Session API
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
          if (!isPlayingRef.current) startPlayback();
        });
        navigator.mediaSession.setActionHandler("pause", () => {
          stopAll(false);
        });
        navigator.mediaSession.setActionHandler("stop", () => {
          stopAll(false);
        });
      } catch {}
    }
  }, [title, album, startPlayback, stopAll]);

  // Limpieza total al desmontar o cambiar de oración o idioma litúrgico
  useEffect(() => {
    return () => {
      stopAll(true);
      audioRef.current = null;
      if (typeof navigator !== "undefined" && "mediaSession" in navigator) {
        try {
          navigator.mediaSession.metadata = null;
          navigator.mediaSession.playbackState = "none";
          (["play", "pause", "stop", "nexttrack", "previoustrack"] as MediaSessionAction[]).forEach((action) => {
            try {
              navigator.mediaSession.setActionHandler(action, null);
            } catch {}
          });
        } catch {}
      }
    };
  }, [id, useLatin, stopAll]);

  return {
    isPlaying,
    toggleAudio,
    stopAudio: () => stopAll(false)
  };
}

