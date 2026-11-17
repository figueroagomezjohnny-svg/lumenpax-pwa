"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { getCurrentScrollY } from "@/lib/scrollLock";

const SCROLL_STORAGE_PREFIX = "lumenpax_scroll_pos:";
const ROUTE_NAV_STORAGE_PREFIX = "lumenpax_route_nav_scroll:";

interface UseScrollPreservationOptions {
  /** Estado booleano actual del overlay/modal/lector para captura y restauración automática. */
  isOverlayOpen?: boolean;
  /** Clave de ruta explícita (por defecto usa `usePathname()`). */
  routeKey?: string;
}

interface StoredRouteNavPayload {
  scrollY: number;
  pendingRestore: boolean;
  timestamp: number;
  extra?: Record<string, unknown>;
}

function readSessionScroll(storageKey: string): number | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  } catch {
    return null;
  }
}

function writeSessionScroll(storageKey: string, y: number): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(storageKey, String(Math.max(0, Math.round(y))));
  } catch {
    // Modo incógnito estricto o almacenamiento bloqueado
  }
}

function clearSessionScroll(storageKey: string): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(storageKey);
  } catch {
    // Ignorar
  }
}

/**
 * Restaura `window.scrollY` exactamente en doble `requestAnimationFrame`
 * usando `behavior: 'instant'` para anular el `scroll-behavior: smooth` global y
 * cualquier reconciliación tardía de Next.js / `popstate`.
 */
export function scheduleInstantScrollRestore(targetY: number): () => void {
  if (typeof window === "undefined") return () => {};
  const safeY = Math.max(0, Math.round(targetY));
  let cancelled = false;
  let raf1 = 0;
  let raf2 = 0;

  const applyScroll = () => {
    if (cancelled || typeof window === "undefined" || typeof document === "undefined") return;
    if (document.body.style.position === "fixed") return;
    window.scrollTo({
      top: safeY,
      behavior: "instant" as ScrollBehavior,
    });
  };

  applyScroll();
  raf1 = window.requestAnimationFrame(() => {
    raf2 = window.requestAnimationFrame(() => {
      applyScroll();
    });
  });

  return () => {
    cancelled = true;
    if (raf1) window.cancelAnimationFrame(raf1);
    if (raf2) window.cancelAnimationFrame(raf2);
  };
}

/**
 * Hook central de preservación de scroll para LumenPax PWA.
 *
 * - Captura `window.scrollY` en `useRef` + `sessionStorage` por ruta antes de abrir overlays/lectores o cambiar pestañas.
 * - Restaura inmediatamente en doble `requestAnimationFrame` al cerrar por UI (`X` / `< Volver`) o por `popstate` / gesto "Atrás".
 * - Permite guardar y restaurar posición y estado de lista al navegar a sub-rutas (ej. ficha de Santo) y volver.
 */
export function useScrollPreservation(options: UseScrollPreservationOptions = {}) {
  const pathname = usePathname();
  const resolvedRouteKey =
    options.routeKey ||
    pathname ||
    (typeof window !== "undefined" ? window.location.pathname : "/");
  const storageKey = `${SCROLL_STORAGE_PREFIX}${resolvedRouteKey}`;
  const navStorageKey = `${ROUTE_NAV_STORAGE_PREFIX}${resolvedRouteKey}`;

  const savedScrollRef = useRef<number | null>(null);
  const wasOverlayOpenRef = useRef<boolean>(Boolean(options.isOverlayOpen));
  const cancelPendingRestoreRef = useRef<(() => void) | null>(null);
  const pendingTransitionRestoreRef = useRef<number | null>(null);

  const captureScroll = useCallback(
    (explicitY?: number): number => {
      const y = explicitY !== undefined ? Math.max(0, explicitY) : getCurrentScrollY();
      savedScrollRef.current = y;
      writeSessionScroll(storageKey, y);
      return y;
    },
    [storageKey]
  );

  const restoreScroll = useCallback(
    (explicitY?: number) => {
      const targetY =
        explicitY !== undefined
          ? explicitY
          : savedScrollRef.current !== null
          ? savedScrollRef.current
          : readSessionScroll(storageKey);

      if (targetY === null || targetY === undefined || !Number.isFinite(targetY)) {
        return;
      }

      savedScrollRef.current = null;
      clearSessionScroll(storageKey);

      if (cancelPendingRestoreRef.current) {
        cancelPendingRestoreRef.current();
      }
      cancelPendingRestoreRef.current = scheduleInstantScrollRestore(targetY);
    },
    [storageKey]
  );

  /**
   * Captura el scroll actual antes de ejecutar una transición interna (ej. cambio de pestaña `?tab=` o `?turno=`)
   * y lo restaura en doble `requestAnimationFrame` para evitar saltos por re-render o `#hash`.
   */
  const preserveScrollAcrossTransition = useCallback(
    (transitionFn?: () => void) => {
      const y = getCurrentScrollY();
      pendingTransitionRestoreRef.current = y;

      if (transitionFn) {
        transitionFn();
      }

      if (cancelPendingRestoreRef.current) {
        cancelPendingRestoreRef.current();
      }
      cancelPendingRestoreRef.current = scheduleInstantScrollRestore(y);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          pendingTransitionRestoreRef.current = null;
        });
      });
    },
    []
  );

  /**
   * Guarda el scroll actual (y metadatos opcionales como `visibleCount`) antes de navegar
   * a una sub-ruta (ej. `/santoral/[id]`) para restaurarlo al volver atrás.
   */
  const saveRouteScroll = useCallback(
    (extra?: Record<string, unknown>) => {
      if (typeof window === "undefined") return;
      const payload: StoredRouteNavPayload = {
        scrollY: getCurrentScrollY(),
        pendingRestore: true,
        timestamp: Date.now(),
        extra,
      };
      try {
        window.sessionStorage.setItem(navStorageKey, JSON.stringify(payload));
      } catch {
        // Ignorar
      }
    },
    [navStorageKey]
  );

  /**
   * Consume y limpia el estado guardado al volver desde una sub-ruta.
   * Expira automáticamente tras 30 minutos para evitar restauraciones obsoletas.
   */
  const consumeRouteScroll = useCallback(<T extends Record<string, unknown> = Record<string, unknown>>():
    | ({ scrollY: number; extra?: T } | null) => {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.sessionStorage.getItem(navStorageKey);
      if (!raw) return null;
      window.sessionStorage.removeItem(navStorageKey);
      const parsed = JSON.parse(raw) as StoredRouteNavPayload;
      if (!parsed || !parsed.pendingRestore || typeof parsed.scrollY !== "number") {
        return null;
      }
      if (Date.now() - (parsed.timestamp || 0) > 30 * 60 * 1000) {
        return null;
      }
      return {
        scrollY: parsed.scrollY,
        extra: parsed.extra as T | undefined,
      };
    } catch {
      return null;
    }
  }, [navStorageKey]);

  // Seguimiento automático de apertura/cierre de overlays
  useEffect(() => {
    if (options.isOverlayOpen === undefined) return;
    const isNowOpen = Boolean(options.isOverlayOpen);
    const wasOpen = wasOverlayOpenRef.current;

    if (!wasOpen && isNowOpen) {
      if (savedScrollRef.current === null) {
        captureScroll();
      }
    } else if (wasOpen && !isNowOpen) {
      restoreScroll();
    }

    wasOverlayOpenRef.current = isNowOpen;
  }, [options.isOverlayOpen, captureScroll, restoreScroll]);

  // Refuerzo ante `popstate` (botón físico o gesto Atrás del navegador)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handlePopState = () => {
      if (savedScrollRef.current !== null) {
        const y = savedScrollRef.current;
        if (cancelPendingRestoreRef.current) {
          cancelPendingRestoreRef.current();
        }
        cancelPendingRestoreRef.current = scheduleInstantScrollRestore(y);
        return;
      }
      const stored = readSessionScroll(storageKey);
      if (stored !== null) {
        if (cancelPendingRestoreRef.current) {
          cancelPendingRestoreRef.current();
        }
        cancelPendingRestoreRef.current = scheduleInstantScrollRestore(stored);
        return;
      }
      // Si no hay overlay abierto (ej. cambio de pestaña ?tab= o ?turno=), mantener posición actual sin saltos
      const currentY = pendingTransitionRestoreRef.current ?? getCurrentScrollY();
      if (currentY > 0) {
        if (cancelPendingRestoreRef.current) {
          cancelPendingRestoreRef.current();
        }
        cancelPendingRestoreRef.current = scheduleInstantScrollRestore(currentY);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [storageKey]);

  useEffect(() => {
    return () => {
      if (cancelPendingRestoreRef.current) {
        cancelPendingRestoreRef.current();
      }
    };
  }, []);

  return {
    captureScroll,
    restoreScroll,
    preserveScrollAcrossTransition,
    saveRouteScroll,
    consumeRouteScroll,
    savedScrollRef,
  };
}
