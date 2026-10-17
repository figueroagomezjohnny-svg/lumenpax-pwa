"use client";

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { 
  updateSaintImageUrlAction, 
  createSaintDevotionAction, 
  upsertSaintTranslationAction,
  deleteIntentionAction 
} from './actions';
import { formatSaintTitle } from '@/lib/saints';
import LiturgicalImage from '@/components/LiturgicalImage';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { 
  Search, 
  Save, 
  Check, 
  ExternalLink, 
  User, 
  Sparkles, 
  Crown,
  RefreshCw, 
  ArrowLeft,
  AlertCircle,
  Plus,
  BookOpen,
  Globe,
  Trash2,
  MessageSquare,
  Heart,
  Flame,
  Languages,
  Shield,
  Lock
} from 'lucide-react';

interface SaintAdminItem {
  id: string;
  canonical_name: string;
  category: string;
  feast_date: string;
  image_url: string | null;
}

interface IntentionAdminItem {
  id: string;
  user_token?: string;
  category_key?: string;
  title?: string;
  description?: string;
  author?: string;
  prayers_count?: number;
  candles_count?: number;
  created_at: string;
}

export interface TranslationFormData {
  title: string;
  patronage: string;
  biography: string;
  prayer: string;
}

export interface NewDevotionForm {
  canonical_name: string;
  feast_date: string;
  category: string;
  image_url: string;
  translations: Record<string, TranslationFormData>;
}

const SUPPORTED_LOCALES = [
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'pt', label: 'Português', flag: '🇧🇷' },
  { code: 'it', label: 'Italiano', flag: '🇮🇹' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'pl', label: 'Polski', flag: '🇵🇱' },
] as const;

const LANGUAGE_OPTIONS = [
  { value: 'es', label: 'Español (es)' },
  { value: 'en', label: 'English (en)' },
  { value: 'pt', label: 'Português (pt)' },
  { value: 'it', label: 'Italiano (it)' },
  { value: 'fr', label: 'Français (fr)' },
  { value: 'pl', label: 'Polski (pl)' },
  { value: 'la', label: 'Latina (la)' },
];

const CATEGORY_OPTIONS = [
  { value: 'mariana', label: 'Advocación Mariana' },
  { value: 'apostol', label: 'Apóstol' },
  { value: 'martir', label: 'Mártir' },
  { value: 'doctor', label: 'Doctor de la Iglesia' },
  { value: 'contemporaneo', label: 'Contemporáneo' },
];

const INITIAL_TRANSLATIONS: Record<string, TranslationFormData> = {
  es: { title: '', patronage: '', biography: '', prayer: '' },
  en: { title: '', patronage: '', biography: '', prayer: '' },
  pt: { title: '', patronage: '', biography: '', prayer: '' },
  it: { title: '', patronage: '', biography: '', prayer: '' },
  fr: { title: '', patronage: '', biography: '', prayer: '' },
  pl: { title: '', patronage: '', biography: '', prayer: '' },
};

const INITIAL_FORM: NewDevotionForm = {
  canonical_name: '',
  feast_date: '',
  category: 'contemporaneo',
  image_url: '',
  translations: INITIAL_TRANSLATIONS,
};

export default function SaintsAdminPage() {
  const params = useParams();
  const router = useRouter();
  const locale = (params?.locale as string) || 'es';

  const [saints, setSaints] = useState<SaintAdminItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [inputUrls, setInputUrls] = useState<Record<string, string>>({});
  const [savingStatus, setSavingStatus] = useState<Record<string, 'idle' | 'saving' | 'saved' | 'error'>>({});

  // Estado del Modal Dialog (shadcn/ui) y Formulario
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [form, setForm] = useState<NewDevotionForm>(INITIAL_FORM);
  const [formLangTab, setFormLangTab] = useState<'es' | 'en' | 'pt' | 'it' | 'fr' | 'pl'>('es');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dialogError, setDialogError] = useState<string | null>(null);

  // Estado para el modal de gestión multilingüe
  const [transDialogOpen, setTransDialogOpen] = useState(false);
  const [selectedSaintForTrans, setSelectedSaintForTrans] = useState<SaintAdminItem | null>(null);
  const [transLang, setTransLang] = useState('es');
  const [transTitle, setTransTitle] = useState('');
  const [transPatronage, setTransPatronage] = useState('');
  const [transBio, setTransBio] = useState('');
  const [transPrayer, setTransPrayer] = useState('');
  const [transLoading, setTransLoading] = useState(false);
  const [transSaving, setTransSaving] = useState(false);
  const [transMessage, setTransMessage] = useState<string | null>(null);

  // Estado de Pestaña Principal (Devociones vs Moderación del Muro)
  const [activeTab, setActiveTab] = useState<'saints' | 'intentions'>('saints');
  const [adminIntentions, setAdminIntentions] = useState<IntentionAdminItem[]>([]);
  const [intentionsLoading, setIntentionsLoading] = useState(false);
  const [deletingIntentionId, setDeletingIntentionId] = useState<string | null>(null);

  // Toast flotante de notificación
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Puerta de Acceso Administrativo
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [accessKeyInput, setAccessKeyInput] = useState('');
  const [accessError, setAccessError] = useState<string | null>(null);

  useEffect(() => {
    const unlocked = sessionStorage.getItem('lumenpax_admin_unlocked') === 'true';
    if (unlocked) {
      setIsUnlocked(true);
    }
  }, []);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanKey = accessKeyInput.trim().toUpperCase();
    if (!cleanKey || cleanKey.length < 6) {
      setAccessError('Llave no autorizada para el panel de custodia.');
      return;
    }

    try {
      const res = await fetch('/api/keys/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: cleanKey }),
      });
      const data = await res.json();
      if (res.ok && data.ok && data.role === 'pastoral') {
        setIsUnlocked(true);
        sessionStorage.setItem('lumenpax_admin_unlocked', 'true');
        setAccessError(null);
      } else {
        setAccessError('Llave no autorizada para el panel de custodia pastoral.');
      }
    } catch {
      setAccessError('Error al validar la llave de custodia.');
    }
  };

  const handleLock = () => {
    sessionStorage.removeItem('lumenpax_admin_unlocked');
    setIsUnlocked(false);
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4500);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const fetchSaints = useCallback(async (showLoader = false) => {
    if (showLoader) setLoading(true);
    try {
      const { data, error } = await supabase
        .from('saints_catalog')
        .select('id, canonical_name, category, feast_date, image_url')
        .order('canonical_name', { ascending: true });

      if (error) {
        console.error('[Admin] Error consultando saints_catalog:', error);
      }

      if (data) {
        setSaints(data);
        const map: Record<string, string> = {};
        data.forEach((s) => {
          map[s.id] = s.image_url || '';
        });
        setInputUrls(map);
      }
    } catch (err) {
      console.error('[Admin] Excepción cargando santos:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let ignore = false;
    async function loadInitial() {
      try {
        const { data, error } = await supabase
          .from('saints_catalog')
          .select('id, canonical_name, category, feast_date, image_url')
          .order('canonical_name', { ascending: true });

        if (!ignore) {
          if (error) {
            console.error('[Admin] Error consultando saints_catalog:', error);
          }
          if (data) {
            setSaints(data);
            const map: Record<string, string> = {};
            data.forEach((s) => {
              map[s.id] = s.image_url || '';
            });
            setInputUrls(map);
          }
        }
      } catch (err) {
        console.error('[Admin] Excepción cargando santos:', err);
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadInitial();
    fetchIntentions(false);
    return () => {
      ignore = true;
    };
  }, []);

  const fetchIntentions = useCallback(async (showLoader = true) => {
    if (showLoader) setIntentionsLoading(true);
    try {
      const { data, error } = await supabase
        .from('intentions')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('[Admin] Error consultando intentions:', error);
      } else if (data) {
        setAdminIntentions(data as IntentionAdminItem[]);
      }
    } catch (err) {
      console.error('[Admin] Excepción cargando intenciones:', err);
    } finally {
      setIntentionsLoading(false);
    }
  }, []);

  const handleDeleteIntentionAdmin = async (id: string, textSnippet: string) => {
    if (!confirm(`¿Estás seguro de eliminar permanentemente esta intención del muro comunitario?\n\n"${textSnippet}"`)) {
      return;
    }
    setDeletingIntentionId(id);
    const res = await deleteIntentionAction(id);
    setDeletingIntentionId(null);

    if (res.success) {
      setAdminIntentions((prev) => prev.filter((i) => i.id !== id));
      setToast({
        type: 'success',
        message: 'Intención eliminada permanentemente del muro comunitario.'
      });
    } else {
      setToast({
        type: 'error',
        message: res.error || 'Error al eliminar la intención.'
      });
    }
  };

  const handleInputChange = (id: string, value: string) => {
    setInputUrls((prev) => ({
      ...prev,
      [id]: value
    }));
  };

  const handleUpdate = async (id: string) => {
    const rawUrl = inputUrls[id] !== undefined ? inputUrls[id] : '';
    const cleanUrl = rawUrl.trim();

    setSavingStatus((prev) => ({ ...prev, [id]: 'saving' }));

    let success = false;

    // 1. Intentar UPDATE directo en Supabase mediante el cliente
    try {
      const { error } = await supabase
        .from('saints_catalog')
        .update({ image_url: cleanUrl || null })
        .eq('id', id);

      if (!error) {
        success = true;
      }
    } catch {
      // Continuar al Server Action si hay restricción de RLS
    }

    // 2. Si falla o está bloqueado por RLS, usar el Server Action con Service Role
    if (!success) {
      const res = await updateSaintImageUrlAction(id, cleanUrl || null);
      success = res.success;
    }

    if (success) {
      setSaints((prev) =>
        prev.map((s) => (s.id === id ? { ...s, image_url: cleanUrl || null } : s))
      );
      setSavingStatus((prev) => ({ ...prev, [id]: 'saved' }));
      setToast({
        type: 'success',
        message: 'URL de imagen actualizada correctamente.'
      });
      setTimeout(() => {
        setSavingStatus((prev) => ({ ...prev, [id]: 'idle' }));
      }, 2500);
    } else {
      setSavingStatus((prev) => ({ ...prev, [id]: 'error' }));
      setToast({
        type: 'error',
        message: 'Error al actualizar la imagen en Supabase.'
      });
    }
  };

  const handleBaseFieldChange = (field: 'canonical_name' | 'feast_date' | 'category' | 'image_url', value: string) => {
    setForm((prev) => {
      const updated = { ...prev, [field]: value };
      // Sugerir el título en español automáticamente a partir del nombre canónico si no se ha escrito uno
      if (field === 'canonical_name') {
        const currentEsTitle = prev.translations.es?.title || '';
        if (!currentEsTitle || currentEsTitle === prev.canonical_name) {
          updated.translations = {
            ...prev.translations,
            es: {
              ...prev.translations.es,
              title: value
            }
          };
        }
      }
      return updated;
    });
  };

  const handleTranslationFieldChange = (lang: string, field: keyof TranslationFormData, value: string) => {
    setForm((prev) => ({
      ...prev,
      translations: {
        ...prev.translations,
        [lang]: {
          ...prev.translations[lang],
          [field]: value
        }
      }
    }));
  };

  const resetForm = () => {
    setForm({
      canonical_name: '',
      feast_date: '',
      category: 'contemporaneo',
      image_url: '',
      translations: {
        es: { title: '', patronage: '', biography: '', prayer: '' },
        en: { title: '', patronage: '', biography: '', prayer: '' },
        pt: { title: '', patronage: '', biography: '', prayer: '' },
        it: { title: '', patronage: '', biography: '', prayer: '' },
        fr: { title: '', patronage: '', biography: '', prayer: '' },
        pl: { title: '', patronage: '', biography: '', prayer: '' },
      }
    });
    setFormLangTab('es');
    setDialogError(null);
  };

  const handleOpenTranslation = async (saint: SaintAdminItem, targetLang = 'es') => {
    setSelectedSaintForTrans(saint);
    setTransLang(targetLang);
    setTransDialogOpen(true);
    setTransLoading(true);
    setTransMessage(null);

    try {
      const { data } = await supabase
        .from('saints_translations')
        .select('title, biography, patronage, prayer')
        .eq('saint_id', saint.id)
        .eq('language_code', targetLang.toLowerCase())
        .maybeSingle();

      if (data) {
        setTransTitle(data.title || saint.canonical_name);
        setTransBio(data.biography || '');
        setTransPatronage(data.patronage || '');
        setTransPrayer(data.prayer || '');
      } else {
        setTransTitle(saint.canonical_name);
        setTransBio('');
        setTransPatronage('');
        setTransPrayer('');
      }
    } catch {
      setTransTitle(saint.canonical_name);
      setTransBio('');
      setTransPatronage('');
      setTransPrayer('');
    } finally {
      setTransLoading(false);
    }
  };

  const handleLangChangeForTrans = async (newLang: string) => {
    if (!selectedSaintForTrans) return;
    setTransLang(newLang);
    setTransLoading(true);
    setTransMessage(null);

    try {
      const { data } = await supabase
        .from('saints_translations')
        .select('title, biography, patronage, prayer')
        .eq('saint_id', selectedSaintForTrans.id)
        .eq('language_code', newLang.toLowerCase())
        .maybeSingle();

      if (data) {
        setTransTitle(data.title || selectedSaintForTrans.canonical_name);
        setTransBio(data.biography || '');
        setTransPatronage(data.patronage || '');
        setTransPrayer(data.prayer || '');
      } else {
        setTransTitle(selectedSaintForTrans.canonical_name);
        setTransBio('');
        setTransPatronage('');
        setTransPrayer('');
      }
    } catch {
      // ignore
    } finally {
      setTransLoading(false);
    }
  };

  const handleSaveTranslation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSaintForTrans) return;

    if (!transTitle.trim()) {
      setTransMessage('El título traducido es obligatorio.');
      return;
    }

    setTransSaving(true);
    setTransMessage(null);

    const res = await upsertSaintTranslationAction({
      saint_id: selectedSaintForTrans.id,
      language_code: transLang,
      title: transTitle.trim(),
      biography: transBio.trim() || null,
      patronage: transPatronage.trim() || null,
      prayer: transPrayer.trim() || null,
    });

    setTransSaving(false);

    if (res.success) {
      setToast({
        type: 'success',
        message: `Traducción (${transLang.toUpperCase()}) guardada correctamente para ${selectedSaintForTrans.canonical_name}.`
      });
      setTransDialogOpen(false);
    } else {
      setTransMessage(res.error || 'Error al guardar la traducción.');
    }
  };

  /**
   * Lógica de Inserción (Submit):
   * 1. INSERT único en saints_catalog y recupera el id devuelto.
   * 2. Construye un array con los 6 objetos correspondientes a cada idioma (ES, EN, PT, IT, FR, PL).
   *    Si un idioma se deja vacío, guarda al menos el title haciendo fallback al texto en español.
   * 3. INSERT masivo en la tabla saints_translations.
   */
  const handleSaveDevotion = async (e: React.FormEvent) => {
    e.preventDefault();
    setDialogError(null);

    // Validaciones de campos obligatorios base
    if (!form.canonical_name.trim()) {
      setDialogError('El Nombre Canónico es obligatorio.');
      return;
    }

    const cleanFeast = form.feast_date.trim();
    const feastRegex = /^(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/;
    if (!feastRegex.test(cleanFeast)) {
      setDialogError('La Fecha de Festividad debe cumplir el formato MM-DD (ej: 10-28).');
      return;
    }

    const esTitle = form.translations.es?.title.trim() || form.canonical_name.trim();

    setIsSubmitting(true);

    let success = false;
    let errorMessage = '';

    // Construir los 6 objetos correspondientes a cada idioma del proyecto
    const translationRows = SUPPORTED_LOCALES.map(({ code }) => {
      const tr = form.translations[code] || { title: '', patronage: '', biography: '', prayer: '' };
      const rawTitle = tr.title.trim();
      // Si un idioma se deja vacío, guarda al menos el title haciendo fallback al texto en español
      const finalTitle = rawTitle || formatSaintTitle(esTitle, code) || esTitle;
      const finalBio = tr.biography.trim() || (code !== 'es' ? form.translations.es?.biography.trim() : '') || null;
      const finalPatronage = tr.patronage.trim() || (code !== 'es' ? form.translations.es?.patronage.trim() : '') || null;
      const finalPrayer = tr.prayer.trim() || (code !== 'es' ? form.translations.es?.prayer.trim() : '') || null;

      return {
        language_code: code,
        title: finalTitle,
        biography: finalBio,
        patronage: finalPatronage,
        prayer: finalPrayer
      };
    });

    // Inserción directa y segura mediante Server Action con bypass de RLS
    try {
      const serverRes = await createSaintDevotionAction({
        canonical_name: form.canonical_name.trim(),
        feast_date: cleanFeast,
        category: form.category,
        image_url: form.image_url.trim() || null,
        translations: translationRows
      });

      if (serverRes.success) {
        success = true;
      } else {
        errorMessage = serverRes.error || 'Error al guardar la devoción.';
      }
    } catch (err: unknown) {
      errorMessage = err instanceof Error ? err.message : 'Error inesperado al conectar con el servidor.';
    }

    if (success) {
      // Éxito: limpiar formulario y cerrar modal
      const savedName = form.canonical_name;
      resetForm();
      setIsDialogOpen(false);

      // Mostrar toast de éxito
      setToast({
        type: 'success',
        message: `¡Devoción "${savedName}" agregada con éxito al catálogo para los 6 idiomas!`
      });

      // Refrescar y actualizar lista
      router.refresh();
      fetchSaints();
    } else {
      setDialogError(errorMessage || 'No se pudo guardar la devoción.');
      setToast({
        type: 'error',
        message: `Error al guardar: ${errorMessage}`
      });
    }

    setIsSubmitting(false);
  };

  const filteredSaints = saints.filter((s) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      s.canonical_name.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q) ||
      s.feast_date.includes(q)
    );
  });

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-[#121214] text-[#F4F4F5] flex items-center justify-center p-4 font-sans">
        <div className="w-full max-w-md bg-[#18181B] border border-[#27272A] rounded-3xl p-8 shadow-2xl relative overflow-hidden text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center mx-auto mb-4 text-[#D4AF37]">
            <Shield size={28} />
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#F4F4F5] mb-2">
            Custodia Administrativa
          </h1>
          <p className="text-xs text-[#A1A1AA] mb-6 leading-relaxed">
            Ingresa tu llave pastoral o clave de custodio para acceder a la gestión del Santoral y moderación comunitaria.
          </p>

          <form onSubmit={handleUnlock} className="flex flex-col gap-3">
            <input
              type="password"
              value={accessKeyInput}
              onChange={(e) => setAccessKeyInput(e.target.value)}
              placeholder="Ej. PASTOR-XXXX o Clave de Custodia"
              className="bg-[#121214] border border-zinc-700 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-sm text-center text-white outline-none tracking-widest uppercase"
              autoFocus
            />
            {accessError && (
              <p className="text-xs text-red-400 font-medium">{accessError}</p>
            )}
            <button
              type="submit"
              className="bg-[#D4AF37] hover:bg-[#b5952f] text-black font-semibold py-3 px-4 rounded-xl text-xs uppercase tracking-wider transition-all active:scale-98 cursor-pointer mt-1"
            >
              Desbloquear Panel
            </button>
            <Link
              href={`/${locale}`}
              className="text-xs text-zinc-500 hover:text-zinc-300 mt-2 transition-colors"
            >
              ← Volver al Altar
            </Link>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#121214] text-[#F4F4F5] p-4 sm:p-8 font-sans">
      
      {/* Toast Flotante de Notificación */}
      {toast && (
        <div 
          className={`fixed top-5 right-5 z-50 p-4 rounded-2xl border shadow-2xl flex items-center gap-3 animate-in slide-in-from-top-3 duration-300 max-w-md ${
            toast.type === 'success' 
              ? 'bg-[#18181B] border-emerald-500/60 text-emerald-300 shadow-[0_4px_25px_rgba(16,185,129,0.2)]'
              : 'bg-[#18181B] border-red-500/60 text-red-300 shadow-[0_4px_25px_rgba(239,68,68,0.2)]'
          }`}
        >
          {toast.type === 'success' ? (
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0">
              <Check size={18} className="text-emerald-400" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-xl bg-red-500/20 flex items-center justify-center shrink-0">
              <AlertCircle size={18} className="text-red-400" />
            </div>
          )}
          <span className="text-xs sm:text-sm font-medium">{toast.message}</span>
          <button 
            type="button" 
            onClick={() => setToast(null)}
            className="text-zinc-500 hover:text-white ml-2 text-xs"
          >
            ✕
          </button>
        </div>
      )}

      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Cabecera del Panel */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Link
                href={`/${locale}/santoral`}
                className="text-xs text-zinc-400 hover:text-[#D4AF37] flex items-center gap-1 transition-colors"
              >
                <ArrowLeft size={14} />
                <span>Volver al Santoral</span>
              </Link>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#F4F4F5] flex items-center gap-2">
              <span>Curaduría Litúrgica</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30 font-sans uppercase font-bold tracking-wider">
                Admin
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Catálogo sagrado de LumenPax: administra imágenes o crea nuevas devociones directamente en Supabase.
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={() => fetchSaints(true)}
              disabled={loading}
              className="px-3.5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-300 transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              title="Refrescar datos de Supabase"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
              <span>Refrescar</span>
            </button>

            <button
              type="button"
              onClick={handleLock}
              className="px-3.5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-300 transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Bloquear y salir del panel de administración"
            >
              <Lock size={14} className="text-[#D4AF37]" />
              <span>Bloquear</span>
            </button>

            <Link
              href={`/${locale}`}
              className="px-3.5 py-2.5 rounded-xl bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#D4AF37] border border-[#D4AF37]/30 text-xs font-semibold transition-colors flex items-center gap-1.5"
            >
              <span>Ver Altar</span>
            </Link>
          </div>
        </header>

        {/* NAVEGACIÓN ENTRE CATÁLOGO Y MODERACIÓN */}
        <div className="flex items-center gap-2 border-b border-zinc-800 pb-3 flex-wrap">
          <button
            type="button"
            onClick={() => setActiveTab('saints')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'saints'
                ? 'bg-[#D4AF37] text-black shadow-md font-bold'
                : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
            }`}
          >
            <BookOpen size={16} />
            <span>Catálogo de Devociones ({saints.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('intentions');
              fetchIntentions();
            }}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'intentions'
                ? 'bg-[#D4AF37] text-black shadow-md font-bold'
                : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
            }`}
          >
            <MessageSquare size={16} />
            <span>Moderación del Muro ({adminIntentions.length})</span>
          </button>
        </div>

        {/* PESTAÑA 1: CATÁLOGO DE SANTOS Y DEVOCIONES */}
        {activeTab === 'saints' && (
          <>
            {/* 1. SECCIÓN SUPERIOR DEL LISTADO: BOTÓN PROMINENTE [ + NUEVA DEVOCIÓN ] Y BÚSQUEDA */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#18181B] p-4 rounded-2xl border border-zinc-800 shadow-md">
          
          {/* Botón Prominente [ + Nueva Devoción ] vinculado al Dialog modal de shadcn/ui */}
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <button
                type="button"
                onClick={resetForm}
                className="order-1 sm:order-2 px-5 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] active:scale-95 cursor-pointer"
              >
                <Plus size={18} strokeWidth={2.5} />
                <span>+ Nueva Devoción</span>
              </button>
            </DialogTrigger>

            {/* 2. MODAL CON COMPONENTE DIALOG DE SHADCN/UI */}
            <DialogContent className="max-w-2xl max-h-[92vh] overflow-y-auto">
              <DialogHeader>
                <div className="flex items-center gap-2 text-[#D4AF37] mb-0.5">
                  <BookOpen size={18} />
                  <span className="text-[11px] uppercase tracking-widest font-bold">Catálogo Litúrgico LumenPax</span>
                </div>
                <DialogTitle>Nueva Devoción</DialogTitle>
                <DialogDescription>
                  Completa los datos base de la devoción y sus traducciones para los 6 idiomas del proyecto (ES, EN, PT, IT, FR, PL).
                </DialogDescription>
              </DialogHeader>

              {/* Mensaje de error en diálogo */}
              {dialogError && (
                <div className="p-3.5 rounded-xl bg-red-950/70 border border-red-800 text-red-200 text-xs sm:text-sm flex items-start gap-2.5">
                  <AlertCircle size={16} className="shrink-0 mt-0.5 text-red-400" />
                  <span>{dialogError}</span>
                </div>
              )}

              {/* 3. FORMULARIO ESTRUCTURADO CON DATOS BASE + PESTAÑAS I18N */}
              <form onSubmit={handleSaveDevotion} className="space-y-4 pt-1">
                
                {/* SECCIÓN 1: DATOS BASE */}
                <div className="bg-[#202024] p-3.5 rounded-xl border border-zinc-700/60 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                    <Sparkles size={14} />
                    <span>1. Datos Base del Catálogo</span>
                  </div>

                  {/* Fila 1: Nombre Canónico y Fecha de Festividad */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1.5">
                        Nombre Canónico *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.canonical_name}
                        onChange={(e) => handleBaseFieldChange('canonical_name', e.target.value)}
                        placeholder="ej. Nuestra Señora de Coromoto"
                        className="w-full bg-[#27272A] border border-zinc-700 focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#F4F4F5] placeholder:text-zinc-500 focus:outline-none transition-colors"
                      />
                      <span className="text-[10px] text-zinc-400 mt-1 block">
                        Nombre universal en saints_catalog
                      </span>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1.5">
                        Fecha de Festividad * (MM-DD)
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={5}
                        value={form.feast_date}
                        onChange={(e) => handleBaseFieldChange('feast_date', e.target.value)}
                        placeholder="09-08"
                        className="w-full bg-[#27272A] border border-zinc-700 focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#F4F4F5] font-mono placeholder:text-zinc-500 focus:outline-none transition-colors"
                      />
                      <span className="text-[10px] text-zinc-400 mt-1 block">
                        Mes y día con dos dígitos (ej. 09-08 para el 8 de septiembre)
                      </span>
                    </div>
                  </div>

                  {/* Fila 2: Categoría y URL de Imagen */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1.5">
                        Categoría *
                      </label>
                      <select
                        value={form.category}
                        onChange={(e) => handleBaseFieldChange('category', e.target.value)}
                        className="w-full bg-[#27272A] border border-zinc-700 focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#F4F4F5] focus:outline-none transition-colors cursor-pointer"
                      >
                        {CATEGORY_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label} ({opt.value})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1.5">
                        URL Imagen (Opcional)
                      </label>
                      <input
                        type="url"
                        value={form.image_url}
                        onChange={(e) => handleBaseFieldChange('image_url', e.target.value)}
                        placeholder="https://..."
                        className="w-full bg-[#27272A] border border-zinc-700 focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#F4F4F5] placeholder:text-zinc-500 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* SECCIÓN 2: PESTAÑAS (TABS) PARA LOS 6 IDIOMAS */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
                      <Languages size={15} className="text-[#D4AF37]" />
                      <span>2. Traducciones por Idioma (6 Pestañas)</span>
                    </label>
                    <span className="text-[11px] text-zinc-400">
                      Fallback automático a español si se deja vacío
                    </span>
                  </div>

                  {/* Barra de Pestañas para ES, EN, PT, IT, FR, PL */}
                  <div className="flex items-center gap-1.5 p-1.5 bg-[#121214] rounded-xl border border-zinc-800 overflow-x-auto">
                    {SUPPORTED_LOCALES.map(({ code, label, flag }) => {
                      const isActive = formLangTab === code;
                      const hasTitle = !!form.translations[code]?.title?.trim();
                      const hasBio = !!form.translations[code]?.biography?.trim();
                      const hasPatronage = !!form.translations[code]?.patronage?.trim();
                      const hasPrayer = !!form.translations[code]?.prayer?.trim();
                      const isFilled = hasTitle || hasBio || hasPatronage || hasPrayer;

                      return (
                        <button
                          type="button"
                          key={code}
                          onClick={() => setFormLangTab(code)}
                          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                            isActive
                              ? 'bg-[#D4AF37] text-black shadow-md font-bold'
                              : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
                          }`}
                        >
                          <span>{flag}</span>
                          <span className="uppercase">{code}</span>
                          <span className="text-[11px] opacity-75 hidden sm:inline">({label})</span>
                          {isFilled && (
                            <span 
                              className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-black' : 'bg-[#D4AF37]'}`} 
                              title="Contenido ingresado"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Campos independientes para el idioma activo */}
                  <div className="bg-[#1f1f23] p-4 rounded-xl border border-zinc-800 space-y-3.5">
                    <div className="flex items-center justify-between text-xs pb-1 border-b border-zinc-800">
                      <span className="font-semibold text-[#D4AF37]">
                        Editando: {SUPPORTED_LOCALES.find(l => l.code === formLangTab)?.label} ({formLangTab.toUpperCase()})
                      </span>
                      {formLangTab !== 'es' && (
                        <span className="text-[11px] text-zinc-400 italic">
                          Opcional: Si se deja vacío, tomará automáticamente los textos en español
                        </span>
                      )}
                    </div>

                    {/* Fila Título y Patronazgo */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1.5">
                          Título ({formLangTab.toUpperCase()}) {formLangTab === 'es' ? '*' : ''}
                        </label>
                        <input
                          type="text"
                          required={formLangTab === 'es'}
                          value={form.translations[formLangTab]?.title || ''}
                          onChange={(e) => handleTranslationFieldChange(formLangTab, 'title', e.target.value)}
                          placeholder={
                            formLangTab === 'en' 
                              ? 'ej. Our Lady of Coromoto' 
                              : formLangTab === 'pt'
                              ? 'ej. Nossa Senhora de Coromoto'
                              : formLangTab === 'fr'
                              ? 'ej. Notre-Dame de Coromoto'
                              : formLangTab === 'it'
                              ? 'ej. Nostra Signora di Coromoto'
                              : formLangTab === 'pl'
                              ? 'ej. Matka Boża z Coromoto'
                              : 'ej. Nuestra Señora de Coromoto'
                          }
                          className="w-full bg-[#27272A] border border-zinc-700 focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#F4F4F5] placeholder:text-zinc-500 focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1.5">
                          Patronazgo ({formLangTab.toUpperCase()})
                        </label>
                        <input
                          type="text"
                          value={form.translations[formLangTab]?.patronage || ''}
                          onChange={(e) => handleTranslationFieldChange(formLangTab, 'patronage', e.target.value)}
                          placeholder={
                            formLangTab === 'en'
                              ? 'ej. Patroness of Venezuela...'
                              : formLangTab === 'pt'
                              ? 'ej. Padroeira da Venezuela...'
                              : 'ej. Patrona de Venezuela...'
                          }
                          className="w-full bg-[#27272A] border border-zinc-700 focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#F4F4F5] placeholder:text-zinc-500 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* Biografía */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1.5">
                        Biografía ({formLangTab.toUpperCase()})
                      </label>
                      <textarea
                        rows={3}
                        value={form.translations[formLangTab]?.biography || ''}
                        onChange={(e) => handleTranslationFieldChange(formLangTab, 'biography', e.target.value)}
                        placeholder={`Relato de su vida santa en ${SUPPORTED_LOCALES.find(l => l.code === formLangTab)?.label}...`}
                        className="w-full bg-[#27272A] border border-zinc-700 focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#F4F4F5] placeholder:text-zinc-500 focus:outline-none transition-colors leading-relaxed"
                      />
                    </div>

                    {/* Oración */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1.5">
                        Oración ({formLangTab.toUpperCase()})
                      </label>
                      <textarea
                        rows={3}
                        value={form.translations[formLangTab]?.prayer || ''}
                        onChange={(e) => handleTranslationFieldChange(formLangTab, 'prayer', e.target.value)}
                        placeholder={`Oración de intercesión en ${SUPPORTED_LOCALES.find(l => l.code === formLangTab)?.label}...`}
                        className="w-full bg-[#27272A] border border-zinc-700 focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#F4F4F5] placeholder:text-zinc-500 focus:outline-none transition-colors leading-relaxed font-serif italic"
                      />
                    </div>
                  </div>
                </div>

                {/* Botones de Acción del Formulario */}
                <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setIsDialogOpen(false)}
                    disabled={isSubmitting}
                    className="px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs sm:text-sm font-semibold text-zinc-300 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    Cancelar
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold text-xs sm:text-sm transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw size={15} className="animate-spin" />
                        <span>Guardando en Supabase...</span>
                      </>
                    ) : (
                      <>
                        <Save size={15} />
                        <span>Guardar Devoción (6 Idiomas)</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </DialogContent>
          </Dialog>

          {/* Campo de Búsqueda Rápida */}
          <div className="relative flex-1 order-2 sm:order-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por nombre, categoría o fecha..."
              className="w-full bg-[#27272A] border border-zinc-700 rounded-xl pl-9 pr-3.5 py-2.5 text-xs sm:text-sm text-[#F4F4F5] placeholder:text-zinc-500 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div className="text-xs text-zinc-400 self-end sm:self-center font-medium shrink-0 order-3">
            Total devociones: <span className="text-[#D4AF37] font-bold">{saints.length}</span>
            {searchQuery && (
              <span className="ml-2">
                (filtrados: <span className="text-white font-bold">{filteredSaints.length}</span>)
              </span>
            )}
          </div>
        </div>

        {/* LISTADO DE DEVOCIONES DEL CATÁLOGO */}
        {loading ? (
          <div className="py-20 text-center flex flex-col items-center justify-center gap-3 text-zinc-400">
            <RefreshCw size={24} className="animate-spin text-[#D4AF37]" />
            <p className="text-sm">Cargando catálogo desde Supabase...</p>
          </div>
        ) : filteredSaints.length === 0 ? (
          <div className="py-16 text-center text-zinc-500 text-sm font-serif italic bg-[#18181B] rounded-2xl border border-zinc-800">
            No se encontraron santos que coincidan con la búsqueda.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredSaints.map((saint) => {
              const currentInput = inputUrls[saint.id] !== undefined ? inputUrls[saint.id] : (saint.image_url || '');
              const status = savingStatus[saint.id] || 'idle';
              const isMarian = saint.category === 'mariana';

              return (
                <div
                  key={saint.id}
                  className="bg-[#18181B] border border-zinc-800/90 hover:border-zinc-700/90 rounded-2xl p-4 transition-all flex flex-col md:flex-row md:items-center gap-4 justify-between shadow-sm"
                >
                  {/* Vista previa en miniatura con LiturgicalImage o Placeholder oscuro */}
                  <div className="flex items-center gap-3.5 min-w-0 md:w-56 shrink-0">
                    <div className="w-12 h-14 rounded-xl bg-[#27272A] border border-[#D4AF37]/30 overflow-hidden shrink-0 relative flex items-center justify-center">
                      {saint.image_url ? (
                        <LiturgicalImage
                          src={saint.image_url}
                          alt={saint.canonical_name}
                          containerClassName="w-full h-full"
                        />
                      ) : (
                        <div className="flex items-center justify-center w-full h-full bg-[#27272A]">
                          {isMarian ? (
                            <Crown size={18} className="text-[#A1A1AA]" />
                          ) : (
                            <User size={18} className="text-[#A1A1AA]" />
                          )}
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-serif font-bold text-sm sm:text-base text-[#F4F4F5] truncate leading-tight">
                        {saint.canonical_name}
                      </h3>
                      <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                        <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.2 rounded-md bg-zinc-800 text-zinc-300 border border-zinc-700">
                          {saint.category}
                        </span>
                        <span className="text-[10px] text-zinc-500 font-mono">
                          {saint.feast_date}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Campo de entrada de la URL */}
                  <div className="flex-1 min-w-0 flex items-center gap-2">
                    <input
                      type="url"
                      value={currentInput}
                      onChange={(e) => handleInputChange(saint.id, e.target.value)}
                      placeholder="https://... (URL directa de la imagen)"
                      className="w-full bg-[#27272A] border border-zinc-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-[#F4F4F5] placeholder:text-zinc-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
                    />

                    {currentInput && (
                      <button
                        type="button"
                        onClick={() => handleInputChange(saint.id, '')}
                        className="text-xs text-zinc-400 hover:text-red-400 p-1.5 rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
                        title="Limpiar URL"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  {/* Botones de acción y estado */}
                  <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                    <button
                      type="button"
                      onClick={() => handleOpenTranslation(saint, locale)}
                      className="px-2.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 hover:text-[#D4AF37] text-zinc-300 transition-colors flex items-center gap-1.5 text-xs font-medium cursor-pointer border border-zinc-700/60"
                      title="Gestionar traducciones en otros idiomas (ES, EN, PT, IT, FR, PL, LA)"
                    >
                      <Globe size={14} className="text-[#D4AF37]" />
                      <span className="hidden sm:inline">Traducir</span>
                    </button>

                    <Link
                      href={`/${locale}/santoral/${saint.id}`}
                      target="_blank"
                      className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200 transition-colors border border-zinc-700/60"
                      title="Ver ficha de devoción en pestaña nueva"
                    >
                      <ExternalLink size={16} />
                    </Link>

                    {/* Material gráfico para custodios: fondo de estados 1080x2400 y estampa 1080x1620 */}
                    {(['story', 'estampa'] as const).map((fmt) => (
                      <a
                        key={fmt}
                        href={`/api/og/descargable?id=${encodeURIComponent(saint.id)}&locale=${locale}&format=${fmt}${currentInput ? `&image_url=${encodeURIComponent(currentInput)}` : ''}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-2 min-h-[36px] rounded-xl bg-zinc-800 hover:bg-zinc-700 hover:text-[#D4AF37] text-zinc-300 transition-colors border border-zinc-700/60 text-[11px] font-semibold uppercase tracking-wider flex items-center"
                        title={fmt === 'story' ? 'Previsualizar fondo para estados (1080×2400) con la URL actual' : 'Previsualizar estampa devocional (1080×1620) con la URL actual'}
                      >
                        {fmt === 'story' ? 'Estado' : 'Estampa'}
                      </a>
                    ))}

                    <button
                      type="button"
                      onClick={() => handleUpdate(saint.id)}
                      disabled={status === 'saving'}
                      className={`px-4 py-2 rounded-xl text-xs uppercase font-bold tracking-wider transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 ${
                        status === 'saved'
                          ? 'bg-emerald-600 text-white'
                          : status === 'error'
                          ? 'bg-red-600 text-white'
                          : 'bg-[#D4AF37] hover:bg-[#ebd074] text-black shadow-sm'
                      }`}
                    >
                      {status === 'saving' ? (
                        <>
                          <RefreshCw size={13} className="animate-spin" />
                          <span>Guardando...</span>
                        </>
                      ) : status === 'saved' ? (
                        <>
                          <Check size={14} />
                          <span>Guardado</span>
                        </>
                      ) : status === 'error' ? (
                        <>
                          <AlertCircle size={14} />
                          <span>Error</span>
                        </>
                      ) : (
                        <>
                          <Save size={13} />
                          <span>Guardar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </>
    )}

    {/* ========================================================================= */}
    {/* PESTAÑA 2: MODERACIÓN DEL MURO COMUNITARIO                                */}
    {/* ========================================================================= */}
    {activeTab === 'intentions' && (
      <div className="space-y-4">
        <div className="bg-[#18181B] border border-zinc-800 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-[#F4F4F5] flex items-center gap-2">
              <MessageSquare size={18} className="text-[#D4AF37]" />
              <span>Moderación de Peticiones del Muro Comunitario</span>
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Revisa las intenciones enviadas por los fieles y elimina peticiones inadecuadas, spam o pruebas.
            </p>
          </div>

          <button
            type="button"
            onClick={() => fetchIntentions(true)}
            disabled={intentionsLoading}
            className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-300 transition-colors flex items-center gap-1.5 cursor-pointer shrink-0 disabled:opacity-50"
          >
            <RefreshCw size={14} className={intentionsLoading ? 'animate-spin' : ''} />
            <span>Actualizar Peticiones</span>
          </button>
        </div>

        {intentionsLoading && adminIntentions.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center justify-center gap-3 text-zinc-400">
            <RefreshCw size={24} className="animate-spin text-[#D4AF37]" />
            <p className="text-sm">Cargando intenciones del muro comunitario...</p>
          </div>
        ) : adminIntentions.length === 0 ? (
          <div className="py-16 text-center text-zinc-500 text-sm font-serif italic bg-[#18181B] rounded-2xl border border-zinc-800">
            No hay intenciones registradas en el muro comunitario en este momento.
          </div>
        ) : (
          <div className="space-y-3">
            {adminIntentions.map((intent) => {
              const isDeleting = deletingIntentionId === intent.id;
              const formattedDate = intent.created_at
                ? new Date(intent.created_at).toLocaleString()
                : 'Fecha no registrada';

              return (
                <div
                  key={intent.id}
                  className="bg-[#18181B] border border-zinc-800/90 hover:border-zinc-700/90 rounded-2xl p-4 sm:p-5 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
                >
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-center gap-2 flex-wrap text-xs">
                      <span className="font-semibold text-zinc-300 bg-zinc-800 px-2.5 py-0.5 rounded-md border border-zinc-700">
                        {intent.category_key || 'Petición'}
                      </span>
                      <span className="text-zinc-500 font-mono text-[11px]">
                        {formattedDate}
                      </span>
                      {intent.author && (
                        <span className="text-zinc-400 font-medium">
                          Por: <strong className="text-zinc-200">{intent.author}</strong>
                        </span>
                      )}
                    </div>

                    {intent.title && (
                      <h3 className="text-sm sm:text-base font-semibold text-[#F4F4F5]">
                        {intent.title}
                      </h3>
                    )}

                    <p className="text-xs sm:text-sm text-zinc-300 italic leading-relaxed bg-[#27272A]/50 p-3 rounded-xl border border-zinc-800">
                      &quot;{intent.description || intent.title}&quot;
                    </p>

                    <div className="flex items-center gap-4 text-xs text-zinc-400 font-medium pt-1">
                      <span className="flex items-center gap-1 text-[#D4AF37]">
                        <Heart size={13} />
                        <span>{intent.prayers_count || 1} oraciones</span>
                      </span>
                      <span className="flex items-center gap-1 text-amber-500">
                        <Flame size={13} />
                        <span>{intent.candles_count || 0} cirios</span>
                      </span>
                      <span className="text-[10px] text-zinc-500 font-mono">
                        ID: {intent.id.substring(0, 8)}...
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0 sm:self-center">
                    <button
                      type="button"
                      onClick={() => handleDeleteIntentionAdmin(intent.id, intent.title || intent.description || 'Intención')}
                      disabled={isDeleting}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-red-950/70 hover:bg-red-900 border border-red-800/70 text-red-200 hover:text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-50"
                      title="Eliminar esta intención permanentemente del muro comunitario"
                    >
                      {isDeleting ? (
                        <>
                          <RefreshCw size={13} className="animate-spin text-red-400" />
                          <span>Eliminando...</span>
                        </>
                      ) : (
                        <>
                          <Trash2 size={14} className="text-red-400" />
                          <span>Eliminar del Muro</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    )}

        {/* Modal de Traducción Multilingüe */}
        <Dialog open={transDialogOpen} onOpenChange={setTransDialogOpen}>
          <DialogContent className="bg-[#18181B] border border-zinc-800 text-[#F4F4F5] max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl p-6 shadow-2xl">
            <DialogHeader>
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37]">
                  <Globe size={20} />
                </div>
                <div>
                  <DialogTitle className="text-xl font-serif font-bold text-[#F4F4F5]">
                    Traducción Multilingüe
                  </DialogTitle>
                  <p className="text-xs text-[#D4AF37] font-medium mt-0.5">
                    {selectedSaintForTrans?.canonical_name}
                  </p>
                </div>
              </div>
              <DialogDescription className="text-xs text-zinc-400 mt-1">
                Administra la ficha devocional en los 7 idiomas litúrgicos compatibles. Los cambios se sincronizan en la base de datos de LumenPax.
              </DialogDescription>
            </DialogHeader>

            {transMessage && (
              <div className="mt-3 p-3 rounded-xl bg-red-950/40 border border-red-800/50 text-red-300 text-xs flex items-center gap-2">
                <AlertCircle size={15} className="shrink-0 text-red-400" />
                <span>{transMessage}</span>
              </div>
            )}

            <form onSubmit={handleSaveTranslation} className="mt-4 space-y-4">
              {/* Selector de Idioma Activo */}
              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
                  Idioma litúrgico
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const isSelected = transLang === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleLangChangeForTrans(opt.value)}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold text-left border transition-all cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#D4AF37] shadow-sm'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                        }`}
                      >
                        <span>{opt.label.split(' ')[0]}</span>
                        <span className="font-mono text-[10px] uppercase opacity-75">{opt.value}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {transLoading ? (
                <div className="py-12 flex flex-col items-center justify-center gap-2 text-zinc-500">
                  <RefreshCw size={20} className="animate-spin text-[#D4AF37]" />
                  <span className="text-xs">Cargando textos en {transLang.toUpperCase()}...</span>
                </div>
              ) : (
                <>
                  {/* Título localizado */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                      Título Localizado ({transLang.toUpperCase()}) <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={transTitle}
                      onChange={(e) => setTransTitle(e.target.value)}
                      placeholder={`Ej: ${selectedSaintForTrans?.canonical_name}`}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2 text-sm text-[#F4F4F5] placeholder:text-zinc-600 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  {/* Patronazgo */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                      Patronazgo ({transLang.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      value={transPatronage}
                      onChange={(e) => setTransPatronage(e.target.value)}
                      placeholder="Ej: Patrono de las causas difíciles y desesperadas"
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2 text-sm text-[#F4F4F5] placeholder:text-zinc-600 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  {/* Biografía */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                      Biografía / Reseña Histórica ({transLang.toUpperCase()})
                    </label>
                    <textarea
                      rows={4}
                      value={transBio}
                      onChange={(e) => setTransBio(e.target.value)}
                      placeholder="Breve reseña sobre su vida, virtudes y legado en la Iglesia..."
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2 text-sm text-[#F4F4F5] placeholder:text-zinc-600 focus:outline-none focus:border-[#D4AF37] resize-y"
                    />
                  </div>

                  {/* Oración Completa */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                      Oración Completa ({transLang.toUpperCase()})
                    </label>
                    <textarea
                      rows={5}
                      value={transPrayer}
                      onChange={(e) => setTransPrayer(e.target.value)}
                      placeholder="Oración litúrgica o tradicional completa..."
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2 text-sm text-[#F4F4F5] placeholder:text-zinc-600 focus:outline-none focus:border-[#D4AF37] resize-y"
                    />
                  </div>

                  {/* Botones de acción del Modal */}
                  <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-800/80">
                    <button
                      type="button"
                      onClick={() => setTransDialogOpen(false)}
                      className="px-4 py-2 rounded-xl text-xs font-medium text-zinc-400 hover:text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-colors cursor-pointer"
                    >
                      Cerrar
                    </button>
                    <button
                      type="submit"
                      disabled={transSaving}
                      className="px-5 py-2 rounded-xl text-xs uppercase font-bold tracking-wider bg-[#D4AF37] hover:bg-[#ebd074] text-black transition-all shadow-md active:scale-95 disabled:opacity-50 cursor-pointer flex items-center gap-2"
                    >
                      {transSaving ? (
                        <>
                          <RefreshCw size={13} className="animate-spin" />
                          <span>Guardando...</span>
                        </>
                      ) : (
                        <>
                          <Save size={14} />
                          <span>Guardar en {transLang.toUpperCase()}</span>
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </form>
          </DialogContent>
        </Dialog>

      </div>
    </div>
  );
}
