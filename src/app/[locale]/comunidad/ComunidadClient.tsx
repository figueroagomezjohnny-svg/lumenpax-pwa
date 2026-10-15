"use client";

import React, { useState, useEffect } from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Share2, Heart, Plus, X, Flame, CalendarClock, CalendarPlus, Check, ChevronDown, Download, Loader2, Trash2, ShieldAlert, Sparkles, Calendar } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import RosaryIcon from '@/components/RosaryIcon'
import { validateIntention } from '@/lib/moderation'
import { createIntentionAction, deleteIntentionAction, incrementPrayerCountAction } from './actions'
import { generatePrayerIcs, downloadIcsFile, getDefaultPrayerDate } from '@/lib/ics'
import { downloadCalendarEvent } from '@/lib/calendar'
import ThemeToggle from '@/components/ThemeToggle'
import ShareButton from '@/components/ShareButton'

interface Intention {
  id: string;
  user_token?: string;
  category_key?: string;
  title?: string;
  description?: string;
  author?: string;
  text?: string;
  prayers_count?: number;
  candles_count?: number;
  created_at?: string;
}

function getOrCreateUserToken(): string {
  if (typeof window === 'undefined') return '';
  let token = localStorage.getItem('lumenpax_user_token');
  if (!token) {
    token = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : 'lumenpax_' + Math.random().toString(36).substring(2, 15) + '_' + Date.now().toString(36);
    localStorage.setItem('lumenpax_user_token', token);
  }
  return token;
}

export default function ComunidadClient({ 
  dict, 
  locale,
  initialIntentionId,
}: { 
  dict: Record<string, Record<string, string>>, 
  locale: string,
  initialIntentionId?: string,
}) {
  const router = useRouter();
  
  const [userName, setUserName] = useState("")
  const [isEditingName, setIsEditingName] = useState(false)
  const [userToken, setUserToken] = useState("")
  
  const [intentions, setIntentions] = useState<Intention[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  
  // Parámetro de intercesión compartido (?id=...) y aviso Toast
  const [highlightedId, setHighlightedId] = useState<string | null>(initialIntentionId || null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  
  // Modal de acción solidaria (acompañar intención)
  const [activeIntention, setActiveIntention] = useState<Intention | null>(null)
  const [selectedCommitmentType, setSelectedCommitmentType] = useState<'cirio' | 'novenario' | null>(null)
  const [showCalendarOptions, setShowCalendarOptions] = useState(false)
  const [calendarMode, setCalendarMode] = useState<'today_night' | 'tomorrow_morning' | 'novena' | 'custom'>('today_night')
  const [customDateTime, setCustomDateTime] = useState('')
  const [calendarSuccess, setCalendarSuccess] = useState(false)
  
  // Modal de Crear Petición
  const [isCreating, setIsCreating] = useState(false)
  const [newCat, setNewCat] = useState('health')
  const [newTitle, setNewTitle] = useState('')
  const [newText, setNewText] = useState('')
  const [isCommunityNovena, setIsCommunityNovena] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [moderationAlert, setModerationAlert] = useState<string | null>(null)

  // Categorías i18n
  const categories = [
    { id: 'health', label: dict?.Categories?.health || 'Salud y Sanación' },
    { id: 'thanksgiving', label: dict?.Categories?.thanksgiving || 'Acción de Gracias' },
    { id: 'peace_family', label: dict?.Categories?.peace_family || 'Familia y Reconciliación' },
    { id: 'work_needs', label: dict?.Categories?.work_needs || 'Trabajo y Necesidades' },
    { id: 'departed', label: dict?.Categories?.departed || 'Eterno Descanso' },
    { id: 'special', label: dict?.Categories?.special || 'Intención Especial' },
    { id: 'church_mission', label: dict?.Categories?.church_mission || 'Por la Iglesia y el Papa' },
    { id: 'world_peace_wisdom', label: dict?.Categories?.world_peace_wisdom || 'Paz Mundial y Sabiduría' }
  ];

  // Auto-cierre del Toast
  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const fetchIntentions = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('intentions')
        .select('*')
        .order('prayers_count', { ascending: false })
        .limit(50);

      if (error) {
        console.warn("Aviso Supabase intentions:", error.message);
        setIntentions([]);
      } else if (data) {
        setIntentions(data as Intention[]);
      }
    } catch (e) {
      console.warn("Excepción al cargar peticiones:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const savedName = localStorage.getItem('lumenpax_user_name') || localStorage.getItem('user_name');
    if (savedName) {
      queueMicrotask(() => setUserName(savedName));
    }
    
    const token = getOrCreateUserToken();
    queueMicrotask(() => setUserToken(token));

    // Si viene un id en la URL del navegador que no fue capturado por initialIntentionId
    if (typeof window !== 'undefined') {
      const urlId = new URLSearchParams(window.location.search).get('id');
      if (urlId && !highlightedId) {
        setHighlightedId(urlId);
      }
    }

    fetchIntentions();
  }, []);

  // Enlace universal con parámetro de intercesión (?id=[intention_id])
  useEffect(() => {
    if (!highlightedId) return;

    const found = intentions.find(i => i.id === highlightedId);
    if (found) {
      openIntentionModal(found);
      setTimeout(() => {
        const el = document.getElementById(`intention-card-${found.id}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 250);
    } else if (!isLoading && intentions.length > 0) {
      // Si la causa compartida no está en las primeras 50, se consulta directamente por id
      supabase
        .from('intentions')
        .select('*')
        .eq('id', highlightedId)
        .single()
        .then(({ data, error }) => {
          if (data && !error) {
            const fetched = data as Intention;
            setIntentions(prev => {
              if (prev.some(i => i.id === fetched.id)) return prev;
              return [fetched, ...prev];
            });
            openIntentionModal(fetched);
            setTimeout(() => {
              const el = document.getElementById(`intention-card-${fetched.id}`);
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }, 250);
          }
        });
    }
  }, [highlightedId, intentions, isLoading]);

  const saveName = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = userName.trim();
    if (clean) {
      localStorage.setItem('lumenpax_user_name', clean);
      localStorage.setItem('user_name', clean);
      setIsEditingName(false);
    }
  };

  // Función helper para compartir causas (Web Share API con fallback a portapapeles)
  const shareIntention = async (intention: Intention) => {
    const titleToShare = intention.title || intention.description || 'Intención de oración';
    const effectiveUserName = (typeof window !== 'undefined'
      ? (localStorage.getItem('lumenpax_user_name') || localStorage.getItem('user_name') || userName)
      : userName)?.trim();

    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const shareUrl = `${origin}/${locale}/comunidad?id=${intention.id}`;
    const shareTitle = dict.Community?.share_title || 'LumenPax — Cadena de Oración';

    let shareMessage = '';
    if (effectiveUserName) {
      const template = dict.Community?.share_message_with_name ||
        '${userName} te invita a unirte en cadena de oración en LumenPax: "${title}". Acompáñanos a encender un cirio o rezar por esta causa aquí:';
      shareMessage = template
        .replace('${userName}', effectiveUserName)
        .replace('{userName}', effectiveUserName)
        .replace('${title}', titleToShare)
        .replace('{title}', titleToShare)
        .replace('${intention.title}', titleToShare);
    } else {
      const template = dict.Community?.share_message_without_name ||
        'Te invito a unirte en cadena de oración en LumenPax por esta intención: "${title}". Acompáñanos aquí:';
      shareMessage = template
        .replace('${title}', titleToShare)
        .replace('{title}', titleToShare)
        .replace('${intention.title}', titleToShare);
    }

    // 1. Intento nativo con navigator.share
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareMessage,
          url: shareUrl,
        });
        return;
      } catch (err: any) {
        if (err?.name === 'AbortError') {
          return; // Usuario canceló diálogo nativo
        }
        console.warn('navigator.share no completado, recurriendo al portapapeles:', err);
      }
    }

    // 2. FALLBACK: Copia al portapapeles + Toast litúrgico
    try {
      const fullTextToCopy = `${shareMessage} ${shareUrl}`;
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(fullTextToCopy);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = fullTextToCopy;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setToastMessage(dict.Community?.share_clipboard_copied || 'Enlace de la causa copiado al portapapeles para compartir.');
    } catch (clipErr) {
      console.error('Error al copiar al portapapeles:', clipErr);
      setToastMessage(dict.Community?.share_clipboard_copied || 'Enlace de la causa copiado al portapapeles para compartir.');
    }
  };

  const handlePrayerAction = (type: 'cirio' | 'rosario' | 'novenario') => {
    if (!activeIntention) return;
    
    const textToSave = activeIntention.description || activeIntention.title || 'Intención comunitaria';
    localStorage.setItem('dedicated_intention', JSON.stringify({
      text: textToSave,
      type: type,
      date: new Date().toISOString()
    }));
    
    if (type === 'cirio') {
      router.push(`/${locale}`);
    } else if (type === 'rosario') {
      router.push(`/${locale}/rezo`);
    } else if (type === 'novenario') {
      router.push(`/${locale}/novena`);
    }
  }

  const openIntentionModal = async (item: Intention) => {
    setActiveIntention(item);
    setSelectedCommitmentType(null);
    setShowCalendarOptions(false);
    setCalendarSuccess(false);
    setCalendarMode('today_night');
    const def = getDefaultPrayerDate();
    const pad = (n: number) => String(n).padStart(2, '0');
    const isoLocal = `${def.getFullYear()}-${pad(def.getMonth() + 1)}-${pad(def.getDate())}T${pad(def.getHours())}:${pad(def.getMinutes())}`;
    setCustomDateTime(isoLocal);

    // Incremento real en Supabase con antispam local (evitar votos duplicados por usuario)
    const storageKey = `lumenpax_prayed_${item.id}`;
    if (typeof window !== 'undefined' && !localStorage.getItem(storageKey)) {
      try {
        localStorage.setItem(storageKey, 'true');
        setIntentions(prev => prev.map(i => i.id === item.id ? { ...i, prayers_count: (i.prayers_count || 0) + 1 } : i));
        await incrementPrayerCountAction({ id: item.id, user_token: userToken });
      } catch (err) {
        console.warn('Aviso al registrar unión en oración:', err);
      }
    }
  };

  const handleDownloadIcs = (overrideMode?: 'today_night' | 'tomorrow_morning' | 'novena' | 'custom') => {
    if (!activeIntention) return;

    const mode = overrideMode || calendarMode;
    let targetDate = new Date();
    let isNovena = false;

    if (mode === 'today_night') {
      targetDate.setHours(20, 0, 0, 0);
      if (targetDate.getTime() < Date.now()) {
        targetDate = new Date(Date.now() + 60 * 60 * 1000);
      }
    } else if (mode === 'tomorrow_morning') {
      targetDate.setDate(targetDate.getDate() + 1);
      targetDate.setHours(8, 0, 0, 0);
    } else if (mode === 'novena') {
      targetDate.setHours(20, 0, 0, 0);
      if (targetDate.getTime() < Date.now()) {
        targetDate.setDate(targetDate.getDate() + 1);
      }
      isNovena = true;
    } else if (mode === 'custom' && customDateTime) {
      const parsed = new Date(customDateTime);
      if (!isNaN(parsed.getTime())) {
        targetDate = parsed;
      }
    }

    const titleText = activeIntention.title || activeIntention.description || 'Intención Comunitaria';
    const icsContent = generatePrayerIcs({
      title: titleText,
      description: activeIntention.description || activeIntention.title,
      author: activeIntention.author,
      startDate: targetDate,
      durationMinutes: 30,
      isNovena: isNovena,
      locale: locale,
      url: typeof window !== 'undefined' ? window.location.href : undefined,
    });

    const slug = (activeIntention.title || 'oracion')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .substring(0, 30);
    const filename = `lumenpax-${isNovena ? 'novena' : 'oracion'}-${slug || 'comunidad'}.ics`;

    downloadIcsFile(filename, icsContent);
    setCalendarSuccess(true);
    setTimeout(() => {
      setCalendarSuccess(false);
    }, 4500);
  };

  const handleSubmitIntention = async () => {
    if (!newText.trim()) return;

    // 1. Motor de Normalización y Filtro Semántico (Client-Side)
    const validation = validateIntention(newTitle, newText, locale);
    if (!validation.isValid) {
      setModerationAlert(validation.localizedMessage);
      // DETIENE el envío inmediatamente. NO ejecuta la llamada a Supabase.
      // NO borra el texto que escribió el usuario.
      return;
    }

    setModerationAlert(null);
    setIsSubmitting(true);

    try {
      const token = getOrCreateUserToken();
      const catObj = categories.find(c => c.id === newCat);
      const catLabel = catObj ? catObj.label : 'Intención de oración';
      const baseTitle = newTitle.trim() || catLabel;
      const titleToSend = isCommunityNovena ? `[Novenario] ${baseTitle}` : baseTitle;
      const descriptionToSend = newText.trim();

      // 2. Ejecución obligatoria en el Servidor (Server Action con verificación estricta 400 Bad Request)
      const res = await createIntentionAction({
        user_token: token,
        category_key: newCat,
        title: titleToSend,
        description: descriptionToSend,
        locale: locale,
        author: userName || undefined,
      });

      if (!res.success) {
        // Rechazado por el servidor: muestra la alerta y conserva el texto
        setModerationAlert(res.error || validation.localizedMessage);
        return;
      }

      // Éxito: cerrar modal, limpiar campos y refrescar
      setIsCreating(false);
      setNewText('');
      setNewTitle('');
      setModerationAlert(null);
      await fetchIntentions();
      router.refresh();
    } catch (err) {
      console.error("Error al procesar la petición:", err);
      setModerationAlert(validation.localizedMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteIntention = async (id: string) => {
    if (!confirm("¿Deseas retirar esta petición de oración del muro comunitario?")) return;
    setDeletingId(id);
    try {
      const res = await deleteIntentionAction({ id, user_token: userToken });
      if (res.success) {
        setIntentions((prev) => prev.filter((i) => i.id !== id));
      } else {
        alert(res.error || "No se pudo eliminar la petición. Inténtalo de nuevo.");
      }
    } catch (err) {
      console.error("Error al eliminar intención:", err);
      alert("Ocurrió un error inesperado al eliminar.");
    } finally {
      setDeletingId(null);
    }
  };

  const communityList = intentions;
  const sortedCommunityList = [...communityList].sort((a, b) => (b.prayers_count || 0) - (a.prayers_count || 0));
  const myIntentionsList = intentions.filter(item => item.user_token && item.user_token === userToken);

  return (
    <main className="min-h-[100dvh] flex flex-col font-sans bg-background text-text-main p-4 pb-[calc(5rem+env(safe-area-inset-bottom))] transition-colors duration-300">
      {/* Header */}
      <header className="mb-6 flex flex-col gap-2 relative">
        <div className="flex items-center justify-between">
          <div className="w-9" />
          <h1 className="text-2xl font-serif text-[#1C1917] dark:text-[#D4AF37] tracking-wider text-center font-bold">
            {dict.Nav?.community || "Comunidad"}
          </h1>
          <ThemeToggle />
        </div>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 text-center font-serif">
          Unidos en la fe y la comunión de los santos
        </p>
      </header>

      {/* Identificación de Usuario */}
      {isEditingName ? (
        <form onSubmit={saveName} className="mb-6 bg-surface dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl p-4 flex flex-col gap-3 max-w-md mx-auto w-full shadow-sm">
          <label className="text-sm text-zinc-700 dark:text-zinc-300">
            {dict.Altar?.name_placeholder || "¿Cómo te gustaría que te llamemos en la comunidad?"}
          </label>
          <div className="flex gap-2">
            <input 
              type="text" 
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Tu nombre (ej. Juan P.)"
              className="flex-1 bg-black/5 dark:bg-black/50 border border-black/10 dark:border-white/10 rounded-lg px-3 py-2 text-sm text-text-main focus:outline-none focus:border-[#D4AF37]/50"
              autoFocus
            />
            <button type="submit" className="bg-[#D4AF37] text-black px-4 rounded-lg text-sm font-medium hover:bg-[#ebd074] transition-colors cursor-pointer">
              Guardar
            </button>
          </div>
        </form>
      ) : (
        <div 
          onClick={() => setIsEditingName(true)}
          className="mb-6 flex justify-center"
        >
          <div className="bg-surface dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 rounded-full px-4 py-2 flex items-center gap-2.5 cursor-pointer transition-all shadow-sm">
            <span className="text-xs text-zinc-600 dark:text-zinc-400">Identificado como: <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">{userName || "Invitado"}</strong></span>
            <span className="text-[11px] text-[#78540B] dark:text-[#D4AF37] uppercase font-bold tracking-wider underline">Editar</span>
          </div>
        </div>
      )}

      <Tabs defaultValue="muro" className="w-full flex flex-col items-center flex-1">
        <TabsList className="w-full max-w-md mb-6 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 p-1 rounded-xl">
          <TabsTrigger value="mis-intenciones" className="flex-1 py-2.5 text-xs font-semibold rounded-lg data-[state=active]:bg-[#D4AF37] data-[state=active]:text-black transition-all">
            {dict.Community?.my_intentions || "Mis Intenciones"} ({myIntentionsList.length})
          </TabsTrigger>
          <TabsTrigger value="muro" className="flex-1 py-2.5 text-xs font-semibold rounded-lg data-[state=active]:bg-[#D4AF37] data-[state=active]:text-black transition-all">
            {dict.Community?.wall || "Muro Comunitario"}
          </TabsTrigger>
        </TabsList>

        {/* PESTAÑA: MIS INTENCIONES */}
        <TabsContent value="mis-intenciones" className="w-full max-w-md flex flex-col gap-4">
          {myIntentionsList.length === 0 ? (
            <div className="bg-surface dark:bg-[#1a1a1c] border border-black/10 dark:border-white/5 rounded-xl p-8 text-center flex flex-col items-center gap-3">
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Aún no has publicado intenciones en la comunidad.</p>
              <button
                onClick={() => setIsCreating(true)}
                className="text-xs text-[#78540B] dark:text-[#D4AF37] font-semibold uppercase tracking-wider hover:underline cursor-pointer"
              >
                {dict.Community?.new_petition || "+ Nueva Petición"}
              </button>
            </div>
          ) : (
            myIntentionsList.map((item) => {
              const origin = typeof window !== 'undefined' ? window.location.origin : 'https://lumenpax.com';
              const intentionTitle = item.title || item.description || 'Intención de oración';
              const shareUrl = `${origin}/${locale}/comunidad/${item.id}`;
              const shareTitle = dict.Community?.share_title || 'LumenPax — Cadena de Oración';
              const shareMessage = userName && userName.trim()
                ? `${userName.trim()} te invita a unirte en oración comunitaria en el altar de LumenPax: "${intentionTitle}".`
                : `Te comparto esta intención para unirnos en oración comunitaria en LumenPax: "${intentionTitle}".`;

              return (
                <IntentionCard 
                  key={item.id}
                  id={item.id}
                  author={userName || "Tú"}
                  title={item.title}
                  text={item.description || item.title || ''}
                  categoryKey={item.category_key}
                  categories={categories}
                  prayers={item.prayers_count || 1}
                  joinPrayerText={dict.Community?.join_prayer || "Me uno en oración"}
                  shareText={dict.Community?.share || "Compartir"}
                  shareCauseText={dict.Community?.share_cause ? `[ ${dict.Community.share_cause} ]` : "[ Compartir Causa ]"}
                  shareUrl={shareUrl}
                  shareTitle={shareTitle}
                  shareMessage={shareMessage}
                  fallbackMessage={dict.Community?.share_clipboard_copied || 'Enlace copiado al portapapeles para compartir.'}
                  onPray={() => openIntentionModal(item)}
                  onDelete={() => handleDeleteIntention(item.id)}
                  isDeleting={deletingId === item.id}
                  isHighlighted={highlightedId === item.id}
                />
              );
            })
          )}
        </TabsContent>

        {/* PESTAÑA: MURO COMUNITARIO */}
        <TabsContent value="muro" className="w-full max-w-md flex flex-col gap-4">
          {isLoading && intentions.length === 0 ? (
            <div className="flex justify-center items-center py-12 text-[#D4AF37]">
              <Loader2 className="animate-spin" size={24} />
            </div>
          ) : sortedCommunityList.length === 0 ? (
            <div className="bg-surface dark:bg-[#1a1a1c] border border-black/10 dark:border-white/5 rounded-2xl p-8 text-center flex flex-col items-center gap-3 shadow-sm">
              <p className="text-sm text-zinc-600 dark:text-zinc-400 font-serif">
                Sé el primero en encomendar una intención al altar de la comunidad.
              </p>
              <button
                onClick={() => setIsCreating(true)}
                className="text-xs text-[#78540B] dark:text-[#D4AF37] font-semibold uppercase tracking-wider hover:underline cursor-pointer"
              >
                {dict.Community?.new_petition || "+ Nueva Petición"}
              </button>
            </div>
          ) : (
            sortedCommunityList.map((item) => {
              const origin = typeof window !== 'undefined' ? window.location.origin : 'https://lumenpax.com';
              const intentionTitle = item.title || item.description || 'Intención de oración';
              const shareUrl = `${origin}/${locale}/comunidad/${item.id}`;
              const shareTitle = dict.Community?.share_title || 'LumenPax — Cadena de Oración';
              const shareMessage = userName && userName.trim()
                ? `${userName.trim()} te invita a unirte en oración comunitaria en el altar de LumenPax: "${intentionTitle}".`
                : `Te comparto esta intención para unirnos en oración comunitaria en LumenPax: "${intentionTitle}".`;

              return (
                <IntentionCard 
                  key={item.id}
                  id={item.id}
                  author={item.author || (item.user_token === userToken ? (userName || "Tú") : "Un miembro de la comunidad")}
                  title={item.title}
                  text={item.description || item.title || ''}
                  categoryKey={item.category_key}
                  categories={categories}
                  prayers={item.prayers_count || 1}
                  joinPrayerText={dict.Community?.join_prayer || "Me uno en oración"}
                  shareText={dict.Community?.share || "Compartir"}
                  shareCauseText={dict.Community?.share_cause ? `[ ${dict.Community.share_cause} ]` : "[ Compartir Causa ]"}
                  shareUrl={shareUrl}
                  shareTitle={shareTitle}
                  shareMessage={shareMessage}
                  fallbackMessage={dict.Community?.share_clipboard_copied || 'Enlace copiado al portapapeles para compartir.'}
                  onPray={() => openIntentionModal(item)}
                  onDelete={item.user_token && item.user_token === userToken ? () => handleDeleteIntention(item.id) : undefined}
                  isDeleting={deletingId === item.id}
                  isHighlighted={highlightedId === item.id}
                />
              );
            })
          )}
        </TabsContent>
      </Tabs>

      {/* FAB: Botón para Nueva Petición */}
      {!isCreating && (
        <button 
          onClick={() => setIsCreating(true)}
          className="fixed bottom-[calc(6.5rem+env(safe-area-inset-bottom))] right-6 z-40 bg-[#D4AF37] text-black h-14 pl-5 pr-6 rounded-full flex items-center justify-center gap-2 shadow-[0_5px_25px_rgba(212,175,55,0.4)] hover:scale-105 active:scale-95 transition-all group min-h-[52px]"
        >
          <Plus size={22} strokeWidth={3} className="group-hover:rotate-90 transition-transform" />
          <span className="font-bold uppercase tracking-wider text-xs">
            {dict.Community?.new_petition || "+ Nueva Petición"}
          </span>
        </button>
      )}

      {/* Modal / Bottom Sheet para Crear Nueva Petición */}
      {isCreating && (
        <div className="fixed inset-0 z-[110] flex flex-col justify-end sm:justify-center sm:items-center pointer-events-auto">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => { setIsCreating(false); setModerationAlert(null); }} />
          <div className="relative bg-[#F3EFE6] dark:bg-[#18181B] text-[#1C1917] dark:text-white rounded-t-3xl sm:rounded-3xl p-6 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:pb-6 w-full max-w-md border-t sm:border border-[#D4AF37]/30 shadow-[0_-20px_50px_rgba(0,0,0,0.5)] animate-in slide-in-from-bottom-full duration-300 max-h-[90vh] overflow-y-auto">
            <button onClick={() => { setIsCreating(false); setModerationAlert(null); }} className="absolute top-6 right-6 text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white p-2 cursor-pointer">
              <X size={20} />
            </button>
            
            <h3 className="font-serif text-[#78540B] dark:text-[#D4AF37] text-2xl font-bold mb-3">
              {dict.Community?.new_petition || "Nueva Petición Pública"}
            </h3>

            {/* Alerta Litúrgica de Moderación (fondo #27272A, texto #F4F4F5, borde #D4AF37) */}
            {moderationAlert && (
              <div className="bg-[#27272A] border border-[#D4AF37] text-[#F4F4F5] rounded-2xl p-4 mb-4 shadow-xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="p-1.5 rounded-lg bg-[#D4AF37]/15 text-[#D4AF37] shrink-0 mt-0.5">
                  <ShieldAlert size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs uppercase tracking-wider font-bold text-[#D4AF37] mb-1">
                    Aviso de Caridad Litúrgica
                  </h4>
                  <p className="text-xs sm:text-sm text-[#F4F4F5] leading-relaxed">
                    {moderationAlert}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setModerationAlert(null)}
                  className="text-zinc-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer shrink-0"
                  title="Cerrar aviso"
                >
                  <X size={16} />
                </button>
              </div>
            )}

            <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-2xl p-3 mb-5 flex items-start gap-2.5">
              <span className="text-base shrink-0 mt-0.5">🌐</span>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                Esta intención se publicará en el <strong>{dict.Community?.wall || "Muro Comunitario"}</strong> para que otros fieles se unan en oración por ti.
              </p>
            </div>
            
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5 relative">
                <label className="text-xs uppercase tracking-widest text-zinc-600 dark:text-zinc-400 font-bold">1. Categoría</label>
                <div className="relative">
                  <select 
                    value={newCat} 
                    onChange={e => setNewCat(e.target.value)}
                    className="bg-[#E5DFD3] dark:bg-black/60 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3.5 text-sm text-[#1C1917] dark:text-white focus:outline-none focus:border-[#D4AF37] w-full appearance-none font-medium"
                  >
                    {categories.map(c => <option key={c.id} value={c.id} className="bg-[#F3EFE6] text-[#1C1917] dark:bg-[#18181B] dark:text-white">{c.label}</option>)}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#D4AF37]">
                    <svg width="12" height="8" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-widest text-zinc-600 dark:text-zinc-400 font-bold">2. Título Breve (Opcional)</label>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  placeholder="Ej. Por la salud de mi abuela"
                  maxLength={60}
                  className="bg-[#E5DFD3] dark:bg-black/60 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-[#1C1917] dark:text-white focus:outline-none focus:border-[#D4AF37] w-full"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-widest text-zinc-600 dark:text-zinc-400 font-bold">3. Escribe tu Petición</label>
                <textarea 
                  value={newText}
                  onChange={e => setNewText(e.target.value)}
                  placeholder="Describe tu intención para que la comunidad interceda por ti..."
                  className="bg-[#E5DFD3] dark:bg-black/60 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-[#1C1917] dark:text-white focus:outline-none focus:border-[#D4AF37] w-full resize-none h-28 leading-relaxed"
                  maxLength={300}
                />
              </div>

              <label className="flex items-center gap-3 p-3.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 cursor-pointer select-none transition-colors hover:border-[#D4AF37]/50">
                <input 
                  type="checkbox"
                  checked={isCommunityNovena}
                  onChange={e => setIsCommunityNovena(e.target.checked)}
                  className="w-4 h-4 rounded text-[#D4AF37] focus:ring-[#D4AF37] accent-[#D4AF37]"
                />
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                    Proponer para Novenario Comunitario
                  </span>
                  <span className="text-[10px] text-zinc-500 dark:text-zinc-400">
                    9 días de intercesión conjunta con los fieles
                  </span>
                </div>
              </label>

              <button 
                onClick={handleSubmitIntention} 
                disabled={!newText.trim() || isSubmitting}
                className="mt-2 bg-[#D4AF37] hover:bg-[#ebd074] text-black py-4 font-bold uppercase tracking-widest rounded-xl active:scale-95 transition-transform shadow-[0_4px_20px_rgba(212,175,55,0.3)] text-sm flex items-center justify-center gap-2 disabled:opacity-40 min-h-[52px] cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    <span>Publicando...</span>
                  </>
                ) : (
                  <>
                    <Plus size={18} strokeWidth={3} />
                    <span>Publicar en la Comunidad</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal para Acompañar Intención (Unirse en Oración) */}
      {activeIntention && (
        <div className="fixed inset-0 z-[120] flex flex-col justify-end sm:justify-center sm:items-center pointer-events-auto">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setActiveIntention(null)} />
          <div className="relative bg-[#F3EFE6] dark:bg-[#18181B] text-[#1C1917] dark:text-white rounded-t-3xl sm:rounded-3xl p-6 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:pb-6 w-full max-w-md border-t sm:border border-[#D4AF37]/30 shadow-[0_-20px_50px_rgba(0,0,0,0.5)] animate-in slide-in-from-bottom-full duration-300 max-h-[92vh] overflow-y-auto">
            <button onClick={() => setActiveIntention(null)} className="absolute top-6 right-6 text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white p-2 cursor-pointer">
              <X size={20} />
            </button>
            
            <h3 className="font-serif text-[#78540B] dark:text-[#D4AF37] text-xl font-bold mb-1">
              {dict.Community?.join_prayer || "Me uno en oración"}
            </h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-4">
              {dict.Community?.choose_action || "¿Cómo deseas acompañar esta intención?"}
            </p>

            <div className="bg-[#EAE4D7] dark:bg-black/40 border border-black/5 dark:border-white/5 rounded-2xl p-4 mb-5">
              <p className="text-xs italic text-zinc-700 dark:text-zinc-300 leading-relaxed font-serif">
                &quot;{activeIntention.description || activeIntention.title}&quot;
              </p>
              {activeIntention.author && (
                <span className="block text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 mt-2">
                  — {activeIntention.author}
                </span>
              )}
            </div>

            {selectedCommitmentType ? (
              <div className="flex flex-col gap-3 animate-in fade-in duration-200">
                <div className="flex items-center gap-2.5 mb-1">
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] shrink-0">
                    {selectedCommitmentType === 'cirio' ? <Flame size={20} /> : <CalendarClock size={20} />}
                  </div>
                  <div>
                    <h4 className="font-serif text-[#78540B] dark:text-[#D4AF37] text-lg font-bold">
                      {selectedCommitmentType === 'cirio' 
                        ? (dict.Altar?.light_candle || "Oración de Altar (Cirio)") 
                        : (dict.Community?.start_novena || "Compromiso de Novenario")}
                    </h4>
                    <span className="text-[11px] text-zinc-600 dark:text-zinc-400">
                      9 días de oración constante e intercesión litúrgica
                    </span>
                  </div>
                </div>

                <div className="bg-[#EAE4D7] dark:bg-black/40 border border-black/5 dark:border-white/5 rounded-2xl p-4 my-2">
                  <p className="text-xs italic text-zinc-800 dark:text-zinc-200 font-serif leading-relaxed">
                    &quot;{activeIntention.title || activeIntention.description}&quot;
                  </p>
                </div>

                {/* Botón: Agendar mis 9 días de oración */}
                <button
                  type="button"
                  onClick={() => {
                    const causeTitle = activeIntention.title || activeIntention.description || 'Intención Comunitaria';
                    const novenaTitle = `LumenPax — Novena: ${causeTitle}`;
                    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://lumenpax.app';
                    const desc = `Momento diario de recogimiento y oración. Abre tu altar: ${origin}`;
                    downloadCalendarEvent({
                      title: novenaTitle,
                      description: desc,
                      url: origin,
                      days: 9,
                    });
                    setToastMessage(dict?.Calendar?.event_scheduled || "¡Compromiso añadido a tu calendario!");
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl border border-[#27272A] hover:border-[#D4AF37] text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-[#78540B] dark:hover:text-[#D4AF37] bg-black/5 dark:bg-[#121214] transition-all cursor-pointer active:scale-95 shadow-sm"
                >
                  <Calendar size={16} className="text-[#D4AF37]" />
                  <span>{dict?.Calendar?.schedule_9days || "[ 📅 Agendar mis 9 días de oración ]"}</span>
                </button>

                {/* Botón Principal para confirmar y redirigir */}
                <button
                  type="button"
                  onClick={() => handlePrayerAction(selectedCommitmentType)}
                  className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-black font-bold text-xs uppercase tracking-wider py-3.5 px-4 rounded-xl transition-transform active:scale-95 shadow-md flex items-center justify-center cursor-pointer"
                >
                  {selectedCommitmentType === 'cirio' ? "Continuar a mi Altar" : "Comenzar el Novenario"}
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedCommitmentType(null)}
                  className="text-xs text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300 py-1 text-center underline cursor-pointer"
                >
                  ← Volver a opciones
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => setSelectedCommitmentType('cirio')}
                  className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-black font-semibold text-sm py-3.5 px-4 rounded-xl flex items-center gap-3 transition-colors active:scale-98 shadow-sm cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center text-black shrink-0">
                    <Flame size={20} />
                  </div>
                  <div className="text-left">
                    <div className="font-bold">{dict.Altar?.light_candle || "Encender Cirio"}</div>
                    <div className="text-[11px] opacity-80 font-normal">Ofrece la llama de la fe en tu altar</div>
                  </div>
                </button>

                <button 
                  onClick={() => handlePrayerAction('rosario')}
                  className="w-full bg-surface dark:bg-white/5 hover:bg-black/5 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-text-main font-semibold text-sm py-3.5 px-4 rounded-xl flex items-center gap-3 transition-colors active:scale-98 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] shrink-0">
                    <RosaryIcon size={20} />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-[#78540B] dark:text-[#D4AF37]">{dict.Altar?.pray_rosary || "Santo Rosario"}</div>
                    <div className="text-[11px] text-zinc-600 dark:text-zinc-400 font-normal">Dedica esta oración a esta intención</div>
                  </div>
                </button>

                <button 
                  onClick={() => setSelectedCommitmentType('novenario')}
                  className="w-full bg-surface dark:bg-white/5 hover:bg-black/5 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-text-main font-semibold text-sm py-3.5 px-4 rounded-xl flex items-center gap-3 transition-colors active:scale-98 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] shrink-0">
                    <CalendarClock size={20} />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-[#78540B] dark:text-[#D4AF37]">{dict.Community?.start_novena || "Iniciar Novenario"}</div>
                    <div className="text-[11px] text-zinc-600 dark:text-zinc-400 font-normal">9 días de oración constante</div>
                  </div>
                </button>

                {/* Opción directa: Agendar mis 9 días de oración */}
                <button
                  type="button"
                  onClick={() => {
                    const causeTitle = activeIntention.title || activeIntention.description || 'Intención Comunitaria';
                    const novenaTitle = `LumenPax — Novena: ${causeTitle}`;
                    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://lumenpax.app';
                    const desc = `Momento diario de recogimiento y oración. Abre tu altar: ${origin}`;
                    downloadCalendarEvent({
                      title: novenaTitle,
                      description: desc,
                      url: origin,
                      days: 9,
                    });
                    setToastMessage(dict?.Calendar?.event_scheduled || "¡Compromiso añadido a tu calendario!");
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-black/10 dark:border-[#27272A] hover:border-[#D4AF37] text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-[#78540B] dark:hover:text-[#D4AF37] bg-black/5 dark:bg-white/5 transition-all cursor-pointer active:scale-98 shadow-sm"
                >
                  <Calendar size={15} className="text-[#D4AF37]" />
                  <span>{dict?.Calendar?.schedule_9days || "[ 📅 Agendar mis 9 días de oración ]"}</span>
                </button>
              </div>
            )}

              {/* Botón y Panel Expandible: Agendar en Calendario (.ics) */}
              <div className="flex flex-col gap-2 pt-1 border-t border-black/5 dark:border-white/5">
                <button 
                  type="button"
                  onClick={() => setShowCalendarOptions(!showCalendarOptions)}
                  className={`w-full border rounded-xl p-3.5 flex items-center justify-between transition-all active:scale-98 cursor-pointer ${
                    showCalendarOptions 
                      ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-text-main shadow-md' 
                      : 'bg-surface dark:bg-white/5 hover:bg-black/5 dark:hover:bg-white/10 border-black/10 dark:border-white/10 text-text-main'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] shrink-0">
                      <CalendarPlus size={20} />
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-[#78540B] dark:text-[#D4AF37] text-sm">
                        {dict.Community?.schedule_calendar || "Agendar en Calendario (.ics)"}
                      </div>
                      <div className="text-[11px] text-zinc-600 dark:text-zinc-400 font-normal">
                        {dict.Community?.schedule_calendar_desc || "Añade un recordatorio en Apple Calendar, Google o Outlook"}
                      </div>
                    </div>
                  </div>
                  <ChevronDown 
                    size={18} 
                    className={`text-zinc-500 transition-transform duration-300 shrink-0 ${showCalendarOptions ? 'rotate-180 text-[#D4AF37]' : ''}`} 
                  />
                </button>

                {/* Sub-panel expandible con selector de horarios y botón de descarga directa */}
                {showCalendarOptions && (
                  <div className="bg-[#EAE4D7] dark:bg-black/50 border border-[#D4AF37]/30 rounded-2xl p-4 flex flex-col gap-3 animate-in fade-in slide-in-from-top-2 duration-200">
                    <span className="text-[11px] uppercase tracking-wider font-bold text-zinc-600 dark:text-zinc-400">
                      Selecciona cuándo deseas orar:
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setCalendarMode('today_night')}
                        className={`p-2.5 rounded-xl text-xs font-semibold border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                          calendarMode === 'today_night'
                            ? 'bg-[#D4AF37] text-black border-[#D4AF37] shadow-sm font-bold'
                            : 'bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:border-[#D4AF37]/50'
                        }`}
                      >
                        <span className="text-sm">🌙</span>
                        <span>{dict.Community?.calendar_today_night || "Hoy 20:00"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCalendarMode('tomorrow_morning')}
                        className={`p-2.5 rounded-xl text-xs font-semibold border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                          calendarMode === 'tomorrow_morning'
                            ? 'bg-[#D4AF37] text-black border-[#D4AF37] shadow-sm font-bold'
                            : 'bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:border-[#D4AF37]/50'
                        }`}
                      >
                        <span className="text-sm">☀️</span>
                        <span>{dict.Community?.calendar_tomorrow_morning || "Mañana 08:00"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCalendarMode('novena')}
                        className={`p-2.5 rounded-xl text-xs font-semibold border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                          calendarMode === 'novena'
                            ? 'bg-[#D4AF37] text-black border-[#D4AF37] shadow-sm font-bold'
                            : 'bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:border-[#D4AF37]/50'
                        }`}
                      >
                        <span className="text-sm">🕊️</span>
                        <span>{dict.Community?.calendar_novena_9days || "Novenario (9d)"}</span>
                      </button>
                    </div>

                    {/* Opción personalizada si el usuario desea otra fecha/hora */}
                    <div className="pt-1">
                      <label className="text-[11px] text-zinc-600 dark:text-zinc-400 block mb-1">
                        O elige fecha y hora exacta:
                      </label>
                      <input
                        type="datetime-local"
                        value={customDateTime}
                        onChange={(e) => {
                          setCustomDateTime(e.target.value);
                          setCalendarMode('custom');
                        }}
                        className="w-full bg-[#F3EFE6] dark:bg-black/60 border border-black/10 dark:border-white/10 rounded-xl px-3 py-2 text-xs text-[#1C1917] dark:text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    {/* Botón de Descarga del archivo .ics */}
                    <button
                      type="button"
                      onClick={() => handleDownloadIcs()}
                      className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-black font-bold uppercase tracking-wider text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all cursor-pointer mt-1"
                    >
                      <Download size={15} />
                      <span>{dict.Community?.calendar_download_btn || "Descargar evento .ics"}</span>
                    </button>
                  </div>
                )}

                {/* Banner de Confirmación */}
                {calendarSuccess && (
                  <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2.5 animate-in fade-in slide-in-from-top-1 duration-200">
                    <Check size={16} className="text-emerald-500 shrink-0" />
                    <span>{dict.Community?.calendar_success || "¡Compromiso agendado en tu calendario!"}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

      {/* Toast litúrgico y sobrio */}
      {toastMessage && (
        <div 
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#18181B]/95 text-[#F4F4F5] border border-[#D4AF37]/50 shadow-[0_10px_30px_rgba(0,0,0,0.6)] backdrop-blur-md px-5 py-3 rounded-full flex items-center gap-2.5 text-xs sm:text-sm font-medium animate-in fade-in slide-in-from-bottom-3 duration-300 pointer-events-none"
        >
          <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
          <span>{toastMessage}</span>
        </div>
      )}
    </main>
  )
}

function IntentionCard({ 
  id,
  author, 
  title, 
  text, 
  categoryKey, 
  categories,
  prayers, 
  joinPrayerText,
  shareText,
  shareCauseText,
  shareUrl,
  shareTitle,
  shareMessage,
  fallbackMessage,
  onPray,
  onDelete,
  isDeleting,
  isHighlighted
}: { 
  id?: string,
  author?: string, 
  title?: string, 
  text: string, 
  categoryKey?: string, 
  categories: { id: string; label: string }[],
  prayers: number, 
  joinPrayerText: string,
  shareText: string,
  shareCauseText?: string,
  shareUrl: string,
  shareTitle: string,
  shareMessage: string,
  fallbackMessage?: string,
  onPray: () => void,
  onDelete?: () => void,
  isDeleting?: boolean,
  isHighlighted?: boolean
}) {
  const cat = categories.find(c => c.id === categoryKey);

  return (
    <div 
      id={id ? `intention-card-${id}` : undefined}
      className={`bg-[#F3EFE6] dark:bg-[#1a1a1c] rounded-2xl p-5 flex flex-col gap-2 relative overflow-hidden group shadow-sm transition-all duration-500 ${
        isHighlighted
          ? 'border-2 border-[#D4AF37]/80 dark:border-[#D4AF37]/70 shadow-[0_0_25px_rgba(212,175,55,0.22)] ring-1 ring-[#D4AF37]/40 scale-[1.01]'
          : 'border border-black/10 dark:border-white/5'
      }`}
    >
      <div className="flex items-center justify-between">
        {author && (
          <div className="text-xs font-semibold tracking-wide text-zinc-600 dark:text-zinc-400">
            {author}
          </div>
        )}
        <div className="flex items-center gap-2">
          {cat && (
            <span className="text-xs text-[#78540B] dark:text-[#D4AF37] tracking-wider uppercase font-semibold bg-[#D4AF37]/15 px-2.5 py-1 rounded-md border border-[#D4AF37]/30">
              {cat.label}
            </span>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              disabled={isDeleting}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
              title="Retirar mi petición del muro"
            >
              {isDeleting ? (
                <Loader2 size={15} className="animate-spin text-red-400" />
              ) : (
                <Trash2 size={15} />
              )}
            </button>
          )}
        </div>
      </div>

      {title && title !== text && (
        <h4 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mt-1">
          {title}
        </h4>
      )}
      
      <p className="text-sm sm:text-base leading-relaxed italic text-zinc-800 dark:text-zinc-300">
        &quot;{text}&quot;
      </p>
      
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-black/5 dark:border-white/5">
        <button 
          onClick={onPray}
          className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:text-[#78540B] dark:hover:text-[#D4AF37] transition-all group/btn min-h-[44px] py-2 px-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 active:scale-95 cursor-pointer"
        >
          <Heart size={18} className="transition-transform group-hover/btn:scale-110 text-[#D4AF37]" />
          {joinPrayerText} ({prayers})
        </button>
        
        <ShareButton
          title={shareTitle}
          text={shareMessage}
          url={shareUrl}
          fallbackMessage={fallbackMessage}
          className="flex items-center gap-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 hover:text-[#78540B] dark:hover:text-[#D4AF37] border border-black/10 dark:border-zinc-700/60 hover:border-[#D4AF37]/50 px-3 py-1.5 rounded-xl transition-all duration-200 font-medium min-h-[40px] hover:bg-[#D4AF37]/10 active:scale-95 cursor-pointer"
        >
          <Share2 size={15} className="text-zinc-400 dark:text-zinc-400 group-hover:text-[#D4AF37] transition-colors" />
          <span className="tracking-wide">{shareCauseText || "[ Compartir Causa ]"}</span>
        </ShareButton>
      </div>
    </div>
  )
}
