import { useEffect, useRef, useState, useCallback } from 'react';

/**
 * Hook para mantener la pantalla encendida durante la oración mediante Screen Wake Lock API.
 * Cumple con los estándares de producción v1.0:
 * - Activación automática cuando active === true
 * - Re-adquisición automática en cambios de visibilidad (iOS Safari / Android Chrome)
 * - Liberación limpia al pausar o desmontar
 * - Manejo silencioso de errores en navegadores no compatibles
 */
export function useWakeLock(enabled: boolean = false) {
  const [isLocked, setIsLocked] = useState(false);
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);
  const enabledRef = useRef(enabled);

  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  const requestLock = useCallback(async () => {
    if (typeof window === 'undefined' || !('wakeLock' in navigator)) {
      return;
    }
    try {
      if (wakeLockRef.current && !wakeLockRef.current.released) {
        return;
      }
      const sentinel = await navigator.wakeLock.request('screen');
      wakeLockRef.current = sentinel;
      setIsLocked(true);

      sentinel.onrelease = () => {
        setIsLocked(false);
        wakeLockRef.current = null;
      };
    } catch {
      // Ignorar de forma silenciosa si el dispositivo no lo permite o está en bajo consumo
      setIsLocked(false);
      wakeLockRef.current = null;
    }
  }, []);

  const releaseLock = useCallback(async () => {
    if (wakeLockRef.current) {
      try {
        await wakeLockRef.current.release();
      } catch {
        // Ignorar fallos de liberación
      }
      wakeLockRef.current = null;
      setIsLocked(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (enabled) {
      queueMicrotask(() => {
        if (!cancelled) void requestLock();
      });
    } else {
      queueMicrotask(() => {
        if (!cancelled) void releaseLock();
      });
    }

    return () => {
      cancelled = true;
      void releaseLock();
    };
  }, [enabled, requestLock, releaseLock]);

  // Re-adquisición automática al volver a primer plano si sigue activo
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && enabledRef.current) {
        void requestLock();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [requestLock]);

  return { isLocked, requestLock, releaseLock };
}

