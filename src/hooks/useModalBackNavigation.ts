"use client";

import { useEffect, useRef, useCallback } from "react";

declare global {
  interface Window {
    __lumenpax_navigating?: boolean;
  }
}

/**
 * Marca globalmente que la aplicación está realizando una navegación deliberada
 * a otra ruta (ej. iniciar el Santo Rosario en /rezo), desactivando llamadas espurias
 * a `window.history.back()` que abortarían la transición del enrutador de Next.js.
 */
export function setNavigatingState(navigating: boolean = true) {
  if (typeof window !== "undefined") {
    window.__lumenpax_navigating = navigating;
    if (navigating) {
      setTimeout(() => {
        if (typeof window !== "undefined") {
          window.__lumenpax_navigating = false;
        }
      }, 1500);
    }
  }
}

/**
 * Hook para blindar el gesto "Atrás" (swipe back o botón hardware) en modales y sub-vistas PWA.
 * Sincroniza la apertura de la sub-vista con el History Stack (`pushState` + `popstate`).
 *
 * - Si el usuario hace swipe back o pulsa el botón físico Atrás, se cierra la sub-vista
 *   sin abandonar la página actual ni saltar a otra pestaña del historial.
 * - Si el usuario navega a otra página o pulsa un enlace, NO ejecuta history.back()
 *   evitando que el navegador retroceda a un módulo anterior no deseado.
 * - Soporta modales anidados: no cierra un modal padre cuando un submodal hijo es desapilado.
 */
export function useModalBackNavigation(
  isOpen: boolean,
  onClose: () => void,
  modalId: string
) {
  const isPushedRef = useRef(false);
  const initialPathRef = useRef<string>("");
  const onCloseRef = useRef(onClose);

  // Mantener la referencia a onClose siempre fresca sin disparar el desmontaje del effect
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    initialPathRef.current = window.location.pathname;

    if (isOpen) {
      if (!isPushedRef.current) {
        window.history.pushState({ modalId, timestamp: Date.now() }, "");
        isPushedRef.current = true;
      }

      // Interceptar popstate (gesto atrás o botón atrás físico)
      const handlePopState = (e: PopStateEvent) => {
        if (isPushedRef.current) {
          // Si el estado al que se navega todavía corresponde a este modal, no lo cerramos
          // (ej. desapilamiento de un sub-modal secundario que vuelve a este modal)
          if (e.state?.modalId === modalId) {
            return;
          }
          isPushedRef.current = false;
          onCloseRef.current();
        }
      };

      window.addEventListener("popstate", handlePopState);

      return () => {
        window.removeEventListener("popstate", handlePopState);
        // Solo retrocedemos en el historial si seguimos en la misma ruta, no estamos navegando
        // a otra página y el estado superior es exactamente nuestro modalId
        if (isPushedRef.current) {
          isPushedRef.current = false;
          if (
            typeof window !== "undefined" &&
            !window.__lumenpax_navigating &&
            window.location.pathname === initialPathRef.current &&
            window.history.state?.modalId === modalId
          ) {
            try {
              window.history.back();
            } catch {}
          }
        }
      };
    } else {
      isPushedRef.current = false;
    }
  }, [isOpen, modalId]);

  // Manejador seguro para los botones visuales "< Volver" o "Cerrar"
  const handleClose = useCallback(() => {
    if (isPushedRef.current) {
      isPushedRef.current = false;
      if (
        typeof window !== "undefined" &&
        !window.__lumenpax_navigating &&
        window.location.pathname === initialPathRef.current &&
        window.history.state?.modalId === modalId
      ) {
        try {
          window.history.back();
        } catch {}
      }
    }
    onCloseRef.current();
  }, [modalId]);

  return { handleClose };
}


