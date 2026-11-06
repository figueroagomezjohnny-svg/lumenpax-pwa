"use client";

import { useState, useEffect, useCallback, useMemo } from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Share2, Heart, Plus, X, Flame, CalendarClock, Loader2, Trash2, ShieldAlert, Bell, Search } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import RosaryIcon from '@/components/RosaryIcon'
import { validateIntention } from '@/lib/moderation'
import { createIntentionAction, deleteIntentionAction, reportIntentionAction } from './actions'
import { declareGraceGrantedAction } from '../intercesion/actions'
import ShareButton from '@/components/ShareButton'
import ReminderConsentModal from '@/components/ReminderConsentModal'
import { getClientUserToken } from '@/lib/altarSync'
import { useScrollLock } from '@/lib/scrollLock'
import { useModalBackNavigation } from '@/hooks/useModalBackNavigation'
import SearchFeedbackBar from '@/components/SearchFeedbackBar'
import SearchHighlight from '@/components/SearchHighlight'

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
  is_granted?: boolean;
  reports_count?: number;
  translations_json?: Record<string, unknown> | null;
}

function getShareMessage(locale: string, userName: string | null, intentionTitle: string, isGrace?: boolean): string {
  if (isGrace) {
    switch (locale) {
      case 'en':
        return 'We give thanks to God for the fruits of this prayer on LumenPax. Join our praise here:';
      case 'pt':
        return 'Damos graças a Deus pelos frutos desta oração no LumenPax. Junte-se ao nosso louvor aqui:';
      case 'it':
        return 'Rendiamo grazie a Dio per i frutti di questa preghiera su LumenPax. Unisciti alla nostra lode qui:';
      case 'fr':
        return 'Nous rendons grâce à Dieu pour les fruits de cette prière sur LumenPax. Rejoignez notre louange ici :';
      case 'pl':
        return 'Dziękujemy Bogu za owoce tej modlitwy w LumenPax. Dołącz do naszego dziękczynienia tutaj:';
      case 'de':
        return 'Wir danken Gott für die Früchte dieses Gebets auf LumenPax. Schließe dich unserem Lobpreis hier an:';
      case 'tl':
        return 'Nagpapasalamat kami sa Diyos para sa mga bunga ng panalanging ito sa LumenPax. Makiisa sa aming papuri dito:';
      case 'ko':
        return 'LumenPax에서 이 기도의 열매에 대해 하느님께 감사드립니다. 여기서 우리의 찬미에 함께해 주세요:';
      case 'vi':
        return 'Chúng tôi tạ ơn Chúa vì những hoa trái của lời cầu nguyện này trên LumenPax. Hãy cùng hiệp lời tạ ơn tại đây:';
      case 'ml':
        return 'LumenPax-ലെ ഈ പ്രാർത്ഥനയുടെ ഫലങ്ങൾക്കായി ഞങ്ങൾ ദൈവത്തിന് നന്ദി പറയുന്നു. ഞങ്ങളുടെ സ്തുതിപ്പിൽ പങ്കുചേരൂ:';
      case 'id':
        return 'Kami mengucap syukur kepada Tuhan atas buah-buah doa ini di LumenPax. Bergabunglah dalam pujian kami di sini:';
      case 'sw':
        return 'Tunamshukuru Mungu kwa matunda ya sala hii kwenye LumenPax. Ungana nasi katika sifa hapa:';
      case 'hr':
        return 'Zahvaljujemo Bogu za plodove ove molitve na LumenPaxu. Pridružite se našoj zahvali ovdje:';
      case 'ht':
        return 'Nou remèsye Bondye pou fwi lapriyè sa a sou LumenPax. Rantre nan louwanj nou an isit la:';
      case 'es':
      default:
        return 'Damos gracias a Dios por los frutos de esta oración en LumenPax. Únete a nuestra alabanza aquí:';
    }
  }

  const name = userName && userName.trim() ? userName.trim() : null;
  switch (locale) {
    case 'en':
      return `${name ? name + ' invites you' : 'I invite you'} to join in a prayer chain on LumenPax: "${intentionTitle}". Join us here:`;
    case 'pt':
      return `${name ? name + ' convida você' : 'Convido você'} a se unir em cadeia de oração no LumenPax: "${intentionTitle}". Junte-se a nós aqui:`;
    case 'it':
      return `${name ? name + ' ti invita' : 'Ti invito'} a unirti in una catena di preghiera su LumenPax: "${intentionTitle}". Unisciti a noi qui:`;
    case 'fr':
      return `${name ? name + ' vous invite' : 'Je vous invite'} à vous joindre à une chaîne de prière sur LumenPax : « ${intentionTitle} ». Rejoignez-nous ici :`;
    case 'pl':
      return `${name ? name + ' zaprasza Cię' : 'Zapraszam Cię'} do dołączenia do łańcucha modlitwy w LumenPax: „${intentionTitle}”. Dołącz do nas tutaj:`;
    case 'de':
      return `${name ? name + ' lädt dich ein' : 'Ich lade dich ein'}, dich einer Gebetskette auf LumenPax anzuschließen: „${intentionTitle}“. Begleite uns hier:`;
    case 'tl':
      return `Inaanyayahan ka ${name ? 'ni ' + name : 'ko'} na makiisa sa tanikala ng panalangin sa LumenPax: "${intentionTitle}". Samahan kami dito:`;
    case 'ko':
      return `${name ? name + '님이' : '제가'} LumenPax 기도 고리에 함께하기를 청합니다: "${intentionTitle}". 여기서 함께 기도해 주세요:`;
    case 'vi':
      return `${name ? name + ' mời bạn' : 'Tôi mời bạn'} cùng hiệp thông trong chuỗi cầu nguyện trên LumenPax: "${intentionTitle}". Hãy tham gia tại đây:`;
    case 'ml':
      return `LumenPax-ലെ പ്രാർത്ഥനാ ശൃംഖലയിൽ പങ്കുചേരാൻ ${name ? name : 'ഞാൻ'} നിങ്ങളെ ക്ഷണിക്കുന്നു: "${intentionTitle}". ഇവിടെ ഞങ്ങളോടൊപ്പം ചേരുക:`;
    case 'id':
      return `${name ? name + ' mengundang Anda' : 'Saya mengundang Anda'} untuk bergabung dalam rantai doa di LumenPax: "${intentionTitle}". Mari berdoa bersama di sini:`;
    case 'sw':
      return `${name ? name + ' anakualika' : 'Ninakualika'} kuungana katika mnyororo wa maombi kwenye LumenPax: "${intentionTitle}". Ungana nasi hapa:`;
    case 'hr':
      return `${name ? name + ' vas poziva' : 'Pozivam vas'} da se pridružite molitvenom lancu na LumenPaxu: „${intentionTitle}”. Pridružite nam se ovdje:`;
    case 'ht':
      return `${name ? name + ' envite w' : 'Mwen envite w'} rantre nan yon chèn lapriyè sou LumenPax: "${intentionTitle}". Vin priye avèk nou isit la:`;
    case 'es':
    default:
      return `${name ? name + ' te invita' : 'Te invito'} a unirte en cadena de oración en LumenPax: "${intentionTitle}". Acompáñanos aquí:`;
  }
}

const REPORT_TEXT: Record<string, string> = {
  es: '⚑ Reportar',
  en: '⚑ Report',
  pt: '⚑ Denunciar',
  it: '⚑ Segnala',
  fr: '⚑ Signaler',
  pl: '⚑ Zgłoś',
  de: '⚑ Melden',
  tl: '⚑ I-ulat',
  ko: '⚑ 신고',
  vi: '⚑ Báo cáo',
  ml: '⚑ റിപ്പോർട്ട്',
  id: '⚑ Laporkan',
  sw: '⚑ Ripoti',
  hr: '⚑ Prijavi',
  ht: '⚑ Rapòte',
};

const REPORT_TITLE: Record<string, string> = {
  es: 'Reportar petición a los administradores',
  en: 'Report petition to moderators',
  pt: 'Denunciar pedido aos moderadores',
  it: 'Segnala richiesta agli amministratori',
  fr: 'Signaler la demande aux modérateurs',
  pl: 'Zgłoś prośbę administratorom',
  de: 'Anliegen den Administratoren melden',
  tl: 'I-ulat ang kahilingan sa mga tagapangasiwa',
  ko: '관리자에게 청원 신고하기',
  vi: 'Báo cáo lời cầu nguyện cho quản trị viên',
  ml: 'അഡ്മിനിസ്ട്രേറ്റർമാർക്ക് നിയോഗം റിപ്പോർട്ട് ചെയ്യുക',
  id: 'Laporkan permohonan kepada moderator',
  sw: 'Ripoti ombi kwa wasimamizi',
  hr: 'Prijavi molbu administratorima',
  ht: 'Rapòte demann nan bay administratè yo',
};

const DELETE_TITLE: Record<string, string> = {
  es: 'Retirar mi petición del muro',
  en: 'Remove my petition from the wall',
  pt: 'Remover meu pedido do mural',
  it: 'Rimuovi la mia richiesta dalla bacheca',
  fr: 'Retirer ma demande du mur',
  pl: 'Usuń moją prośbę z tablicy',
  de: 'Mein Anliegen von der Gebetswand entfernen',
  tl: 'Alisin ang aking kahilingan sa dingding',
  ko: '기도 나눔터에서 내 청원 내리기',
  vi: 'Gỡ lời cầu nguyện của tôi khỏi tường',
  ml: 'പ്രാർത്ഥനാ മതിലിൽ നിന്ന് എന്റെ നിയോഗം നീക്കം ചെയ്യുക',
  id: 'Hapus permohonan saya dari dinding doa',
  sw: 'Ondoa ombi langu kwenye ukuta',
  hr: 'Ukloni moju molbu sa zida',
  ht: 'Retire demann mwen an sou mi an',
};

const GRACE_BADGE_TEXT: Record<string, string> = {
  es: '🕊️ Acción de Gracias — Oración Escuchada',
  en: '🕊️ Thanksgiving — Answered Prayer',
  pt: '🕊️ Ação de Graças — Oração Atendida',
  it: '🕊️ Ringraziamento — Preghiera Ascoltata',
  fr: '🕊️ Action de Grâce — Prière Exaucée',
  pl: '🕊️ Dziękczynienie — Wysłuchana Modlitwa',
  de: '🕊️ Danksagung — Erhörtes Gebet',
  tl: '🕊️ Pasasalamat — Dininig na Panalangin',
  ko: '🕊️ 감사 기도 — 응답받은 기도',
  vi: '🕊️ Tạ Ơn — Lời Cầu Nguyện Được Nhậm Lời',
  ml: '🕊️ കൃതജ്ഞത — പ്രാർത്ഥനയ്ക്ക് ഉത്തരം ലഭിച്ചു',
  id: '🕊️ Syukur — Doa yang Dikabulkan',
  sw: '🕊️ Shukrani — Sala Iliyojibiwa',
  hr: '🕊️ Zahvala — Uslišana Molitva',
  ht: '🕊️ Aksyon de Gras — Priyè ki Reponn',
};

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
  const [grantedIds, setGrantedIds] = useState<string[]>([])
  const [reportsMap, setReportsMap] = useState<Record<string, number>>({})
  const [isLoading, setIsLoading] = useState(true)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  
  // Parámetro de intercesión compartido (?id=...) y aviso Toast
  const [highlightedId, setHighlightedId] = useState<string | null>(initialIntentionId || null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  
  // Búsqueda y Filtros Comunitarios
  const [communitySearch, setCommunitySearch] = useState("")
  const [communityCatFilter, setCommunityCatFilter] = useState("all")
  
  // Modal de acción solidaria (acompañar intención)
  const [activeIntention, setActiveIntention] = useState<Intention | null>(null)
  const [selectedCommitmentType, setSelectedCommitmentType] = useState<'cirio' | 'novenario' | null>(null)
  const [reminderTarget, setReminderTarget] = useState<{
    isOpen: boolean;
    type: 'novena' | 'candle';
    title: string;
    intention?: string;
  } | null>(null);
  
  // Modal de Crear Petición
  const [isCreating, setIsCreating] = useState(false)
  const [newCat, setNewCat] = useState('health')
  const [newTitle, setNewTitle] = useState('')
  const [newText, setNewText] = useState('')
  const [isCommunityNovena, setIsCommunityNovena] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [moderationAlert, setModerationAlert] = useState<string | null>(null)

  // Blindaje de Historial PWA y Control de Scroll No Destructivo
  useModalBackNavigation(isCreating, () => { setIsCreating(false); setModerationAlert(null); }, 'comunidad-crear');
  useModalBackNavigation(Boolean(activeIntention), () => setActiveIntention(null), 'comunidad-oracion');
  useModalBackNavigation(Boolean(reminderTarget?.isOpen), () => setReminderTarget(null), 'comunidad-recordatorio');
  useScrollLock(isCreating || Boolean(activeIntention) || Boolean(reminderTarget?.isOpen));

  // Categorías i18n
  const categories = [
    { id: 'health', label: dict?.Categories?.health || 'Salud y Sanación' },
    { id: 'thanksgiving', label: dict?.Categories?.thanksgiving || 'Acción de Gracias' },
    { id: 'peace_family', label: dict?.Categories?.peace_family || 'Familia y Reconciliación' },
    { id: 'work_needs', label: dict?.Categories?.work_needs || 'Trabajo y Necesidades' },
    { id: 'departed', label: dict?.Categories?.departed || 'Eterno Descanso' },
    { id: 'special', label: dict?.Categories?.special || 'Intención Especial' },
    { id: 'church_mission', label: dict?.Categories?.church_mission || 'Por la Iglesia, los sacerdotes y obispos' },
    { id: 'world_peace_wisdom', label: dict?.Categories?.world_peace_wisdom || 'Paz Mundial y Sabiduría' }
  ];

  // Auto-cierre del Toast
  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const handleDeclareGrace = async (id: string) => {
    setGrantedIds((prev) => {
      const next = prev.includes(id) ? prev : [...prev, id];
      try {
        localStorage.setItem('lumenpax_granted_intentions', JSON.stringify(next));
      } catch {}
      return next;
    });

    setIntentions((prev) =>
      prev.map((item) => (item.id === id ? { ...item, is_granted: true, category_key: 'thanksgiving' } : item))
    );

    try {
      await declareGraceGrantedAction(id, userToken);
    } catch (e) {
      console.error('[Comunidad] Error al declarar gracia:', e);
    }
  };

  const fetchIntentions = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('intentions')
        .select('id, user_token, category_key, title, description, author, prayers_count, candles_count, created_at, translations_json')
        .eq('is_public', true)
        .order('prayers_count', { ascending: false })
        .limit(30);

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

  const openIntentionModal = useCallback((item: Intention) => {
    setActiveIntention(item);
    setSelectedCommitmentType(null);
  }, []);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const savedName = localStorage.getItem('lumenpax_user_name') || localStorage.getItem('user_name');
        if (savedName) {
          setUserName(savedName);
        }
        const rawGranted = localStorage.getItem('lumenpax_granted_intentions');
        if (rawGranted) {
          setGrantedIds(JSON.parse(rawGranted));
        }
        const rawReports = localStorage.getItem('lumenpax_intention_reports');
        if (rawReports) {
          setReportsMap(JSON.parse(rawReports));
        }
      } catch {}

      const token = getClientUserToken();
      setUserToken(token);

      if (typeof window !== 'undefined') {
        const urlId = new URLSearchParams(window.location.search).get('id');
        if (urlId) {
          setHighlightedId(prev => prev || urlId);
        }
      }
      fetchIntentions();
    });
  }, []);

  // Enlace universal con parámetro de intercesión (?id=[intention_id])
  useEffect(() => {
    if (!highlightedId) return;

    let timer1: NodeJS.Timeout | null = null;
    let timer2: NodeJS.Timeout | null = null;

    const found = intentions.find(i => i.id === highlightedId);
    if (found) {
      queueMicrotask(() => openIntentionModal(found));
      timer1 = setTimeout(() => {
        const el = document.getElementById(`intention-card-${found.id}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 250);
    } else if (!isLoading && intentions.length > 0) {
      // Si la causa compartida no está en las primeras 50, se consulta directamente por id
      supabase
        .from('intentions')
        .select('id, user_token, category_key, title, description, author, prayers_count, candles_count, created_at')
        .eq('id', highlightedId)
        .limit(1)
        .maybeSingle()
        .then(({ data, error }) => {
          if (data && !error) {
            const fetched = data as Intention;
            setIntentions(prev => {
              if (prev.some(i => i.id === fetched.id)) return prev;
              return [fetched, ...prev];
            });
            openIntentionModal(fetched);
            timer2 = setTimeout(() => {
              const el = document.getElementById(`intention-card-${fetched.id}`);
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }, 250);
          }
        });
    }

    return () => {
      if (timer1) clearTimeout(timer1);
      if (timer2) clearTimeout(timer2);
    };
  }, [highlightedId, intentions, isLoading, openIntentionModal]);

  const saveName = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = userName.trim();
    if (clean) {
      try {
        localStorage.setItem('lumenpax_user_name', clean);
        localStorage.setItem('user_name', clean);
      } catch {}
      setIsEditingName(false);
    }
  };

  const handlePrayerAction = (type: 'cirio' | 'rosario' | 'novenario') => {
    if (!activeIntention) return;
    
    const textToSave = activeIntention.description || activeIntention.title || 'Intención comunitaria';
    try {
      localStorage.setItem('dedicated_intention', JSON.stringify({
        text: textToSave,
        type: type,
        date: new Date().toISOString()
      }));
    } catch {}
    
    if (type === 'cirio') {
      router.push(`/${locale}`);
    } else if (type === 'rosario') {
      router.push(`/${locale}/rezo`);
    } else if (type === 'novenario') {
      router.push(`/${locale}/novena`);
    }
  }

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
      const token = getClientUserToken();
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

  const getEffectiveReportsCount = (item: Intention): number => {
    const dbCount =
      typeof item.reports_count === 'number'
        ? item.reports_count
        : item.translations_json && typeof item.translations_json.reports_count === 'number'
        ? (item.translations_json.reports_count as number)
        : 0;
    const localCount = reportsMap[item.id] || 0;
    return Math.max(dbCount, localCount);
  };

  const handleReportIntention = async (id: string) => {
    const currentItem = intentions.find((i) => i.id === id);
    const currentCount = currentItem ? getEffectiveReportsCount(currentItem) : (reportsMap[id] || 0);
    const nextCount = currentCount + 1;

    setReportsMap((prev) => {
      const updated = { ...prev, [id]: nextCount };
      try {
        localStorage.setItem('lumenpax_intention_reports', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    setToastMessage("Gracias por cuidar la paz del santuario. Los administradores revisarán esta petición");

    try {
      const res = await reportIntentionAction({ id });
      if (res.reportsCount >= 3 || nextCount >= 3) {
        setIntentions((prev) => prev.filter((i) => i.id !== id));
      }
    } catch {
      if (nextCount >= 3) {
        setIntentions((prev) => prev.filter((i) => i.id !== id));
      }
    }
  };

  const communityList = intentions.filter((item) => getEffectiveReportsCount(item) < 3);
  const sortedCommunityList = [...communityList].sort((a, b) => (b.prayers_count || 0) - (a.prayers_count || 0));
  const myIntentionsList = intentions.filter(item => item.user_token && item.user_token === userToken);

  const filteredCommunityList = useMemo(() => {
    let list = sortedCommunityList;
    if (communityCatFilter !== 'all') {
      list = list.filter((item) => item.category_key === communityCatFilter);
    }
    const q = communitySearch.trim().toLowerCase();
    if (q) {
      list = list.filter((item) => {
        const title = (item.title || '').toLowerCase();
        const desc = (item.description || item.text || '').toLowerCase();
        const author = (item.author || '').toLowerCase();
        return title.includes(q) || desc.includes(q) || author.includes(q);
      });
    }
    return list;
  }, [sortedCommunityList, communityCatFilter, communitySearch]);

  const filteredMyIntentionsList = useMemo(() => {
    let list = myIntentionsList;
    if (communityCatFilter !== 'all') {
      list = list.filter((item) => item.category_key === communityCatFilter);
    }
    const q = communitySearch.trim().toLowerCase();
    if (q) {
      list = list.filter((item) => {
        const title = (item.title || '').toLowerCase();
        const desc = (item.description || item.text || '').toLowerCase();
        return title.includes(q) || desc.includes(q);
      });
    }
    return list;
  }, [myIntentionsList, communityCatFilter, communitySearch]);

  return (
    <main className="min-h-[100dvh] flex flex-col font-sans bg-background text-text-main p-4 pb-28 transition-colors duration-300">
      {/* Header */}
      <header className="mb-6 flex flex-col gap-2 relative">
        <div className="flex items-center justify-center">
          <h1 className="text-2xl font-serif text-[#1C1917] dark:text-[#D4AF37] tracking-wider text-center font-bold">
            {dict.Nav?.community || "Comunidad"}
          </h1>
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
            <span className="text-xs sm:text-sm text-[#78540B] dark:text-[#D4AF37] uppercase font-bold tracking-wider underline">Editar</span>
          </div>
        </div>
      )}

      <Tabs defaultValue="muro" className="w-full flex flex-col items-center flex-1">
        <TabsList className="w-full max-w-md mb-4 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 p-1 rounded-xl">
          <TabsTrigger value="mis-intenciones" className="flex-1 py-2.5 text-xs font-semibold rounded-lg data-[state=active]:bg-[#D4AF37] data-[state=active]:text-black transition-all">
            {dict.Community?.my_intentions || "Mis Intenciones"} ({myIntentionsList.length})
          </TabsTrigger>
          <TabsTrigger value="muro" className="flex-1 py-2.5 text-xs font-semibold rounded-lg data-[state=active]:bg-[#D4AF37] data-[state=active]:text-black transition-all">
            {dict.Community?.wall || "Muro Comunitario"}
          </TabsTrigger>
        </TabsList>

        {/* Botón de ancho completo limpio para Nueva Petición */}
        <div className="w-full max-w-md mb-4">
          <button
            type="button"
            onClick={() => setIsCreating(true)}
            className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-black py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-[0.99] transition-all font-bold uppercase tracking-wider text-xs min-h-[48px] cursor-pointer"
          >
            <Plus size={18} strokeWidth={2.5} />
            <span>{(dict.Community?.new_petition || "Nueva Petición").replace(/^\+\s*/, '')}</span>
          </button>
        </div>

        {/* Barra de Búsqueda y Filtros de la Comunidad */}
        <div className="w-full max-w-md mb-5 flex flex-col gap-2.5">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 pointer-events-none" size={16} />
            <input
              type="text"
              value={communitySearch}
              onChange={(e) => setCommunitySearch(e.target.value)}
              placeholder="Buscar peticiones por intención o autor..."
              className="w-full bg-[#EAE4D7] dark:bg-[#1E1E22] text-text-main text-sm border border-black/10 dark:border-white/10 rounded-xl pl-9 pr-9 py-2.5 outline-none placeholder:text-zinc-500 focus:border-[#D4AF37] transition-colors"
            />
            {communitySearch && (
              <button
                type="button"
                onClick={() => setCommunitySearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-black dark:hover:text-white p-1 cursor-pointer transition-colors"
                title="Limpiar búsqueda"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Filtros de Categoría */}
          <div className="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap pb-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <button
              type="button"
              onClick={() => setCommunityCatFilter('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                communityCatFilter === 'all'
                  ? 'bg-[#78530D] text-white dark:bg-[#D4AF37] dark:text-black shadow-xs'
                  : 'bg-black/5 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 border border-black/10 dark:border-white/10 hover:border-[#D4AF37]'
              }`}
            >
              Todas
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCommunityCatFilter(cat.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  communityCatFilter === cat.id
                    ? 'bg-[#78530D] text-white dark:bg-[#D4AF37] dark:text-black shadow-xs'
                    : 'bg-black/5 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 border border-black/10 dark:border-white/10 hover:border-[#D4AF37]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <SearchFeedbackBar
            totalResults={filteredCommunityList.length}
            query={communitySearch}
            category={communityCatFilter !== 'all' ? categories.find(c => c.id === communityCatFilter)?.label : undefined}
            onClear={() => {
              setCommunitySearch('');
              setCommunityCatFilter('all');
            }}
            labelSingular="petición"
            labelPlural="peticiones"
          />
        </div>

        {/* PESTAÑA: MIS INTENCIONES */}
        <TabsContent value="mis-intenciones" className="w-full max-w-md flex flex-col gap-4">
          {myIntentionsList.length === 0 ? (
            <div className="bg-surface dark:bg-[#1a1a1c] border border-black/10 dark:border-white/5 rounded-xl p-8 text-center flex flex-col items-center gap-3">
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Aún no has publicado intenciones en la comunidad.</p>
              <button
                onClick={() => setIsCreating(true)}
                className="text-xs text-[#78540B] dark:text-[#D4AF37] font-semibold uppercase tracking-wider hover:underline cursor-pointer"
              >
                + {(dict.Community?.new_petition || "Nueva Petición").replace(/^\+\s*/, '')}
              </button>
            </div>
          ) : filteredMyIntentionsList.length === 0 ? (
            <div className="bg-surface dark:bg-[#1a1a1c] border border-black/10 dark:border-white/5 rounded-2xl p-8 text-center flex flex-col items-center gap-3 shadow-sm search-result-item">
              <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#78540B] dark:text-[#D4AF37]">
                <Search size={22} className="opacity-80" />
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 font-serif">
                No tienes peticiones que coincidan con &ldquo;{communitySearch}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => { setCommunitySearch(''); setCommunityCatFilter('all'); }}
                className="px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-zinc-700 dark:text-zinc-300 border border-black/10 dark:border-white/10 transition-colors cursor-pointer"
              >
                Limpiar filtros
              </button>
            </div>
          ) : (
            filteredMyIntentionsList.map((item, index) => {
              const origin = typeof window !== 'undefined' ? window.location.origin : 'https://lumenpax.com';
              const intentionTitle = item.title || item.description || 'Intención de oración';
              const shareUrl = `${origin}/${locale}/comunidad?id=${item.id}`;
              const shareTitle = dict.Community?.share_title || 'LumenPax — Cadena de Oración';
              const shareMessage = getShareMessage(locale, userName, intentionTitle);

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
                  shareCauseText={dict.Community?.share_cause || "Compartir Causa"}
                  shareUrl={shareUrl}
                  shareTitle={shareTitle}
                  shareMessage={shareMessage}
                  fallbackMessage={dict.Community?.share_clipboard_copied || 'Enlace copiado al portapapeles para compartir.'}
                  onPray={() => openIntentionModal(item)}
                  onDelete={() => handleDeleteIntention(item.id)}
                  isDeleting={deletingId === item.id}
                  isHighlighted={highlightedId === item.id}
                  searchQuery={communitySearch}
                  animationIndex={index}
                  locale={locale}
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
                + {(dict.Community?.new_petition || "Nueva Petición").replace(/^\+\s*/, '')}
              </button>
            </div>
          ) : filteredCommunityList.length === 0 ? (
            <div className="bg-surface dark:bg-[#1a1a1c] border border-black/10 dark:border-white/5 rounded-2xl p-8 text-center flex flex-col items-center gap-3 shadow-sm search-result-item">
              <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#78540B] dark:text-[#D4AF37]">
                <Search size={22} className="opacity-80" />
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 font-serif">
                No se encontraron peticiones en la comunidad para &ldquo;{communitySearch}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => { setCommunitySearch(''); setCommunityCatFilter('all'); }}
                className="px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-zinc-700 dark:text-zinc-300 border border-black/10 dark:border-white/10 transition-colors cursor-pointer"
              >
                Limpiar búsqueda
              </button>
            </div>
          ) : (
            filteredCommunityList.map((item, index) => {
              const isGrace = Boolean(item.is_granted || grantedIds.includes(item.id) || item.category_key === 'thanksgiving');
              const origin = typeof window !== 'undefined' ? window.location.origin : 'https://lumenpax.com';
              const intentionTitle = item.title || item.description || 'Intención de oración';
              const shareUrl = `${origin}/${locale}/comunidad?id=${item.id}${isGrace ? '&grace=1' : ''}`;
              const shareTitle = isGrace ? 'LumenPax — 🕊️ Acción de Gracias' : (dict.Community?.share_title || 'LumenPax — Cadena de Oración');
              const shareMessage = getShareMessage(locale, userName, intentionTitle, isGrace);
              const isMyIntention = Boolean(item.user_token && item.user_token === userToken);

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
                  shareCauseText={isGrace ? "🕊️ Compartir Testimonio" : (dict.Community?.share_cause || "Compartir Causa")}
                  shareUrl={shareUrl}
                  shareTitle={shareTitle}
                  shareMessage={shareMessage}
                  fallbackMessage={dict.Community?.share_clipboard_copied || 'Enlace copiado al portapapeles para compartir.'}
                  onPray={() => openIntentionModal(item)}
                  onDelete={item.user_token && item.user_token === userToken ? () => handleDeleteIntention(item.id) : undefined}
                  onReport={!isMyIntention ? () => handleReportIntention(item.id) : undefined}
                  isDeleting={deletingId === item.id}
                  isHighlighted={highlightedId === item.id}
                  isGrace={isGrace}
                  canDeclareGrace={isMyIntention}
                  onDeclareGrace={() => handleDeclareGrace(item.id)}
                  searchQuery={communitySearch}
                  animationIndex={index}
                  locale={locale}
                />
              );
            })
          )}
        </TabsContent>
      </Tabs>



      {/* Modal / Bottom Sheet para Crear Nueva Petición */}
      {isCreating && (
        <div className="fixed inset-0 z-[110] flex items-start pt-8 sm:items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto pointer-events-auto">
          <div className="absolute inset-0" onClick={() => { setIsCreating(false); setModerationAlert(null); }} />
          <div className="relative bg-[#F3EFE6] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] rounded-3xl p-6 sm:p-7 w-full max-w-md border border-[#78530D]/30 dark:border-[#D4AF37]/30 shadow-2xl animate-in zoom-in-95 duration-200 max-h-[85dvh] flex flex-col overflow-y-auto z-10">
            <button 
              onClick={() => { setIsCreating(false); setModerationAlert(null); }} 
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-[#1C1917] dark:text-[#F4F4F5] border border-black/10 dark:border-white/10 flex items-center justify-center transition-colors cursor-pointer"
              aria-label={dict?.Accessibility?.close_dialog || "Cerrar"}
            >
              <X size={18} />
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
                  <span className="text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                    Proponer para Novenario Comunitario
                  </span>
                  <span className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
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
        <div className="fixed inset-0 z-[120] flex items-start pt-8 sm:items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto pointer-events-auto">
          <div className="absolute inset-0" onClick={() => setActiveIntention(null)} />
          <div className="relative bg-[#F3EFE6] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] rounded-3xl p-6 sm:p-7 w-full max-w-md border border-[#78530D]/30 dark:border-[#D4AF37]/30 shadow-2xl animate-in zoom-in-95 duration-200 max-h-[85dvh] flex flex-col overflow-y-auto z-10">
            <button 
              onClick={() => setActiveIntention(null)} 
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 text-[#1C1917] dark:text-[#F4F4F5] border border-black/10 dark:border-white/10 flex items-center justify-center transition-colors cursor-pointer"
              aria-label={dict?.Accessibility?.close_dialog || "Cerrar"}
            >
              <X size={18} />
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
                <span className="block text-xs sm:text-sm font-semibold text-zinc-500 dark:text-zinc-400 mt-2">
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
                    <span className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                      9 días de oración constante e intercesión litúrgica
                    </span>
                  </div>
                </div>

                <div className="bg-[#EAE4D7] dark:bg-black/40 border border-black/5 dark:border-white/5 rounded-2xl p-4 my-2">
                  <p className="text-xs italic text-zinc-800 dark:text-zinc-200 font-serif leading-relaxed">
                    &quot;{activeIntention.title || activeIntention.description}&quot;
                  </p>
                </div>

                {/* Botón: Activar recordatorio en la app */}
                <button
                  type="button"
                  onClick={() => {
                    const causeTitle = activeIntention.title || activeIntention.description || 'Intención Comunitaria';
                    setReminderTarget({
                      isOpen: true,
                      type: selectedCommitmentType === 'cirio' ? 'candle' : 'novena',
                      title: causeTitle,
                      intention: activeIntention.description || activeIntention.title,
                    });
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl border border-black/10 dark:border-[#27272A] hover:border-[#D4AF37] text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-[#78540B] dark:hover:text-[#D4AF37] bg-black/5 dark:bg-[#121214] transition-all cursor-pointer active:scale-95 shadow-sm"
                >
                  <Bell size={16} className="text-[#D4AF37]" />
                  <span>{dict?.Reminders?.activate_btn ? dict.Reminders.activate_btn.replace(/^\[\s*|\s*\]$/g, '') : "🔔 Activar recordatorio en la app"}</span>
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
                    <div className="text-xs sm:text-sm opacity-80 font-normal">Ofrece la llama de la fe en tu altar</div>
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
                    <div className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-normal">Dedica esta oración a esta intención</div>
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
                    <div className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-normal">9 días de oración constante</div>
                  </div>
                </button>

                {/* Opción directa: Activar recordatorio en la app */}
                <button
                  type="button"
                  onClick={() => {
                    const causeTitle = activeIntention.title || activeIntention.description || 'Intención Comunitaria';
                    setReminderTarget({
                      isOpen: true,
                      type: 'novena',
                      title: causeTitle,
                      intention: activeIntention.description || activeIntention.title,
                    });
                  }}
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl border border-black/10 dark:border-[#27272A] hover:border-[#D4AF37] text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-[#78540B] dark:hover:text-[#D4AF37] bg-black/5 dark:bg-white/5 hover:bg-[#D4AF37]/10 transition-all cursor-pointer active:scale-98 shadow-sm"
                >
                  <Bell size={16} className="text-[#D4AF37]" />
                  <span>{dict?.Reminders?.activate_btn ? dict.Reminders.activate_btn.replace(/^\[\s*|\s*\]$/g, '') : "🔔 Activar recordatorio en la app"}</span>
                </button>
              </div>
            )}
            </div>
          </div>
        )}

      {/* Modal de Consentimiento de Recordatorios */}
      {reminderTarget && reminderTarget.isOpen && (
        <ReminderConsentModal
          isOpen={reminderTarget.isOpen}
          onClose={() => setReminderTarget(null)}
          type={reminderTarget.type}
          title={reminderTarget.title}
          intention={reminderTarget.intention}
          locale={locale}
          dict={dict}
        />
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
  shareText: _shareText,
  shareCauseText,
  shareUrl,
  shareTitle,
  shareMessage,
  fallbackMessage,
  onPray,
  onDelete,
  onReport,
  isDeleting,
  isHighlighted,
  isGrace,
  canDeclareGrace,
  onDeclareGrace,
  searchQuery,
  animationIndex,
  locale = 'es',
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
  onReport?: () => void,
  isDeleting?: boolean,
  isHighlighted?: boolean,
  isGrace?: boolean,
  canDeclareGrace?: boolean,
  onDeclareGrace?: () => void,
  searchQuery?: string,
  animationIndex?: number,
  locale?: string,
}) {
  const cat = categories.find(c => c.id === categoryKey);
  void _shareText;

  return (
    <div 
      id={id ? `intention-card-${id}` : undefined}
      style={animationIndex !== undefined ? { animationDelay: `${Math.min(animationIndex * 25, 250)}ms` } : undefined}
      className={`search-result-item bg-[#F3EFE6] dark:bg-[#27272A] rounded-2xl p-5 flex flex-col justify-between h-full relative overflow-hidden group shadow-sm transition-all duration-500 ${
        isGrace
          ? 'border border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.18)] ring-1 ring-[#D4AF37]/35'
          : isHighlighted
          ? 'border-2 border-[#D4AF37]/60 shadow-[0_0_25px_rgba(212,175,55,0.22)] ring-1 ring-[#D4AF37]/40 scale-[1.01]'
          : 'border border-black/10 dark:border-white/10'
      }`}
    >
      <div>
        {/* Etiqueta superior de Gracia Concedida */}
        {isGrace && (
          <div className="inline-flex items-center gap-1.5 text-sm font-serif font-bold text-[#D4AF37] bg-[#D4AF37]/15 border border-[#D4AF37]/40 px-3 py-1 rounded-full mb-2 w-fit animate-in fade-in">
            <span>{GRACE_BADGE_TEXT[locale] || GRACE_BADGE_TEXT.es}</span>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 mb-2">
          {author && (
            <div className="text-base font-semibold tracking-wide text-[#27272A] dark:text-[#D4D4D8]">
              {author}
            </div>
          )}
          <div className="flex items-center gap-2 ml-auto">
            {cat && (
              <span className="text-sm text-[#78540B] dark:text-[#D4AF37] tracking-wider uppercase font-semibold bg-[#D4AF37]/15 px-2.5 py-1 rounded-md border border-[#D4AF37]/30">
                {cat.label}
              </span>
            )}
            {onReport && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onReport();
                }}
                className="px-2 py-1 rounded-lg text-sm font-medium text-[#27272A] dark:text-[#D4D4D8] hover:text-[#78540B] dark:hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors cursor-pointer shrink-0"
                title={REPORT_TITLE[locale] || REPORT_TITLE.es}
              >
                {REPORT_TEXT[locale] || REPORT_TEXT.es}
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete();
                }}
                disabled={isDeleting}
                className="p-1.5 rounded-lg text-[#27272A] dark:text-[#D4D4D8] hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                title={DELETE_TITLE[locale] || DELETE_TITLE.es}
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

        <div className="flex-1 flex-grow mb-3">
          {title && title !== text && (
            <h4 className="text-lg font-semibold text-[#18181B] dark:text-[#F4F4F5] mt-1 mb-1">
              <SearchHighlight text={title} query={searchQuery} />
            </h4>
          )}
          
          <p className="text-lg leading-relaxed italic text-[#18181B] dark:text-[#F4F4F5] font-serif">
            &quot;<SearchHighlight text={text} query={searchQuery} />&quot;
          </p>
        </div>

        {/* Botón discreto para Declarar Gracia Concedida en peticiones del usuario */}
        {canDeclareGrace && onDeclareGrace && (
          <div className="pt-1 mb-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDeclareGrace();
              }}
              className={`py-1.5 px-3 rounded-lg border text-xs font-serif font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                isGrace
                  ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#D4AF37]'
                  : 'border-[#D4AF37]/50 hover:border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10 bg-transparent'
              }`}
            >
              <span>{isGrace ? '✓ Gracia Declarada' : 'Testimoniar Gracia'}</span>
            </button>
          </div>
        )}
      </div>
      
      <div className="flex items-center justify-between gap-2 mt-auto pt-3 border-t border-[#E5DFD3] dark:border-[#27272A]/40">
        <button 
          onClick={onPray}
          className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:text-[#78540B] dark:hover:text-[#D4AF37] transition-all group/btn min-h-[44px] py-2 px-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 active:scale-95 cursor-pointer"
        >
          <Heart size={18} className="transition-transform group-hover/btn:scale-110 text-[#D4AF37] shrink-0" />
          <span>{joinPrayerText} ({prayers})</span>
        </button>
        
        <ShareButton
          title={shareTitle}
          text={shareMessage}
          url={shareUrl}
          fallbackMessage={fallbackMessage}
          className="inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 hover:text-[#78540B] dark:hover:text-[#D4AF37] border border-black/10 dark:border-zinc-700/60 hover:border-[#D4AF37]/50 px-3 py-1.5 rounded-xl transition-all duration-200 font-medium min-h-[40px] hover:bg-[#D4AF37]/10 active:scale-95 cursor-pointer"
        >
          {isGrace ? (
            <span className="text-base mr-1">🕊️</span>
          ) : (
            <Share2 size={15} className="text-zinc-400 dark:text-zinc-400 group-hover:text-[#D4AF37] transition-colors shrink-0" />
          )}
          <span className="tracking-wide">{shareCauseText || "Compartir Causa"}</span>
        </ShareButton>
      </div>
    </div>
  )
}
