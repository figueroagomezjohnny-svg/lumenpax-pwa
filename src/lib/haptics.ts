/**
 * Feedback táctil/sensorial multiplataforma.
 *  - Android / navegadores con Vibration API: navigator.vibrate().
 *  - iOS Safari (sin navigator.vibrate): micro-pulso acústico de ~12 ms (Web Audio API)
 *    con frecuencia grave y cálida, evocando una cuenta de madera. La micro-animación
 *    visual se logra con `active:scale-95 transition-transform` en el botón pulsado.
 */

let sharedAudioContext: AudioContext | null = null;

export function isIOSDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return (
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (sharedAudioContext) return sharedAudioContext;
    const Ctor: typeof AudioContext | undefined =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    sharedAudioContext = new Ctor();
    return sharedAudioContext;
  } catch {
    return null;
  }
}

function playWoodenPulse(durationMs = 12): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;
    const dur = durationMs / 1000;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + dur);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.18, now + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.005);
  } catch {
    // Audio no disponible: se ignora silenciosamente
  }
}

/**
 * Dispara el feedback táctil adecuado a la plataforma.
 * Debe invocarse dentro de un handler de gesto del usuario (click/touch).
 */
export function triggerTactileFeedback(durationMs = 25): void {
  if (typeof navigator === 'undefined') return;
  try {
    if (typeof navigator.vibrate === 'function' && !isIOSDevice()) {
      navigator.vibrate(durationMs);
      return;
    }
  } catch {
    // vibrate bloqueado
  }
  if (isIOSDevice()) {
    playWoodenPulse(12);
  }
}

