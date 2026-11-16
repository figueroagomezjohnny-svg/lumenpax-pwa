"use client";

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  loginAdminAction,
  logoutAdminAction,
  checkAdminSessionAction,
  getAdminIntentionsAction,
  upsertGlobalCauseAction,
  deleteIntentionAction,
  toggleIntentionPublicAction,
  incrementIntentionPrayersAction,
  generateParishKeyAction,
  generateCustodianKeyAction,
  generateVigilKeyAction,
  getAdminTelemetryAction,
  resetAdminTelemetryAction,
  createSaintDevotionAction,
  upsertSaintTranslationAction,
  type IntentionItemAdmin,
  type TelemetryData,
} from './actions';
import { supabase } from '@/lib/supabase';
import { safeSetItem, safeRemoveItem } from '@/lib/safeStorage';
import { formatSaintTitle } from '@/lib/saints';
import LiturgicalImage from '@/components/LiturgicalImage';
import SearchHighlight from '@/components/SearchHighlight';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Search,
  X,
  Save,
  Check,
  RefreshCw,
  ArrowLeft,
  AlertCircle,
  Plus,
  BookOpen,
  Globe,
  Trash2,
  MessageSquare,
  Flame,
  Languages,
  Shield,
  Lock,
  Share2,
  Copy,
  BarChart3,
  Key,
  Mail,
  Eye,
  EyeOff,
  Star,
  Download,
  Zap,
  Handshake,
  Upload,
  CheckCircle2,
  Image as ImageIcon,
  Scissors,
  ExternalLink,
  Sparkles,
  Pause,
  CheckSquare,
  Square,
} from 'lucide-react';
import EstacionMecenazgoCrm from '@/components/admin/EstacionMecenazgoCrm';
import SaintImageCropperModal from '@/components/admin/SaintImageCropperModal';
import { BrandKitHeaderBlock, SocialDiffusionFactory } from '@/components/admin/Station1BrandAndSocial';
import type { WikipediaCandidateImage } from '@/lib/wikipediaExtractor';

interface SaintAdminItem {
  id: string;
  canonical_name: string;
  category: string;
  feast_date: string;
  image_url: string | null;
  is_published?: boolean;
  curation_status?: 'published' | 'pending_review' | 'needs_correction';
  patronage?: string;
  biography?: string;
  prayer?: string;
  title?: string;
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

import {
  SUPPORTED_LOCALES as CENTRAL_SUPPORTED_LOCALES,
  type SupportedLocale,
  LOCALE_NAMES,
  LOCALE_FLAGS,
} from '@/i18n';

const SUPPORTED_LOCALES = CENTRAL_SUPPORTED_LOCALES.map((code) => ({
  code,
  label: LOCALE_NAMES[code],
  flag: LOCALE_FLAGS[code],
}));

type SupportedLocaleCode = SupportedLocale;

const CATEGORY_LABELS: Record<string, string> = {
  health: 'Salud y Sanación',
  world_peace_wisdom: 'Paz en el Mundo',
  church_mission: 'Misión de la Iglesia',
  family_peace: 'Paz en la Familia',
  peace_family: 'Paz en la Familia',
  work_needs: 'Trabajo y Necesidades',
  departed: 'Eterno Descanso',
  thanksgiving: 'Acción de Gracias',
  vocations: 'Vocaciones',
  special: 'Emergencia Humanitaria',
};

const INITIAL_TRANSLATIONS: Record<string, TranslationFormData> = Object.fromEntries(
  SUPPORTED_LOCALES.map(({ code }) => [code, { title: '', patronage: '', biography: '', prayer: '' }])
);

const INITIAL_DEVOTION_FORM: NewDevotionForm = {
  canonical_name: '',
  feast_date: '',
  category: 'contemporaneo',
  image_url: '',
  translations: INITIAL_TRANSLATIONS,
};

type AdminStationTab = 'difusion' | 'moderacion' | 'llaves' | 'telemetria_santoral' | 'mecenazgo_crm';

export default function BunkerAdminPage() {
  const params = useParams();
  const locale = (params?.locale as string) || 'es';

  // Autenticación con Cookie HttpOnly y ADMIN_MASTER_KEY
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [accessKeyInput, setAccessKeyInput] = useState('');
  const [accessError, setAccessError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Navegación de Estaciones
  const [activeTab, setActiveTab] = useState<AdminStationTab>('difusion');

  // Notificaciones Toast
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // ESTACIÓN 1: DIFUSIÓN & CAUSAS EN 15 IDIOMAS
  const [intentions, setIntentions] = useState<IntentionItemAdmin[]>([]);
  const [selectedCause, setSelectedCause] = useState<IntentionItemAdmin | null>(null);
  const [diffLocale, setDiffLocale] = useState<SupportedLocaleCode>('es');
  const [previewFormat, setPreviewFormat] = useState<'post' | 'story'>('post');
  const [copiedAction, setCopiedAction] = useState<string | null>(null);

  // Modal para Crear Causa Oficial del Mundo
  const [isNewCauseOpen, setIsNewCauseOpen] = useState(false);
  const [newCauseTitle, setNewCauseTitle] = useState('');
  const [newCauseDesc, setNewCauseDesc] = useState('');
  const [newCauseCat, setNewCauseCat] = useState('world_peace_wisdom');
  const [newCauseLangTab, setNewCauseLangTab] = useState<SupportedLocaleCode>('es');
  const [newCauseTranslations, setNewCauseTranslations] = useState<Record<string, { title: string; description: string }>>(() =>
    Object.fromEntries(SUPPORTED_LOCALES.map(({ code }) => [code, { title: '', description: '' }]))
  );
  const [savingCause, setSavingCause] = useState(false);

  // ESTACIÓN 2: MODERACIÓN DEL MURO
  const [moderationCatFilter, setModerationCatFilter] = useState('all');
  const [moderationSearch, setModerationSearch] = useState('');
  const [intentionsLoading, setIntentionsLoading] = useState(false);

  // ESTACIÓN 3: EMISOR DE LLAVES
  const [generatedKeyResult, setGeneratedKeyResult] = useState<{
    key: string;
    role: 'custodian' | 'vigil' | 'parish';
    max_keys: number;
    emailTemplate: string;
  } | null>(null);
  const [isGeneratingKey, setIsGeneratingKey] = useState(false);

  // ESTACIÓN 4: TELEMETRÍA & SANTORAL
  const [subTabStation4, setSubTabStation4] = useState<'telemetria' | 'santoral'>('telemetria');
  const [telemetry, setTelemetry] = useState<TelemetryData | null>(null);
  const [telemetryLoading, setTelemetryLoading] = useState(false);

  // Santoral Sub-state
  const [saints, setSaints] = useState<SaintAdminItem[]>([]);
  const [pendingSaints, setPendingSaints] = useState<SaintAdminItem[]>([]);
  const [curationStationTab, setCurationStationTab] = useState<'pending' | 'published' | 'integrity'>('pending');
  const [selectedPendingBatchIds, setSelectedPendingBatchIds] = useState<string[]>([]);
  const [isBatchApproving, setIsBatchApproving] = useState(false);
  const [, setSaintsLoading] = useState(false);
  const [saintsSearch, setSaintsSearch] = useState('');
  const [santoralAuditLocale, setSantoralAuditLocale] = useState<SupportedLocaleCode>('es');
  const [inputUrls, setInputUrls] = useState<Record<string, string>>({});
  const [savingStatus, setSavingStatus] = useState<Record<string, 'idle' | 'saving' | 'saved' | 'error'>>({});
  const [isSyncingAllMissing, setIsSyncingAllMissing] = useState(false);

  // Filtros Avanzados y Curaduría 366 Días
  const [saintFilterStatus, setSaintFilterStatus] = useState<'all' | 'missing' | 'withImage'>('all');
  const [saintFilterMonth, setSaintFilterMonth] = useState<string>('all');
  const [saintFilterCategory, setSaintFilterCategory] = useState<string>('all');
  const [isSyncingCatalog, setIsSyncingCatalog] = useState(false);
  const [catalogSyncProgress, setCatalogSyncProgress] = useState<string | null>(null);

  // Búsqueda y Extracción Inteligente de Wikipedia para Curaduría
  const [wikiSearchSaintId, setWikiSearchSaintId] = useState<string | null>(null);
  const [wikiResults, setWikiResults] = useState<Record<string, WikipediaCandidateImage[]>>({});
  const [wikiLoadingId, setWikiLoadingId] = useState<string | null>(null);
  const [wikiCustomQueries, setWikiCustomQueries] = useState<Record<string, string>>({});
  const [isExtractingBatch, setIsExtractingBatch] = useState(false);
  const [batchExtractProgress, setBatchExtractProgress] = useState<string | null>(null);
  const [isAutoApprovingBatch, setIsAutoApprovingBatch] = useState(false);
  const [autoApproveProgress, setAutoApproveProgress] = useState<string | null>(null);

  // Estudio / Modal de Encuadre Litúrgico (Proporción 3:4)
  const [cropperModalOpen, setCropperModalOpen] = useState(false);
  const [selectedSaintForCrop, setSelectedSaintForCrop] = useState<SaintAdminItem | null>(null);
  const [cropInitialSource, setCropInitialSource] = useState<string | null>(null);

  // Diálogos de Santoral
  const [isSaintDialogOpen, setIsSaintDialogOpen] = useState(false);
  const [devotionForm, setDevotionForm] = useState<NewDevotionForm>(INITIAL_DEVOTION_FORM);
  const [devotionLangTab, setDevotionLangTab] = useState<SupportedLocaleCode>('es');
  const [isSubmittingDevotion, setIsSubmittingDevotion] = useState(false);
  const [devotionError, setDevotionError] = useState<string | null>(null);

  // Modal de traducción de santos
  const [transDialogOpen, setTransDialogOpen] = useState(false);
  const [selectedSaintForTrans, setSelectedSaintForTrans] = useState<SaintAdminItem | null>(null);
  const [transLang, setTransLang] = useState('es');
  const [transTitle, setTransTitle] = useState('');
  const [transPatronage, setTransPatronage] = useState('');
  const [transBio, setTransBio] = useState('');
  const [transPrayer, setTransPrayer] = useState('');
  const [transLoading, setTransLoading] = useState(false);
  const [transSaving, setTransSaving] = useState(false);

  // Notificación IndexNow (Bing, Copilot, ChatGPT Search)
  const [indexNowLoading, setIndexNowLoading] = useState(false);
  const [indexNowFeedback, setIndexNowFeedback] = useState<string | null>(null);

  const handleTriggerIndexNow = async () => {
    setIndexNowLoading(true);
    setIndexNowFeedback(null);
    try {
      const res = await fetch('/api/indexnow', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setIndexNowFeedback(`⚡ ¡Éxito! ${data.urlCount} URLs principales en 15 idiomas notificadas a Bing, Copilot y ChatGPT Search.`);
      } else {
        setIndexNowFeedback(`⚠️ IndexNow: ${data.message || 'Error al notificar URLs'}`);
      }
    } catch {
      setIndexNowFeedback(`❌ Error de conexión al notificar a IndexNow`);
    } finally {
      setIndexNowLoading(false);
      setTimeout(() => setIndexNowFeedback(null), 8000);
    }
  };

  // Auto-cierre de Toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4500);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Carga de Datos Completa
  const loadIntentions = useCallback(async () => {
    setIntentionsLoading(true);
    const res = await getAdminIntentionsAction();
    setIntentionsLoading(false);
    if (res.success && res.data) {
      setIntentions(res.data);
      if (!selectedCause && res.data.length > 0) {
        setSelectedCause(res.data[0]);
      }
    }
  }, [selectedCause]);

  const loadTelemetry = useCallback(async () => {
    setTelemetryLoading(true);
    const res = await getAdminTelemetryAction();
    setTelemetryLoading(false);
    if (res.success && res.data) {
      setTelemetry(res.data);
    }
  }, []);

  const handleResetTelemetry = async () => {
    if (
      !confirm(
        '¿Deseas reiniciar toda la telemetría, métricas históricas y contadores de oración a cero?\n\nEsta acción limpiará los registros de daily_metrics y reiniciará los contadores de cirios y oraciones acumuladas.'
      )
    ) {
      return;
    }
    setTelemetryLoading(true);
    try {
      const res = await resetAdminTelemetryAction();
      if (res.success) {
        setToast({ type: 'success', message: res.message || '✓ Telemetría reiniciada a cero.' });
        await loadTelemetry();
      } else {
        setToast({ type: 'error', message: res.error || 'Error al reiniciar telemetría.' });
      }
    } catch {
      setToast({ type: 'error', message: 'Error de conexión al reiniciar la telemetría.' });
    } finally {
      setTelemetryLoading(false);
    }
  };

  const loadSaints = useCallback(async () => {
    setSaintsLoading(true);
    try {
      const res = await fetch('/api/admin/saints/curation');
      if (res.ok) {
        const json = await res.json();
        if (json.success) {
          setSaints(json.published || []);
          setPendingSaints(json.pending || []);
          const map: Record<string, string> = {};
          [...(json.published || []), ...(json.pending || [])].forEach((s: SaintAdminItem) => {
            map[s.id] = s.image_url || '';
          });
          setInputUrls((prev) => ({ ...prev, ...map }));
          setSaintsLoading(false);
          return;
        }
      }

      // Fallback
      const { data } = await supabase
        .from('saints_catalog')
        .select('id, canonical_name, category, feast_date, image_url')
        .order('canonical_name', { ascending: true });
      if (data) {
        const res = await fetch('/api/admin/saints/curation', { cache: 'no-store' });
        if (res.ok) {
          const json = await res.json();
          if (json.success) {
            const pub = (json.published || []) as SaintAdminItem[];
            const pend = (json.pending || []) as SaintAdminItem[];
            setSaints(pub);
            setPendingSaints(pend);
            const map: Record<string, string> = {};
            [...pub, ...pend].forEach((s) => {
              map[s.id] = s.image_url || '';
            });
            setInputUrls((prev) => ({ ...prev, ...map }));
            return;
          }
        }
        setSaints(data.map((s) => ({ ...s, is_published: true, curation_status: 'published' as const })));
        const map: Record<string, string> = {};
        data.forEach((s) => {
          map[s.id] = s.image_url || '';
        });
        setInputUrls((prev) => ({ ...prev, ...map }));
        setPendingSaints([]);
      }
    } catch {
      // Fallback silencioso
    } finally {
      setSaintsLoading(false);
    }
  }, []);

  const loadAllData = useCallback(() => {
    loadIntentions();
    loadTelemetry();
    loadSaints();
  }, [loadIntentions, loadTelemetry, loadSaints]);

  // Comprobar sesión de cookie HttpOnly al montar
  useEffect(() => {
    async function checkSession() {
      setCheckingAuth(true);
      try {
        const res = await checkAdminSessionAction();
        if (res.is_team_device) {
          setIsUnlocked(true);
          loadAllData();
        }
      } finally {
        setCheckingAuth(false);
      }
    }
    checkSession();
  }, [loadAllData]);

  // Manejo de Login en el Búnker
  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setAccessError(null);
    const cleanKey = accessKeyInput.trim();
    if (!cleanKey) {
      setAccessError('Por favor ingresa la llave maestra de administración.');
      return;
    }

    setIsLoggingIn(true);
    try {
      const res = await loginAdminAction(cleanKey);
      if (res.success) {
        setIsUnlocked(true);
        safeSetItem('lumenpax_team_device', 'true');
        setAccessKeyInput('');
        setToast({ type: 'success', message: '🛡️ Sesión administrativa autenticada correctamente.' });
        loadAllData();
      } else {
        setAccessError(res.error || 'Llave administrativa no autorizada.');
      }
    } catch {
      setAccessError('Error al validar la llave de acceso.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Manejo de Logout
  const handleLock = async () => {
    await logoutAdminAction();
    setIsUnlocked(false);
    safeRemoveItem('lumenpax_team_device');
    setToast({ type: 'success', message: 'Sesión administrativa cerrada.' });
  };

  // Helper para copiar al portapapeles
  const copyToClipboard = async (text: string, actionId: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAction(actionId);
      setTimeout(() => setCopiedAction(null), 3000);
      setToast({ type: 'success', message: '✓ Copiado al portapapeles.' });
    } catch {
      setToast({ type: 'error', message: 'Error al copiar al portapapeles.' });
    }
  };

  // =========================================================================
  // HANDLERS ESTACIÓN 1: DIFUSIÓN & CAUSAS
  // =========================================================================
  const getActiveCauseTitle = (cause: IntentionItemAdmin | null, lang: SupportedLocaleCode): string => {
    if (!cause) return '';
    const localized = cause.translations_json?.[lang]?.title;
    if (localized && localized.trim()) return localized.trim();
    return cause.title || '';
  };

  const handleSaveNewGlobalCause = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCauseTitle.trim()) {
      setToast({ type: 'error', message: 'El título de la causa es obligatorio.' });
      return;
    }
    setSavingCause(true);
    const res = await upsertGlobalCauseAction({
      title: newCauseTitle.trim(),
      description: newCauseDesc.trim() || 'Cirio oficial de oración comunitaria en LumenPax.',
      category_key: newCauseCat,
      translations_json: newCauseTranslations,
    });
    setSavingCause(false);

    if (res.success && res.cause) {
      setToast({ type: 'success', message: '✓ Intención del Santo Padre registrada con éxito.' });
      setIsNewCauseOpen(false);
      setNewCauseTitle('');
      setNewCauseDesc('');
      loadIntentions();
      setSelectedCause(res.cause as IntentionItemAdmin);
    } else {
      setToast({ type: 'error', message: res.error || 'Error al crear la causa.' });
    }
  };

  // =========================================================================
  // HANDLERS ESTACIÓN 2: MODERACIÓN
  // =========================================================================
  const handleDeleteIntention = async (id: string, textSnippet: string) => {
    if (!confirm(`¿Eliminar permanentemente esta intención del muro comunitario?\n\n"${textSnippet}"`)) {
      return;
    }
    const res = await deleteIntentionAction(id);
    if (res.success) {
      setIntentions((prev) => prev.filter((i) => i.id !== id));
      setToast({ type: 'success', message: 'Intención eliminada permanentemente.' });
    } else {
      setToast({ type: 'error', message: res.error || 'Error al eliminar la intención.' });
    }
  };

  const handleTogglePublic = async (id: string, currentPublic: boolean) => {
    const res = await toggleIntentionPublicAction(id, !currentPublic);
    if (res.success) {
      setIntentions((prev) =>
        prev.map((i) => (i.id === id ? { ...i, is_public: !currentPublic } : i))
      );
      setToast({
        type: 'success',
        message: !currentPublic ? 'Intención visible en el muro.' : 'Intención ocultada del muro.',
      });
    } else {
      setToast({ type: 'error', message: res.error || 'Error al alternar visibilidad.' });
    }
  };

  const handleIncrementPrayers = async (id: string) => {
    const res = await incrementIntentionPrayersAction(id, 10);
    if (res.success && res.newPrayers !== undefined) {
      setIntentions((prev) =>
        prev.map((i) => (i.id === id ? { ...i, prayers_count: res.newPrayers } : i))
      );
      if (selectedCause?.id === id) {
        setSelectedCause((prev) => (prev ? { ...prev, prayers_count: res.newPrayers } : null));
      }
      setToast({ type: 'success', message: '⭐ +10 oraciones sumadas a la intención comunitaria.' });
    } else {
      setToast({ type: 'error', message: res.error || 'Error al sumar a la intención comunitaria.' });
    }
  };

  // =========================================================================
  // HANDLERS ESTACIÓN 3: EMISOR DE LLAVES
  // =========================================================================
  const handleGenerateKey = async (type: 'custodian' | 'vigil' | 'parish') => {
    setIsGeneratingKey(true);
    let res;
    if (type === 'parish') {
      res = await generateParishKeyAction();
    } else if (type === 'vigil') {
      res = await generateVigilKeyAction();
    } else {
      res = await generateCustodianKeyAction();
    }
    setIsGeneratingKey(false);

    if (res.success && res.key && res.role !== undefined && res.max_keys !== undefined) {
      setGeneratedKeyResult({
        key: res.key,
        role: res.role,
        max_keys: res.max_keys,
        emailTemplate: res.emailTemplate || '',
      });
      setToast({ type: 'success', message: `✓ Llave ${res.key} emitida con éxito.` });
    } else {
      setToast({ type: 'error', message: res.error || 'Error al emitir la llave.' });
    }
  };

  // =========================================================================
  // HANDLERS SANTORAL
  // =========================================================================
  const handleSyncMissingImages = async () => {
    setIsSyncingAllMissing(true);
    setToast({ type: 'success', message: 'Iniciando sincronización de retratos oficiales en segundo plano...' });
    try {
      const res = await fetch('/api/admin/saint-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ syncAllMissing: true }),
      });
      const data = await res.json();
      if (data.success) {
        setToast({
          type: 'success',
          message: data.message || `Sincronizados ${data.updatedCount || 0} retratos.`,
        });
        await loadSaints();
      } else {
        setToast({ type: 'error', message: data.error || 'Error al sincronizar imágenes.' });
      }
    } catch {
      setToast({ type: 'error', message: 'Error de conexión al sincronizar imágenes.' });
    } finally {
      setIsSyncingAllMissing(false);
    }
  };

  // Sincronización Maestra del Catálogo Canónico de 366 Días (557 Devociones)
  const handleSync366Catalog = async () => {
    if (!confirm('¿Sincronizar el catálogo maestro canónico de 366 días (557 devociones) en Supabase?\n\nEsto garantizará que todas las fechas del año tengan cobertura total y oraciones en los 15 idiomas, preservando las fotos ya curadas.')) {
      return;
    }

    setIsSyncingCatalog(true);
    setCatalogSyncProgress('Iniciando sincronización...');

    try {
      let offset = 0;
      let total = 557;

      while (offset < total) {
        setCatalogSyncProgress(`Sincronizando lote (${offset} de ${total} devociones)...`);
        const res = await fetch('/api/admin/sync-saints', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ offset, limit: 30 }),
        });

        const data = await res.json();
        if (!data.success) {
          throw new Error(data.error || 'Error al procesar lote');
        }

        total = data.total || 557;
        if (!data.nextOffset) {
          break;
        }
        offset = data.nextOffset;
      }

      setCatalogSyncProgress(null);
      setToast({ type: 'success', message: '✓ ¡Catálogo de 366 días (557 devociones) sincronizado con Supabase!' });
      await loadSaints();
    } catch (err: unknown) {
      setCatalogSyncProgress(null);
      const msg = err instanceof Error ? err.message : 'Error desconocido';
      setToast({ type: 'error', message: `Error de sincronización: ${msg}` });
    } finally {
      setIsSyncingCatalog(false);
    }
  };

  // Búsqueda y Extracción de Imágenes de Wikipedia para Curaduría
  const handleSearchWikipedia = async (saint: SaintAdminItem, customQ?: string) => {
    if (wikiSearchSaintId === saint.id && !customQ) {
      setWikiSearchSaintId(null);
      return;
    }
    setWikiSearchSaintId(saint.id);
    if (!customQ && wikiResults[saint.id] && wikiResults[saint.id].length > 0) return;

    setWikiLoadingId(saint.id);
    try {
      const q = (customQ !== undefined ? customQ : (wikiCustomQueries[saint.id] || '')).trim();
      const res = await fetch('/api/admin/wikipedia-extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          saintId: saint.id,
          canonicalName: saint.canonical_name,
          title: formatSaintTitle(saint.canonical_name, locale),
          category: saint.category,
          customQuery: q || undefined,
        }),
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.candidates)) {
        setWikiResults((prev) => ({ ...prev, [saint.id]: data.candidates }));
        if (data.candidates.length === 0) {
          setToast({
            type: 'error',
            message: `No se hallaron retratos directos en Wikipedia para "${saint.canonical_name}". Prueba un término alternativo arriba.`,
          });
        } else {
          setToast({
            type: 'success',
            message: `✓ Se extrajeron ${data.candidates.length} imágenes de Wikipedia para su revisión.`,
          });
        }
      } else {
        setToast({ type: 'error', message: data.error || 'Error al consultar Wikipedia.' });
      }
    } catch {
      setToast({ type: 'error', message: 'Error de conexión con el extractor de Wikipedia.' });
    } finally {
      setWikiLoadingId(null);
    }
  };

  // Aprobación directa en 1 clic de una imagen de Wikipedia para alojarla en Supabase
  const handleApproveWikipediaImage = async (saint: SaintAdminItem, candidate: WikipediaCandidateImage) => {
    setSavingStatus((prev) => ({ ...prev, [saint.id]: 'saving' }));
    setToast({
      type: 'success',
      message: `Optimizando y alojando retrato de "${saint.canonical_name}" en Supabase Storage...`,
    });

    try {
      const res = await fetch('/api/admin/saint-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          saintId: saint.id,
          canonicalName: saint.canonical_name,
          customImageUrl: candidate.url,
        }),
      });

      const data = await res.json();

      if (data.success && data.imageUrl) {
        const finalUrl = data.imageUrl.includes('?t=')
          ? data.imageUrl
          : `${data.imageUrl.split('?')[0]}?t=${Date.now()}`;

        setSaints((prev) =>
          prev.map((s) => (s.id === saint.id ? { ...s, image_url: finalUrl } : s))
        );
        setInputUrls((prev) => ({ ...prev, [saint.id]: finalUrl }));
        setSavingStatus((prev) => ({ ...prev, [saint.id]: 'saved' }));
        setToast({
          type: 'success',
          message: `✓ ¡Retrato oficial de "${candidate.articleTitle || saint.canonical_name}" aprobado y curado con éxito! (${data.sizeKb || ''} KB WebP)`,
        });
      } else {
        setSavingStatus((prev) => ({ ...prev, [saint.id]: 'error' }));
        setToast({ type: 'error', message: data.error || 'Error al guardar la imagen seleccionada.' });
      }
    } catch {
      setSavingStatus((prev) => ({ ...prev, [saint.id]: 'error' }));
      setToast({ type: 'error', message: 'Error de conexión al procesar la imagen.' });
    }
  };

  // Extracción por Lote de Wikipedia para todas las devociones pendientes
  const handleBatchExtractWikipedia = async () => {
    const pending = saints.filter(
      (s) => !s.image_url || s.image_url.includes('_default.jpg') || s.image_url.trim().length === 0
    );

    if (pending.length === 0) {
      setToast({ type: 'success', message: '¡Todas las devociones ya cuentan con imagen oficial curada!' });
      return;
    }

    if (
      !confirm(
        `¿Deseas extraer automáticamente imágenes de Wikipedia para las ${pending.length} devociones pendientes?\n\nLas imágenes se subirán al módulo de curaduría para que puedas revisarlas y aprobarlas con 1 clic.`
      )
    ) {
      return;
    }

    setIsExtractingBatch(true);
    setToast({ type: 'success', message: `Extrayendo candidatos de Wikipedia para ${pending.length} devociones...` });

    try {
      const CHUNK_SIZE = 15;
      let totalExtractedCount = 0;

      for (let i = 0; i < pending.length; i += CHUNK_SIZE) {
        const chunk = pending.slice(i, i + CHUNK_SIZE);
        setBatchExtractProgress(`${i + 1} - ${Math.min(i + CHUNK_SIZE, pending.length)} de ${pending.length}`);

        const res = await fetch('/api/admin/wikipedia-extract', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            items: chunk.map((s) => ({
              saintId: s.id,
              canonicalName: s.canonical_name,
              title: formatSaintTitle(s.canonical_name, locale),
              category: s.category,
            })),
          }),
        });

        const data = await res.json();
        if (data.success && data.results) {
          setWikiResults((prev) => ({ ...prev, ...data.results }));
          totalExtractedCount += Object.keys(data.results).length;
        }
      }

      setToast({
        type: 'success',
        message: `✓ ¡Extracción completada! Se cargaron candidatos para ${totalExtractedCount} devociones en el módulo de curaduría.`,
      });
    } catch {
      setToast({ type: 'error', message: 'Error durante la extracción por lote de Wikipedia.' });
    } finally {
      setIsExtractingBatch(false);
      setBatchExtractProgress(null);
    }
  };

  // Auto-Aprobar por Lote los retratos oficiales principales de Wikipedia ya cargados
  const handleBatchAutoApproveWikipedia = async () => {
    const candidatesToApprove: Array<{ saint: SaintAdminItem; candidate: WikipediaCandidateImage }> = [];

    for (const saint of saints) {
      const isPlaceholder =
        !saint.image_url || saint.image_url.includes('_default.jpg') || saint.image_url.trim().length === 0;
      if (isPlaceholder && wikiResults[saint.id] && wikiResults[saint.id].length > 0) {
        const lead = wikiResults[saint.id].find((c) => c.isLead) || wikiResults[saint.id][0];
        if (lead) {
          candidatesToApprove.push({ saint, candidate: lead });
        }
      }
    }

    if (candidatesToApprove.length === 0) {
      setToast({
        type: 'error',
        message: 'No hay candidatos de Wikipedia cargados en espera de aprobación. Haz clic en "Extraer de Wikipedia (Lote)" primero.',
      });
      return;
    }

    if (
      !confirm(
        `¿Aprobar y guardar automáticamente el retrato oficial de Wikipedia para ${candidatesToApprove.length} devociones?\n\nCada imagen será optimizada a 600x800 WebP con detección de rostro y alojada en Supabase Storage.`
      )
    ) {
      return;
    }

    setIsAutoApprovingBatch(true);
    let approvedCount = 0;

    for (let i = 0; i < candidatesToApprove.length; i++) {
      const { saint, candidate } = candidatesToApprove[i];
      setAutoApproveProgress(`${i + 1} / ${candidatesToApprove.length}`);

      try {
        const res = await fetch('/api/admin/saint-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            saintId: saint.id,
            canonicalName: saint.canonical_name,
            customImageUrl: candidate.url,
          }),
        });

        const data = await res.json();
        if (data.success && data.imageUrl) {
          const finalUrl = data.imageUrl.includes('?t=')
            ? data.imageUrl
            : `${data.imageUrl.split('?')[0]}?t=${Date.now()}`;

          setSaints((prev) =>
            prev.map((s) => (s.id === saint.id ? { ...s, image_url: finalUrl } : s))
          );
          approvedCount++;
        }
      } catch {
        // Continuar
      }
      await new Promise((r) => setTimeout(r, 200));
    }

    setIsAutoApprovingBatch(false);
    setAutoApproveProgress(null);
    setToast({
      type: 'success',
      message: `✓ ¡Se aprobaron y curaron ${approvedCount} de ${candidatesToApprove.length} imágenes con éxito!`,
    });
    await loadSaints();
  };

  // Subida Local desde el Computador con Apertura Inmediata del Estudio de Encuadre 3:4
  const handleFileUpload = (saintId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const saint = saints.find((s) => s.id === saintId);
    if (!saint) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        setSelectedSaintForCrop(saint);
        setCropInitialSource(dataUrl);
        setCropperModalOpen(true);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // Abrir Estudio de Encuadre Litúrgico para cualquier devoción o imagen
  const handleOpenCropperForSaint = (saint: SaintAdminItem, initialSrc?: string) => {
    const source = (initialSrc || inputUrls[saint.id] || saint.image_url || '').trim();
    setSelectedSaintForCrop(saint);
    setCropInitialSource(source || null);
    setCropperModalOpen(true);
  };

  const handleCropperSaved = (saintId: string, newImageUrl: string) => {
    const finalUrl = newImageUrl.includes('?t=')
      ? newImageUrl
      : `${newImageUrl.split('?')[0]}?t=${Date.now()}`;

    setSaints((prev) =>
      prev.map((s) => (s.id === saintId ? { ...s, image_url: finalUrl } : s))
    );
    setInputUrls((prev) => ({ ...prev, [saintId]: finalUrl }));
    setToast({
      type: 'success',
      message: '✓ Retrato oficial guardado con encuadre litúrgico perfecto.',
    });
  };

  const handleUpdateSaintImage = async (id: string, overrideUrl?: string) => {
    const cleanUrl = (overrideUrl !== undefined ? overrideUrl : (inputUrls[id] || '')).trim();
    const saint = saints.find((s) => s.id === id);
    setSavingStatus((prev) => ({ ...prev, [id]: 'saving' }));

    // Si es enlace externo HTTP (no data URL), verificar con preflight antes de guardar
    if (cleanUrl.startsWith('http')) {
      try {
        await new Promise((resolve, reject) => {
          const testImg = new window.Image();
          testImg.onload = resolve;
          testImg.onerror = () => reject(new Error('Enlace inaccesible o bloqueado por el servidor de origen.'));
          testImg.src = cleanUrl;
          setTimeout(() => resolve(true), 3500); // Timeout preventivo
        });
      } catch (err: unknown) {
        setSavingStatus((prev) => ({ ...prev, [id]: 'error' }));
        const msg = err instanceof Error ? err.message : 'Error preflight';
        setToast({ type: 'error', message: `Preflight fallido: ${msg}` });
        return;
      }
    }

    try {
      // Pasa siempre por /api/admin/saint-image para optimizar a WebP y alojar en Supabase Storage (sacred_art)
      const res = await fetch('/api/admin/saint-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          saintId: id,
          canonicalName: saint?.canonical_name || '',
          customImageUrl: cleanUrl || undefined,
        }),
      });

      const data = await res.json();

      if (data.success && data.imageUrl) {
        const finalUrl = data.imageUrl.includes('?t=')
          ? data.imageUrl
          : `${data.imageUrl.split('?')[0]}?t=${Date.now()}`;

        setSaints((prev) =>
          prev.map((s) => (s.id === id ? { ...s, image_url: finalUrl } : s))
        );
        setInputUrls((prev) => ({ ...prev, [id]: finalUrl }));
        setSavingStatus((prev) => ({ ...prev, [id]: 'saved' }));
        setToast({
          type: 'success',
          message: `✓ Imagen optimizada (600x800 WebP${data.sizeKb ? `, ${data.sizeKb} KB` : ''}) y guardada en sacred_art.`,
        });
        setTimeout(() => setSavingStatus((prev) => ({ ...prev, [id]: 'idle' })), 2500);
      } else {
        setSavingStatus((prev) => ({ ...prev, [id]: 'error' }));
        setToast({ type: 'error', message: data.error || 'Error al procesar la imagen.' });
      }
    } catch (err: unknown) {
      setSavingStatus((prev) => ({ ...prev, [id]: 'error' }));
      const msg = err instanceof Error ? err.message : 'Error de conexión';
      setToast({ type: 'error', message: `Fallo al optimizar imagen: ${msg}` });
    }
  };

  const handleApproveSaint = async (saint: SaintAdminItem) => {
    try {
      const res = await fetch('/api/admin/saints/curation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'approve', saintId: saint.id }),
      });
      const data = await res.json();
      if (data.success) {
        setToast({ type: 'success', message: `✓ ${saint.canonical_name} aprobada y publicada en la PWA.` });
        await loadSaints();
      } else {
        setToast({ type: 'error', message: data.error || 'Error al aprobar devoción.' });
      }
    } catch {
      setToast({ type: 'error', message: 'Error de conexión al aprobar devoción.' });
    }
  };

  const handleBatchApprovePending = async () => {
    if (selectedPendingBatchIds.length === 0) return;
    setIsBatchApproving(true);
    try {
      const res = await fetch('/api/admin/saints/curation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'batch_approve', saintIds: selectedPendingBatchIds }),
      });
      const data = await res.json();
      if (data.success) {
        setToast({
          type: 'success',
          message: `✓ ${data.approvedCount || selectedPendingBatchIds.length} devociones aprobadas y publicadas en lote.`,
        });
        setSelectedPendingBatchIds([]);
        await loadSaints();
      } else {
        setToast({ type: 'error', message: data.error || 'Error en aprobación por lote.' });
      }
    } catch {
      setToast({ type: 'error', message: 'Error de red en aprobación por lote.' });
    } finally {
      setIsBatchApproving(false);
    }
  };

  const handleUnpublishSaint = async (saint: SaintAdminItem) => {
    try {
      const res = await fetch('/api/admin/saints/curation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'unpublish', saintId: saint.id }),
      });
      const data = await res.json();
      if (data.success) {
        setToast({ type: 'success', message: `⏸️ ${saint.canonical_name} retirada a borrador / revisión.` });
        await loadSaints();
      } else {
        setToast({ type: 'error', message: data.error || 'Error al retirar devoción.' });
      }
    } catch {
      setToast({ type: 'error', message: 'Error de conexión al retirar devoción.' });
    }
  };

  const handleOpenTranslationDialog = async (saint: SaintAdminItem, targetLang = 'es') => {
    setSelectedSaintForTrans(saint);
    setTransLang(targetLang);
    setTransDialogOpen(true);
    setTransLoading(true);
    try {
      const { data } = await supabase
        .from('saints_translations')
        .select('title, biography, patronage, prayer')
        .eq('saint_id', saint.id)
        .eq('language_code', targetLang.toLowerCase())
        .maybeSingle();

      if (data) {
        setTransTitle(data.title || formatSaintTitle(saint.canonical_name, targetLang) || saint.canonical_name);
        setTransBio(data.biography || '');
        setTransPatronage(data.patronage || '');
        setTransPrayer(data.prayer || '');
      } else {
        setTransTitle(formatSaintTitle(saint.canonical_name, targetLang) || saint.canonical_name);
        setTransBio('');
        setTransPatronage('');
        setTransPrayer('');
      }
    } finally {
      setTransLoading(false);
    }
  };

  const handleSaveTranslation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSaintForTrans || !transTitle.trim()) return;
    setTransSaving(true);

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
      setToast({ type: 'success', message: `✓ Traducción (${transLang.toUpperCase()}) guardada.` });
      setTransDialogOpen(false);
    } else {
      setToast({ type: 'error', message: res.error || 'Error al guardar traducción.' });
    }
  };

  const handleSaveDevotion = async (e: React.FormEvent) => {
    e.preventDefault();
    setDevotionError(null);
    if (!devotionForm.canonical_name.trim()) {
      setDevotionError('El Nombre Canónico es obligatorio.');
      return;
    }
    const cleanFeast = devotionForm.feast_date.trim();
    if (!/^(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/.test(cleanFeast)) {
      setDevotionError('La Fecha debe cumplir el formato MM-DD (ej: 10-28).');
      return;
    }

    setIsSubmittingDevotion(true);
    const esTitle = devotionForm.translations.es?.title.trim() || devotionForm.canonical_name.trim();

    const translationRows = SUPPORTED_LOCALES.map(({ code }) => {
      const tr = devotionForm.translations[code] || { title: '', patronage: '', biography: '', prayer: '' };
      const rawTitle = tr.title.trim();
      const finalTitle = rawTitle || formatSaintTitle(esTitle, code) || esTitle;
      const finalBio = tr.biography.trim() || (code !== 'es' ? devotionForm.translations.es?.biography.trim() : '') || null;
      const finalPatronage = tr.patronage.trim() || (code !== 'es' ? devotionForm.translations.es?.patronage.trim() : '') || null;
      const finalPrayer = tr.prayer.trim() || (code !== 'es' ? devotionForm.translations.es?.prayer.trim() : '') || null;

      return {
        language_code: code,
        title: finalTitle,
        biography: finalBio,
        patronage: finalPatronage,
        prayer: finalPrayer,
      };
    });

    const res = await createSaintDevotionAction({
      canonical_name: devotionForm.canonical_name.trim(),
      feast_date: cleanFeast,
      category: devotionForm.category,
      image_url: devotionForm.image_url.trim() || null,
      translations: translationRows,
    });
    setIsSubmittingDevotion(false);

    if (res.success) {
      setToast({ type: 'success', message: '✓ Nueva devoción creada en el catálogo.' });
      setIsSaintDialogOpen(false);
      setDevotionForm(INITIAL_DEVOTION_FORM);
      loadSaints();
    } else {
      setDevotionError(res.error || 'Error al registrar devoción.');
    }
  };

  // =========================================================================
  // PANTALLA DE ACCESO / BLOQUEO (BÚNKER CRIPTOGRÁFICO)
  // =========================================================================
  if (checkingAuth) {
    return (
      <main className="min-h-screen bg-[#FDFBF7] dark:bg-[#121214] flex items-center justify-center p-4">
        <div className="flex flex-col items-center gap-3 text-[#4A463F] dark:text-[#E4E4E7]">
          <RefreshCw size={24} className="animate-spin text-[#78530D] dark:text-[#D4AF37]" aria-hidden="true" />
          <span className="text-sm font-serif tracking-wider">Verificando credenciales del búnker...</span>
        </div>
      </main>
    );
  }

  if (!isUnlocked) {
    return (
      <main className="min-h-screen bg-[#FDFBF7] dark:bg-[#121214] text-[#111113] dark:text-[#F4F4F5] flex flex-col justify-center items-center p-4">
        <div className="w-full max-w-md bg-[#FDFBF7] dark:bg-[#18181B] border border-[#D6CFC2] dark:border-[#D4AF37]/30 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none" />

          <div className="flex flex-col items-center text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/15 border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] mb-2 shadow-inner">
              <Shield size={28} aria-hidden="true" />
            </div>
            <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#111113] dark:text-[#F4F4F5]">
              Búnker Administrativo
            </h1>
            <p className="text-sm text-[#4A463F] dark:text-[#E4E4E7] max-w-xs leading-relaxed">
              Acceso restringido para el equipo de custodia y difusión de LumenPax.
            </p>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <label htmlFor="adminKey" className="block text-xs sm:text-sm font-semibold text-[#4A463F] dark:text-[#E4E4E7] uppercase tracking-wider mb-2">
                Llave Maestra de Administración
              </label>
              <div className="relative">
                <input
                  id="adminKey"
                  type="password"
                  value={accessKeyInput}
                  onChange={(e) => setAccessKeyInput(e.target.value)}
                  placeholder="Introduce la ADMIN_MASTER_KEY..."
                  className="w-full bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-sm text-[#111113] dark:text-[#F4F4F5] outline-none transition-colors"
                  autoComplete="off"
                  disabled={isLoggingIn}
                />
                <Lock size={16} className="absolute right-3.5 top-3.5 text-[#4A463F] dark:text-[#E4E4E7]" aria-hidden="true" />
              </div>
            </div>

            {accessError && (
              <div role="alert" className="p-3 rounded-xl bg-red-500/10 dark:bg-red-950/40 border border-red-500/40 dark:border-red-800/50 text-red-700 dark:text-red-300 text-sm flex items-center gap-2">
                <AlertCircle size={15} className="shrink-0" aria-hidden="true" />
                <span>{accessError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-[#D4AF37] hover:bg-[#C29B27] text-[#111113] font-semibold py-3 px-4 rounded-xl text-sm uppercase tracking-wider transition-all cursor-pointer shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoggingIn ? (
                <>
                  <RefreshCw size={14} className="animate-spin" aria-hidden="true" />
                  <span>Validando Búnker...</span>
                </>
              ) : (
                <>
                  <Shield size={16} aria-hidden="true" />
                  <span>Autenticar y Desbloquear</span>
                </>
              )}
            </button>
          </form>

          <div className="pt-4 border-t border-[#D6CFC2] dark:border-zinc-800 text-center">
            <Link
              href={`/${locale}`}
              className="text-sm text-[#78530D] dark:text-[#E5C158] hover:underline transition-colors inline-flex items-center gap-1 font-medium"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Volver al Altar</span>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // =========================================================================
  // VISTA PRINCIPAL DEL BÚNKER (4 ESTACIONES)
  // =========================================================================
  const activeTitle = getActiveCauseTitle(selectedCause, diffLocale);
  const baseOgUrl = selectedCause
    ? `/api/og/causa?title=${encodeURIComponent(activeTitle)}&category=${selectedCause.category_key || 'world_peace_wisdom'}&locale=${diffLocale}&prayers=${selectedCause.prayers_count ?? 0}`
    : '';
  const activeOgUrl = baseOgUrl ? `${baseOgUrl}&format=${previewFormat}` : '';

  const filteredModerationIntentions = intentions.filter((i) => {
    const trans = i.translations_json as Record<string, unknown> | null;
    if (moderationCatFilter === 'flagged') {
      const isFlagged =
        trans?.moderation_status === 'flagged' ||
        (typeof trans?.reports_count === 'number' && Number(trans.reports_count) >= 3);
      if (!isFlagged) return false;
    } else if (moderationCatFilter !== 'all' && i.category_key !== moderationCatFilter) {
      return false;
    }
    if (moderationSearch.trim()) {
      const q = moderationSearch.toLowerCase();
      const matchTitle = (i.title || '').toLowerCase().includes(q);
      const matchDesc = (i.description || '').toLowerCase().includes(q);
      const matchAuthor = (i.author || '').toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchAuthor) return false;
    }
    return true;
  });

  return (
    <main className="min-h-screen bg-[#121214] text-[#F4F4F5] p-4 sm:p-6 lg:p-8 font-sans pb-28">
      {/* Toast Flotante */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl shadow-2xl border flex items-center gap-2.5 transition-all animate-in fade-in slide-in-from-bottom-5 ${
            toast.type === 'success'
              ? 'bg-[#18181B] border-[#D4AF37] text-[#D4AF37]'
              : 'bg-red-950/90 border-red-700 text-red-200'
          }`}
        >
          {toast.type === 'success' ? <Check size={16} /> : <AlertCircle size={16} />}
          <span className="text-xs sm:text-sm font-medium">{toast.message}</span>
        </div>
      )}

      <div className="max-w-6xl mx-auto space-y-6">
        {/* Cabecera del Búnker */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Link
                href={`/${locale}`}
                className="text-sm text-[#E4E4E7] hover:text-[#D4AF37] flex items-center gap-1 transition-colors"
              >
                <ArrowLeft size={14} />
                <span>Volver al Altar</span>
              </Link>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#F4F4F5] flex items-center gap-2.5 flex-wrap">
              <span>🛡️ Centro de Mando — LumenPax</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#D4AF37] text-[#111113] font-sans uppercase font-bold tracking-wider">
                Búnker
              </span>
            </h1>
            <p className="text-sm text-[#E4E4E7] mt-1">
              Fábrica multilingüe de difusión, moderación litúrgica, emisor de llaves y telemetría comunitaria.
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={handleTriggerIndexNow}
              disabled={indexNowLoading}
              className="px-3.5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-md disabled:opacity-50 active:scale-98"
              title="Notificar lote de URLs principales de www.lumenpax.org en 15 idiomas a Bing y ChatGPT Search"
            >
              <Zap size={14} className={indexNowLoading ? 'animate-spin' : ''} />
              <span>{indexNowLoading ? 'Notificando...' : '⚡ Notificar URLs a Bing / ChatGPT (IndexNow)'}</span>
            </button>

            <button
              type="button"
              onClick={loadAllData}
              className="px-3.5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs sm:text-sm font-semibold text-[#F4F4F5] transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Refrescar datos"
            >
              <RefreshCw size={14} className={intentionsLoading || telemetryLoading ? 'animate-spin' : ''} />
              <span>Refrescar</span>
            </button>

            <button
              type="button"
              onClick={handleLock}
              className="px-3.5 py-2.5 rounded-xl bg-red-950/40 hover:bg-red-900/50 text-red-300 border border-red-800/40 text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Cerrar sesión de equipo"
            >
              <Lock size={14} />
              <span>Bloquear Búnker</span>
            </button>
          </div>
        </header>

        {/* Notificación Feedback de IndexNow */}
        {indexNowFeedback && (
          <div className="p-3.5 rounded-xl bg-[#18181B] border border-[#D4AF37]/50 text-sm font-mono text-[#E5C158] shadow-xl flex items-center justify-between gap-3 animate-in fade-in duration-200">
            <span>{indexNowFeedback}</span>
            <button
              type="button"
              onClick={() => setIndexNowFeedback(null)}
              className="text-[#E4E4E7] hover:text-white p-1"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {/* NAVEGACIÓN PRINCIPAL DE LAS 4 ESTACIONES */}
        <nav className="flex items-center gap-2 border-b border-zinc-800 pb-3 flex-wrap">
          <button
            type="button"
            onClick={() => setActiveTab('difusion')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'difusion'
                ? 'bg-[#D4AF37] text-[#111113] shadow-md font-bold'
                : 'bg-zinc-900 border border-zinc-800 text-[#E4E4E7] hover:text-white'
            }`}
          >
            <Share2 size={16} />
            <span>1. Difusión & Causas (15 Idiomas)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('moderacion')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'moderacion'
                ? 'bg-[#D4AF37] text-[#111113] shadow-md font-bold'
                : 'bg-zinc-900 border border-zinc-800 text-[#E4E4E7] hover:text-white'
            }`}
          >
            <MessageSquare size={16} />
            <span>2. Moderación del Muro ({intentions.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('llaves')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'llaves'
                ? 'bg-[#D4AF37] text-[#111113] shadow-md font-bold'
                : 'bg-zinc-900 border border-zinc-800 text-[#E4E4E7] hover:text-white'
            }`}
          >
            <Key size={16} />
            <span>3. Emisor de Llaves</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('telemetria_santoral')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'telemetria_santoral'
                ? 'bg-[#D4AF37] text-[#111113] shadow-md font-bold'
                : 'bg-zinc-900 border border-zinc-800 text-[#E4E4E7] hover:text-white'
            }`}
          >
            <BarChart3 size={16} />
            <span>4. Telemetría & Santoral</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('mecenazgo_crm')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'mecenazgo_crm'
                ? 'bg-[#D4AF37] text-[#111113] shadow-md font-bold'
                : 'bg-zinc-900 border border-zinc-800 text-[#E4E4E7] hover:text-white'
            }`}
          >
            <Handshake size={16} />
            <span>5. Prospección, Mecenazgo & Secretaría (15 Idiomas)</span>
          </button>
        </nav>

        {/* ================================================================= */}
        {/* ESTACIÓN 1: DIFUSIÓN & CAUSAS EN 15 IDIOMAS                       */}
        {/* ================================================================= */}
        {activeTab === 'difusion' && (
          <section className="space-y-6">
            {/* Cabecera Plegable: Kit de Identidad Visual y Apertura de Perfiles */}
            <BrandKitHeaderBlock
              diffLocale={diffLocale}
              onCopied={(message) => setToast({ type: 'success', message })}
              onCopyError={(message) => setToast({ type: 'error', message })}
            />

            {/* Barra de Herramientas de Causa */}
            <div className="bg-[#18181B] border border-zinc-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1 max-w-md">
                <label className="block text-xs sm:text-sm font-semibold text-[#E4E4E7] uppercase tracking-wider mb-1.5">
                  Seleccionar Intención del Santo Padre a Difundir
                </label>
                <select
                  value={selectedCause?.id || ''}
                  onChange={(e) => {
                    const match = intentions.find((i) => i.id === e.target.value);
                    if (match) setSelectedCause(match);
                  }}
                  className="w-full bg-[#121214] border border-zinc-700 text-[#F4F4F5] rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#D4AF37]"
                >
                  {intentions.map((i) => (
                    <option key={i.id} value={i.id}>
                      {i.is_global_cause ? '🌍 [Papa] ' : ''}
                      {i.title} ({i.prayers_count || 0} oraciones)
                    </option>
                  ))}
                </select>
                <p className="text-xs sm:text-sm text-[#E4E4E7] mt-1.5 font-serif leading-relaxed">
                  Aquí se cargarán exclusivamente las peticiones oficiales de la Red Mundial de Oración del Papa León XIV y sus llamados de urgencia (ej. Ángelus, X/Twitter).
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => setIsNewCauseOpen(true)}
                  className="bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <Plus size={14} />
                  <span>+ Registrar Intención del Santo Padre</span>
                </button>
              </div>
            </div>

            {selectedCause ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Panel Izquierdo: Vista Previa de la Tarjeta */}
                <div className="lg:col-span-5 bg-[#18181B] border border-zinc-800 rounded-2xl p-6 space-y-4 self-start">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h2 className="text-sm font-bold text-[#F4F4F5] uppercase tracking-wider flex items-center gap-2">
                      <Flame size={16} className="text-[#D4AF37]" />
                      <span>Vista Previa Tarjeta Open Graph</span>
                    </h2>

                    {/* Selector de Formato 4:5 vs 9:16 */}
                    <div className="flex items-center gap-1 bg-[#121214] p-1 rounded-lg border border-zinc-800">
                      <button
                        type="button"
                        onClick={() => setPreviewFormat('post')}
                        className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors ${
                          previewFormat === 'post' ? 'bg-[#D4AF37] text-[#111113] font-bold' : 'text-[#E4E4E7] hover:text-white'
                        }`}
                      >
                        4:5 (X / Feed)
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewFormat('story')}
                        className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors ${
                          previewFormat === 'story' ? 'bg-[#D4AF37] text-[#111113] font-bold' : 'text-[#E4E4E7] hover:text-white'
                        }`}
                      >
                        9:16 (Stories)
                      </button>
                    </div>
                  </div>

                  {/* Render de Tarjeta OG */}
                  <div className="bg-[#121214] border border-zinc-800 rounded-xl p-3 flex justify-center items-center overflow-hidden">
                    <div
                      className={`relative rounded-lg overflow-hidden border border-[#D4AF37]/30 shadow-xl ${
                        previewFormat === 'post' ? 'w-[320px] h-[400px]' : 'w-[250px] h-[444px]'
                      }`}
                    >
                      {activeOgUrl && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={activeOgUrl}
                          alt="Previsualización Causa"
                          className="w-full h-full object-contain bg-[#121214]"
                        />
                      )}
                    </div>
                  </div>

                  {/* Acciones de Descarga Directa */}
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <a
                      href={`${baseOgUrl}&format=post&download=1`}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold py-2.5 px-3 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Download size={14} />
                      <span>Descargar 4:5 (X)</span>
                    </a>
                    <a
                      href={`${baseOgUrl}&format=story&download=1`}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold py-2.5 px-3 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Download size={14} />
                      <span>Descargar 9:16 (Stories)</span>
                    </a>
                  </div>
                </div>

                {/* Panel Derecho: Fábrica de Difusión Multilingüe (15 Idiomas, Ola Solar y 3 Ángulos) */}
                <div className="lg:col-span-7">
                  <SocialDiffusionFactory
                    diffLocale={diffLocale}
                    onChangeLocale={setDiffLocale}
                    activeTitle={activeTitle}
                    selectedCauseId={selectedCause.id}
                    onCopied={(message) => setToast({ type: 'success', message })}
                    onCopyError={(message) => setToast({ type: 'error', message })}
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-[#18181B] border border-zinc-800 rounded-2xl p-6 text-center text-[#E4E4E7] text-sm">
                  No hay intenciones registradas todavía para previsualizar tarjetas de causa, pero puedes difundir las campañas de Santuario Abierto, Kit de Vigilia y Custodio Familiar:
                </div>
                <SocialDiffusionFactory
                  diffLocale={diffLocale}
                  onChangeLocale={setDiffLocale}
                  activeTitle=""
                  onCopied={(message) => setToast({ type: 'success', message })}
                  onCopyError={(message) => setToast({ type: 'error', message })}
                />
              </div>
            )}
          </section>
        )}

        {/* ================================================================= */}
        {/* ESTACIÓN 2: MODERACIÓN DEL MURO                                   */}
        {/* ================================================================= */}
        {activeTab === 'moderacion' && (
          <section className="space-y-6">
            <div className="bg-[#18181B] border border-zinc-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-wrap flex-1">
                <div className="relative flex-1 min-w-[220px]">
                  <Search size={15} className="absolute left-3.5 top-3 text-[#E4E4E7]" />
                  <input
                    type="text"
                    value={moderationSearch}
                    onChange={(e) => setModerationSearch(e.target.value)}
                    placeholder="Buscar por título, contenido o autor..."
                    className="w-full bg-[#121214] border border-zinc-700 text-[#F4F4F5] rounded-xl pl-9 pr-8 py-2 text-sm outline-none focus:border-[#D4AF37]"
                  />
                  {moderationSearch && (
                    <button
                      type="button"
                      onClick={() => setModerationSearch('')}
                      className="absolute right-2.5 top-2.5 text-[#E4E4E7] hover:text-white p-0.5 cursor-pointer"
                      title="Limpiar búsqueda"
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>

                <select
                  value={moderationCatFilter}
                  onChange={(e) => setModerationCatFilter(e.target.value)}
                  className="bg-[#121214] border border-zinc-700 text-[#F4F4F5] rounded-xl px-3 py-2 text-sm outline-none focus:border-[#D4AF37]"
                >
                  <option value="all">Todas las categorías</option>
                  <option value="flagged">⚠️ En Revisión Humana (Reportadas)</option>
                  {Object.entries(CATEGORY_LABELS).map(([k, label]) => (
                    <option key={k} value={k}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="text-xs sm:text-sm text-[#E4E4E7]">
                Mostrando {filteredModerationIntentions.length} de {intentions.length} intenciones
              </div>
            </div>

            {/* Listado de Intenciones */}
            <div className="space-y-3">
              {filteredModerationIntentions.map((item, index) => (
                <div
                  key={item.id}
                  style={{ animationDelay: `${Math.min(index * 20, 200)}ms` }}
                  className={`search-result-item bg-[#18181B] border rounded-2xl p-5 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                    item.is_global_cause
                      ? 'border-[#D4AF37]/50 shadow-md shadow-[#D4AF37]/5'
                      : !item.is_public
                      ? 'border-zinc-800/50 opacity-60'
                      : 'border-zinc-800'
                  }`}
                >
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      {item.is_global_cause && (
                        <span className="text-xs font-bold uppercase tracking-wider bg-[#D4AF37] text-[#111113] px-2.5 py-0.5 rounded-full">
                          Causa Oficial
                        </span>
                      )}
                      <span className="text-xs font-semibold uppercase tracking-wider bg-zinc-800 text-[#F4F4F5] px-2.5 py-0.5 rounded-full">
                        {CATEGORY_LABELS[item.category_key || ''] || item.category_key}
                      </span>
                      <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                        item.is_public ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-800/40' : 'bg-zinc-800 text-[#E4E4E7]'
                      }`}>
                        {item.is_public ? 'Pública' : 'Oculta'}
                      </span>
                      {(() => {
                        const tJson = item.translations_json as Record<string, unknown> | null;
                        const isFlagged = tJson?.moderation_status === 'flagged' || Number(tJson?.reports_count) >= 3;
                        if (!isFlagged) return null;
                        return (
                          <span className="text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-200 border border-amber-500/40 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                            <span>⚠️ Revisión Humana ({Number(tJson?.reports_count) || 3} rep.)</span>
                          </span>
                        );
                      })()}
                      <span className="text-xs sm:text-sm text-[#E4E4E7]">
                        {new Date(item.created_at).toLocaleDateString()}
                      </span>
                    </div>

                    <h3 className="text-base font-serif font-bold text-[#F4F4F5] break-words">
                      <SearchHighlight text={item.title || ''} query={moderationSearch} />
                    </h3>

                    <p className="text-sm text-[#E4E4E7] line-clamp-2 leading-relaxed">
                      <SearchHighlight text={item.description || ''} query={moderationSearch} />
                    </p>

                    <div className="flex items-center gap-4 text-xs sm:text-sm text-[#E4E4E7] pt-1">
                      <span>🙏 {item.prayers_count || 0} oraciones</span>
                      <span>🕯️ {item.candles_count || 0} cirios</span>
                      {item.author && <span>Por: {item.author}</span>}
                    </div>
                  </div>

                  {/* Acciones de Moderación */}
                  <div className="flex items-center gap-2 shrink-0 flex-wrap">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCause(item);
                        setActiveTab('difusion');
                      }}
                      className="px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200 transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Share2 size={13} className="text-[#D4AF37]" />
                      <span>Difundir</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleIncrementPrayers(item.id)}
                      className="px-3 py-2 rounded-xl bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#D4AF37] border border-[#D4AF37]/30 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
                      title="Sumar 10 oraciones al Cirio comunitario"
                    >
                      <Star size={13} />
                      <span>+10 Oración</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleTogglePublic(item.id, item.is_public)}
                      className="px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-300 transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      {item.is_public ? <EyeOff size={13} /> : <Eye size={13} />}
                      <span>{item.is_public ? 'Ocultar' : 'Mostrar'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteIntention(item.id, item.title || '')}
                      className="px-3 py-2 rounded-xl bg-red-950/40 hover:bg-red-900/60 text-red-300 border border-red-800/40 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 size={13} />
                      <span>Purgar</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ================================================================= */}
        {/* ESTACIÓN 3: EMISOR DE LLAVES                                      */}
        {/* ================================================================= */}
        {activeTab === 'llaves' && (
          <section className="space-y-6">
            <div className="bg-[#18181B] border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-lg font-serif font-bold text-[#F4F4F5] flex items-center gap-2">
                  <Key size={20} className="text-[#D4AF37]" />
                  <span>Emisión de Llaves de Custodia y Gestión Pastoral</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#E4E4E7] mt-1 max-w-2xl leading-relaxed">
                  Emisión manual de cortesía o soporte técnico para Custodio Familiar y Kit de Vigilia, concesión gratuita del Ministerio Pastoral Sacerdotal vía <span className="text-[#E5C158] font-mono">buzon@lumenpax.org</span> y canal de Alianzas e Instituciones vía <span className="text-[#E5C158] font-mono">alianzas@lumenpax.org</span>.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 1. Custodio Familiar (LUMEN-XXXX, max_keys = 10) */}
                <button
                  type="button"
                  disabled={isGeneratingKey}
                  onClick={() => handleGenerateKey('custodian')}
                  className="bg-[#121214] hover:bg-black/50 border border-zinc-700 hover:border-[#D4AF37]/60 rounded-2xl p-5 text-left transition-all cursor-pointer group disabled:opacity-50"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-2xl">🕯️</span>
                    <span className="text-xs font-bold uppercase bg-[#D4AF37]/20 text-[#E5C158] px-2.5 py-0.5 rounded-full border border-[#D4AF37]/30">
                      LUMEN-XXXX • max_keys = 10
                    </span>
                  </div>
                  <div className="font-serif font-bold text-base text-[#F4F4F5] group-hover:text-[#D4AF37] transition-colors">
                    1. Custodio Familiar (Cortesía / Soporte)
                  </div>
                  <p className="text-xs sm:text-sm text-[#E4E4E7] mt-2 leading-relaxed">
                    Audio Coral Offline ilimitado, Lámpara Continua, Arte Sacro 300 DPI y 10 Llaves Fraternas sin registro para familiares. Pago regular: $7,99/mes o $69/año.
                  </p>
                </button>

                {/* 2. Kit de Vigilia 30 días (VIGIL-XXXX, max_keys = 0) */}
                <button
                  type="button"
                  disabled={isGeneratingKey}
                  onClick={() => handleGenerateKey('vigil')}
                  className="bg-[#121214] hover:bg-black/50 border border-zinc-700 hover:border-[#D4AF37]/60 rounded-2xl p-5 text-left transition-all cursor-pointer group disabled:opacity-50"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-2xl">🕊️</span>
                    <span className="text-xs font-bold uppercase bg-[#D4AF37]/20 text-[#E5C158] px-2.5 py-0.5 rounded-full border border-[#D4AF37]/30">
                      VIGIL-XXXX • max_keys = 0
                    </span>
                  </div>
                  <div className="font-serif font-bold text-base text-[#F4F4F5] group-hover:text-[#D4AF37] transition-colors">
                    2. Kit de Vigilia 30 días (Cortesía / Soporte)
                  </div>
                  <p className="text-xs sm:text-sm text-[#E4E4E7] mt-2 leading-relaxed">
                    Sala Privada familiar sin registro y Recordatorio Litúrgico 300 DPI con código QR vivo por 30 días. Pago regular: $4,99 pago único.
                  </p>
                </button>

                {/* 3. Ministerio Pastoral Sacerdotal Gratuito (PARROQ-XXXX, max_keys = 50 + Kit QR Parroquial) */}
                <button
                  type="button"
                  disabled={isGeneratingKey}
                  onClick={() => handleGenerateKey('parish')}
                  className="bg-[#121214] hover:bg-black/60 border-2 border-[#D4AF37] rounded-2xl p-5 text-left transition-all cursor-pointer group shadow-xl disabled:opacity-50"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-2xl">⛪</span>
                    <span className="text-xs font-bold uppercase bg-[#D4AF37] text-[#111113] px-3 py-0.5 rounded-full shadow-sm">
                      PARROQ-XXXX • 50 Llaves + Kit QR
                    </span>
                  </div>
                  <div className="font-serif font-bold text-base text-[#F4F4F5] group-hover:text-[#D4AF37] transition-colors">
                    3. Ministerio Pastoral Sacerdotal Gratuito
                  </div>
                  <p className="text-xs sm:text-sm text-[#E4E4E7] mt-2 leading-relaxed">
                    Emite una llave oficial <code className="text-[#E5C158]">PARROQ-XXXX-XXXX</code> con 50 llaves de acompañamiento y Kit QR Parroquial, gestionado vía <span className="text-[#E5C158]">buzon@lumenpax.org</span>.
                  </p>
                </button>

                {/* 4. Alianzas e Instituciones (alianzas@lumenpax.org) */}
                <div className="bg-[#121214] border border-zinc-700 rounded-2xl p-5 text-left flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-2xl">🤝</span>
                      <span className="text-xs font-bold uppercase bg-zinc-800 text-[#E4E4E7] px-2.5 py-0.5 rounded-full border border-zinc-700">
                        Canal Institucional
                      </span>
                    </div>
                    <div className="font-serif font-bold text-base text-[#F4F4F5]">
                      4. Alianzas e Instituciones
                    </div>
                    <p className="text-xs sm:text-sm text-[#E4E4E7] mt-2 leading-relaxed">
                      Diócesis, seminarios, universidades, colegios y movimientos apostólicos gestionados directamente vía <span className="text-[#E5C158] font-mono">alianzas@lumenpax.org</span>.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-800/80">
                    <a
                      href="mailto:alianzas@lumenpax.org"
                      className="px-3 py-1.5 rounded-xl bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#E5C158] border border-[#D4AF37]/40 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <Mail size={13} />
                      <span>alianzas@lumenpax.org</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => copyToClipboard('alianzas@lumenpax.org', 'alianzas_email')}
                      className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {copiedAction === 'alianzas_email' ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copiedAction === 'alianzas_email' ? 'Copiado' : 'Copiar Correo'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('mecenazgo_crm')}
                      className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Handshake size={13} className="text-[#D4AF37]" />
                      <span>Abrir Estación 5 CRM</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Resultado de Llave Generada */}
              {generatedKeyResult && (
                <div className="bg-[#121214] border-2 border-[#D4AF37] rounded-2xl p-6 space-y-5 animate-in fade-in slide-in-from-top-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-4">
                    <div>
                      <div className="text-xs uppercase font-bold text-[#E5C158] tracking-wider">
                        Llave Oficial Emitida
                      </div>
                      <div className="font-mono text-2xl font-bold text-[#F4F4F5] mt-1 select-all">
                        {generatedKeyResult.key}
                      </div>
                      <div className="text-xs text-[#E4E4E7] mt-0.5">
                        {generatedKeyResult.role === 'custodian' &&
                          `Custodio Familiar (role: custodian) • ${generatedKeyResult.max_keys} llaves fraternas`}
                        {generatedKeyResult.role === 'vigil' &&
                          'Kit de Vigilia 30 días (role: vigil) • max_keys = 0 (Sala Privada + Recordatorio QR 300 DPI)'}
                        {generatedKeyResult.role === 'parish' &&
                          `Ministerio Pastoral Sacerdotal Gratuito (role: parish) • ${generatedKeyResult.max_keys} llaves + Kit QR Parroquial`}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => copyToClipboard(generatedKeyResult.key, 'rawkey')}
                        className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedAction === 'rawkey' ? <Check size={14} /> : <Copy size={14} />}
                        <span>{copiedAction === 'rawkey' ? 'Copiada' : 'Copiar Llave'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => copyToClipboard(generatedKeyResult.emailTemplate, 'emailtpl')}
                        className="bg-[#D4AF37] hover:bg-[#ebd074] text-black px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shadow-md"
                      >
                        <Mail size={14} />
                        <span>{copiedAction === 'emailtpl' ? '¡Plantilla Copiada!' : 'Copiar Respuesta para Correo'}</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#E4E4E7] uppercase tracking-wider mb-2">
                      Plantilla Oficial para buzon@lumenpax.org
                    </label>
                    <pre className="p-4 rounded-xl bg-black/60 border border-zinc-800 text-xs font-sans text-[#E4E4E7] whitespace-pre-wrap leading-relaxed select-all">
                      {generatedKeyResult.emailTemplate}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ================================================================= */}
        {/* ESTACIÓN 4: TELEMETRÍA & SANTORAL                                 */}
        {/* ================================================================= */}
        {activeTab === 'telemetria_santoral' && (
          <section className="space-y-6">
            {/* Sub-selector */}
            <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
              <button
                type="button"
                onClick={() => setSubTabStation4('telemetria')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  subTabStation4 === 'telemetria'
                    ? 'bg-zinc-800 text-[#E5C158] font-bold border border-[#D4AF37]/30'
                    : 'text-[#E4E4E7] hover:text-white'
                }`}
              >
                Telemetría Anónima & KPIs
              </button>
              <button
                type="button"
                onClick={() => setSubTabStation4('santoral')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  subTabStation4 === 'santoral'
                    ? 'bg-zinc-800 text-[#E5C158] font-bold border border-[#D4AF37]/30'
                    : 'text-[#E4E4E7] hover:text-white'
                }`}
              >
                Catálogo del Santoral ({saints.length} Publicadas · {pendingSaints.length} Pendientes)
              </button>
            </div>

            {/* Sub-pestaña A: Telemetría */}
            {subTabStation4 === 'telemetria' && (
              <div className="space-y-6">
                {/* Barra de Acciones de Telemetría */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-[#18181B] border border-zinc-800 rounded-2xl">
                  <div>
                    <h3 className="text-sm font-bold text-[#F4F4F5] uppercase tracking-wider flex items-center gap-2">
                      <BarChart3 size={16} className="text-[#D4AF37]" />
                      <span>Telemetría y Métricas en Tiempo Real</span>
                    </h3>
                    <p className="text-xs text-[#E4E4E7] mt-0.5">
                      Contadores agregados anónimos de oración, cirios y custodios del Altar.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => loadTelemetry()}
                      disabled={telemetryLoading}
                      className="px-3.5 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                      title="Refrescar métricas"
                    >
                      <RefreshCw size={13} className={telemetryLoading ? 'animate-spin' : ''} />
                      <span>Actualizar</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleResetTelemetry}
                      disabled={telemetryLoading}
                      className="px-3.5 py-2 bg-red-950/30 hover:bg-red-950/60 text-red-300 border border-red-800/60 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                      title="Reiniciar todos los contadores de telemetría a cero"
                    >
                      <Trash2 size={13} />
                      <span>Reiniciar Telemetría</span>
                    </button>
                  </div>
                </div>

                {/* Tarjetas de Métricas */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-[#18181B] border border-zinc-800 rounded-2xl p-5">
                    <div className="text-2xl mb-1">🕯️</div>
                    <div className="text-2xl font-serif font-bold text-[#F4F4F5]">
                      {telemetry?.activeCandles.toLocaleString() || '0'}
                    </div>
                    <div className="text-xs text-[#E4E4E7] mt-0.5">Cirios Activos en Altar</div>
                  </div>

                  <div className="bg-[#18181B] border border-zinc-800 rounded-2xl p-5">
                    <div className="text-2xl mb-1">🙏</div>
                    <div className="text-2xl font-serif font-bold text-[#F4F4F5]">
                      {telemetry?.totalPrayers.toLocaleString() || '0'}
                    </div>
                    <div className="text-xs text-[#E4E4E7] mt-0.5">Oraciones Elevadas</div>
                  </div>

                  <div className="bg-[#18181B] border border-zinc-800 rounded-2xl p-5">
                    <div className="text-2xl mb-1">🛡️</div>
                    <div className="text-2xl font-serif font-bold text-[#F4F4F5]">
                      {telemetry?.activeCustodians.toLocaleString() || '0'}
                    </div>
                    <div className="text-xs text-[#E4E4E7] mt-0.5">Custodios Activos</div>
                  </div>

                  <div className="bg-[#18181B] border border-zinc-800 rounded-2xl p-5">
                    <div className="text-2xl mb-1">⛪</div>
                    <div className="text-2xl font-serif font-bold text-[#F4F4F5]">
                      {telemetry?.pastoralCustodians.toLocaleString() || '0'}
                    </div>
                    <div className="text-xs text-[#E4E4E7] mt-0.5">Parroquias / Sacerdotes</div>
                  </div>
                </div>

                {/* Distribución Real por País desde Supabase */}
                <div className="bg-[#18181B] border border-zinc-800 rounded-2xl p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#F4F4F5] uppercase tracking-wider flex items-center gap-2">
                      <Globe size={16} className="text-[#D4AF37]" />
                      <span>Distribución Real de Actividad por País (Supabase)</span>
                    </h3>
                    <span className="text-[11px] font-mono text-zinc-400">
                      Fuente: daily_metrics (agregación anónima sin cookies)
                    </span>
                  </div>
                  {telemetry?.countryDistribution && Object.keys(telemetry.countryDistribution).length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2">
                      {Object.entries(telemetry.countryDistribution).map(([code, pct]) => (
                        <div key={code} className="p-3 rounded-xl bg-[#121214] border border-zinc-800 text-center">
                          <div className="text-xs font-bold text-[#D4AF37]">{code}</div>
                          <div className="text-base font-serif font-bold text-[#F4F4F5] mt-0.5 lining-nums tabular-nums">{pct}%</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl bg-[#121214] border border-zinc-800 text-xs sm:text-sm text-[#E4E4E7] text-center">
                      Sin registros reales por país en <code className="text-[#E5C158]">daily_metrics</code> todavía (0%). Se mostrará automáticamente al registrarse actividad real en el santuario.
                    </div>
                  )}
                </div>

                {/* Motores de Búsqueda e Indexación (Cero Cookies / Zero-Knowledge) */}
                <div className="bg-[#18181B] border border-[#D4AF37]/35 rounded-2xl p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-zinc-800 pb-4">
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-[#F4F4F5] uppercase tracking-wider flex items-center gap-2">
                        <Shield size={16} className="text-[#D4AF37]" />
                        <span>Motores de Búsqueda e Indexación (Cero Cookies / Zero-Knowledge)</span>
                      </h3>
                      <p className="text-xs sm:text-sm text-[#E4E4E7] leading-relaxed max-w-3xl">
                        La indexación orgánica de <code className="text-[#E5C158]">www.lumenpax.org</code> en sus 15 idiomas opera exclusivamente mediante verificación DNS y envío directo de rutas públicas (IndexNow), sin instalar scripts analíticos, cookies ni rastreadores sobre los fieles.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleTriggerIndexNow}
                      disabled={indexNowLoading}
                      className="px-4 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-md disabled:opacity-50 shrink-0"
                    >
                      <Zap size={14} className={indexNowLoading ? 'animate-spin' : ''} />
                      <span>{indexNowLoading ? 'Notificando...' : '⚡ Disparar IndexNow'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <a
                      href="https://search.google.com/search-console"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#121214] border border-zinc-800 hover:border-[#D4AF37]/60 transition-colors group"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="text-sm font-serif font-bold text-[#F4F4F5] group-hover:text-[#D4AF37] transition-colors">
                          Google Search Console
                        </div>
                        <p className="text-xs text-[#E4E4E7]">
                          Consola externa verificada vía registro DNS TXT (cero cookies en la app).
                        </p>
                      </div>
                      <ExternalLink size={16} className="text-[#D4AF37] shrink-0" />
                    </a>

                    <a
                      href="https://www.bing.com/webmasters"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#121214] border border-zinc-800 hover:border-[#D4AF37]/60 transition-colors group"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="text-sm font-serif font-bold text-[#F4F4F5] group-hover:text-[#D4AF37] transition-colors">
                          Bing Webmaster Tools
                        </div>
                        <p className="text-xs text-[#E4E4E7]">
                          Consola externa para Bing, Copilot y ChatGPT Search verificada por DNS / IndexNow.
                        </p>
                      </div>
                      <ExternalLink size={16} className="text-[#D4AF37] shrink-0" />
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* Sub-pestaña B: Curaduría del Santoral */}
            {subTabStation4 === 'santoral' && (() => {
              const pendingCount = pendingSaints.length;
              const publishedCount = saints.length;
              const integrityCandidates = saints.filter(
                (s) => !s.image_url || s.image_url.includes('_default.jpg') || s.image_url.trim().length === 0
              );
              const integrityCount = integrityCandidates.length;

              const activeList = curationStationTab === 'pending'
                ? pendingSaints
                : curationStationTab === 'integrity'
                ? integrityCandidates
                : saints;

              const totalSaintsCount = activeList.length;
              const uniqueDatesCount = new Set(saints.map((s) => s.feast_date)).size;
              const saintsWithImageCount = saints.filter(
                (s) => s.image_url && !s.image_url.includes('_default.jpg') && s.image_url.trim().length > 0
              ).length;
              const saintsPlaceholderCount = saints.length - saintsWithImageCount;

              const filteredAdminSaints = activeList.filter((saint) => {
                if (saintsSearch.trim()) {
                  const q = saintsSearch.toLowerCase();
                  const matchName = saint.canonical_name.toLowerCase().includes(q);
                  const matchLocalized = formatSaintTitle(saint.canonical_name, santoralAuditLocale).toLowerCase().includes(q);
                  const matchDate = saint.feast_date.includes(q);
                  const matchCat = saint.category.toLowerCase().includes(q);
                  if (!matchName && !matchLocalized && !matchDate && !matchCat) return false;
                }
                const hasCustomImg = Boolean(
                  saint.image_url && !saint.image_url.includes('_default.jpg') && saint.image_url.trim().length > 0
                );
                if (saintFilterStatus === 'missing' && hasCustomImg) return false;
                if (saintFilterStatus === 'withImage' && !hasCustomImg) return false;

                if (saintFilterMonth !== 'all') {
                  const monthPrefix = saintFilterMonth.padStart(2, '0');
                  if (!saint.feast_date.startsWith(monthPrefix + '-')) return false;
                }
                if (saintFilterCategory !== 'all' && saint.category !== saintFilterCategory) {
                  return false;
                }
                return true;
              });

              return (
                <div className="space-y-6">
                  {/* Pestañas de Estado Editorial en Vivo */}
                  <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#18181B] rounded-2xl border border-zinc-800 shadow-sm">
                    <button
                      type="button"
                      onClick={() => setCurationStationTab('pending')}
                      className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                        curationStationTab === 'pending'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 font-bold shadow-md'
                          : 'text-[#E4E4E7] hover:text-white'
                      }`}
                    >
                      <span>🕵️ Pendientes de Curaduría</span>
                      <span className="px-2 py-0.5 rounded-full text-xs bg-amber-500/30 text-amber-200 font-bold">
                        {pendingCount}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setCurationStationTab('published')}
                      className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                        curationStationTab === 'published'
                          ? 'bg-[#D4AF37] text-[#111113] font-bold shadow-md'
                          : 'text-[#E4E4E7] hover:text-white'
                      }`}
                    >
                      <span>✅ Publicados en la PWA</span>
                      <span className="px-2 py-0.5 rounded-full text-xs bg-black/30 font-bold">
                        {publishedCount}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setCurationStationTab('integrity')}
                      className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                        curationStationTab === 'integrity'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 font-bold shadow-md'
                          : 'text-[#E4E4E7] hover:text-white'
                      }`}
                    >
                      <span>🛡️ Auditoría de Integridad</span>
                      <span className="px-2 py-0.5 rounded-full text-xs bg-emerald-500/30 text-emerald-200 font-bold">
                        {integrityCount}
                      </span>
                    </button>
                  </div>

                  {/* Barra de Aprobación por Lote en Cola de Pendientes */}
                  {curationStationTab === 'pending' && (
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-2xl bg-amber-950/20 border border-amber-500/40 shadow-sm">
                      <div className="flex items-center gap-2 text-xs text-amber-300">
                        <Sparkles size={16} className="text-[#D4AF37] shrink-0" />
                        <span>
                          <strong>Cola Editorial Pre-Publicación:</strong> {pendingCount} devociones canónicas esperando revisión. Invisibles en la PWA pública hasta aprobación.
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            if (selectedPendingBatchIds.length === filteredAdminSaints.length && filteredAdminSaints.length > 0) {
                              setSelectedPendingBatchIds([]);
                            } else {
                              setSelectedPendingBatchIds(filteredAdminSaints.map((s) => s.id));
                            }
                          }}
                          className="px-3.5 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 text-xs rounded-xl flex items-center gap-1.5 cursor-pointer font-medium"
                        >
                          {selectedPendingBatchIds.length === filteredAdminSaints.length && filteredAdminSaints.length > 0 ? (
                            <CheckSquare size={13} className="text-[#D4AF37]" />
                          ) : (
                            <Square size={13} />
                          )}
                          <span>
                            {selectedPendingBatchIds.length === filteredAdminSaints.length && filteredAdminSaints.length > 0
                              ? 'Deseleccionar Todos'
                              : 'Seleccionar Visibles'}
                          </span>
                        </button>

                        <button
                          type="button"
                          disabled={selectedPendingBatchIds.length === 0 || isBatchApproving}
                          onClick={handleBatchApprovePending}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer shadow-md disabled:opacity-40"
                        >
                          <Zap size={13} />
                          <span>{isBatchApproving ? 'Publicando...' : `Aprobar y Publicar (${selectedPendingBatchIds.length})`}</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Panel de 4 Indicadores Diagnósticos de Cobertura */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    <div className="bg-[#18181B] border border-emerald-500/40 rounded-2xl p-4 shadow-sm relative overflow-hidden">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-emerald-400 font-bold">Días Cubiertos</span>
                        <span className="text-base">📅</span>
                      </div>
                      <div className="text-2xl font-serif font-bold text-emerald-300 mt-2">
                        {uniqueDatesCount >= 366 ? '366 / 366 (100%)' : `${uniqueDatesCount} / 366`}
                      </div>
                      <div className="text-xs text-[#E4E4E7] mt-1 flex items-center gap-1">
                        <CheckCircle2 size={12} className="text-emerald-400" />
                        <span>{uniqueDatesCount >= 366 ? 'Cobertura litúrgica anual completa' : 'Sincronizar para completar 366 días'}</span>
                      </div>
                    </div>

                    <div className="bg-[#18181B] border border-[#D4AF37]/40 rounded-2xl p-4 shadow-sm relative overflow-hidden">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-[#E5C158] font-bold">Retrato Oficial</span>
                        <span className="text-base">🖼️</span>
                      </div>
                      <div className="text-2xl font-serif font-bold text-[#F4F4F5] mt-2">
                        {saintsWithImageCount} <span className="text-xs text-[#E4E4E7] font-normal">/ {totalSaintsCount}</span>
                      </div>
                      <div className="text-xs text-[#E4E4E7] mt-1">Arte sacro en Storage sacred_art</div>
                    </div>

                    <div className="bg-[#18181B] border border-zinc-800 rounded-2xl p-4 shadow-sm relative overflow-hidden">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-[#E4E4E7] font-bold">Placeholder Digno</span>
                        <span className="text-base">🕯️</span>
                      </div>
                      <div className="text-2xl font-serif font-bold text-[#F4F4F5] mt-2">
                        {saintsPlaceholderCount} <span className="text-xs text-[#E4E4E7] font-normal">/ {totalSaintsCount}</span>
                      </div>
                      <div className="text-xs text-[#E4E4E7] mt-1">Iconografía canónica predeterminada</div>
                    </div>

                    <div className="bg-[#18181B] border border-zinc-800 rounded-2xl p-4 shadow-sm relative overflow-hidden">
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-emerald-400 font-bold">Enlaces Verificados</span>
                        <span className="text-base">🛡️</span>
                      </div>
                      <div className="text-2xl font-serif font-bold text-emerald-400 mt-2">
                        0 Rotos
                      </div>
                      <div className="text-xs text-[#E4E4E7] mt-1 flex items-center gap-1">
                        <Check size={12} className="text-emerald-400" />
                        <span>Preflight activo contra 404 y bloqueos</span>
                      </div>
                    </div>
                  </div>

                  {/* Aviso Permanente: Política de Curaduría de Arte Sacro (Cero IA) */}
                  <div className="p-4 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/40 shadow-md flex items-start gap-3.5 text-left">
                    <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5">
                      <Shield size={16} className="text-[#D4AF37]" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-[#E5C158]">
                        Política de Curaduría de Arte Sacro
                      </h4>
                      <p className="text-xs sm:text-sm text-[#F4F4F5] font-sans mt-1 leading-relaxed">
                        Subir exclusivamente retratos oficiales de canonización de la Santa Sede, iconos bizantinos históricos o grabados de dominio público de museos (Durero, Doré, Rijksmuseum). Prohibido el uso de ilustraciones sintéticas generadas por IA.
                      </p>
                    </div>
                  </div>

                  {/* Barra de Filtros, Acciones y Buscador */}
                  <div className="p-4 rounded-2xl bg-[#18181B] border border-zinc-800 space-y-3">
                    <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
                      <div className="relative flex-1 max-w-lg">
                        <Search size={15} className="absolute left-3.5 top-3 text-[#E4E4E7]" />
                        <input
                          type="text"
                          value={saintsSearch}
                          onChange={(e) => setSaintsSearch(e.target.value)}
                          placeholder="Buscar por nombre, festividad (MM-DD) o categoría..."
                          className="w-full bg-[#121214] border border-zinc-700 text-[#F4F4F5] rounded-xl pl-9 pr-8 py-2 text-xs outline-none focus:border-[#D4AF37]"
                        />
                        {saintsSearch && (
                          <button
                            type="button"
                            onClick={() => setSaintsSearch('')}
                            className="absolute right-2.5 top-2.5 text-[#E4E4E7] hover:text-white p-0.5 cursor-pointer"
                            title="Limpiar búsqueda"
                          >
                            <X size={13} />
                          </button>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleSync366Catalog}
                          disabled={isSyncingCatalog}
                          className="bg-[#D4AF37] hover:bg-[#ebd074] text-black font-bold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-md disabled:opacity-50"
                          title="Sincronizar el catálogo completo de 366 días (557 devociones) con Supabase"
                        >
                          <RefreshCw size={14} className={isSyncingCatalog ? 'animate-spin' : ''} />
                          <span>{isSyncingCatalog ? (catalogSyncProgress || 'Sincronizando...') : '🔄 Sincronizar Catálogo 366 Días'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleBatchExtractWikipedia}
                          disabled={isExtractingBatch}
                          className="bg-amber-950/40 hover:bg-amber-900/60 border border-[#D4AF37]/60 text-[#D4AF37] font-bold px-3.5 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-md disabled:opacity-50"
                          title="Buscar y extraer imágenes de santos y advocaciones desde Wikipedia para subirlas al módulo de curaduría para su revisión"
                        >
                          <Search size={14} className={isExtractingBatch ? 'animate-spin' : ''} />
                          <span>{isExtractingBatch ? (batchExtractProgress ? `Extrayendo (${batchExtractProgress})...` : 'Extrayendo...') : '🏛️ Extraer de Wikipedia (Lote)'}</span>
                        </button>

                        {(() => {
                          const candidatesReadyCount = saints.filter(
                            (s) =>
                              (!s.image_url || s.image_url.includes('_default.jpg') || s.image_url.trim().length === 0) &&
                              wikiResults[s.id]?.length
                          ).length;

                          if (candidatesReadyCount === 0) return null;

                          return (
                            <button
                              type="button"
                              onClick={handleBatchAutoApproveWikipedia}
                              disabled={isAutoApprovingBatch}
                              className="bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-500/60 text-emerald-300 font-bold px-3.5 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-md disabled:opacity-50 animate-pulse"
                              title="Aprobar y guardar automáticamente todas las imágenes de Wikipedia cargadas en el módulo de curaduría"
                            >
                              <Check size={14} className={isAutoApprovingBatch ? 'animate-spin' : ''} />
                              <span>{isAutoApprovingBatch ? (autoApproveProgress ? `Aprobando (${autoApproveProgress})...` : 'Aprobando...') : `⚡ Auto-Aprobar Lote (${candidatesReadyCount})`}</span>
                            </button>
                          );
                        })()}

                        <button
                          type="button"
                          onClick={handleSyncMissingImages}
                          disabled={isSyncingAllMissing}
                          className="bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 font-bold px-3 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-md disabled:opacity-50"
                          title="Sincronizar y optimizar retratos oficiales en 600x800 WebP para todos los santos sin foto"
                        >
                          <Zap size={14} className={isSyncingAllMissing ? 'animate-spin' : ''} />
                          <span>{isSyncingAllMissing ? 'Optimizando...' : '⚡ Lote Faltantes'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setDevotionForm(INITIAL_DEVOTION_FORM);
                            setIsSaintDialogOpen(true);
                          }}
                          className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 font-bold px-3.5 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
                        >
                          <Plus size={14} />
                          <span>+ Nueva</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-800/80 text-xs">
                      <div className="flex items-center gap-1 bg-[#121214] p-1 rounded-xl border border-zinc-800">
                        <button
                          type="button"
                          onClick={() => setSaintFilterStatus('all')}
                          className={`px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                            saintFilterStatus === 'all'
                              ? 'bg-[#D4AF37] text-[#111113] font-bold'
                              : 'text-[#E4E4E7] hover:text-white'
                          }`}
                        >
                          Todos ({totalSaintsCount})
                        </button>
                        <button
                          type="button"
                          onClick={() => setSaintFilterStatus('missing')}
                          className={`px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                            saintFilterStatus === 'missing'
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold'
                              : 'text-[#E4E4E7] hover:text-white'
                          }`}
                        >
                          Por Curar ({saintsPlaceholderCount})
                        </button>
                        <button
                          type="button"
                          onClick={() => setSaintFilterStatus('withImage')}
                          className={`px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                            saintFilterStatus === 'withImage'
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold'
                              : 'text-[#E4E4E7] hover:text-white'
                          }`}
                        >
                          Con Imagen ({saintsWithImageCount})
                        </button>
                      </div>

                      <select
                        value={saintFilterMonth}
                        onChange={(e) => setSaintFilterMonth(e.target.value)}
                        className="bg-[#121214] border border-zinc-700 text-[#F4F4F5] rounded-xl px-3 py-1.5 outline-none focus:border-[#D4AF37] cursor-pointer"
                      >
                        <option value="all">📅 Todos los Meses</option>
                        <option value="01">Enero (01)</option>
                        <option value="02">Febrero (02)</option>
                        <option value="03">Marzo (03)</option>
                        <option value="04">Abril (04)</option>
                        <option value="05">Mayo (05)</option>
                        <option value="06">Junio (06)</option>
                        <option value="07">Julio (07)</option>
                        <option value="08">Agosto (08)</option>
                        <option value="09">Septiembre (09)</option>
                        <option value="10">Octubre (10)</option>
                        <option value="11">Noviembre (11)</option>
                        <option value="12">Diciembre (12)</option>
                      </select>

                      <select
                        value={saintFilterCategory}
                        onChange={(e) => setSaintFilterCategory(e.target.value)}
                        className="bg-[#121214] border border-zinc-700 text-[#F4F4F5] rounded-xl px-3 py-1.5 outline-none focus:border-[#D4AF37] cursor-pointer"
                      >
                        <option value="all">🏷️ Todas las Categorías</option>
                        <option value="mariana">Mariana</option>
                        <option value="apostol">Apóstol</option>
                        <option value="martir">Mártir</option>
                        <option value="doctor">Doctor de la Iglesia</option>
                        <option value="contemporaneo">Contemporáneo</option>
                      </select>

                      <select
                        value={santoralAuditLocale}
                        onChange={(e) => setSantoralAuditLocale(e.target.value as SupportedLocaleCode)}
                        aria-label="Idioma de auditoría de títulos del Santoral (15 idiomas)"
                        title="Previsualizar y auditar títulos del Santoral en cualquiera de los 15 idiomas"
                        className="bg-[#121214] border border-[#D4AF37]/40 text-[#E5C158] font-semibold rounded-xl px-3 py-1.5 outline-none focus:border-[#D4AF37] cursor-pointer"
                      >
                        {SUPPORTED_LOCALES.map(({ code, label, flag }) => (
                          <option key={code} value={code}>
                            {flag} {code.toUpperCase()} — {label}
                          </option>
                        ))}
                      </select>

                      <div className="ml-auto text-[#E4E4E7] text-xs">
                        Mostrando <span className="text-[#F4F4F5] font-bold">{filteredAdminSaints.length}</span> devociones
                      </div>
                    </div>
                  </div>

                  {/* Grid de Devociones Canónicas */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredAdminSaints.map((saint, index) => {
                      const isCustom = Boolean(
                        saint.image_url && !saint.image_url.includes('_default.jpg') && saint.image_url.trim().length > 0
                      );
                      const isWikiOpen = wikiSearchSaintId === saint.id;
                      const wikiItems = wikiResults[saint.id] || [];

                      return (
                        <div
                          key={saint.id}
                          style={{ animationDelay: `${Math.min(index * 15, 150)}ms` }}
                          className="search-result-item bg-[#18181B] border border-zinc-800 rounded-2xl p-4 flex flex-col justify-between gap-3 shadow-md"
                        >
                          <div className="flex items-start gap-3">
                            {/* Previsualización de Altar Real: Arco vertical 3:4 con acceso directo al estudio de encuadre */}
                            <div
                              onClick={() => handleOpenCropperForSaint(saint)}
                              className="w-16 h-22 sm:w-20 sm:h-28 rounded-t-full overflow-hidden bg-zinc-900 shrink-0 border border-[#D4AF37]/50 relative shadow-md cursor-pointer group"
                              title="Hacer clic para abrir el estudio de encuadre litúrgico y ajuste 3:4"
                            >
                              <LiturgicalImage
                                src={saint.image_url}
                                alt={saint.canonical_name}
                                category={saint.category}
                                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                              />
                              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-xs text-[#E5C158] font-bold p-1 text-center">
                                <Scissors size={14} className="mb-0.5" />
                                <span>Ajustar</span>
                              </div>
                            </div>

                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-xs font-semibold uppercase bg-zinc-800 text-[#E4E4E7] px-2.5 py-0.5 rounded-full">
                                  {saint.category} • {saint.feast_date}
                                </span>
                                {saint.is_published === false ? (
                                  <span className="text-xs font-bold text-amber-300 bg-amber-950/70 border border-amber-600/60 px-2 py-0.5 rounded">
                                    🕵️ Pendiente
                                  </span>
                                ) : isCustom ? (
                                  <span className="text-xs font-bold text-emerald-300 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded">
                                    ✓ Publicada
                                  </span>
                                ) : (
                                  <span className="text-xs font-bold text-amber-300 bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded">
                                    Placeholder
                                  </span>
                                )}
                                {saint.is_published === false && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedPendingBatchIds((prev) =>
                                        prev.includes(saint.id) ? prev.filter((id) => id !== saint.id) : [...prev, saint.id]
                                      );
                                    }}
                                    className="ml-auto text-[#E4E4E7] hover:text-white p-0.5 cursor-pointer"
                                    title="Seleccionar para lote"
                                  >
                                    {selectedPendingBatchIds.includes(saint.id) ? (
                                      <CheckSquare size={16} className="text-[#D4AF37]" />
                                    ) : (
                                      <Square size={16} className="text-[#E4E4E7]" />
                                    )}
                                  </button>
                                )}
                              </div>
                              <h4 className="text-sm font-serif font-bold text-[#F4F4F5] break-words mt-1">
                                <SearchHighlight
                                  text={
                                    santoralAuditLocale === 'es'
                                      ? (saint.title || formatSaintTitle(saint.canonical_name, 'es'))
                                      : formatSaintTitle(saint.canonical_name, santoralAuditLocale)
                                  }
                                  query={saintsSearch}
                                />
                              </h4>
                              {santoralAuditLocale !== 'es' && (
                                <p className="text-[11px] text-[#E4E4E7]/75 truncate" title={saint.canonical_name}>
                                  {santoralAuditLocale.toUpperCase()} • Base: {saint.canonical_name}
                                </p>
                              )}
                              {saint.patronage && (
                                <p className="text-xs text-[#E4E4E7] italic line-clamp-2 mt-0.5 leading-relaxed" title={saint.patronage}>
                                  {saint.patronage}
                                </p>
                              )}

                              {/* Herramientas Rápidas de Curaduría de Imágenes */}
                              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                                <label
                                  htmlFor={`upload-saint-${saint.id}`}
                                  className="text-xs px-2.5 py-1 rounded-lg bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 text-[#E5C158] border border-[#D4AF37]/60 transition-colors flex items-center gap-1 cursor-pointer font-bold shadow-sm"
                                  title="Subir archivo desde la memoria de tu computador y abrir el editor de encuadre 3:4"
                                >
                                  <Upload size={12} />
                                  <span>📁 Subir Imagen</span>
                                </label>
                                <input
                                  id={`upload-saint-${saint.id}`}
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => handleFileUpload(saint.id, e)}
                                  className="hidden"
                                />

                                 <button
                                  type="button"
                                  onClick={() => handleSearchWikipedia(saint)}
                                  className={`text-xs px-2.5 py-1 rounded-lg border transition-colors flex items-center gap-1 cursor-pointer font-medium ${
                                    isWikiOpen
                                      ? 'bg-[#D4AF37] text-[#111113] font-bold border-[#D4AF37]'
                                      : wikiItems.length > 0
                                      ? 'bg-amber-950/50 text-[#E5C158] border-[#D4AF37]/60 font-semibold'
                                      : 'bg-[#121214] text-[#F4F4F5] border-zinc-700 hover:border-[#D4AF37]'
                                  }`}
                                  title="Buscar y extraer retratos oficiales y pinturas sagradas en Wikipedia"
                                >
                                  <Search size={12} className={isWikiOpen ? 'text-[#111113]' : 'text-[#D4AF37]'} />
                                  <span>{wikiItems.length > 0 ? `🏛️ Wikipedia (${wikiItems.length})` : '🔍 Buscar en Wikipedia'}</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleOpenCropperForSaint(saint)}
                                  className="text-xs px-2.5 py-1 rounded-lg bg-[#121214] text-[#F4F4F5] border border-zinc-700 hover:border-[#D4AF37] transition-colors flex items-center gap-1 cursor-pointer"
                                  title="Ajustar encuadre litúrgico, zoom y centrar rostro en proporción 3:4"
                                >
                                  <Scissors size={12} className="text-[#D4AF37]" />
                                  <span>✂️ Encuadrar 3:4</span>
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Cajón de Revisión de Imágenes Extraídas de Wikipedia */}
                          {isWikiOpen && (
                            <div className="p-3 rounded-xl bg-[#121214] border border-[#D4AF37]/40 space-y-2.5 shadow-inner">
                              <div className="flex items-center justify-between text-xs text-[#E4E4E7]">
                                <span className="font-bold text-[#E5C158] flex items-center gap-1.5">
                                  <Sparkles size={12} />
                                  <span>Candidatos de Wikipedia para Revisión ({wikiItems.length}):</span>
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setWikiSearchSaintId(null)}
                                  className="text-[#E4E4E7] hover:text-white p-0.5 cursor-pointer"
                                  title="Cerrar panel de candidatos"
                                >
                                  <X size={14} />
                                </button>
                              </div>

                              {/* Búsqueda rápida personalizada dentro de la tarjeta */}
                              <div className="flex items-center gap-1.5">
                                <input
                                  type="text"
                                  value={wikiCustomQueries[saint.id] || ''}
                                  onChange={(e) =>
                                    setWikiCustomQueries((prev) => ({ ...prev, [saint.id]: e.target.value }))
                                  }
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleSearchWikipedia(saint, wikiCustomQueries[saint.id]);
                                  }}
                                  placeholder="Ajustar término en Wikipedia (ej. advocación, apodo)..."
                                  className="flex-1 bg-zinc-900 border border-zinc-700 rounded-lg px-2 py-1 text-xs text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleSearchWikipedia(saint, wikiCustomQueries[saint.id])}
                                  disabled={wikiLoadingId === saint.id}
                                  className="px-2.5 py-1 bg-[#D4AF37] text-[#111113] font-bold rounded-lg text-xs hover:bg-[#ebd074] transition-colors cursor-pointer shrink-0 disabled:opacity-50"
                                >
                                  {wikiLoadingId === saint.id ? (
                                    <RefreshCw size={12} className="animate-spin" />
                                  ) : (
                                    'Buscar'
                                  )}
                                </button>
                              </div>

                              {wikiLoadingId === saint.id ? (
                                <div className="py-4 flex items-center justify-center text-[#E4E4E7] text-xs gap-2">
                                  <RefreshCw size={13} className="animate-spin text-[#D4AF37]" />
                                  <span>Extrayendo imágenes oficiales de Wikipedia...</span>
                                </div>
                              ) : wikiItems.length > 0 ? (
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                  {wikiItems.map((item, wIdx) => (
                                    <div
                                      key={wIdx}
                                      className="flex flex-col bg-zinc-900/90 rounded-xl overflow-hidden border border-zinc-800 hover:border-[#D4AF37] transition-all p-1.5 gap-1.5"
                                    >
                                      <div className="aspect-[3/4] rounded-lg overflow-hidden relative group bg-black/40">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                          src={item.thumbUrl || item.url}
                                          alt={item.title}
                                          className="w-full h-full object-cover"
                                        />
                                        {item.isLead && (
                                          <span className="absolute top-1 left-1 bg-[#D4AF37] text-[#111113] text-xs font-bold px-1.5 py-0.5 rounded shadow">
                                            ⭐ Principal
                                          </span>
                                        )}
                                        {item.articleUrl && (
                                          <a
                                            href={item.articleUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="absolute top-1 right-1 bg-black/70 hover:bg-black text-[#E4E4E7] hover:text-white p-1 rounded transition-colors"
                                            title="Ver artículo original en Wikipedia"
                                            onClick={(e) => e.stopPropagation()}
                                          >
                                            <ExternalLink size={12} />
                                          </a>
                                        )}
                                      </div>

                                      <div className="min-w-0">
                                        <div
                                          className="text-xs font-semibold text-[#F4F4F5] truncate"
                                          title={item.title}
                                        >
                                          {item.title}
                                        </div>
                                        <div className="text-xs text-[#E4E4E7] uppercase tracking-wider truncate">
                                          {item.source === 'wikipedia_es'
                                            ? 'Wikipedia ES'
                                            : item.source === 'wikipedia_en'
                                            ? 'Wikipedia EN'
                                            : 'Commons'}
                                        </div>
                                      </div>

                                      {/* Acciones de Curaduría */}
                                      <div className="flex items-center gap-1 mt-auto pt-1 border-t border-zinc-800/60">
                                        <button
                                          type="button"
                                          onClick={() => handleApproveWikipediaImage(saint, item)}
                                          disabled={savingStatus[saint.id] === 'saving'}
                                          className="flex-1 py-1 px-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1 transition-colors cursor-pointer shadow-sm disabled:opacity-50"
                                          title="Aprobar y guardar directamente en Supabase Storage (recorte 3:4 con IA de rostro)"
                                        >
                                          <Check size={12} />
                                          <span>Aprobar</span>
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => handleOpenCropperForSaint(saint, item.url)}
                                          className="py-1 px-1.5 bg-zinc-800 hover:bg-zinc-700 text-[#E5C158] font-semibold text-xs rounded-lg border border-zinc-700 flex items-center justify-center gap-0.5 transition-colors cursor-pointer shrink-0"
                                          title="Encuadrar y ajustar zoom manualmente"
                                        >
                                          <Scissors size={12} />
                                          <span>Encuadrar</span>
                                        </button>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <div className="text-xs text-[#E4E4E7] py-2 text-center leading-relaxed">
                                  No se hallaron imágenes directas. Prueba escribir otro nombre arriba (ej. nombre popular) o subir un archivo local.
                                </div>
                              )}
                            </div>
                          )}

                          {/* Input de URL y Actualizar con Preflight Check + Botón de Encuadre */}
                          <div className="space-y-2 pt-2 border-t border-zinc-800/80">
                            <div className="flex items-center gap-1.5">
                              <input
                                type="url"
                                value={inputUrls[saint.id] || ''}
                                onChange={(e) =>
                                  setInputUrls((prev) => ({ ...prev, [saint.id]: e.target.value }))
                                }
                                placeholder="https://... imagen de otra fuente"
                                className="flex-1 bg-[#121214] border border-zinc-700 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 outline-none focus:border-[#D4AF37]"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const url = (inputUrls[saint.id] || '').trim();
                                  if (url) {
                                    handleOpenCropperForSaint(saint, url);
                                  } else {
                                    handleOpenCropperForSaint(saint);
                                  }
                                }}
                                className="px-2.5 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-[#D4AF37] border border-zinc-700 font-bold rounded-lg text-xs transition-colors cursor-pointer flex items-center gap-1 shrink-0"
                                title="Abrir esta imagen en el estudio de encuadre para ajustar zoom y posición"
                              >
                                <Scissors size={12} />
                                <span>Ajustar</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleUpdateSaintImage(saint.id)}
                                disabled={savingStatus[saint.id] === 'saving'}
                                className="px-3 py-1.5 bg-[#D4AF37] hover:bg-[#ebd074] text-black font-bold rounded-lg text-xs transition-colors cursor-pointer flex items-center gap-1 shrink-0"
                                title="Guardar directo en Storage sacred_art"
                              >
                                <Save size={12} />
                                <span>{savingStatus[saint.id] === 'saving' ? '...' : 'Guardar'}</span>
                              </button>
                            </div>

                            <div className="flex items-center gap-1.5 pt-1">
                              <button
                                type="button"
                                onClick={() => handleOpenTranslationDialog(saint, santoralAuditLocale)}
                                className="flex-1 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                              >
                                <Languages size={13} className="text-[#D4AF37]" />
                                <span>Traducciones (15 Idiomas)</span>
                              </button>

                              {saint.is_published === false ? (
                                <button
                                  type="button"
                                  onClick={() => handleApproveSaint(saint)}
                                  className="py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer shadow-md"
                                  title="Aprobar e inyectar en la PWA en producción"
                                >
                                  <Check size={13} />
                                  <span>Aprobar</span>
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleUnpublishSaint(saint)}
                                  className="py-1.5 px-2.5 rounded-lg bg-zinc-800 hover:bg-amber-950/40 text-amber-400 border border-zinc-700 text-xs font-semibold transition-all flex items-center justify-center gap-1 cursor-pointer"
                                  title="Retirar temporalmente de la PWA a revisión"
                                >
                                  <Pause size={12} />
                                  <span>Borrador</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}
          </section>
        )}

        {/* ================================================================= */}
        {/* ESTACIÓN 5: PROSPECCIÓN, MECENAZGO & SECRETARÍA (15 IDIOMAS)       */}
        {/* ================================================================= */}
        {activeTab === 'mecenazgo_crm' && (
          <EstacionMecenazgoCrm />
        )}
      </div>

      {/* ===================================================================== */}
      {/* DIÁLOGO: REGISTRAR INTENCIÓN DEL SANTO PADRE (ESTACIÓN 1)             */}
      {/* ===================================================================== */}
      <Dialog open={isNewCauseOpen} onOpenChange={setIsNewCauseOpen}>
        <DialogContent className="max-w-xl bg-[#FDFBF7] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#D4AF37]/40 text-[#111113] dark:text-[#F4F4F5] [&>button.absolute]:hidden">
          <DialogHeader className="border-[#E5DFD3] dark:border-zinc-800">
            <div className="flex items-center justify-between gap-3 w-full mb-4">
              <DialogTitle className="font-serif text-xl font-bold flex items-center gap-2 text-[#111113] dark:text-[#F4F4F5]">
                <Globe size={18} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                <span>Registrar Intención del Santo Padre (15 Idiomas)</span>
              </DialogTitle>
              <button
                type="button"
                onClick={() => setIsNewCauseOpen(false)}
                className="shrink-0 w-9 h-9 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-[#111113] dark:text-[#F4F4F5] border border-black/10 dark:border-white/10 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Cerrar"
              >
                <X size={18} />
              </button>
            </div>
            <DialogDescription className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed text-left">
              Registra una petición oficial de la Red Mundial de Oración del Papa León XIV o un llamado de urgencia pontificio (ej. Ángelus, X/Twitter), visible en todo el santuario y lista para difusión en 15 idiomas.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSaveNewGlobalCause} className="space-y-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-[#F4F4F5] mb-1">
                Título Oficial (Español base) *
              </label>
              <input
                type="text"
                value={newCauseTitle}
                onChange={(e) => {
                  setNewCauseTitle(e.target.value);
                  setNewCauseTranslations((prev) => ({
                    ...prev,
                    es: { ...prev.es, title: e.target.value },
                  }));
                }}
                placeholder="Por la paz en las naciones en guerra..."
                className="w-full bg-[#121214] border border-zinc-700 rounded-xl px-3.5 py-2.5 text-sm text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#F4F4F5] mb-1">
                Descripción Breve (Español)
              </label>
              <textarea
                value={newCauseDesc}
                onChange={(e) => {
                  setNewCauseDesc(e.target.value);
                  setNewCauseTranslations((prev) => ({
                    ...prev,
                    es: { ...prev.es, description: e.target.value },
                  }));
                }}
                placeholder="Motivo litúrgico y súplica comunitaria..."
                rows={2}
                className="w-full bg-[#121214] border border-zinc-700 rounded-xl px-3.5 py-2 text-sm text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#F4F4F5] mb-1">
                Categoría Litúrgica Canónica
              </label>
              <select
                value={newCauseCat}
                onChange={(e) => setNewCauseCat(e.target.value)}
                className="w-full bg-[#121214] border border-zinc-700 rounded-xl px-3 py-2 text-sm text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
              >
                {Object.entries(CATEGORY_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            {/* Pestañas de Traducción Rápida */}
            <div className="pt-2 border-t border-zinc-800 space-y-3">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-[#E4E4E7] uppercase tracking-wider">
                  Traducciones de la Causa (15 Idiomas):
                </span>
                <div className="flex flex-wrap gap-1">
                  {SUPPORTED_LOCALES.map(({ code, flag }) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setNewCauseLangTab(code)}
                      className={`px-2 py-0.5 rounded text-xs transition-colors ${
                        newCauseLangTab === code ? 'bg-[#D4AF37] text-[#111113] font-bold' : 'bg-zinc-800 text-[#E4E4E7]'
                      }`}
                    >
                      {flag} {code.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <input
                  type="text"
                  value={newCauseTranslations[newCauseLangTab]?.title || ''}
                  onChange={(e) =>
                    setNewCauseTranslations((prev) => ({
                      ...prev,
                      [newCauseLangTab]: {
                        ...prev[newCauseLangTab],
                        title: e.target.value,
                      },
                    }))
                  }
                  placeholder={`Título traducido en ${newCauseLangTab.toUpperCase()}...`}
                  className="w-full bg-[#121214] border border-zinc-700 rounded-xl px-3.5 py-2 text-sm text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-zinc-800">
              <button
                type="button"
                onClick={() => setIsNewCauseOpen(false)}
                className="px-4 py-2 rounded-xl text-xs text-[#E4E4E7] hover:text-white"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={savingCause}
                className="bg-[#D4AF37] hover:bg-[#ebd074] text-black font-bold px-5 py-2 rounded-xl text-xs uppercase tracking-wider shadow-md disabled:opacity-50"
              >
                {savingCause ? 'Guardando Intención...' : 'Guardar Intención Pontificia'}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* ===================================================================== */}
      {/* DIÁLOGO: CREAR NUEVA DEVOCIÓN DEL SANTORAL (ESTACIÓN 4)               */}
      {/* ===================================================================== */}
      <Dialog open={isSaintDialogOpen} onOpenChange={setIsSaintDialogOpen}>
        <DialogContent className="max-w-xl bg-[#FDFBF7] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#D4AF37]/40 text-[#111113] dark:text-[#F4F4F5] [&>button.absolute]:hidden">
          <DialogHeader className="border-[#E5DFD3] dark:border-zinc-800">
            <div className="flex items-center justify-between gap-3 w-full mb-4">
              <DialogTitle className="font-serif text-xl font-bold flex items-center gap-2 text-[#111113] dark:text-[#F4F4F5]">
                <BookOpen size={18} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                <span>Nueva Devoción en el Catálogo</span>
              </DialogTitle>
              <button
                type="button"
                onClick={() => setIsSaintDialogOpen(false)}
                className="shrink-0 w-9 h-9 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-[#111113] dark:text-[#F4F4F5] border border-black/10 dark:border-white/10 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Cerrar"
              >
                <X size={18} />
              </button>
            </div>
            <DialogDescription className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed text-left">
              Registra una devoción sagrada en saints_catalog y sus traducciones oficiales.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSaveDevotion} className="space-y-4 pt-2">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#F4F4F5] mb-1">Nombre Canónico *</label>
                <input
                  type="text"
                  value={devotionForm.canonical_name}
                  onChange={(e) => setDevotionForm((prev) => ({ ...prev, canonical_name: e.target.value }))}
                  placeholder="San Juan Bosco"
                  className="w-full bg-[#121214] border border-zinc-700 rounded-xl px-3 py-2 text-sm text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F4F4F5] mb-1">Fecha Festividad (MM-DD) *</label>
                <input
                  type="text"
                  value={devotionForm.feast_date}
                  onChange={(e) => setDevotionForm((prev) => ({ ...prev, feast_date: e.target.value }))}
                  placeholder="01-31"
                  className="w-full bg-[#121214] border border-zinc-700 rounded-xl px-3 py-2 text-sm text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#F4F4F5] mb-1">Categoría</label>
                <select
                  value={devotionForm.category}
                  onChange={(e) => setDevotionForm((prev) => ({ ...prev, category: e.target.value }))}
                  className="w-full bg-[#121214] border border-zinc-700 rounded-xl px-3 py-2 text-sm text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
                >
                  <option value="mariana">Advocación Mariana</option>
                  <option value="apostol">Apóstol</option>
                  <option value="martir">Mártir</option>
                  <option value="doctor">Doctor de la Iglesia</option>
                  <option value="contemporaneo">Contemporáneo</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F4F4F5] mb-1">URL de Imagen</label>
                <input
                  type="url"
                  value={devotionForm.image_url}
                  onChange={(e) => setDevotionForm((prev) => ({ ...prev, image_url: e.target.value }))}
                  placeholder="https://..."
                  className="w-full bg-[#121214] border border-zinc-700 rounded-xl px-3 py-2 text-sm text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
                />
                <p className="text-xs text-[#E4E4E7] mt-1 italic leading-relaxed">
                  Política de Curaduría: Subir exclusivamente retratos oficiales de canonización de la Santa Sede, iconos bizantinos históricos o grabados de dominio público de museos (Durero, Doré, Rijksmuseum). Prohibido el uso de ilustraciones sintéticas generadas por IA.
                </p>
              </div>
            </div>

            {/* Pestañas de idioma para la devoción */}
            <div className="pt-2 border-t border-zinc-800 space-y-2">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-[#E4E4E7] uppercase">Textos Litúrgicos (15 Idiomas):</span>
                <div className="grid grid-cols-5 gap-1.5 bg-[#121214] p-2 rounded-xl border border-zinc-800">
                  {SUPPORTED_LOCALES.map(({ code, label, flag }) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setDevotionLangTab(code)}
                      title={label}
                      className={`py-1.5 px-1 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                        devotionLangTab === code
                          ? 'bg-[#D4AF37] text-[#111113] font-bold shadow-md'
                          : 'text-[#E4E4E7] hover:text-white hover:bg-zinc-800/60'
                      }`}
                    >
                      <span>{flag}</span>
                      <span className="uppercase">{code}</span>
                    </button>
                  ))}
                </div>
              </div>

              <input
                type="text"
                value={devotionForm.translations[devotionLangTab]?.title || ''}
                onChange={(e) =>
                  setDevotionForm((prev) => ({
                    ...prev,
                    translations: {
                      ...prev.translations,
                      [devotionLangTab]: {
                        ...prev.translations[devotionLangTab],
                        title: e.target.value,
                      },
                    },
                  }))
                }
                placeholder={`Título devocional en ${devotionLangTab.toUpperCase()}...`}
                className="w-full bg-[#121214] border border-zinc-700 rounded-xl px-3.5 py-2 text-sm text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
              />
            </div>

            {devotionError && (
              <div className="p-2.5 rounded-xl bg-red-950/40 border border-red-800 text-xs text-red-300">
                {devotionError}
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-zinc-800">
              <button
                type="button"
                onClick={() => setIsSaintDialogOpen(false)}
                className="px-4 py-2 rounded-xl text-xs text-[#E4E4E7] hover:text-white"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isSubmittingDevotion}
                className="bg-[#D4AF37] hover:bg-[#ebd074] text-black font-bold px-5 py-2 rounded-xl text-xs uppercase tracking-wider shadow-md disabled:opacity-50"
              >
                {isSubmittingDevotion ? 'Guardando...' : 'Crear Devoción'}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* ===================================================================== */}
      {/* DIÁLOGO: GESTIÓN DE TRADUCCIÓN DE SANTO (ESTACIÓN 4)                 */}
      {/* ===================================================================== */}
      <Dialog open={transDialogOpen} onOpenChange={setTransDialogOpen}>
        <DialogContent className="max-w-xl bg-[#FDFBF7] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#D4AF37]/40 text-[#111113] dark:text-[#F4F4F5] max-h-[90vh] overflow-y-auto [&>button.absolute]:hidden">
          <DialogHeader className="border-[#E5DFD3] dark:border-zinc-800">
            <div className="flex items-center justify-between gap-3 w-full mb-4">
              <DialogTitle className="font-serif text-xl font-bold flex items-center gap-2 text-[#111113] dark:text-[#F4F4F5] min-w-0">
                <Languages size={18} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                <span className="truncate">Traducción: {selectedSaintForTrans?.canonical_name}</span>
              </DialogTitle>
              <button
                type="button"
                onClick={() => setTransDialogOpen(false)}
                className="shrink-0 w-9 h-9 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-[#111113] dark:text-[#F4F4F5] border border-black/10 dark:border-white/10 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Cerrar"
              >
                <X size={18} />
              </button>
            </div>
            <DialogDescription className="text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed text-left">
              Edita el título, patronazgo, biografía y oración oficial en el idioma seleccionado (15 idiomas).
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSaveTranslation} className="space-y-4 pt-2">
            <div className="grid grid-cols-5 gap-1.5 bg-[#121214] p-2 rounded-xl border border-zinc-800">
              {SUPPORTED_LOCALES.map(({ code, label, flag }) => (
                <button
                  key={code}
                  type="button"
                  title={label}
                  onClick={() => {
                    if (selectedSaintForTrans) {
                      handleOpenTranslationDialog(selectedSaintForTrans, code);
                    }
                  }}
                  className={`py-1.5 px-1 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                    transLang === code
                      ? 'bg-[#D4AF37] text-[#111113] font-bold shadow-md'
                      : 'text-[#E4E4E7] hover:text-white hover:bg-zinc-800/60'
                  }`}
                >
                  <span>{flag}</span>
                  <span className="uppercase">{code}</span>
                </button>
              ))}
            </div>

            {transLoading ? (
              <div className="py-8 text-center text-[#E4E4E7] text-sm flex items-center justify-center gap-2">
                <RefreshCw size={14} className="animate-spin text-[#D4AF37]" />
                <span>Cargando traducción...</span>
              </div>
            ) : (
              <>
                <div>
                  <label className="block text-xs font-semibold text-[#F4F4F5] mb-1">Título Traducido *</label>
                  <input
                    type="text"
                    value={transTitle}
                    onChange={(e) => setTransTitle(e.target.value)}
                    className="w-full bg-[#121214] border border-zinc-700 rounded-xl px-3 py-2 text-sm text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F4F4F5] mb-1">Patronazgo / Advocación</label>
                  <input
                    type="text"
                    value={transPatronage}
                    onChange={(e) => setTransPatronage(e.target.value)}
                    className="w-full bg-[#121214] border border-zinc-700 rounded-xl px-3 py-2 text-sm text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F4F4F5] mb-1">Biografía / Semblanza</label>
                  <textarea
                    value={transBio}
                    onChange={(e) => setTransBio(e.target.value)}
                    rows={3}
                    className="w-full bg-[#121214] border border-zinc-700 rounded-xl px-3 py-2 text-sm text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F4F4F5] mb-1">Oración Litúrgica Oficial</label>
                  <textarea
                    value={transPrayer}
                    onChange={(e) => setTransPrayer(e.target.value)}
                    rows={3}
                    className="w-full bg-[#121214] border border-zinc-700 rounded-xl px-3 py-2 text-sm text-[#F4F4F5] outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-4 border-t border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setTransDialogOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs text-[#E4E4E7] hover:text-white"
                  >
                    Cerrar
                  </button>
                  <button
                    type="submit"
                    disabled={transSaving}
                    className="bg-[#D4AF37] hover:bg-[#ebd074] text-black font-bold px-5 py-2 rounded-xl text-xs uppercase tracking-wider shadow-md disabled:opacity-50"
                  >
                    {transSaving ? 'Guardando...' : `Guardar (${transLang.toUpperCase()})`}
                  </button>
                </div>
              </>
            )}
          </form>
        </DialogContent>
      </Dialog>

      {/* ===================================================================== */}
      {/* ESTUDIO DE ENCUADRE LITÚRGICO Y AJUSTE VISUAL 3:4 (DESDE PC O WEB)   */}
      {/* ===================================================================== */}
      <SaintImageCropperModal
        isOpen={cropperModalOpen}
        onClose={() => setCropperModalOpen(false)}
        saint={selectedSaintForCrop}
        initialImageSource={cropInitialSource}
        onSaved={handleCropperSaved}
      />
    </main>
  );
}
