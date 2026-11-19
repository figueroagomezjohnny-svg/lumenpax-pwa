import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import sharp from 'sharp';
import { resolveSacredImage } from './saints';

export { resolveSacredImage };

/**
 * Resolver de servidor para endpoints /api/og/** que convierte cualquier imagen
 * (local en disco o remota en Supabase Storage / WebP / JPEG / PNG) a un DataURL base64 válido para Satori (@vercel/og).
 */
export async function resolveSacredImageDataUrl(
  saint: { image_url?: string | null; category?: string | null; title?: string; canonical_name?: string } | null | undefined
): Promise<string | null> {
  const resolvedUrl = resolveSacredImage(saint);

  // 1. Si ya es DataURL, retornar directamente
  if (resolvedUrl.startsWith('data:image/')) {
    return resolvedUrl;
  }

  // 2. Si es una ruta local de /public (/images/...)
  if (resolvedUrl.startsWith('/images/')) {
    try {
      const cleanPath = resolvedUrl.replace(/^\/+/, '');
      const fullPath = join(process.cwd(), 'public', cleanPath);
      if (existsSync(fullPath)) {
        const buf = await readFile(fullPath);
        if (buf && buf.length > 100) {
          const ext = extname(cleanPath).toLowerCase();
          const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
          return `data:${mime};base64,${buf.toString('base64')}`;
        }
      }
    } catch (err) {
      console.warn('[resolveSacredImageDataUrl] Fallo leyendo archivo local:', err);
    }
  }

  // 3. Si es una URL HTTP/HTTPS (Supabase Storage, Wikimedia, etc.)
  if (resolvedUrl.startsWith('http://') || resolvedUrl.startsWith('https://')) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 6000);
      let res: Response;
      try {
        res = await fetch(resolvedUrl, {
          headers: {
            'User-Agent': 'LumenPax-App/1.0 (+https://www.lumenpax.org)',
            Accept: 'image/webp,image/png,image/jpeg,image/*;q=0.8',
          },
          signal: controller.signal,
        });
      } finally {
        clearTimeout(timer);
      }

      if (res.ok) {
        const arrayBuf = await res.arrayBuffer();
        if (arrayBuf && arrayBuf.byteLength > 256) {
          const rawBuffer = Buffer.from(arrayBuf);
          // Si es WebP o formato externo, Satori (@vercel/og) requiere JPEG o PNG puro
          // Usamos sharp para convertirlo a JPEG de alta fidelidad sin alterar colores
          try {
            const jpegBuffer = await sharp(rawBuffer).jpeg({ quality: 90 }).toBuffer();
            return `data:image/jpeg;base64,${jpegBuffer.toString('base64')}`;
          } catch {
            const isPng = rawBuffer[0] === 0x89 && rawBuffer[1] === 0x50 && rawBuffer[2] === 0x4e && rawBuffer[3] === 0x47;
            const isJpeg = rawBuffer[0] === 0xff && rawBuffer[1] === 0xd8 && rawBuffer[2] === 0xff;
            if (isPng) return `data:image/png;base64,${rawBuffer.toString('base64')}`;
            if (isJpeg) return `data:image/jpeg;base64,${rawBuffer.toString('base64')}`;
          }
        }
      }
    } catch (fetchErr) {
      console.warn('[resolveSacredImageDataUrl] Error descargando imagen remota:', fetchErr);
    }
  }

  // 4. Fallback final infalible a imagen canónica local leída desde disco
  try {
    const isMarian =
      saint?.category === 'mariana' ||
      /virgen|mar[ií]a|guadalupe|f[aá]tima|lourdes|carmen|madre de dios|mother of god|our lady|madonna/i.test(
        saint?.title || saint?.canonical_name || ''
      );
    const fallbackFile = isMarian ? 'marian_default.jpg' : 'saint_default.jpg';
    const fallbackPath = join(process.cwd(), 'public', 'images', fallbackFile);
    const fallbackBuf = await readFile(fallbackPath);
    return `data:image/jpeg;base64,${fallbackBuf.toString('base64')}`;
  } catch {
    return null;
  }
}
