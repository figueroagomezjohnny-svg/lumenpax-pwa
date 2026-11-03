"use client";

import { useEffect } from "react";
import { getClientUserToken } from "@/lib/altarSync";

export default function AppState() {
  useEffect(() => {
    // Configurar restauración manual del scroll para eliminar desplazamientos bruscos en navegación PWA / popstate
    if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // Inicializar token de usuario canónico y contador de sesiones
    try {
      getClientUserToken();

      const sessionCounted = sessionStorage.getItem("lumenpax_session_counted");
      if (!sessionCounted) {
        sessionStorage.setItem("lumenpax_session_counted", "true");
        const currentSessions = parseInt(localStorage.getItem("lumenpax_sessions") || "0", 10);
        localStorage.setItem("lumenpax_sessions", String(currentSessions + 1));
      }
    } catch {
      // Navegación en modo incógnito estricto o almacenamiento bloqueado
    }

    // Registrar Service Worker para soporte offline
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("/sw.js")
          .catch(() => {});
      });
    }

    // Capturar evento de instalación nativo antes de que se pierda
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      window.__lumenpax_deferred_prompt = e as BeforeInstallPromptEvent;
      window.dispatchEvent(new CustomEvent("lumenpax_beforeinstallprompt_ready"));
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  return null;
}
