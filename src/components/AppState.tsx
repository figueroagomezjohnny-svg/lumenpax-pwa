"use client";

import { useEffect } from "react";
import { getClientUserToken } from "@/lib/altarSync";
import { safeGetItem, safeSetItem } from "@/lib/safeStorage";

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
        const parsedSessions = parseInt(safeGetItem("lumenpax_sessions") || "0", 10);
        const currentSessions = Number.isFinite(parsedSessions) ? parsedSessions : 0;
        safeSetItem("lumenpax_sessions", String(currentSessions + 1));
      }
    } catch {
      // Navegación en modo incógnito estricto o almacenamiento bloqueado
    }

    // Registrar Service Worker para soporte offline y forzar verificación de versión nueva
    if ("serviceWorker" in navigator) {
      let refreshing = false;
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (!refreshing) {
          refreshing = true;
          window.location.reload();
        }
      });

      const registerAndRefreshSw = () => {
        navigator.serviceWorker
          .register("/sw.js", { updateViaCache: "none" })
          .then((reg) => {
            reg.update().catch(() => {});
            if (reg.waiting) {
              reg.waiting.postMessage({ type: "SKIP_WAITING" });
            }
            reg.addEventListener("updatefound", () => {
              const newWorker = reg.installing;
              if (!newWorker) return;
              newWorker.addEventListener("statechange", () => {
                if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
                  newWorker.postMessage({ type: "SKIP_WAITING" });
                }
              });
            });
          })
          .catch(() => {});
      };

      if (document.readyState === "complete") {
        registerAndRefreshSw();
      } else {
        window.addEventListener("load", registerAndRefreshSw);
      }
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
