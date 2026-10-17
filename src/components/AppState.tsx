"use client"
import { useEffect } from 'react'

export default function AppState() {
  useEffect(() => {
    // Generate unique user_token the first time the app is opened
    try {
      if (typeof window !== 'undefined' && !localStorage.getItem('user_token')) {
        const token = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15);
        localStorage.setItem('user_token', token);
      }

      // Contador de sesiones de usuario en localStorage (lumenpax_sessions)
      if (typeof window !== 'undefined') {
        const sessionCounted = sessionStorage.getItem('lumenpax_session_counted');
        if (!sessionCounted) {
          sessionStorage.setItem('lumenpax_session_counted', 'true');
          const currentSessions = parseInt(localStorage.getItem('lumenpax_sessions') || '0', 10);
          localStorage.setItem('lumenpax_sessions', String(currentSessions + 1));
        }
      }
    } catch {
      // Navegación en modo incógnito estricto
    }

    // Registrar Service Worker para soporte offline
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker
          .register('/sw.js')
          .catch(() => {});
      });
    }

    // Capturar evento de instalación nativo antes de que se pierda
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      window.__lumenpax_deferred_prompt = e as BeforeInstallPromptEvent;
      window.dispatchEvent(new CustomEvent('lumenpax_beforeinstallprompt_ready'));
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, [])
  return null
}
