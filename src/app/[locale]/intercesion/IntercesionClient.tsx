"use client";

import { safeGetItem, safeSetItem } from '@/lib/safeStorage';
import { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Globe,
  Heart,
  Plus,
  Share2,
  Flame,
  KeyRound,
  Shield,
  Lock,
  Users,
  CalendarClock,
  X,
  ChevronRight,
  QrCode,
  Flag,
  Sparkles,
} from 'lucide-react';
import RosaryIcon from '@/components/RosaryIcon';
import LiturgicalQrModal from '@/components/LiturgicalQrModal';
import { getClientUserToken } from '@/lib/altarSync';
import {
  GlobalCauseItem,
  ClosedCircleItem,
  getJoinedCirclesAction,
  getIntentionByIdAction,
  createClosedCircleAction,
  joinPrayerCommitAction,
  declareGraceGrantedAction,
  reportIntentionAction,
} from './actions';

export interface IntercesionClientProps {
  locale: string;
  dict: Record<string, Record<string, string>>;
  initialGlobalCauses: GlobalCauseItem[];
  viralCat?: string;
  viralId?: string;
}

export interface LocalPersonalIntention {
  id: string;
  category: string;
  text: string;
  date: string;
  type?: 'cirio' | 'rosario' | 'novena';
  expiresAt?: string | null;
  is_granted?: boolean;
}

export const GRATITUDE_SHARE_MESSAGES: Record<string, string> = {
  es: 'Damos gracias a Dios por los frutos de esta oración en LumenPax. Únete a nuestra alabanza aquí:',
  en: 'We give thanks to God for the fruits of this prayer on LumenPax. Join our praise here:',
  pt: 'Damos graças a Deus pelos frutos desta oração no LumenPax. Junte-se ao nosso louvor aqui:',
  it: 'Rendiamo grazie a Dio per i frutti di questa preghiera su LumenPax. Unisciti alla nostra lode qui:',
  fr: 'Nous rendons grâce à Dieu pour les fruits de cette prière sur LumenPax. Rejoignez notre louange ici :',
  pl: 'Dziękujemy Bogu za owoce tej modlitwy w LumenPax. Dołącz do naszego dziękczynienia tutaj:',
  de: 'Wir danken Gott für die Früchte dieses Gebets auf LumenPax. Schließe dich unserem Lobpreis hier an:',
  tl: 'Nagpapasalamat kami sa Diyos para sa mga bunga ng panalanging ito sa LumenPax. Makiisa sa aming papuri dito:',
};

export const GRACE_ANSWERED_BADGE: Record<string, string> = {
  es: '🕊️ Acción de Gracias',
  en: '🕊️ Thanksgiving',
  pt: '🕊️ Ação de Graças',
  it: '🕊️ Ringraziamento',
  fr: '🕊️ Action de Grâce',
  pl: '🕊️ Dziękczynienie',
  de: '🕊️ Danksagung',
  tl: '🕊️ Pasasalamat',
};

export const GRACE_BTN_TEXT: Record<string, { declare: string; declared: string }> = {
  es: { declare: 'Testimoniar Gracia', declared: '✓ Gracia Concedida' },
  en: { declare: 'Testify Grace', declared: '✓ Grace Granted' },
  pt: { declare: 'Testemunhar Graça', declared: '✓ Graça Concedida' },
  it: { declare: 'Testimoniare Grazia', declared: '✓ Grazia Concessa' },
  fr: { declare: 'Témoigner d’une Grâce', declared: '✓ Grâce Accordée' },
  pl: { declare: 'Świadectwo Łaski', declared: '✓ Łaska Otrzymana' },
  de: { declare: 'Gnade bezeugen', declared: '✓ Gnade empfangen' },
  tl: { declare: 'Magpatotoo sa Biyaya', declared: '✓ Ipinagkaloob' },
};

const CANONICAL_CATEGORIES = [
  'health',
  'family_peace',
  'work_needs',
  'departed',
  'thanksgiving',
  'vocations',
  'church_mission',
  'world_peace_wisdom',
  'special',
] as const;

export default function IntercesionClient({
  locale,
  dict,
  initialGlobalCauses,
  viralCat,
  viralId,
}: IntercesionClientProps) {
  const router = useRouter();

  // Tab activo: 'global' (Causas del Mundo) o 'personal' (Mis Intenciones & Círculos)
  const [activeTab, setActiveTab] = useState<'global' | 'personal'>('global');

  // Causas Globales
  const [globalCauses, setGlobalCauses] = useState<GlobalCauseItem[]>(initialGlobalCauses);
  const [reportsMap, setReportsMap] = useState<Record<string, number>>({});

  // Intenciones personales leídas 100% desde localStorage
  const [personalIntentions, setPersonalIntentions] = useState<LocalPersonalIntention[]>([]);

  // Círculos cerrados a los que pertenece el usuario (UUIDs en localStorage)
  const [joinedCircleIds, setJoinedCircleIds] = useState<string[]>([]);
  const [joinedCircles, setJoinedCircles] = useState<ClosedCircleItem[]>([]);
  const [grantedCircleIds, setGrantedCircleIds] = useState<string[]>([]);

  // Estatus de Custodio (Abierto gratuitamente en la Edición Fundacional hasta diciembre)
  const [isCustodio, setIsCustodio] = useState(true);
  const [localUserName, setLocalUserName] = useState<string>('');

  // Estados de modales
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [newModalStep, setNewModalStep] = useState<'choose' | 'personal_form' | 'circle_form' | 'non_custodian_notice'>('choose');
  const [commitmentSheetOpen, setCommitmentSheetOpen] = useState(false);
  const [selectedTarget, setSelectedTarget] = useState<{
    id: string;
    title: string;
    category: string;
    description?: string;
    isCircle?: boolean;
  } | null>(null);

  // Formulario de nueva intención personal
  const [personalCat, setPersonalCat] = useState<string>('health');
  const [personalText, setPersonalText] = useState<string>('');

  // Formulario de Círculo Cerrado (Custodio)
  const [circleCat, setCircleCat] = useState<string>('health');
  const [circleTitle, setCircleTitle] = useState<string>('');
  const [circleDesc, setCircleDesc] = useState<string>('');
  const [circleSaving, setCircleSaving] = useState(false);
  const [circleError, setCircleError] = useState<string | null>(null);

  // Recepción de enlaces virales
  const [featuredViralCategory, setFeaturedViralCategory] = useState<string | null>(null);
  const [viralNoticeDismissed, setViralNoticeDismissed] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [qrModalData, setQrModalData] = useState<{
    isOpen: boolean;
    title: string;
    subtitle?: string;
    url: string;
  }>({
    isOpen: false,
    title: '',
    url: '',
  });

  // Nombres de categorías localizadas
  const categoryLabels: Record<string, string> = useMemo(() => {
    const c = dict?.Categories || {};
    return {
      health: c.health || 'Salud y Sanación',
      family_peace: c.peace_family || c.family_peace || 'Familia y Reconciliación',
      peace_family: c.peace_family || c.family_peace || 'Familia y Reconciliación',
      work_needs: c.work_needs || 'Trabajo y Necesidades',
      departed: c.departed || 'Eterno Descanso',
      thanksgiving: c.thanksgiving || 'Acción de Gracias',
      vocations: c.vocations || (locale === 'es' ? 'Vocaciones y Vida Consagrada' : 'Vocations'),
      church_mission: c.church_mission || 'Por la Iglesia, los sacerdotes y obispos',
      world_peace_wisdom: c.world_peace_wisdom || 'Paz Mundial y Sabiduría',
      special: c.special || 'Intención Especial',
    };
  }, [dict, locale]);

  // Normalizar categoría
  const resolveCategoryKey = useCallback((raw?: string): string | null => {
    if (!raw) return null;
    const clean = raw.toLowerCase().trim();
    if (clean === 'family_peace' || clean === 'peace_family') return 'family_peace';
    if ((CANONICAL_CATEGORIES as readonly string[]).includes(clean)) return clean;
    return null;
  }, []);

  // Carga inicial de datos locales y sincronización
  useEffect(() => {
    if (typeof window === 'undefined') return;

    queueMicrotask(() => {
      // Verificar si es Custodio o Edición Fundacional abierta hasta diciembre
      const foundationalOpen = new Date().getFullYear() <= 2026;
      const custodioActive =
        foundationalOpen ||
        safeGetItem('lumenpax_is_custodio') === 'true' ||
        Boolean(safeGetItem('lumenpax_custodio_key'));
      setIsCustodio(custodioActive);

      // Nombre local
      const storedName = safeGetItem('lumenpax_user_name') || safeGetItem('user_name') || '';
      setLocalUserName(storedName);

      // Cargar intenciones personales desde localStorage
      let personalList: LocalPersonalIntention[] = [];
      try {
        const rawA = localStorage.getItem('lumenpax_personal_intentions');
        const rawB = localStorage.getItem('personal_intentions');
        const parsed = rawA ? JSON.parse(rawA) : rawB ? JSON.parse(rawB) : [];
        if (Array.isArray(parsed)) {
          personalList = parsed.map((item: Record<string, unknown>) => ({
            id: String(item.id || Date.now()),
            category: typeof item.category === 'string' ? item.category : 'health',
            text: typeof item.text === 'string' ? item.text : typeof item.title === 'string' ? item.title : '',
            date: typeof item.date === 'string' ? item.date : new Date().toISOString(),
            type: (item.type as 'cirio' | 'rosario' | 'novena') || 'cirio',
            expiresAt: typeof item.expiresAt === 'string' ? item.expiresAt : null,
            is_granted: Boolean(item.is_granted || item.isGranted),
          }));
        }
      } catch {
        personalList = [];
      }
      setPersonalIntentions(personalList);

      // Cargar intenciones con gracia concedida persistidas
      try {
        const rawGranted = localStorage.getItem('lumenpax_granted_intentions');
        if (rawGranted) {
          const parsedG = JSON.parse(rawGranted);
          if (Array.isArray(parsedG)) setGrantedCircleIds(parsedG);
        }
        const rawReports = localStorage.getItem('lumenpax_intention_reports');
        if (rawReports) {
          setReportsMap(JSON.parse(rawReports));
        }
      } catch { }

      // Cargar IDs de círculos cerrados
      let circleIds: string[] = [];
      try {
        const rawCircles = localStorage.getItem('lumenpax_joined_circles');
        if (rawCircles) {
          const parsed = JSON.parse(rawCircles);
          if (Array.isArray(parsed)) circleIds = parsed;
        }
      } catch {
        circleIds = [];
      }
      setJoinedCircleIds(circleIds);

      // Si viene viralId en la URL, agregarlo automáticamente a lumenpax_joined_circles
      if (viralId) {
        getIntentionByIdAction(viralId, locale).then((res) => {
          if (res) {
            if (!res.is_global_cause) {
              if (!circleIds.includes(viralId)) {
                const updated = [viralId, ...circleIds].slice(0, 50);
                safeSetItem('lumenpax_joined_circles', JSON.stringify(updated));
                setJoinedCircleIds(updated);
              }
            }
            setSelectedTarget({
              id: res.id,
              title: res.title,
              category: res.category_key,
              description: res.description,
              isCircle: !res.is_global_cause,
            });
            setCommitmentSheetOpen(true);
          }
        });
      }

      // Si viene viralCat (?cat=...)
      if (viralCat) {
        const resolved = resolveCategoryKey(viralCat);
        if (resolved) {
          setFeaturedViralCategory(resolved);
        }
      }
    });
  }, [locale, viralCat, viralId, resolveCategoryKey]);

  // Cargar datos en vivo de los Círculos Cerrados
  useEffect(() => {
    if (joinedCircleIds.length === 0) {
      queueMicrotask(() => setJoinedCircles([]));
      return;
    }
    getJoinedCirclesAction(joinedCircleIds)
      .then((data) => {
        setJoinedCircles(data);
      })
      .catch((err) => {
        console.error('Error cargando círculos:', err);
      });
  }, [joinedCircleIds]);

  // Alternar estado de Gracia Concedida en Intención Personal (localStorage)
  const handleToggleGracePersonal = (id: string) => {
    const updated = personalIntentions.map((item) => {
      if (item.id === id) {
        return { ...item, is_granted: !item.is_granted };
      }
      return item;
    });
    setPersonalIntentions(updated);
    try {
      localStorage.setItem('lumenpax_personal_intentions', JSON.stringify(updated));
      localStorage.setItem('personal_intentions', JSON.stringify(updated));
    } catch { }
  };

  // Declarar Gracia Concedida en Círculo Cerrado (Supabase y localStorage)
  const handleDeclareGraceCircle = async (circleId: string) => {
    setGrantedCircleIds((prev) => {
      const next = prev.includes(circleId) ? prev : [...prev, circleId];
      try {
        localStorage.setItem('lumenpax_granted_intentions', JSON.stringify(next));
      } catch { }
      return next;
    });

    setJoinedCircles((prev) =>
      prev.map((c) => (c.id === circleId ? { ...c, is_granted: true, category_key: 'thanksgiving' } : c))
    );

    try {
      await declareGraceGrantedAction(circleId, localUserName);
    } catch (e) {
      console.error('[Intercesión] Error al declarar gracia en círculo:', e);
    }
  };

  // Reportar petición comunitaria discreta ([ ⚑ Reportar ])
  const handleReportPublicIntention = async (id: string) => {
    const currentCount = reportsMap[id] || 0;
    const nextCount = currentCount + 1;

    setReportsMap((prev) => {
      const updated = { ...prev, [id]: nextCount };
      try {
        localStorage.setItem('lumenpax_intention_reports', JSON.stringify(updated));
      } catch { }
      return updated;
    });

    setShareFeedback('Gracias por cuidar la paz del santuario. Los administradores revisarán esta petición');
    setTimeout(() => setShareFeedback(null), 4000);

    try {
      const userToken = getClientUserToken();
      const res = await reportIntentionAction(id, userToken);
      if (res?.rateLimited) {
        setShareFeedback(res.error || 'Has alcanzado el límite de 2 reportes comunitarios por día.');
        return;
      }
      if (res.reportsCount >= 3 || nextCount >= 3) {
        setGlobalCauses((prev) => prev.filter((c) => c.id !== id));
      }
    } catch {
      if (nextCount >= 3) {
        setGlobalCauses((prev) => prev.filter((c) => c.id !== id));
      }
    }
  };

  // Manejo de compartir intención personal con Palanca Viral segura (?cat=) y testimonio de gracia (?grace=1)
  const handleSharePersonalViral = async (intention: LocalPersonalIntention) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://lumenpax.com';
    const cleanCat = resolveCategoryKey(intention.category) || 'health';
    const catName = categoryLabels[cleanCat] || categoryLabels.health;
    const isGrace = Boolean(intention.is_granted);
    const shareUrl = `${origin}/${locale}/intercesion?cat=${encodeURIComponent(cleanCat)}${isGrace ? '&grace=1' : ''}`;
    const displayName = localUserName.trim() || (locale === 'es' ? 'Un hermano en la fe' : 'A brother in faith');

    let shareText = '';
    if (isGrace) {
      const gratitudeMsg = GRATITUDE_SHARE_MESSAGES[locale] || GRATITUDE_SHARE_MESSAGES.es;
      shareText = `${gratitudeMsg} ${shareUrl}`;
    } else {
      if (locale === 'en') {
        shareText = `${displayName} has lit a candle on LumenPax for a ${catName} intention and invites you to join in prayer:`;
      } else if (locale === 'pt') {
        shareText = `${displayName} acendeu uma vela no LumenPax por uma intenção de ${catName} e convida você a acompanhá-lo em oração:`;
      } else if (locale === 'it') {
        shareText = `${displayName} ha acceso un cero su LumenPax per un'intenzione di ${catName} e ti invita ad accompagnarlo in preghiera:`;
      } else if (locale === 'fr') {
        shareText = `${displayName} a allumé un cierge sur LumenPax pour une intention de ${catName} et vous invite à vous unir en prière :`;
      } else if (locale === 'pl') {
        shareText = `${displayName} zapalił świecę na LumenPax w intencji: ${catName} i zaprasza Cię do wspólnej modlitwy:`;
      } else if (locale === 'de') {
        shareText = `${displayName} hat auf LumenPax eine Kerze für das Anliegen «${catName}» entzündet und lädt dich zum Gebet ein:`;
      } else if (locale === 'tl') {
        shareText = `Nagsindi si ${displayName} ng kandila sa LumenPax para sa intensiyong ${catName} at inaanyayahan kang sumama sa panalangin:`;
      } else {
        shareText = `${displayName} ha encendido un cirio en LumenPax por una intención de ${catName} y te invita a acompañarlo en oración:`;
      }
    }

    const shareTitle = isGrace
      ? `LumenPax · ${GRACE_ANSWERED_BADGE[locale] || GRACE_ANSWERED_BADGE.es}`
      : `LumenPax · ${catName}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
      } catch {
        // Cancelado o fallback
      }
    } else {
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      setShareFeedback(locale === 'es' ? 'Enlace copiado al portapapeles' : 'Link copied to clipboard');
      setTimeout(() => setShareFeedback(null), 3000);
    }
  };

  // Manejo de compartir Causa del Mundo o Círculo Cerrado (?id=) con soporte de testimonio de gracia (?grace=1)
  const handleShareById = async (id: string, title: string, isGrace: boolean = false) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://lumenpax.com';
    const shareUrl = `${origin}/${locale}/intercesion?id=${encodeURIComponent(id)}${isGrace ? '&grace=1' : ''}`;
    let shareText = '';

    if (isGrace) {
      const gratitudeMsg = GRATITUDE_SHARE_MESSAGES[locale] || GRATITUDE_SHARE_MESSAGES.es;
      shareText = `LumenPax — ${title}\n\n${gratitudeMsg} ${shareUrl}`;
    } else {
      shareText = `LumenPax — Cadena de Oración: "${title}". Acompáñanos a orar por esta causa aquí:`;
    }

    const shareTitle = isGrace
      ? `LumenPax · ${GRACE_ANSWERED_BADGE[locale] || GRACE_ANSWERED_BADGE.es} · ${title}`
      : `LumenPax · ${title}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
      } catch {
        // Cancelado
      }
    } else {
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      setShareFeedback(locale === 'es' ? 'Enlace copiado al portapapeles' : 'Link copied to clipboard');
      setTimeout(() => setShareFeedback(null), 3000);
    }
  };

  // Guardar Intención Personal en localStorage
  const handleSavePersonal = () => {
    const text = personalText.trim();
    if (!text) return;

    const newItem: LocalPersonalIntention = {
      id: Date.now().toString(),
      category: personalCat,
      text,
      date: new Date().toISOString(),
      type: 'cirio',
    };

    const updated = [newItem, ...personalIntentions];
    setPersonalIntentions(updated);
    try {
      localStorage.setItem('lumenpax_personal_intentions', JSON.stringify(updated));
      localStorage.setItem('personal_intentions', JSON.stringify(updated));
    } catch {
      // storage error
    }

    setPersonalText('');
    setNewModalOpen(false);
    setActiveTab('personal');
  };

  // Crear Círculo Cerrado de Oración (Solo Custodios)
  const handleCreateClosedCircle = async () => {
    const title = circleTitle.trim();
    const desc = circleDesc.trim();
    if (!title || title.length < 3) {
      setCircleError(locale === 'es' ? 'Ingresa un título de al menos 3 caracteres' : 'Enter a title of at least 3 characters');
      return;
    }

    setCircleSaving(true);
    setCircleError(null);

    try {
      const userToken = localStorage.getItem('lumenpax_user_token') || 'anon_user';
      const res = await createClosedCircleAction({
        user_token: userToken,
        category_key: circleCat,
        title,
        description: desc || title,
        locale,
        author: localUserName.trim() || undefined,
      });

      if (!res.success || !res.data) {
        setCircleError(res.error || 'No se pudo crear el círculo de oración.');
        return;
      }

      const newId = res.data.id;
      // Guardar en localStorage de círculos
      const updatedIds = [newId, ...joinedCircleIds];
      setJoinedCircleIds(updatedIds);
      localStorage.setItem('lumenpax_joined_circles', JSON.stringify(updatedIds));

      // Agregar a lista en pantalla
      const newCircleItem: ClosedCircleItem = {
        id: newId,
        category_key: circleCat,
        title,
        description: desc || title,
        prayers_count: 1,
        candles_count: 1,
        created_at: res.data.created_at,
        is_public: false,
        is_global_cause: false,
      };
      setJoinedCircles(prev => [newCircleItem, ...prev]);

      // Resetear formulario y cerrar modal
      setCircleTitle('');
      setCircleDesc('');
      setNewModalOpen(false);
      setActiveTab('personal');

      // Compartir de inmediato el enlace del círculo
      handleShareById(newId, title);
    } catch (err: unknown) {
      setCircleError(err instanceof Error ? err.message : 'Error inesperado.');
    } finally {
      setCircleSaving(false);
    }
  };

  // Confirmar compromiso de oración (Cirio, Rosario o Novena)
  const handleCommitPrayer = async (type: 'cirio' | 'rosario' | 'novena') => {
    if (!selectedTarget) return;

    // Incrementar en Supabase si no es causa estática
    try {
      const userToken = localStorage.getItem('lumenpax_user_token') || undefined;
      await joinPrayerCommitAction({
        id: selectedTarget.id,
        type,
        user_token: userToken,
      });
    } catch {
      // fallo silencioso
    }

    // Actualizar contadores locales optimistas
    setGlobalCauses(prev =>
      prev.map(c =>
        c.id === selectedTarget.id
          ? {
            ...c,
            prayers_count: c.prayers_count + 1,
            candles_count: type === 'cirio' ? c.candles_count + 1 : c.candles_count,
          }
          : c
      )
    );

    setJoinedCircles(prev =>
      prev.map(c =>
        c.id === selectedTarget.id
          ? {
            ...c,
            prayers_count: c.prayers_count + 1,
            candles_count: type === 'cirio' ? c.candles_count + 1 : c.candles_count,
          }
          : c
      )
    );

    // Guardar en intenciones personales del altar
    const newPersonal: LocalPersonalIntention = {
      id: Date.now().toString(),
      category: selectedTarget.category,
      text: selectedTarget.title,
      date: new Date().toISOString(),
      type,
    };
    const updatedPersonal = [newPersonal, ...personalIntentions];
    setPersonalIntentions(updatedPersonal);
    try {
      localStorage.setItem('lumenpax_personal_intentions', JSON.stringify(updatedPersonal));
      localStorage.setItem('personal_intentions', JSON.stringify(updatedPersonal));
    } catch {
      // ignore
    }

    setCommitmentSheetOpen(false);

    if (type === 'rosario') {
      router.push(`/${locale}/rezo`);
    } else if (type === 'novena') {
      router.push(`/${locale}/novena`);
    } else {
      router.push(`/${locale}`);
    }
  };

  return (
    <main className="min-h-screen bg-[#FDFBF7] dark:bg-[#121214] text-[#1C1917] dark:text-[#F4F4F5] pb-36 pt-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto selection:bg-[#D4AF37]/30 selection:text-[#1C1917] dark:selection:text-[#F4F4F5] font-sans">
      {/* Toast de compartir */}
      {shareFeedback && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[150] bg-[#D4AF37] text-zinc-950 font-bold px-4 py-2 rounded-full shadow-lg text-xs uppercase tracking-wider animate-in fade-in slide-in-from-top-2">
          {shareFeedback}
        </div>
      )}

      {/* ENCABEZADO LITÚRGICO */}
      <header className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5DFD3] dark:border-[#27272A] pb-5">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1 rounded-full border border-[#D4AF37]/30 inline-flex items-center gap-1.5 mb-2">
            <Users size={12} className="text-[#D4AF37]" />
            <span>{dict?.Nav?.intercession || 'Intercesión Litúrgica'}</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1917] dark:text-[#F4F4F5]">
            Comunión de Oración
          </h1>
          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A1A1AA] mt-1 max-w-xl leading-relaxed">
            Unidos en la súplica ante el Altar. Participa en las causas universales de la Iglesia o acompaña las intenciones fraternas de tu círculo.
          </p>
        </div>

        {/* Botón Principal: + Nueva Intención */}
        <button
          type="button"
          onClick={() => {
            setNewModalStep('choose');
            setNewModalOpen(true);
          }}
          className="self-start sm:self-auto bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider transition-all active:scale-95 shadow-md flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Plus size={16} strokeWidth={3} />
          <span>Nueva Intención</span>
        </button>
      </header>

      {/* TARJETA DESTACADA: RECEPCIÓN VIRAL POR CATEGORÍA (?cat=...) */}
      {featuredViralCategory && !viralNoticeDismissed && (
        <section className="mb-6 bg-[#F3EFE6] dark:bg-[#27272A] border-2 border-[#D4AF37] rounded-2xl p-5 sm:p-6 relative shadow-[0_0_25px_rgba(212,175,55,0.15)] animate-in fade-in duration-300">
          <button
            type="button"
            onClick={() => setViralNoticeDismissed(true)}
            className="absolute top-3 right-3 text-[#57534E] hover:text-[#1C1917] dark:text-zinc-400 dark:hover:text-white p-1.5 cursor-pointer"
          >
            <X size={16} />
          </button>
          <div className="flex items-center gap-2 mb-2">
            <Flame size={18} className="text-[#D4AF37]" />
            <span className="text-[11px] uppercase tracking-wider font-bold text-[#78540B] dark:text-[#D4AF37]">
              Invitación Fraterna de Oración
            </span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5] mb-2">
            Cirio Encendido por {categoryLabels[featuredViralCategory] || categoryLabels.health}
          </h2>
          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A1A1AA] leading-relaxed mb-4">
            Un hermano en la fe ha encendido un cirio en LumenPax por una intención de{' '}
            <strong className="text-[#1C1917] dark:text-[#F4F4F5] font-semibold">{categoryLabels[featuredViralCategory] || categoryLabels.health}</strong> y te invita a unirte en oración ante el altar.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTarget({
                id: `viral-cat-${featuredViralCategory}`,
                title: categoryLabels[featuredViralCategory] || 'Intención Fraterna',
                category: featuredViralCategory,
                description: 'Intención compartida por un hermano en la fe',
              });
              setCommitmentSheetOpen(true);
            }}
            className="bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold py-3 px-5 rounded-xl text-xs uppercase tracking-wider transition-all active:scale-95 shadow-md flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
          >
            <Flame size={16} />
            <span>Unirme en Oración</span>
          </button>
        </section>
      )}

      {/* PESTAÑAS PRINCIPALES */}
      <div className="flex border-b border-[#E5DFD3] dark:border-[#27272A] mb-6">
        <button
          type="button"
          onClick={() => setActiveTab('global')}
          className={`flex-1 pb-3 text-xs sm:text-sm uppercase tracking-wider font-bold flex items-center justify-center gap-2 border-b-2 transition-all cursor-pointer ${activeTab === 'global'
              ? 'border-[#D4AF37] text-[#78540B] dark:text-[#D4AF37]'
              : 'border-transparent text-[#57534E] dark:text-[#A1A1AA] hover:text-[#1C1917] dark:hover:text-[#F4F4F5]'
            }`}
        >
          <Globe size={16} />
          <span>{dict?.Community?.holy_father_intentions || 'Llamados del Santo Padre & la Santa Sede'}</span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#EAE4D7] dark:bg-[#27272A] text-[#1C1917] dark:text-zinc-300">
            {globalCauses.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('personal')}
          className={`flex-1 pb-3 text-xs sm:text-sm uppercase tracking-wider font-bold flex items-center justify-center gap-2 border-b-2 transition-all cursor-pointer ${activeTab === 'personal'
              ? 'border-[#D4AF37] text-[#78540B] dark:text-[#D4AF37]'
              : 'border-transparent text-[#57534E] dark:text-[#A1A1AA] hover:text-[#1C1917] dark:hover:text-[#F4F4F5]'
            }`}
        >
          <Heart size={16} />
          <span>Mis Intenciones & Círculos</span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#EAE4D7] dark:bg-[#27272A] text-[#1C1917] dark:text-zinc-300">
            {personalIntentions.length + joinedCircles.length}
          </span>
        </button>
      </div>

      {/* CONTENIDO PESTAÑA 1: LLAMADOS DEL SANTO PADRE & LA SANTA SEDE */}
      {activeTab === 'global' && (
        <div className="space-y-4">
          <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#27272A] rounded-xl p-4 flex items-center gap-3 text-base text-[#27272A] dark:text-[#D4D4D8]">
            <Shield size={18} className="text-[#D4AF37] shrink-0" />
            <span>
              {dict?.Community?.holy_father_desc || 'Únete en oración a cada llamado urgente, alocución y causa oficial emitida por el Santo Padre y la Santa Sede a través de sus medios y canales oficiales. La comunión de los fieles arde ante el Altar junto al Sucesor de Pedro.'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-6">
            {globalCauses
              .filter((cause) => Math.max(cause.reports_count || 0, reportsMap[cause.id] || 0) < 3)
              .map((cause) => {
                const catLabel = categoryLabels[cause.category_key] || categoryLabels.church_mission;
                return (
                  <div
                    key={cause.id}
                    className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#27272A] hover:border-[#D4AF37]/50 rounded-2xl p-5 sm:p-6 transition-all relative shadow-sm flex flex-col justify-between h-full overflow-hidden"
                  >
                    <div>
                      <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                        <span className="text-xs uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-md border border-[#D4AF37]/20">
                          {catLabel}
                        </span>
                        <div className="flex items-center gap-2 ml-auto">
                          <span className="text-sm font-mono text-[#27272A] dark:text-[#D4D4D8] flex items-center gap-1.5">
                            <Users size={14} className="text-[#D4AF37]" />
                            <strong>{cause.prayers_count.toLocaleString()}</strong> fieles unidos
                          </span>
                          <button
                            type="button"
                            onClick={() => handleReportPublicIntention(cause.id)}
                            className="px-2 py-1 rounded-lg text-xs font-medium text-[#27272A] dark:text-[#D4D4D8] hover:text-[#78540B] dark:hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors cursor-pointer shrink-0 inline-flex items-center gap-1"
                            title="Reportar petición a los administradores"
                          >
                            <Flag size={11} className="shrink-0" />
                            <span>Reportar</span>
                          </button>
                        </div>
                      </div>

                      <div className="flex-1 flex-grow mb-4">
                        <h3 className="font-serif text-xl font-bold text-[#18181B] dark:text-[#F4F4F5] mb-2 leading-snug">
                          {cause.title}
                        </h3>
                        <p className="text-base sm:text-lg text-[#27272A] dark:text-[#D4D4D8] leading-relaxed">
                          {cause.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E5DFD3] dark:border-[#27272A]/40 space-y-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedTarget({
                            id: cause.id,
                            title: cause.title,
                            category: cause.category_key,
                            description: cause.description,
                          });
                          setCommitmentSheetOpen(true);
                        }}
                        className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold py-2.5 px-3 rounded-xl text-xs uppercase tracking-wider transition-all active:scale-98 shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Flame size={15} className="shrink-0 text-[#121214]" />
                        <span>Me uno en oración</span>
                      </button>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => handleShareById(cause.id, cause.title)}
                          className="bg-[#EAE4D7] dark:bg-[#18181B] hover:bg-[#DDD6C8] dark:hover:bg-[#202024] border border-[#E5DFD3] dark:border-white/10 text-[#1C1917] dark:text-[#F4F4F5] font-semibold py-2 px-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer truncate"
                          title="Compartir petición"
                        >
                          <Share2 size={13} className="text-[#D4AF37] shrink-0" />
                          <span className="truncate">Compartir</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const origin = typeof window !== 'undefined' ? window.location.origin : 'https://lumenpax.com';
                            const shareUrl = `${origin}/${locale}/intercesion?id=${encodeURIComponent(cause.id)}`;
                            setQrModalData({
                              isOpen: true,
                              title: cause.title,
                              subtitle: "Cadena de Oración Global",
                              url: shareUrl,
                            });
                          }}
                          title="Código QR"
                          className="bg-[#EAE4D7] dark:bg-[#18181B] hover:bg-[#DDD6C8] dark:hover:bg-[#202024] border border-[#E5DFD3] dark:border-white/10 text-[#78540B] dark:text-[#D4AF37] font-bold py-2 px-2.5 rounded-xl text-xs uppercase tracking-wider transition-all active:scale-95 inline-flex items-center justify-center gap-1.5 cursor-pointer truncate"
                        >
                          <QrCode size={13} className="text-[#D4AF37] shrink-0" />
                          <span className="truncate">Código QR</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* CONTENIDO PESTAÑA 2: MIS INTENCIONES & CÍRCULOS */}
      {activeTab === 'personal' && (
        <div className="space-y-8">
          {/* SECCIÓN A: INTENCIONES PERSONALES (En mi Altar - localStorage) */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif text-xl font-bold text-[#1C1917] dark:text-[#F4F4F5] flex items-center gap-2">
                  <Flame size={18} className="text-[#D4AF37]" />
                  <span>Intenciones en mi Altar</span>
                </h2>
                <p className="text-xs text-[#57534E] dark:text-[#A1A1AA]">
                  Privadas. Guardadas únicamente en este dispositivo.
                </p>
              </div>
            </div>

            {personalIntentions.length === 0 ? (
              <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#27272A] rounded-2xl p-6 text-center space-y-2">
                <p className="text-xs text-[#57534E] dark:text-[#A1A1AA]">No tienes intenciones personales registradas aún.</p>
                <button
                  type="button"
                  onClick={() => {
                    setNewModalStep('personal_form');
                    setNewModalOpen(true);
                  }}
                  className="text-xs text-[#78540B] dark:text-[#D4AF37] font-bold uppercase tracking-wider hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus size={14} />
                  <span>+ Agregar Intención Personal</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-6">
                {personalIntentions.map((intent) => {
                  const catLabel = categoryLabels[intent.category] || categoryLabels.health;
                  const isGrace = Boolean(intent.is_granted);

                  return (
                    <div
                      key={intent.id}
                      className={`bg-[#F3EFE6] dark:bg-[#27272A] rounded-xl p-4 transition-all duration-300 flex flex-col justify-between h-full overflow-hidden ${isGrace
                          ? 'border border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.14)] ring-1 ring-[#D4AF37]/30'
                          : 'border border-[#E5DFD3] dark:border-[#27272A]'
                        }`}
                    >
                      <div>
                        {/* Etiqueta superior de Gracia Concedida */}
                        {isGrace && (
                          <div className="inline-flex items-center gap-1.5 text-xs font-serif font-bold text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 border border-[#D4AF37]/40 px-3 py-1 rounded-full animate-in fade-in mb-2">
                            <span>{GRACE_ANSWERED_BADGE[locale] || GRACE_ANSWERED_BADGE.es}</span>
                          </div>
                        )}

                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/10 px-2 py-0.5 rounded">
                            {catLabel}
                          </span>
                          <span className="text-[11px] text-[#57534E] dark:text-zinc-500">
                            {new Date(intent.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      <div className="flex-1 flex-grow my-3">
                        <p className="text-sm italic font-serif text-[#1C1917] dark:text-[#F4F4F5] leading-relaxed">
                          &quot;{intent.text}&quot;
                        </p>
                      </div>

                      <div className="mt-auto pt-3 border-t border-[#E5DFD3] dark:border-[#27272A]/40 space-y-2">
                        <div className="grid grid-cols-2 gap-2">
                          {/* Botón discreto con borde dorado para declarar gracia */}
                          <button
                            type="button"
                            onClick={() => handleToggleGracePersonal(intent.id)}
                            className={`py-2 px-2.5 rounded-xl border text-xs font-serif font-semibold transition-all cursor-pointer inline-flex items-center justify-center text-center gap-1.5 leading-tight truncate ${isGrace
                                ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#78540B] dark:text-[#D4AF37]'
                                : 'border-[#D4AF37]/50 hover:border-[#D4AF37] text-[#78540B] dark:text-[#D4AF37] hover:bg-[#D4AF37]/10 bg-transparent'
                              }`}
                            title={isGrace ? 'Gracia concedida' : 'Testimoniar gracia concedida'}
                          >
                            <Sparkles size={13} className="shrink-0 text-[#D4AF37]" />
                            <span className="truncate">
                              {isGrace
                                ? (GRACE_BTN_TEXT[locale] || GRACE_BTN_TEXT.es).declared
                                : (GRACE_BTN_TEXT[locale] || GRACE_BTN_TEXT.es).declare}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleSharePersonalViral(intent)}
                            className={`py-2 px-2.5 rounded-xl border text-xs font-semibold inline-flex items-center justify-center text-center gap-1.5 transition-colors cursor-pointer leading-tight truncate ${isGrace
                                ? 'bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] border-[#D4AF37] font-bold shadow-sm'
                                : 'bg-[#EAE4D7] dark:bg-[#18181B] hover:bg-[#DDD6C8] dark:hover:bg-[#202024] border-[#E5DFD3] dark:border-white/10 text-[#1C1917] dark:text-[#F4F4F5]'
                              }`}
                            title={isGrace ? 'Compartir testimonio de oración escuchada' : 'Invitar a orar conmigo'}
                          >
                            {isGrace ? <span className="shrink-0">🕊️</span> : <Share2 size={13} className="text-[#D4AF37] shrink-0" />}
                            <span className="truncate">{isGrace ? 'Testimonio' : 'Invitar a orar'}</span>
                          </button>
                        </div>

                        <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#57534E] dark:text-zinc-500 pt-0.5">
                          <Lock size={11} className="text-[#D4AF37] shrink-0" />
                          <span>Texto resguardado en tu dispositivo</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* SECCIÓN B: CÍRCULOS CERRADOS DE ORACIÓN (Custodios & Invitaciones) */}
          <section className="space-y-4 pt-2 border-t border-[#E5DFD3] dark:border-[#27272A]">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h2 className="font-serif text-xl font-bold text-[#1C1917] dark:text-[#F4F4F5] flex items-center gap-2">
                  <Shield size={18} className="text-[#D4AF37]" />
                  <span>Círculos Cerrados de Oración</span>
                </h2>
                <p className="text-xs text-[#57534E] dark:text-[#A1A1AA]">
                  Comunión privada para familias, parroquias y grupos con contador grupal en vivo.
                </p>
              </div>

              {isCustodio && (
                <button
                  type="button"
                  onClick={() => {
                    setNewModalStep('circle_form');
                    setNewModalOpen(true);
                  }}
                  className="bg-[#EAE4D7] dark:bg-[#27272A] hover:bg-[#DDD6C8] dark:hover:bg-[#323238] border border-[#D4AF37]/40 text-[#78540B] dark:text-[#D4AF37] font-bold text-xs uppercase tracking-wider py-1.5 px-3 rounded-lg flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus size={14} />
                  <span>+ Abrir Círculo</span>
                </button>
              )}
            </div>

            {joinedCircles.length === 0 ? (
              <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#27272A] rounded-2xl p-6 text-center space-y-3">
                <p className="text-xs text-[#57534E] dark:text-[#A1A1AA]">
                  No perteneces a ningún Círculo Cerrado actualmente.
                </p>
                {isCustodio ? (
                  <button
                    type="button"
                    onClick={() => {
                      setNewModalStep('circle_form');
                      setNewModalOpen(true);
                    }}
                    className="bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold py-2 px-4 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Plus size={14} strokeWidth={3} />
                    <span>Crear mi Primer Círculo Cerrado</span>
                  </button>
                ) : (
                  <p className="text-[11px] text-[#57534E] dark:text-[#A1A1AA] max-w-md mx-auto">
                    Los Círculos Cerrados se crean a través del compromiso de Custodio o al unirte a través de un enlace de WhatsApp compartido por un familiar o sacerdote.
                  </p>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-6">
                {joinedCircles.map((circle) => {
                  const catLabel = categoryLabels[circle.category_key] || categoryLabels.family_peace;
                  const isGrace = Boolean(circle.is_granted || grantedCircleIds.includes(circle.id));

                  return (
                    <div
                      key={circle.id}
                      className={`bg-[#F3EFE6] dark:bg-[#27272A] rounded-2xl p-5 relative shadow-md transition-all duration-300 flex flex-col justify-between h-full overflow-hidden ${isGrace
                          ? 'border border-[#D4AF37] shadow-[0_0_25px_rgba(212,175,55,0.20)] ring-1 ring-[#D4AF37]/35'
                          : 'border-2 border-[#D4AF37]/40'
                        }`}
                    >
                      <div>
                        {/* Etiqueta superior de Gracia Concedida */}
                        {isGrace && (
                          <div className="inline-flex items-center gap-1.5 text-xs font-serif font-bold text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 border border-[#D4AF37]/40 px-3 py-1 rounded-full animate-in fade-in mb-2">
                            <span>{GRACE_ANSWERED_BADGE[locale] || GRACE_ANSWERED_BADGE.es}</span>
                          </div>
                        )}

                        <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                          <span className="text-[10px] uppercase font-bold tracking-wider text-[#78540B] dark:text-[#D4AF37] bg-[#D4AF37]/15 px-2.5 py-0.5 rounded border border-[#D4AF37]/30">
                            {catLabel} · Círculo Cerrado
                          </span>
                          <div className="flex items-center gap-3 text-xs font-mono ml-auto">
                            <span className="flex items-center gap-1 text-[#18181B] dark:text-[#D4D4D8]">
                              <Flame size={13} className="text-[#D4AF37]" />
                              <strong>{circle.candles_count}</strong> cirios
                            </span>
                            <span className="flex items-center gap-1 text-[#18181B] dark:text-[#D4D4D8]">
                              <Users size={13} className="text-[#D4AF37]" />
                              <strong>{circle.prayers_count}</strong> unidos
                            </span>
                            <button
                              type="button"
                              onClick={() => handleReportPublicIntention(circle.id)}
                              className="px-2 py-1 rounded-lg text-xs font-medium text-[#27272A] dark:text-[#D4D4D8] hover:text-[#78540B] dark:hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors cursor-pointer shrink-0 inline-flex items-center gap-1"
                              title="Reportar petición a los administradores"
                            >
                              <Flag size={11} className="shrink-0" />
                              <span>Reportar</span>
                            </button>
                          </div>
                        </div>

                        <div className="flex-1 flex-grow mb-3">
                          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1C1917] dark:text-[#F4F4F5] mb-1">
                            {circle.title}
                          </h3>
                          {circle.description && (
                            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                              {circle.description}
                            </p>
                          )}
                        </div>

                        {/* Botón discreto para Declarar Gracia Concedida */}
                        <div className="pt-1 mb-2">
                          <button
                            type="button"
                            onClick={() => handleDeclareGraceCircle(circle.id)}
                            className={`py-1.5 px-3 rounded-lg border text-xs font-serif font-semibold transition-all cursor-pointer inline-flex items-center justify-center text-center gap-1.5 leading-tight ${isGrace
                                ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#78540B] dark:text-[#D4AF37]'
                                : 'border-[#D4AF37]/50 hover:border-[#D4AF37] text-[#78540B] dark:text-[#D4AF37] hover:bg-[#D4AF37]/10 bg-transparent'
                              }`}
                          >
                            <Sparkles size={12} className="shrink-0 text-[#D4AF37]" />
                            <span>
                              {isGrace
                                ? (GRACE_BTN_TEXT[locale] || GRACE_BTN_TEXT.es).declared
                                : (GRACE_BTN_TEXT[locale] || GRACE_BTN_TEXT.es).declare}
                            </span>
                          </button>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#E5DFD3] dark:border-[#27272A]/40 space-y-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedTarget({
                              id: circle.id,
                              title: circle.title,
                              category: circle.category_key,
                              description: circle.description,
                              isCircle: true,
                            });
                            setCommitmentSheetOpen(true);
                          }}
                          className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold py-2.5 px-3 rounded-xl text-xs uppercase tracking-wider transition-all active:scale-98 shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Flame size={15} className="shrink-0 text-[#121214]" />
                          <span>Unirme al Círculo</span>
                        </button>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => handleShareById(circle.id, circle.title, isGrace)}
                            className={`py-2 px-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer font-semibold truncate ${isGrace
                                ? 'bg-[#D4AF37]/20 border border-[#D4AF37] text-[#78540B] dark:text-[#D4AF37] hover:bg-[#D4AF37]/30'
                                : 'bg-[#EAE4D7] dark:bg-[#18181B] hover:bg-[#DDD6C8] dark:hover:bg-[#202024] border border-[#E5DFD3] dark:border-white/10 text-[#1C1917] dark:text-[#F4F4F5]'
                              }`}
                          >
                            {isGrace ? <span>🕊️</span> : <Share2 size={13} className="text-[#D4AF37] shrink-0" />}
                            <span className="truncate">{isGrace ? 'Testimonio' : 'Invitar'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              const origin = typeof window !== 'undefined' ? window.location.origin : 'https://lumenpax.com';
                              const shareUrl = `${origin}/${locale}/intercesion?id=${encodeURIComponent(circle.id)}${isGrace ? '&grace=1' : ''}`;
                              setQrModalData({
                                isOpen: true,
                                title: circle.title,
                                subtitle: isGrace ? "Testimonio de Gracia Recibida" : "Círculo Cerrado de Oración",
                                url: shareUrl,
                              });
                            }}
                            title="Código QR"
                            className="py-2 px-2.5 rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#78540B] dark:text-[#D4AF37] text-xs font-bold uppercase tracking-wider transition-all active:scale-95 inline-flex items-center justify-center gap-1.5 cursor-pointer truncate"
                          >
                            <QrCode size={13} className="text-[#D4AF37] shrink-0" />
                            <span className="truncate">Código QR</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* MODAL: NUEVA INTENCIÓN CON BIFURCACIÓN INTELIGENTE */}
      {newModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#FDFBF7] dark:bg-[#18181B] text-[#1C1917] dark:text-[#F4F4F5] border border-[#E5DFD3] dark:border-[#27272A] w-full max-w-lg rounded-t-3xl md:rounded-2xl p-6 sm:p-7 relative shadow-2xl space-y-5 animate-in slide-in-from-bottom-6 duration-200">
            <button
              type="button"
              onClick={() => setNewModalOpen(false)}
              className="absolute top-4 right-4 text-[#57534E] hover:text-[#1C1917] dark:text-zinc-400 dark:hover:text-white p-2 cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* PASO 1: BIFURCACIÓN */}
            {newModalStep === 'choose' && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#78540B] dark:text-[#D4AF37]">
                    Nueva Petición ante el Altar
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                    Elige el Tipo de Intención
                  </h3>
                  <p className="text-xs text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                    Puedes resguardar tu intención en tu altar personal o abrir un círculo cerrado con contador grupal.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 pt-2">
                  {/* Opción A: Intención Personal */}
                  <button
                    type="button"
                    onClick={() => setNewModalStep('personal_form')}
                    className="text-left bg-[#F3EFE6] dark:bg-[#202024] hover:bg-[#EAE4D7] dark:hover:bg-[#27272A] border border-[#E5DFD3] dark:border-[#27272A] hover:border-[#D4AF37]/50 rounded-xl p-4 transition-all space-y-1.5 cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif font-bold text-base text-[#1C1917] dark:text-[#F4F4F5] group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37] flex items-center gap-2">
                        <Flame size={16} className="text-[#D4AF37]" />
                        <span>Intención Personal (En mi Altar)</span>
                      </span>
                      <span className="text-[10px] uppercase font-bold bg-[#D4AF37]/15 text-[#78540B] dark:text-[#D4AF37] px-2 py-0.5 rounded">
                        Gratuito
                      </span>
                    </div>
                    <p className="text-xs text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                      Se guarda exclusivamente en tu dispositivo. Puedes invitar a rezar por su categoría sin revelar tu texto.
                    </p>
                  </button>

                  {/* Opción B: Círculo Cerrado */}
                  <button
                    type="button"
                    onClick={() => {
                      if (isCustodio) {
                        setNewModalStep('circle_form');
                      } else {
                        setNewModalStep('non_custodian_notice');
                      }
                    }}
                    className="text-left bg-[#F3EFE6] dark:bg-[#202024] hover:bg-[#EAE4D7] dark:hover:bg-[#27272A] border-2 border-[#D4AF37]/50 hover:border-[#D4AF37] rounded-xl p-4 transition-all space-y-1.5 cursor-pointer group relative shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif font-bold text-base text-[#1C1917] dark:text-[#F4F4F5] group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37] flex items-center gap-2">
                        <Shield size={16} className="text-[#D4AF37]" />
                        <span>Círculo Cerrado de Oración</span>
                      </span>
                      <span className="text-[10px] uppercase font-bold bg-[#D4AF37] text-zinc-950 px-2 py-0.5 rounded font-mono">
                        Custodios
                      </span>
                    </div>
                    <p className="text-xs text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                      Genera un enlace privado con contador grupal en vivo para compartir con tu familia o grupo por WhatsApp.
                    </p>
                  </button>
                </div>
              </div>
            )}

            {/* PASO 2A: FORMULARIO PERSONAL */}
            {newModalStep === 'personal_form' && (
              <div className="space-y-4">
                <div>
                  <button
                    type="button"
                    onClick={() => setNewModalStep('choose')}
                    className="text-xs text-[#78540B] dark:text-[#D4AF37] hover:underline mb-1 inline-flex items-center gap-1 cursor-pointer"
                  >
                    ← Volver
                  </button>
                  <h3 className="font-serif text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                    Intención Personal en mi Altar
                  </h3>
                  <p className="text-xs text-[#57534E] dark:text-[#A1A1AA]">
                    Guardada únicamente en tu dispositivo con privacidad absoluta.
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-xs uppercase tracking-wider font-bold text-[#57534E] dark:text-zinc-300 block mb-1">
                      Categoría Litúrgica
                    </label>
                    <select
                      value={personalCat}
                      onChange={(e) => setPersonalCat(e.target.value)}
                      className="w-full bg-[#FAF8F5] dark:bg-[#202024] border border-[#E5DFD3] dark:border-[#27272A] focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-xs text-[#1C1917] dark:text-[#F4F4F5] outline-none"
                    >
                      {CANONICAL_CATEGORIES.map((catKey) => (
                        <option key={catKey} value={catKey}>
                          {categoryLabels[catKey] || catKey}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider font-bold text-[#57534E] dark:text-zinc-300 block mb-1">
                      Motivo o Petición
                    </label>
                    <textarea
                      value={personalText}
                      onChange={(e) => setPersonalText(e.target.value)}
                      rows={3}
                      placeholder="Escribe brevemente por quién o qué ofreces esta oración..."
                      maxLength={180}
                      className="w-full bg-[#FAF8F5] dark:bg-[#202024] border border-[#E5DFD3] dark:border-[#27272A] focus:border-[#D4AF37] rounded-xl p-3 text-sm text-[#1C1917] dark:text-[#F4F4F5] placeholder:text-[#57534E]/60 dark:placeholder:text-zinc-600 outline-none resize-none leading-relaxed"
                    />
                  </div>

                  <button
                    type="button"
                    disabled={!personalText.trim()}
                    onClick={handleSavePersonal}
                    className="w-full bg-[#D4AF37] hover:bg-[#ebd074] disabled:opacity-40 text-[#121214] font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-all active:scale-98 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Flame size={16} />
                    <span>Guardar en mi Altar</span>
                  </button>
                </div>
              </div>
            )}

            {/* PASO 2B: FORMULARIO CÍRCULO CERRADO (CUSTODIOS) */}
            {newModalStep === 'circle_form' && (
              <div className="space-y-4">
                <div>
                  <button
                    type="button"
                    onClick={() => setNewModalStep('choose')}
                    className="text-xs text-[#78540B] dark:text-[#D4AF37] hover:underline mb-1 inline-flex items-center gap-1 cursor-pointer"
                  >
                    ← Volver
                  </button>
                  <h3 className="font-serif text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5] flex items-center gap-2">
                    <Shield size={20} className="text-[#D4AF37]" />
                    <span>Nuevo Círculo Cerrado</span>
                  </h3>
                  <p className="text-xs text-[#57534E] dark:text-[#A1A1AA]">
                    Se creará un enlace privado de oración grupal con contador en vivo.
                  </p>
                </div>

                {circleError && (
                  <div className="p-3 bg-red-950/60 border border-red-500/40 text-red-200 text-xs rounded-xl">
                    {circleError}
                  </div>
                )}

                <div className="space-y-3">
                  <div>
                    <label className="text-xs uppercase tracking-wider font-bold text-[#57534E] dark:text-zinc-300 block mb-1">
                      Categoría
                    </label>
                    <select
                      value={circleCat}
                      onChange={(e) => setCircleCat(e.target.value)}
                      className="w-full bg-[#FAF8F5] dark:bg-[#202024] border border-[#E5DFD3] dark:border-[#27272A] focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-xs text-[#1C1917] dark:text-[#F4F4F5] outline-none"
                    >
                      {CANONICAL_CATEGORIES.map((catKey) => (
                        <option key={catKey} value={catKey}>
                          {categoryLabels[catKey] || catKey}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider font-bold text-[#57534E] dark:text-zinc-300 block mb-1">
                      Título del Círculo (Ej. Por la salud de la abuela Carmen)
                    </label>
                    <input
                      type="text"
                      value={circleTitle}
                      onChange={(e) => setCircleTitle(e.target.value)}
                      maxLength={100}
                      placeholder="Título breve y claro"
                      className="w-full bg-[#FAF8F5] dark:bg-[#202024] border border-[#E5DFD3] dark:border-[#27272A] focus:border-[#D4AF37] rounded-xl px-3.5 py-2.5 text-sm text-[#1C1917] dark:text-[#F4F4F5] placeholder:text-[#57534E]/60 dark:placeholder:text-zinc-600 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider font-bold text-[#57534E] dark:text-zinc-300 block mb-1">
                      Mensaje de Acompañamiento (Opcional)
                    </label>
                    <textarea
                      value={circleDesc}
                      onChange={(e) => setCircleDesc(e.target.value)}
                      rows={3}
                      placeholder="Palabras de consuelo o motivo de súplica para los participantes..."
                      maxLength={280}
                      className="w-full bg-[#FAF8F5] dark:bg-[#202024] border border-[#E5DFD3] dark:border-[#27272A] focus:border-[#D4AF37] rounded-xl p-3 text-sm text-[#1C1917] dark:text-[#F4F4F5] placeholder:text-[#57534E]/60 dark:placeholder:text-zinc-600 outline-none resize-none leading-relaxed"
                    />
                  </div>

                  <button
                    type="button"
                    disabled={circleSaving || !circleTitle.trim()}
                    onClick={handleCreateClosedCircle}
                    className="w-full bg-[#D4AF37] hover:bg-[#ebd074] disabled:opacity-40 text-[#121214] font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all active:scale-98 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Shield size={16} />
                    <span>{circleSaving ? 'Abriendo Círculo...' : 'Crear y Compartir Círculo'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* PASO 2C: AVISO PASTORAL PARA NO CUSTODIOS */}
            {newModalStep === 'non_custodian_notice' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                    <Shield size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#78540B] dark:text-[#D4AF37]">
                      Comunión & Custodia
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5]">
                      Círculos Cerrados de Oración
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A1A1AA] leading-relaxed">
                  La apertura de Círculos Cerrados con seguimiento en vivo para familiares y comunidades es un fruto reservado a los <strong className="text-[#1C1917] dark:text-[#F4F4F5] font-semibold">Custodios de LumenPax</strong>. Este cuidado resguarda la reverencia de la oración, evita la saturación técnica y sostiene gratuitamente el altar de comunidades en zonas bajo conflicto armado y emergencia humanitaria.
                </p>

                <div className="pt-2 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => setNewModalStep('circle_form')}
                    className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#121214] font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider text-center transition-all active:scale-98 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Flame size={15} />
                    <span>[ Abrir Círculo Cerrado (Acceso Libre hasta Diciembre) ]</span>
                  </button>

                  <Link
                    href={`/${locale}/ajustes?action=restore`}
                    className="w-full bg-[#EAE4D7] dark:bg-[#27272A] hover:bg-[#DDD6C8] dark:hover:bg-[#323238] border border-[#E5DFD3] dark:border-white/10 text-[#18181B] dark:text-[#D4D4D8] hover:text-black dark:hover:text-white font-medium py-3 px-4 rounded-xl text-xs uppercase tracking-wider text-center transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <KeyRound size={15} className="text-[#D4AF37]" />
                    <span>[ Ingresar Llave de Acompañamiento ]</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => setNewModalStep('personal_form')}
                    className="text-xs text-[#57534E] dark:text-zinc-400 hover:text-[#1C1917] dark:hover:text-zinc-200 underline pt-1 text-center cursor-pointer"
                  >
                    Continuar con una Intención Personal en mi dispositivo
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* BOTTOM SHEET DE COMPROMISO DE ORACIÓN */}
      {commitmentSheetOpen && selectedTarget && (
        <div className="fixed inset-0 z-[130] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#FDFBF7] dark:bg-[#18181B] text-[#1C1917] dark:text-[#F4F4F5] border border-[#E5DFD3] dark:border-[#27272A] w-full max-w-md md:max-w-lg rounded-t-3xl md:rounded-2xl p-6 sm:p-7 relative shadow-2xl space-y-5 animate-in slide-in-from-bottom-6 duration-200">
            <button
              type="button"
              onClick={() => setCommitmentSheetOpen(false)}
              className="absolute top-4 right-4 text-[#57534E] hover:text-[#1C1917] dark:text-zinc-400 dark:hover:text-white p-2 cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="space-y-1.5">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#78540B] dark:text-[#D4AF37] flex items-center gap-1.5">
                <Flame size={13} className="text-[#D4AF37]" />
                <span>{categoryLabels[selectedTarget.category] || 'Intención de Oración'}</span>
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#1C1917] dark:text-[#F4F4F5] leading-snug">
                {selectedTarget.title}
              </h3>
              {selectedTarget.description && (
                <p className="text-xs text-[#57534E] dark:text-[#A1A1AA] leading-relaxed italic font-serif">
                  &quot;{selectedTarget.description}&quot;
                </p>
              )}
            </div>

            <p className="text-xs text-[#57534E] dark:text-[#A1A1AA]">
              ¿De qué forma deseas ofrecer tu oración por esta intención ante el Señor?
            </p>

            <div className="grid grid-cols-1 gap-2.5 pt-1">
              {/* Opción 1: Encender Cirio */}
              <button
                type="button"
                onClick={() => handleCommitPrayer('cirio')}
                className="w-full bg-[#F3EFE6] dark:bg-[#202024] hover:bg-[#EAE4D7] dark:hover:bg-[#27272A] border border-[#D4AF37]/50 hover:border-[#D4AF37] rounded-xl p-3.5 flex items-center justify-between transition-all cursor-pointer group text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] shrink-0">
                    <Flame size={18} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#1C1917] dark:text-[#F4F4F5] group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37] block">
                      Encender Cirio en mi Altar
                    </span>
                    <span className="text-[11px] text-[#57534E] dark:text-[#A1A1AA]">
                      Lámpara votiva encendida en tu dispositivo
                    </span>
                  </div>
                </div>
                <ChevronRight size={16} className="text-[#D4AF37]" />
              </button>

              {/* Opción 2: Santo Rosario */}
              <button
                type="button"
                onClick={() => handleCommitPrayer('rosario')}
                className="w-full bg-[#F3EFE6] dark:bg-[#202024] hover:bg-[#EAE4D7] dark:hover:bg-[#27272A] border border-[#E5DFD3] dark:border-[#27272A] hover:border-[#D4AF37]/50 rounded-xl p-3.5 flex items-center justify-between transition-all cursor-pointer group text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] shrink-0">
                    <RosaryIcon size={18} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#1C1917] dark:text-[#F4F4F5] group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37] block">
                      Orar Santo Rosario
                    </span>
                    <span className="text-[11px] text-[#57534E] dark:text-[#A1A1AA]">
                      Acompañar con la oración de los misterios
                    </span>
                  </div>
                </div>
                <ChevronRight size={16} className="text-[#57534E] dark:text-zinc-500 group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37]" />
              </button>

              {/* Opción 3: Novenario */}
              <button
                type="button"
                onClick={() => handleCommitPrayer('novena')}
                className="w-full bg-[#F3EFE6] dark:bg-[#202024] hover:bg-[#EAE4D7] dark:hover:bg-[#27272A] border border-[#E5DFD3] dark:border-[#27272A] hover:border-[#D4AF37]/50 rounded-xl p-3.5 flex items-center justify-between transition-all cursor-pointer group text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] shrink-0">
                    <CalendarClock size={18} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#1C1917] dark:text-[#F4F4F5] group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37] block">
                      Iniciar Novenario (9 Días)
                    </span>
                    <span className="text-[11px] text-[#57534E] dark:text-[#A1A1AA]">
                      Compromiso de oración constante de 9 días
                    </span>
                  </div>
                </div>
                <ChevronRight size={16} className="text-[#57534E] dark:text-zinc-500 group-hover:text-[#78540B] dark:group-hover:text-[#D4AF37]" />
              </button>
            </div>
          </div>
        </div>
      )}
      {/* MODAL LITÚRGICO DE CÓDIGO QR PARA GRUPOS Y PARROQUIAS */}
      <LiturgicalQrModal
        isOpen={qrModalData.isOpen}
        onClose={() => setQrModalData((prev) => ({ ...prev, isOpen: false }))}
        title={qrModalData.title}
        subtitle={qrModalData.subtitle}
        url={qrModalData.url}
      />
    </main>
  );
}
