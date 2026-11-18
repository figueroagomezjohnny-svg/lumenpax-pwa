/**
 * LumenPax · Universal Image & JSON Download Utility for iOS Safari, WebKit PWA Standalone & WebViews
 * Garantiza guardado nativo en Fotos/Archivos en iOS mediante Web Share API Level 2 (navigator.share({ files })),
 * manejo silencioso de AbortError al cerrar el share sheet, fallback visual <img> para WebViews
 * (WhatsApp / Instagram) y revocación diferida de ObjectURL para evitar descargas truncadas en WebKit.
 */

export interface UniversalImageDownloadOptions {
  blob?: Blob;
  url?: string;
  filename: string;
  title?: string;
  text?: string;
  mimeType?: string;
  preferShareOnMobile?: boolean;
  fallbackHint?: string;
  onFallbackImage?: (imageUrl: string) => void;
}

export interface UniversalDownloadResult {
  ok: boolean;
  method: 'share' | 'aborted' | 'download' | 'visual-fallback' | 'error';
}

export function isIOSWebKit(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isIOSDevice = /iPad|iPhone|iPod/i.test(ua);
  const isIPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  return isIOSDevice || isIPadOS;
}

export function isStandalonePWA(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  const navStandalone = (navigator as Navigator & { standalone?: boolean }).standalone === true;
  const displayStandalone =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(display-mode: standalone)').matches;
  return navStandalone || displayStandalone;
}

export function isInAppWebView(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return /FBAN|FBAV|Instagram|WhatsApp|Line\/|TikTok|BytedanceWebview|musical_ly|Twitter|wv\)/i.test(ua);
}

export function isAbortError(err: unknown): boolean {
  if (!err) return false;
  if (err instanceof DOMException && err.name === 'AbortError') return true;
  const name = (err as { name?: string })?.name || '';
  const msg = (err as { message?: string })?.message || '';
  return name === 'AbortError' || /abort|cancel/i.test(msg);
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error('Failed to convert blob to DataURL'));
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

/**
 * Muestra un modal ligero con un elemento <img> real para que en WebViews (WhatsApp/Instagram)
 * o versiones antiguas de iOS el usuario pueda mantener pulsada la imagen y elegir "Guardar en Fotos".
 */
export function showVisualImageFallbackModal(
  imageSrc: string,
  title: string = 'LumenPax',
  hintText: string = 'Mantén pulsada la imagen para guardarla en Fotos / Long-press the image to save to Photos'
): void {
  if (typeof document === 'undefined') return;

  const existing = document.getElementById('lumenpax-visual-image-fallback');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'lumenpax-visual-image-fallback';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', title);
  overlay.style.cssText =
    'position:fixed;inset:0;z-index:99999;background:rgba(10,10,12,0.92);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;';

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.textContent = '✕';
  closeBtn.setAttribute('aria-label', 'Cerrar');
  closeBtn.style.cssText =
    'position:absolute;top:max(16px,env(safe-area-inset-top));right:16px;width:42px;height:42px;border-radius:9999px;border:1px solid rgba(212,175,55,0.45);background:rgba(24,24,27,0.9);color:#F4F4F5;font-size:18px;font-weight:bold;cursor:pointer;display:flex;align-items:center;justify-content:center;';

  const cleanup = () => {
    overlay.remove();
    if (imageSrc.startsWith('blob:')) {
      setTimeout(() => {
        try {
          URL.revokeObjectURL(imageSrc);
        } catch {}
      }, 1000);
    }
  };

  closeBtn.onclick = cleanup;
  overlay.onclick = (e) => {
    if (e.target === overlay) cleanup();
  };

  const hint = document.createElement('p');
  hint.textContent = hintText;
  hint.style.cssText =
    'color:#E5C158;font-family:serif;font-size:14px;text-align:center;margin:0 0 12px 0;max-width:340px;line-height:1.45;';

  const img = document.createElement('img');
  img.src = imageSrc;
  img.alt = title;
  img.style.cssText =
    'max-width:min(88vw,420px);max-height:74dvh;width:auto;height:auto;border-radius:16px;border:1px solid rgba(212,175,55,0.4);box-shadow:0 20px 50px rgba(0,0,0,0.6);object-fit:contain;-webkit-touch-callout:default;user-select:auto;';

  overlay.appendChild(closeBtn);
  overlay.appendChild(hint);
  overlay.appendChild(img);
  document.body.appendChild(overlay);
}

/**
 * Descarga o comparte una imagen (9:16, 2:3, Lockscreen HD, QR) de forma universal:
 * 1. En iOS Safari / PWA Standalone usa navigator.share({ files: [file] }) si navigator.canShare lo soporta.
 * 2. Si el usuario cancela el share sheet (AbortError), termina limpiamente sin error ni redirección.
 * 3. En WebViews internos (WhatsApp/Instagram) o fallo en iOS Standalone muestra fallback visual <img>.
 * 4. En escritorio / Android estándar descarga con <a download> y revocación diferida de ObjectURL.
 */
export async function universalImageDownload({
  blob: inputBlob,
  url,
  filename,
  title = 'LumenPax',
  text,
  mimeType = 'image/png',
  preferShareOnMobile = true,
  fallbackHint,
  onFallbackImage,
}: UniversalImageDownloadOptions): Promise<UniversalDownloadResult> {
  if (typeof window === 'undefined') {
    return { ok: false, method: 'error' };
  }

  const ios = isIOSWebKit();
  const standalone = isStandalonePWA();
  const webview = isInAppWebView();

  try {
    let blob = inputBlob;
    if (!blob && url) {
      const response = await fetch(url, { credentials: 'same-origin' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      blob = await response.blob();
    }

    if (!blob) {
      return { ok: false, method: 'error' };
    }

    const effectiveMime = blob.type || mimeType || 'image/png';
    const file = new File([blob], filename, {
      type: effectiveMime,
      lastModified: Date.now(),
    });

    // 1. iOS Safari / PWA Standalone (o móvil con soporte de compartición de archivos)
    const shouldTryFileShare =
      (ios || standalone || (preferShareOnMobile && /Android/i.test(navigator.userAgent || ''))) &&
      !webview &&
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function';

    if (shouldTryFileShare) {
      try {
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title,
            ...(text ? { text } : {}),
          });
          return { ok: true, method: 'share' };
        }
      } catch (shareErr) {
        if (isAbortError(shareErr)) {
          return { ok: true, method: 'aborted' };
        }
        // Si falló por otro motivo en iOS/Standalone, continuar al fallback visual
      }
    }

    // 2. Fallback visual <img> para WebViews (WhatsApp/Instagram) o PWA Standalone en iOS sin Web Share
    if (webview || (ios && standalone)) {
      const dataUrl = await blobToDataUrl(blob).catch(() => URL.createObjectURL(blob!));
      if (onFallbackImage) {
        onFallbackImage(dataUrl);
      } else {
        showVisualImageFallbackModal(dataUrl, title, fallbackHint);
      }
      return { ok: true, method: 'visual-fallback' };
    }

    // 3. Descarga limpia mediante ObjectURL con revocación diferida (evita corte prematuro en Safari)
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = filename;
    link.rel = 'noopener noreferrer';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      try {
        URL.revokeObjectURL(objectUrl);
      } catch {}
    }, 40000);

    return { ok: true, method: 'download' };
  } catch (err) {
    if (isAbortError(err)) {
      return { ok: true, method: 'aborted' };
    }
    if (url) {
      if (onFallbackImage) {
        onFallbackImage(url);
      } else {
        showVisualImageFallbackModal(url, title, fallbackHint);
      }
      return { ok: true, method: 'visual-fallback' };
    }
    return { ok: false, method: 'error' };
  }
}

/**
 * Exportación segura de respaldo JSON del Altar / Llave en iOS Safari, PWA Standalone y Escritorio.
 * Evita que <a download="...json" href="blob:..."> abra el blob en la misma pestaña de la PWA en iOS.
 */
export async function universalJsonBackupDownload({
  data,
  filename = `lumenpax-altar-backup-${new Date().toISOString().slice(0, 10)}.json`,
  title = 'LumenPax — Respaldo del Altar',
}: {
  data: unknown;
  filename?: string;
  title?: string;
}): Promise<UniversalDownloadResult> {
  if (typeof window === 'undefined') {
    return { ok: false, method: 'error' };
  }

  const jsonContent = typeof data === 'string' ? data : JSON.stringify(data, null, 2);
  const ios = isIOSWebKit();
  const standalone = isStandalonePWA();

  // En iOS Safari / PWA Standalone priorizar navigator.share({ files }) para guardar en "Archivos" o enviar por AirDrop/Notas sin colgar la pestaña de la PWA
  if ((ios || standalone) && typeof navigator.share === 'function' && typeof navigator.canShare === 'function') {
    try {
      const jsonFile = new File([jsonContent], filename, {
        type: 'application/json',
        lastModified: Date.now(),
      });
      const shareableFile = navigator.canShare({ files: [jsonFile] })
        ? jsonFile
        : new File([jsonContent], filename, {
            type: 'text/plain;charset=utf-8',
            lastModified: Date.now(),
          });

      if (navigator.canShare({ files: [shareableFile] })) {
        await navigator.share({
          files: [shareableFile],
          title,
        });
        return { ok: true, method: 'share' };
      }
    } catch (err) {
      if (isAbortError(err)) {
        return { ok: true, method: 'aborted' };
      }
    }
  }

  try {
    const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8' });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.setAttribute('download', filename);
    link.rel = 'noopener noreferrer';
    if (ios && !standalone) {
      link.target = '_blank';
    }
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      try {
        URL.revokeObjectURL(objectUrl);
      } catch {}
    }, 40000);

    return { ok: true, method: 'download' };
  } catch {
    return { ok: false, method: 'error' };
  }
}
