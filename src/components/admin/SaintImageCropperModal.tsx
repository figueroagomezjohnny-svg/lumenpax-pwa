"use client";

import React, { useState, useEffect, useRef } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Upload,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Move,
  Maximize2,
  User,
  Image as ImageIcon,
  Check,
  RefreshCw,
  X,
  Sparkles,
  Search,
} from 'lucide-react';
import { formatSaintTitle } from '@/lib/saints';
import type { WikipediaCandidateImage } from '@/lib/wikipediaExtractor';

export interface SaintImageCropperModalProps {
  isOpen: boolean;
  onClose: () => void;
  saint: {
    id: string;
    canonical_name: string;
    category: string;
    feast_date: string;
    image_url: string | null;
  } | null;
  initialImageSource?: string | null;
  onSaved: (saintId: string, newImageUrl: string) => void;
}

const FRAME_W = 270;
const FRAME_H = 360; // 3:4 exact ratio (270 x 360)

export default function SaintImageCropperModal({
  isOpen,
  onClose,
  saint,
  initialImageSource,
  onSaved,
}: SaintImageCropperModalProps) {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [imgNaturalSize, setImgNaturalSize] = useState<{ width: number; height: number }>({ width: 0, height: 0 });
  const [scale, setScale] = useState<number>(1.0);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [bgMode, setBgMode] = useState<'blur' | 'dark' | 'gold'>('blur');
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [urlInput, setUrlInput] = useState('');
  const [isDraggingFileOver, setIsDraggingFileOver] = useState(false);

  // Búsqueda y Extracción de Wikipedia dentro del modal
  const [isWikiOpen, setIsWikiOpen] = useState(false);
  const [wikiCandidates, setWikiCandidates] = useState<WikipediaCandidateImage[]>([]);
  const [isWikiLoading, setIsWikiLoading] = useState(false);
  const [wikiSearchQuery, setWikiSearchQuery] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  // Inicializar imagen cuando se abre el modal
  useEffect(() => {
    if (!isOpen || !saint) return;
    setErrorMsg(null);
    const source = initialImageSource || saint.image_url || '';
    if (source && source.trim().length > 0) {
      loadImage(source);
    } else {
      setImageSrc(null);
      setImgNaturalSize({ width: 0, height: 0 });
    }
    setScale(1.0);
    setPan({ x: 0, y: 0 });
    setUrlInput('');
    setIsWikiOpen(false);
    setWikiCandidates([]);
    setWikiSearchQuery(saint.canonical_name || '');
  }, [isOpen, saint, initialImageSource]);

  const handleFetchWikiImages = async (customQ?: string) => {
    if (!saint) return;
    setIsWikiLoading(true);
    setErrorMsg(null);
    try {
      const q = (customQ !== undefined ? customQ : wikiSearchQuery).trim();
      const res = await fetch('/api/admin/wikipedia-extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          saintId: saint.id,
          canonicalName: saint.canonical_name,
          category: saint.category,
          customQuery: q || undefined,
        }),
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.candidates)) {
        setWikiCandidates(data.candidates);
        if (data.candidates.length === 0) {
          setErrorMsg('No se encontraron imágenes en Wikipedia para esta consulta.');
        }
      } else {
        setErrorMsg(data.error || 'No se pudo consultar Wikipedia.');
      }
    } catch {
      setErrorMsg('Error de conexión con el extractor de Wikipedia.');
    } finally {
      setIsWikiLoading(false);
    }
  };

  const loadImage = (src: string) => {
    setErrorMsg(null);
    const img = new Image();
    if (!src.startsWith('data:')) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => {
      setImageSrc(src);
      setImgNaturalSize({ width: img.naturalWidth, height: img.naturalHeight });
      setScale(1.0);
      setPan({ x: 0, y: 0 });
    };
    img.onerror = () => {
      // Si falla por CORS de enlace externo, advertir amistosamente
      if (!src.startsWith('data:')) {
        setErrorMsg('El servidor de esta URL bloquea el visor directo. Descárgala a tu computador y súbela con el botón "Subir desde PC".');
      } else {
        setErrorMsg('No se pudo procesar la imagen seleccionada.');
      }
    };
    img.src = src;
  };

  // Manejador de subida local desde el computador
  const handleLocalFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Por favor selecciona un archivo de imagen válido (JPG, PNG, WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (dataUrl) {
        loadImage(dataUrl);
      }
    };
    reader.readAsDataURL(file);
  };

  // Drag & drop de archivo sobre el visor
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingFileOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleLocalFile(file);
  };

  // Pan (arrastrar imagen para encuadrar)
  const handlePointerDown = (e: React.PointerEvent) => {
    if (!imageSrc) return;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  // Zoom con rueda de ratón en el marco
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.08 : -0.08;
    setScale((prev) => Math.min(3.0, Math.max(0.4, Number((prev + delta).toFixed(2)))));
  };

  // Preajuste: Centrar Rostro / Busto en el arco superior
  const handlePresetFace = () => {
    setScale(1.25);
    setPan({ x: 0, y: 35 });
  };

  // Preajuste: Ver imagen completa sin recortar bordes (Fit / Contain)
  const handlePresetFit = () => {
    if (!imgNaturalSize.width || !imgNaturalSize.height) return;
    const imgAspect = imgNaturalSize.width / imgNaturalSize.height;
    const frameAspect = FRAME_W / FRAME_H;
    const fitScale = imgAspect > frameAspect ? frameAspect / imgAspect : 1.0;
    setScale(Number(fitScale.toFixed(2)));
    setPan({ x: 0, y: 0 });
  };

  // Preajuste: Llenar todo el marco (Cover)
  const handlePresetFill = () => {
    setScale(1.0);
    setPan({ x: 0, y: 0 });
  };

  // Guardar y procesar imagen final en 600x800 WebP en Supabase Storage
  const handleSaveCropped = async () => {
    if (!saint || !imageSrc) return;
    setIsSaving(true);
    setErrorMsg(null);

    try {
      const canvas = document.createElement('canvas');
      canvas.width = 600;
      canvas.height = 800;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('No se pudo inicializar el motor gráfico del navegador.');

      // Helper para carga asíncrona segura tanto de data URLs como de URLs remotas
      const loadImgElement = (src: string): Promise<HTMLImageElement> => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          if (!src.startsWith('data:')) img.crossOrigin = 'anonymous';
          img.onload = () => resolve(img);
          img.onerror = () => reject(new Error('Fallo al cargar la imagen para renderizado en lienzo.'));
          img.src = src;
          if (img.complete && img.naturalWidth > 0) {
            resolve(img);
          }
        });
      };

      // 1. Dibujar capa de fondo
      if (bgMode === 'blur') {
        const tempImg = await loadImgElement(imageSrc);
        ctx.filter = 'blur(28px) brightness(0.65)';
        ctx.drawImage(tempImg, -60, -60, 720, 920);
        ctx.filter = 'none';
      } else if (bgMode === 'gold') {
        const grad = ctx.createRadialGradient(300, 380, 40, 300, 400, 520);
        grad.addColorStop(0, '#362a12');
        grad.addColorStop(1, '#121214');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 600, 800);
      } else {
        ctx.fillStyle = '#121214';
        ctx.fillRect(0, 0, 600, 800);
      }

      // 2. Dibujar imagen escalada y desplazada
      const img = await loadImgElement(imageSrc);

      const aspect = img.naturalWidth / img.naturalHeight;
      let baseW = 600;
      let baseH = 800;
      if (aspect > 600 / 800) {
        baseH = 800;
        baseW = baseH * aspect;
      } else {
        baseW = 600;
        baseH = baseW / aspect;
      }

      const finalW = baseW * scale;
      const finalH = baseH * scale;

      // Conversión de escala: marco 270x360 -> lienzo 600x800 (factor 600 / 270 = ~2.2222)
      const ratio = 600 / FRAME_W;
      const drawX = (600 - finalW) / 2 + pan.x * ratio;
      const drawY = (800 - finalH) / 2 + pan.y * ratio;

      ctx.drawImage(img, drawX, drawY, finalW, finalH);

      // 3. Exportar WebP en alta calidad
      const finalDataUrl = canvas.toDataURL('image/webp', 0.90);

      // 4. Subir a Supabase Storage mediante /api/admin/saint-image
      const res = await fetch('/api/admin/saint-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          saintId: saint.id,
          canonicalName: saint.canonical_name,
          customImageUrl: finalDataUrl,
        }),
      });

      const data = await res.json();
      if (data.success && data.imageUrl) {
        const savedUrl = data.imageUrl.includes('?t=')
          ? data.imageUrl
          : `${data.imageUrl.split('?')[0]}?t=${Date.now()}`;
        onSaved(saint.id, savedUrl);
        onClose();
      } else {
        throw new Error(data.error || 'Error al guardar imagen en Storage.');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error desconocido';
      setErrorMsg(`Fallo al procesar imagen: ${msg}`);
    } finally {
      setIsSaving(false);
    }
  };

  if (!isOpen || !saint) return null;

  // Cálculo del estilo de la imagen en el visor interactivo
  const imgAspect = imgNaturalSize.width && imgNaturalSize.height
    ? imgNaturalSize.width / imgNaturalSize.height
    : 1;

  let baseW = FRAME_W;
  let baseH = FRAME_H;
  if (imgAspect > FRAME_W / FRAME_H) {
    baseH = FRAME_H;
    baseW = baseH * imgAspect;
  } else {
    baseW = FRAME_W;
    baseH = baseW / imgAspect;
  }

  const currentW = baseW * scale;
  const currentH = baseH * scale;
  const imgLeft = (FRAME_W - currentW) / 2 + pan.x;
  const imgTop = (FRAME_H - currentH) / 2 + pan.y;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl bg-[#FDFBF7] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#D4AF37]/50 text-[#111113] dark:text-[#F4F4F5] p-5 sm:p-7 max-h-[92vh] overflow-y-auto [&>button.absolute]:hidden">
        <DialogHeader className="border-[#E5DFD3] dark:border-zinc-800">
          <div className="flex items-center justify-between gap-3 w-full mb-4">
            <DialogTitle className="font-serif text-lg sm:text-xl font-bold flex items-center gap-2 text-[#111113] dark:text-[#F4F4F5]">
              <Sparkles size={18} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
              <span>Estudio de Encuadre Litúrgico (Proporción 3:4)</span>
            </DialogTitle>
            <button
              type="button"
              onClick={onClose}
              className="shrink-0 w-9 h-9 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-[#111113] dark:text-[#F4F4F5] border border-black/10 dark:border-white/10 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Cerrar"
            >
              <X size={18} />
            </button>
          </div>
          <p className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] text-left mt-1 leading-relaxed">
            Ajusta el encuadre exacto para <strong className="text-[#111113] dark:text-white">{formatSaintTitle(saint.canonical_name, 'es')}</strong> ({saint.feast_date}). Arrastra con el ratón o dedo para centrar el rostro, halo o reliquia sagrada.
          </p>
        </DialogHeader>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-950/50 border border-red-800 text-red-300 text-xs flex items-center justify-between">
            <span>{errorMsg}</span>
            <button type="button" onClick={() => setErrorMsg(null)} className="text-red-400 hover:text-white">
              <X size={14} />
            </button>
          </div>
        )}

        {/* Zona Principal: Visor 3:4 y Controles */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-2">
          {/* Columna Izquierda: Visor del Arco Altar 3:4 */}
          <div className="md:col-span-6 flex flex-col items-center">
            <div className="relative">
              {/* Marco Litúrgico 3:4 con arco superior */}
              <div
                ref={viewportRef}
                style={{ width: `${FRAME_W}px`, height: `${FRAME_H}px` }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onWheel={handleWheel}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDraggingFileOver(true);
                }}
                onDragLeave={() => setIsDraggingFileOver(false)}
                onDrop={handleDrop}
                className={`rounded-t-full border-2 border-[#D4AF37] shadow-2xl relative overflow-hidden select-none touch-none ${
                  imageSrc ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
                } ${isDraggingFileOver ? 'ring-4 ring-[#D4AF37]' : ''}`}
              >
                {/* Capa de Fondo (para imágenes que no cubren todo el marco o tienen bordes) */}
                {bgMode === 'blur' && imageSrc && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={imageSrc}
                    alt="Aura litúrgica de fondo"
                    className="absolute inset-0 w-full h-full object-cover filter blur-lg brightness-50 scale-125 pointer-events-none"
                  />
                )}
                {bgMode === 'gold' && (
                  <div className="absolute inset-0 bg-gradient-to-b from-[#2d220f] via-[#1b1509] to-[#121214] pointer-events-none" />
                )}
                {bgMode === 'dark' && (
                  <div className="absolute inset-0 bg-[#121214] pointer-events-none" />
                )}

                {/* Imagen Sagrada en Primer Plano con Posición y Escala en Tiempo Real */}
                {imageSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={imageSrc}
                    alt={saint.canonical_name}
                    draggable={false}
                    style={{
                      position: 'absolute',
                      width: `${currentW}px`,
                      height: `${currentH}px`,
                      left: `${imgLeft}px`,
                      top: `${imgTop}px`,
                      maxWidth: 'none',
                      maxHeight: 'none',
                    }}
                    className="pointer-events-none transition-none"
                  />
                ) : (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-[#E4E4E7] hover:text-white transition-colors bg-[#121214]/80"
                  >
                    <Upload size={32} className="text-[#D4AF37] mb-2 animate-bounce" />
                    <span className="text-xs font-bold text-white uppercase tracking-wider">
                      Haz clic para subir imagen
                    </span>
                    <span className="text-xs text-[#E4E4E7] mt-1">
                      o arrastra un archivo desde tu computador aquí
                    </span>
                  </div>
                )}

                {/* Sutil viñeteado litúrgico inferior */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#121214]/90 via-transparent to-transparent" />

                {/* Marca de encuadre en vivo */}
                <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-xs text-[#E5C158] bg-black/75 px-2.5 py-0.5 rounded-full backdrop-blur-sm pointer-events-none">
                  <span className="flex items-center gap-1">
                    <Move size={10} /> Arrastra para mover
                  </span>
                  <span>{Math.round(scale * 100)}% zoom</span>
                </div>
              </div>

              {/* Botón flotante para cambiar imagen si ya hay una cargada */}
              {imageSrc && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute top-2 right-2 bg-black/70 hover:bg-black text-[#D4AF37] p-1.5 rounded-full border border-[#D4AF37]/50 shadow-md transition-colors cursor-pointer"
                  title="Cambiar imagen desde el computador"
                >
                  <Upload size={13} />
                </button>
              )}
            </div>

            <span className="text-xs text-[#3F3F46] dark:text-[#E4E4E7] mt-2 font-mono">
              Proporción canónica 3:4 (Salida HD 600x800 WebP)
            </span>
          </div>

          {/* Columna Derecha: Controles de Ajuste, Zoom, Fondo y Fuentes */}
          <div className="md:col-span-6 space-y-4 text-left">
            {/* Control de Zoom */}
            <div className="p-3.5 rounded-xl bg-[#F3EFE6] dark:bg-[#121214] border border-[#E5DFD3] dark:border-zinc-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#111113] dark:text-[#F4F4F5] flex items-center gap-1.5">
                  <ZoomIn size={14} className="text-[#78530D] dark:text-[#D4AF37]" />
                  <span>Zoom / Escala</span>
                </span>
                <span className="text-[#3F3F46] dark:text-[#E4E4E7] font-mono text-xs">{Math.round(scale * 100)}%</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setScale((prev) => Math.max(0.4, Number((prev - 0.1).toFixed(2))))}
                  className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 cursor-pointer"
                  title="Alejar imagen"
                >
                  <ZoomOut size={14} />
                </button>
                <input
                  type="range"
                  min="0.4"
                  max="3.0"
                  step="0.05"
                  value={scale}
                  onChange={(e) => setScale(parseFloat(e.target.value))}
                  className="flex-1 accent-[#D4AF37] cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => setScale((prev) => Math.min(3.0, Number((prev + 0.1).toFixed(2))))}
                  className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 cursor-pointer"
                  title="Acercar imagen"
                >
                  <ZoomIn size={14} />
                </button>
              </div>
            </div>

            {/* Botones de Encuadre Rápido */}
            <div className="space-y-1.5">
              <span className="text-xs uppercase tracking-wider text-[#E4E4E7] font-bold block">
                Encuadres Rápidos
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handlePresetFace}
                  className="py-2 px-2.5 rounded-xl bg-[#121214] hover:bg-zinc-800 border border-zinc-700 hover:border-[#D4AF37] text-zinc-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  title="Enfocar rostro o busto en el arco superior"
                >
                  <User size={13} className="text-[#D4AF37]" />
                  <span>Centrar Rostro</span>
                </button>

                <button
                  type="button"
                  onClick={handlePresetFit}
                  className="py-2 px-2.5 rounded-xl bg-[#121214] hover:bg-zinc-800 border border-zinc-700 hover:border-[#D4AF37] text-zinc-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  title="Ver la imagen completa sin recortar bordes"
                >
                  <Maximize2 size={13} className="text-[#D4AF37]" />
                  <span>Ver Completa</span>
                </button>

                <button
                  type="button"
                  onClick={handlePresetFill}
                  className="py-2 px-2.5 rounded-xl bg-[#121214] hover:bg-zinc-800 border border-zinc-700 hover:border-[#D4AF37] text-zinc-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  title="Llenar todo el marco 3:4"
                >
                  <ImageIcon size={13} className="text-[#D4AF37]" />
                  <span>Llenar Marco</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setScale(1.0);
                    setPan({ x: 0, y: 0 });
                  }}
                  className="py-2 px-2.5 rounded-xl bg-[#121214] hover:bg-zinc-800 border border-zinc-700 hover:border-[#D4AF37] text-zinc-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  title="Resetear escala y posición al centro"
                >
                  <RotateCcw size={13} className="text-[#D4AF37]" />
                  <span>Resetear</span>
                </button>
              </div>
            </div>

            {/* Modo de Fondo para imágenes que no llenan 3:4 */}
            <div className="space-y-1.5">
              <span className="text-xs uppercase tracking-wider text-[#E4E4E7] font-bold block">
                Fondo para Obras que no son 3:4 (Aura Sagrada)
              </span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setBgMode('blur')}
                  className={`py-1.5 px-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    bgMode === 'blur'
                      ? 'bg-[#D4AF37] text-[#111113] font-bold border-[#D4AF37]'
                      : 'bg-[#121214] text-[#E4E4E7] border-zinc-800 hover:text-white'
                  }`}
                  title="Fondo difuminado con los mismos colores de la obra"
                >
                  Difuminado
                </button>
                <button
                  type="button"
                  onClick={() => setBgMode('dark')}
                  className={`py-1.5 px-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    bgMode === 'dark'
                      ? 'bg-[#D4AF37] text-[#111113] font-bold border-[#D4AF37]'
                      : 'bg-[#121214] text-[#E4E4E7] border-zinc-800 hover:text-white'
                  }`}
                  title="Fondo sobrio negro santuario"
                >
                  Negro Puro
                </button>
                <button
                  type="button"
                  onClick={() => setBgMode('gold')}
                  className={`py-1.5 px-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    bgMode === 'gold'
                      ? 'bg-[#D4AF37] text-[#111113] font-bold border-[#D4AF37]'
                      : 'bg-[#121214] text-[#E4E4E7] border-zinc-800 hover:text-white'
                  }`}
                  title="Aura litúrgica ámbar"
                >
                  Aura Ámbar
                </button>
              </div>
            </div>

            {/* Opciones de Carga: Archivo local o URL */}
            <div className="pt-2 border-t border-zinc-800 space-y-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleLocalFile(file);
                }}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-2.5 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-[#F4F4F5] border border-zinc-700 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
              >
                <Upload size={14} className="text-[#D4AF37]" />
                <span>Subir otra foto desde el Computador</span>
              </button>

              <div className="flex items-center gap-2">
                <input
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="O pegar URL web de otra fuente..."
                  className="flex-1 bg-[#121214] border border-zinc-700 rounded-xl px-3 py-1.5 text-xs text-zinc-200 outline-none focus:border-[#D4AF37]"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (urlInput.trim()) loadImage(urlInput.trim());
                  }}
                  className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 font-semibold rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Cargar
                </button>
              </div>

              {/* Sección de Extracción y Selección de Wikipedia */}
              <div className="pt-2 border-t border-zinc-800/80">
                <button
                  type="button"
                  onClick={() => {
                    const willOpen = !isWikiOpen;
                    setIsWikiOpen(willOpen);
                    if (willOpen && wikiCandidates.length === 0) {
                      handleFetchWikiImages();
                    }
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-amber-950/30 hover:bg-amber-950/50 text-[#D4AF37] border border-[#D4AF37]/50 font-bold text-xs flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-1.5">
                    <Search size={13} />
                    <span>🏛️ Explorar Imágenes de Wikipedia</span>
                  </span>
                  <span className="text-xs text-[#E4E4E7]">
                    {isWikiOpen ? 'Ocultar' : 'Ver Opciones'}
                  </span>
                </button>

                {isWikiOpen && (
                  <div className="mt-2 p-2.5 rounded-xl bg-[#121214] border border-[#D4AF37]/30 space-y-2">
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={wikiSearchQuery}
                        onChange={(e) => setWikiSearchQuery(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleFetchWikiImages();
                        }}
                        placeholder="Buscar otro nombre en Wikipedia..."
                        className="flex-1 bg-zinc-900 border border-zinc-700 rounded-lg px-2.5 py-1 text-xs text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
                      />
                      <button
                        type="button"
                        onClick={() => handleFetchWikiImages()}
                        disabled={isWikiLoading}
                        className="px-2.5 py-1 bg-[#D4AF37] text-[#111113] font-bold rounded-lg text-xs hover:bg-[#ebd074] transition-colors cursor-pointer disabled:opacity-50"
                      >
                        {isWikiLoading ? <RefreshCw size={12} className="animate-spin" /> : 'Buscar'}
                      </button>
                    </div>

                    {isWikiLoading ? (
                      <div className="py-4 text-center text-xs text-[#E4E4E7] flex items-center justify-center gap-2">
                        <RefreshCw size={13} className="animate-spin text-[#D4AF37]" />
                        <span>Consultando Wikipedia y Wikimedia...</span>
                      </div>
                    ) : wikiCandidates.length > 0 ? (
                      <div className="grid grid-cols-4 gap-1.5 max-h-48 overflow-y-auto p-0.5">
                        {wikiCandidates.map((cand, cIdx) => (
                          <button
                            key={cIdx}
                            type="button"
                            onClick={() => {
                              loadImage(cand.url);
                            }}
                            className="aspect-[3/4] rounded-lg overflow-hidden border border-zinc-700 hover:border-[#D4AF37] relative group cursor-pointer transition-transform hover:scale-105"
                            title={`Clic para cargar en el encuadrador: ${cand.title}`}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={cand.thumbUrl || cand.url}
                              alt={cand.title}
                              className="w-full h-full object-cover"
                            />
                            {cand.isLead && (
                              <span className="absolute top-0.5 left-0.5 bg-[#D4AF37] text-[#111113] text-xs font-bold px-1 rounded">
                                ⭐
                              </span>
                            )}
                            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-xs text-white font-bold p-1 text-center">
                              Cargar
                            </div>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="text-xs text-[#E4E4E7] text-center py-1.5">
                        Sin resultados. Prueba escribir el nombre exacto arriba.
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Barra de Acciones Final */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E5DFD3] dark:border-zinc-800 mt-4">
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-white transition-colors cursor-pointer"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={handleSaveCropped}
            disabled={isSaving || !imageSrc}
            className="bg-[#D4AF37] hover:bg-[#ebd074] text-black font-bold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
          >
            {isSaving ? (
              <>
                <RefreshCw size={14} className="animate-spin" />
                <span>Optimizando y Guardando...</span>
              </>
            ) : (
              <>
                <Check size={14} />
                <span>Guardar Retrato Oficial en el Altar</span>
              </>
            )}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
