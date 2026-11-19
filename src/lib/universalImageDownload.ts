/**
 * LumenPax · Universal Image & JSON Download Utility for iOS Safari, WebKit PWA Standalone & WebViews
 * Garantiza guardado nativo en Fotos/Archivos en iOS mediante Web Share API Level 2 (navigator.share({ files })),
 * validación estricta de Blob (image/* y > 1024 bytes), manejo silencioso de AbortError al cerrar el share sheet,
 * modal de rescate 100% localizado (16 idiomas) con DataURL base64 garantizado y botón de alto contraste WCAG 2.2 AA
 * con user-gesture fresco para abrir el Share Sheet nativo o descargar directamente.
 */

export type SupportedFallbackLocale =
  | 'es'
  | 'en'
  | 'pt'
  | 'it'
  | 'fr'
  | 'de'
  | 'pl'
  | 'hr'
  | 'tl'
  | 'id'
  | 'vi'
  | 'ko'
  | 'ml'
  | 'sw'
  | 'ht'
  | 'la';

export interface FallbackModalLocaleLabels {
  hint: string;
  actionButton: string;
  closeAria: string;
}

export const FALLBACK_MODAL_LABELS: Record<SupportedFallbackLocale, FallbackModalLocaleLabels> = {
  es: {
    hint: 'Mantén pulsada la imagen para guardarla en Fotos o pulsa el botón inferior',
    actionButton: 'Guardar / Compartir Imagen',
    closeAria: 'Cerrar',
  },
  en: {
    hint: 'Long-press the image to save to Photos or tap the button below',
    actionButton: 'Save / Share Image',
    closeAria: 'Close',
  },
  pt: {
    hint: 'Pressione e segure a imagem para salvar em Fotos ou toque no botão abaixo',
    actionButton: 'Salvar / Compartilhar Imagem',
    closeAria: 'Fechar',
  },
  it: {
    hint: "Tieni premuta l'immagine per salvarla in Foto o tocca il pulsante in basso",
    actionButton: 'Salva / Condividi Immagine',
    closeAria: 'Chiudi',
  },
  fr: {
    hint: "Maintenez l'image appuyée pour l'enregistrer dans Photos ou appuyez sur le bouton ci-dessous",
    actionButton: 'Enregistrer / Partager l’image',
    closeAria: 'Fermer',
  },
  de: {
    hint: 'Halten Sie das Bild gedrückt, um es in Fotos zu speichern, oder tippen Sie auf die Schaltfläche unten',
    actionButton: 'Bild speichern / teilen',
    closeAria: 'Schließen',
  },
  pl: {
    hint: 'Przytrzymaj obraz, aby zapisać go w Zdjęciach, lub dotknij przycisku poniżej',
    actionButton: 'Zapisz / Udostępnij obraz',
    closeAria: 'Zamknij',
  },
  hr: {
    hint: 'Dugo pritisnite sliku za spremanje u Fotografije ili dodirnite gumb ispod',
    actionButton: 'Spremi / Podijeli sliku',
    closeAria: 'Zatvori',
  },
  tl: {
    hint: 'Pindutin nang matagal ang larawan upang i-save sa Photos o i-tap ang button sa ibaba',
    actionButton: 'I-save / Ibahagi ang Larawan',
    closeAria: 'Isara',
  },
  id: {
    hint: 'Tekan lama gambar untuk menyimpan ke Foto atau ketuk tombol di bawah',
    actionButton: 'Simpan / Bagikan Gambar',
    closeAria: 'Tutup',
  },
  vi: {
    hint: 'Nhấn giữ hình ảnh để lưu vào Ảnh hoặc nhấn vào nút bên dưới',
    actionButton: 'Lưu / Chia sẻ Hình ảnh',
    closeAria: 'Đóng',
  },
  ko: {
    hint: '이미지를 길게 눌러 사진 앱에 저장하거나 아래 버튼을 누르세요',
    actionButton: '이미지 저장 / 공유',
    closeAria: '닫기',
  },
  ml: {
    hint: 'ഫോട്ടോസിൽ സേവ് ചെയ്യാൻ ചിത്രത്തിൽ അമർത്തിപ്പിടിക്കുക അല്ലെങ്കിൽ താഴെയുള്ള ബട്ടൺ അമർത്തുക',
    actionButton: 'ചിത്രം സേവ് / ഷെയർ ചെയ്യുക',
    closeAria: 'അടയ്ക്കുക',
  },
  sw: {
    hint: 'Bonyeza na ushikilie picha ili kuihifadhi kwenye Picha au gusa kitufe hapa chini',
    actionButton: 'Hifadhi / Shiriki Picha',
    closeAria: 'Funga',
  },
  ht: {
    hint: 'Peze epi kenbe imaj la pou anrejistre li nan Foto oswa peze bouton anba a',
    actionButton: 'Anrejistre / Pataje Imaj',
    closeAria: 'Fèmen',
  },
  la: {
    hint: 'Preme diu imaginem ad servandam vel pulsa globulum inferiorem',
    actionButton: 'Serva / Communica Imaginem',
    closeAria: 'Claude',
  },
};

export function resolveFallbackLocale(explicitLocale?: string): SupportedFallbackLocale {
  const candidates: string[] = [];
  if (explicitLocale) candidates.push(explicitLocale);
  if (typeof window !== 'undefined') {
    const pathSeg = window.location.pathname.split('/').filter(Boolean)[0];
    if (pathSeg) candidates.push(pathSeg);
  }
  if (typeof document !== 'undefined' && document.documentElement?.lang) {
    candidates.push(document.documentElement.lang);
  }
  if (typeof navigator !== 'undefined' && navigator.language) {
    candidates.push(navigator.language);
  }

  for (const raw of candidates) {
    const norm = raw.toLowerCase().trim().split(/[-_]/)[0] as SupportedFallbackLocale;
    if (norm in FALLBACK_MODAL_LABELS) {
      return norm;
    }
  }
  return 'es';
}

export interface UniversalImageDownloadOptions {
  blob?: Blob;
  url?: string;
  filename: string;
  title?: string;
  text?: string;
  mimeType?: string;
  preferShareOnMobile?: boolean;
  fallbackHint?: string;
  locale?: string;
  onFallbackImage?: (imageUrl: string) => void;
}

export interface UniversalDownloadResult {
  ok: boolean;
  method: 'share' | 'aborted' | 'download' | 'visual-fallback' | 'error';
}

export interface VisualFallbackModalExtraOptions {
  blob?: Blob;
  file?: File;
  filename?: string;
  text?: string;
  locale?: string;
  blobUrl?: string;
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

export function isValidImageBlob(blob: unknown): blob is Blob {
  if (!(blob instanceof Blob)) return false;
  return Boolean(blob.type && blob.type.startsWith('image/') && blob.size > 2048);
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string' && reader.result.startsWith('data:image/')) {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to convert image blob to DataURL'));
      }
    };
    reader.onerror = () => reject(reader.error || new Error('FileReader error'));
    reader.readAsDataURL(blob);
  });
}

function triggerAnchorDownload(href: string, filename: string): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const link = document.createElement('a');
    link.href = href;
    link.download = filename;
    link.rel = 'noopener noreferrer';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch {
    return false;
  }
}

/**
 * Muestra un modal de rescate con vista previa <img src="data:image/png;base64,..."> garantizada al 100%,
 * encaje completo en pantalla sin desborde (`max-height: 54dvh; max-width: 82vw; object-fit: contain`)
 * y botón inferior dorado de alto contraste WCAG 2.2 AA (#D4AF37 / #121214) con icono SVG vectorial
 * que ejecuta `navigator.share({ files: [file], title })` con user-gesture fresco o descarga directa.
 */
export function showVisualImageFallbackModal(
  imageSrc: string,
  title: string = 'LumenPax',
  hintText?: string,
  extraOptions?: VisualFallbackModalExtraOptions
): void {
  if (typeof document === 'undefined') return;
  if (!imageSrc || (!imageSrc.startsWith('data:image/') && !imageSrc.startsWith('blob:'))) {
    return;
  }

  const locale = resolveFallbackLocale(extraOptions?.locale);
  const labels = FALLBACK_MODAL_LABELS[locale] || FALLBACK_MODAL_LABELS.es;
  const resolvedHint = hintText && hintText.trim().length > 0 ? hintText : labels.hint;
  const filename = extraOptions?.filename || 'lumenpax-image.png';

  const existing = document.getElementById('lumenpax-visual-image-fallback');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'lumenpax-visual-image-fallback';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', title);
  overlay.style.cssText =
    'position:fixed;inset:0;z-index:99999;background:rgba(10,10,12,0.94);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:max(16px,env(safe-area-inset-top)) 16px max(1.25rem,env(safe-area-inset-bottom)) 16px;box-sizing:border-box;overflow:hidden;';

  const topBar = document.createElement('div');
  topBar.style.cssText =
    'width:100%;max-width:440px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-shrink:0;';

  const hint = document.createElement('p');
  hint.textContent = resolvedHint;
  hint.style.cssText =
    'color:#E5C158;font-family:serif;font-size:14px;text-align:left;margin:0;line-height:1.35;flex:1;';

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.textContent = '✕';
  closeBtn.setAttribute('aria-label', labels.closeAria);
  closeBtn.style.cssText =
    'flex-shrink:0;width:40px;height:40px;border-radius:9999px;border:1px solid rgba(212,175,55,0.45);background:rgba(24,24,27,0.95);color:#F4F4F5;font-size:17px;font-weight:bold;cursor:pointer;display:flex;align-items:center;justify-content:center;';

  const cleanup = () => {
    overlay.remove();
    const urlsToRevoke = new Set<string>();
    if (imageSrc.startsWith('blob:')) urlsToRevoke.add(imageSrc);
    if (extraOptions?.blobUrl && extraOptions.blobUrl.startsWith('blob:')) {
      urlsToRevoke.add(extraOptions.blobUrl);
    }
    if (urlsToRevoke.size > 0) {
      setTimeout(() => {
        urlsToRevoke.forEach((u) => {
          try {
            URL.revokeObjectURL(u);
          } catch {}
        });
      }, 1500);
    }
  };

  closeBtn.onclick = cleanup;
  overlay.onclick = (e) => {
    if (e.target === overlay) cleanup();
  };

  topBar.appendChild(hint);
  topBar.appendChild(closeBtn);

  const previewWrap = document.createElement('div');
  previewWrap.style.cssText =
    'flex:1;width:100%;display:flex;align-items:center;justify-content:center;min-height:0;padding:8px 0;box-sizing:border-box;';

  const img = document.createElement('img');
  img.src = imageSrc;
  img.alt = title;
  img.style.cssText =
    'max-height:54dvh;width:auto;max-width:82vw;object-fit:contain;margin:0 auto;border-radius:12px;border:1px solid rgba(212,175,55,0.4);display:block;box-shadow:0 20px 50px rgba(0,0,0,0.65);-webkit-touch-callout:default;user-select:auto;';

  previewWrap.appendChild(img);

  const bottomBar = document.createElement('div');
  bottomBar.style.cssText =
    'width:100%;max-width:440px;display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0;padding-top:4px;padding-bottom:max(1.25rem,env(safe-area-inset-bottom));';

  const actionBtn = document.createElement('button');
  actionBtn.type = 'button';
  actionBtn.style.cssText =
    'background:#D4AF37;color:#121214;font-weight:700;font-size:14px;line-height:1.2;padding:13px 22px;border-radius:12px;border:none;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:10px;width:100%;max-width:340px;box-shadow:0 6px 20px rgba(0,0,0,0.45);letter-spacing:0.02em;';

  const svgNS = 'http://www.w3.org/2000/svg';
  const svgIcon = document.createElementNS(svgNS, 'svg');
  svgIcon.setAttribute('width', '18');
  svgIcon.setAttribute('height', '18');
  svgIcon.setAttribute('viewBox', '0 0 24 24');
  svgIcon.setAttribute('fill', 'none');
  svgIcon.setAttribute('stroke', '#121214');
  svgIcon.setAttribute('stroke-width', '2.25');
  svgIcon.setAttribute('stroke-linecap', 'round');
  svgIcon.setAttribute('stroke-linejoin', 'round');
  svgIcon.setAttribute('aria-hidden', 'true');
  svgIcon.style.cssText = 'flex-shrink:0;';

  const path1 = document.createElementNS(svgNS, 'path');
  path1.setAttribute('d', 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4');
  const polyline = document.createElementNS(svgNS, 'polyline');
  polyline.setAttribute('points', '7 10 12 15 17 10');
  const line = document.createElementNS(svgNS, 'line');
  line.setAttribute('x1', '12');
  line.setAttribute('y1', '15');
  line.setAttribute('x2', '12');
  line.setAttribute('y2', '3');

  svgIcon.appendChild(path1);
  svgIcon.appendChild(polyline);
  svgIcon.appendChild(line);

  const btnLabel = document.createElement('span');
  btnLabel.textContent = labels.actionButton;
  btnLabel.style.cssText = 'color:#121214;font-weight:700;';

  actionBtn.appendChild(svgIcon);
  actionBtn.appendChild(btnLabel);

  actionBtn.onclick = async () => {
    try {
      let shareFile = extraOptions?.file;
      if (!shareFile && extraOptions?.blob && isValidImageBlob(extraOptions.blob)) {
        shareFile = new File([extraOptions.blob], filename, {
          type: extraOptions.blob.type || 'image/png',
          lastModified: Date.now(),
        });
      }

      if (
        shareFile &&
        !isInAppWebView() &&
        typeof navigator !== 'undefined' &&
        typeof navigator.share === 'function' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [shareFile] })
      ) {
        await navigator.share({
          files: [shareFile],
          title,
          ...(extraOptions?.text ? { text: extraOptions.text } : {}),
        });
        return;
      }
    } catch (err) {
      if (isAbortError(err)) {
        return;
      }
    }

    // Fallback directo con <a download href={dataUrl}>
    triggerAnchorDownload(imageSrc, filename);
  };

  bottomBar.appendChild(actionBtn);

  overlay.appendChild(topBar);
  overlay.appendChild(previewWrap);
  overlay.appendChild(bottomBar);
  document.body.appendChild(overlay);
}

/**
 * Descarga o comparte una imagen (9:16, 2:3, Lockscreen HD, QR) de forma universal:
 * 1. Valida estrictamente que `res.ok === true`, `blob.type.startsWith('image/')` y `blob.size > 1024`.
 *    Si el blob no es válido, retorna `{ ok: false, method: 'error' }` sin abrir nunca un modal roto.
 * 2. En iOS Safari / PWA Standalone / Android intenta `navigator.share({ files: [file] })`.
 * 3. Si `navigator.share` falla por expiración de user-gesture (`NotAllowedError`) tras un `await fetch(url)`
 *    o no está disponible en móvil, intenta descarga directa `<a download>` si el navegador lo soporta
 *    y abre el Modal de Rescate con `data:image/png;base64,...` (`FileReader.readAsDataURL`) + botón dorado
 *    con nuevo user-gesture de primer nivel.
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
  locale,
  onFallbackImage,
}: UniversalImageDownloadOptions): Promise<UniversalDownloadResult> {
  if (typeof window === 'undefined') {
    return { ok: false, method: 'error' };
  }

  const ios = isIOSWebKit();
  const standalone = isStandalonePWA();
  const webview = isInAppWebView();
  const isAndroid = typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent || '');
  const isTouchMobile =
    typeof navigator !== 'undefined' &&
    (/Mobi|Mobile|webOS|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || '') ||
      (typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 1)));
  const isMobile = ios || standalone || isAndroid || webview || isTouchMobile;

  // ══════════════════════════════════════════════════════════════════════════
  // ENTORNO 1: ESCRITORIO / LAPTOP (macOS Safari/Chrome, Windows, Linux)
  // CERO menús de navigator.share molestos: Descarga directa a Descargas
  // ══════════════════════════════════════════════════════════════════════════
  if (!isMobile) {
    try {
      let blob = inputBlob;
      if (!blob && url) {
        try {
          const response = await fetch(url, { credentials: 'same-origin' });
          if (response.ok) {
            blob = await response.blob();
          }
        } catch {
          // Si el fetch directo falla o se bloquea, caer al enlace directo
        }
      }

      if (blob && isValidImageBlob(blob)) {
        const objectUrl = URL.createObjectURL(blob);
        triggerAnchorDownload(objectUrl, filename);
        setTimeout(() => {
          try {
            URL.revokeObjectURL(objectUrl);
          } catch {}
        }, 40000);
        return { ok: true, method: 'download' };
      }

      // Fallback directo a la URL de descarga del servidor con ?download=1
      if (url) {
        const downloadUrl = url.includes('download=')
          ? url
          : url + (url.includes('?') ? '&' : '?') + 'download=1';
        triggerAnchorDownload(downloadUrl, filename);
        return { ok: true, method: 'download' };
      }

      return { ok: false, method: 'error' };
    } catch (desktopErr) {
      if (isAbortError(desktopErr)) {
        return { ok: true, method: 'aborted' };
      }
      if (url) {
        triggerAnchorDownload(url, filename);
        return { ok: true, method: 'download' };
      }
      return { ok: false, method: 'error' };
    }
  }

  // ══════════════════════════════════════════════════════════════════════════
  // ENTORNOS 2, 3 Y 4: MÓVIL (iOS SAFARI/PWA, ANDROID Y WEBVIEWS)
  // ══════════════════════════════════════════════════════════════════════════
  try {
    let blob = inputBlob;
    if (!blob && url) {
      const response = await fetch(url, { credentials: 'same-origin' });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      blob = await response.blob();
    }

    // Validación estricta del Blob: debe ser image/* y superar 2048 bytes
    if (!isValidImageBlob(blob)) {
      return { ok: false, method: 'error' };
    }

    const effectiveMime = blob.type || mimeType || 'image/png';
    const file = new File([blob], filename, {
      type: effectiveMime,
      lastModified: Date.now(),
    });

    // 1. Intentar Web Share API Level 2 en móvil cuando el user-gesture sigue activo
    const shouldTryFileShare =
      (ios || standalone || (preferShareOnMobile && isAndroid)) &&
      !webview &&
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function';

    let shareFailedWithGestureOrSupport = false;

    if (shouldTryFileShare) {
      try {
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title,
            ...(text ? { text } : {}),
          });
          return { ok: true, method: 'share' };
        } else {
          shareFailedWithGestureOrSupport = true;
        }
      } catch (shareErr) {
        if (isAbortError(shareErr)) {
          return { ok: true, method: 'aborted' };
        }
        // NotAllowedError (expiración de user-gesture tras await fetch) u otro fallo de share
        shareFailedWithGestureOrSupport = true;
      }
    }

    // 2. En navegadores móviles estándar (Android Chrome, iOS Safari no-WebView), si navigator.share no se ejecutó
    //    o falló por expiración de user-gesture, intentar descarga directa con <a download={filename} href={blobUrl}>
    const blobUrl = URL.createObjectURL(blob);

    if (!webview && (!ios || !standalone)) {
      triggerAnchorDownload(blobUrl, filename);
    }

    // 3. Si estamos en WebView, iOS/Standalone o móvil donde navigator.share falló tras await fetch,
    //    convertir a DataURL base64 garantizado y mostrar el Modal de Rescate con botón de user-gesture fresco
    if (webview || ios || standalone || (isMobile && shareFailedWithGestureOrSupport)) {
      const dataUrl = await blobToDataUrl(blob);
      if (onFallbackImage) {
        onFallbackImage(dataUrl);
        setTimeout(() => {
          try {
            URL.revokeObjectURL(blobUrl);
          } catch {}
        }, 40000);
      } else {
        showVisualImageFallbackModal(dataUrl, title, fallbackHint, {
          blob,
          file,
          filename,
          text,
          locale,
          blobUrl,
        });
      }
      return { ok: true, method: 'visual-fallback' };
    }

    // 4. Android estándar donde la descarga directa <a download> ya se disparó limpiamente
    setTimeout(() => {
      try {
        URL.revokeObjectURL(blobUrl);
      } catch {}
    }, 40000);

    return { ok: true, method: 'download' };
  } catch (err) {
    if (isAbortError(err)) {
      return { ok: true, method: 'aborted' };
    }
    // Nunca abrir el modal de rescate con una imagen rota, blob vacío o JSON de error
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
