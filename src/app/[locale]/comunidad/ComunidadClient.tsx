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
import { safeGetItem, safeSetItem } from '@/lib/safeStorage'
import { useScrollLock } from '@/lib/scrollLock'
import { useModalBackNavigation } from '@/hooks/useModalBackNavigation'
import SearchFeedbackBar from '@/components/SearchFeedbackBar'
import SearchHighlight from '@/components/SearchHighlight'
import { CatholicScriptureBanner } from '@/components/CatholicScriptureBanner'
import { resolveDictionaryText, formatQuotedDevotionalText } from '@/lib/devotionalTextResolver'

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

const CATEGORY_LABELS_FALLBACK: Record<string, Record<string, string>> = {
  es: {
    health: 'Salud y Sanación',
    family_peace: 'Familia y Reconciliación',
    work_needs: 'Trabajo y Necesidades',
    departed: 'Eterno Descanso',
    thanksgiving: 'Acción de Gracias',
    vocations: 'Vocaciones y Vida Consagrada',
    church_mission: 'Por la Iglesia, los sacerdotes y obispos',
    world_peace_wisdom: 'Paz Mundial y Sabiduría',
    special: 'Intención Especial',
  },
  en: {
    health: 'Health & Healing',
    family_peace: 'Family & Reconciliation',
    work_needs: 'Work & Needs',
    departed: 'Eternal Rest',
    thanksgiving: 'Thanksgiving',
    vocations: 'Vocations & Consecrated Life',
    church_mission: 'For the Church, Priests & Bishops',
    world_peace_wisdom: 'World Peace & Wisdom',
    special: 'Special Intention',
  },
  pt: {
    health: 'Saúde e Cura',
    family_peace: 'Família e Reconciliação',
    work_needs: 'Trabalho e Necessidades',
    departed: 'Descanso Eterno',
    thanksgiving: 'Ação de Graças',
    vocations: 'Vocações e Vida Consagrada',
    church_mission: 'Pela Igreja, Sacerdotes e Bispos',
    world_peace_wisdom: 'Paz Mundial e Sabedoria',
    special: 'Intenção Especial',
  },
  it: {
    health: 'Salute e Guarigione',
    family_peace: 'Famiglia e Riconciliazione',
    work_needs: 'Lavoro e Necessità',
    departed: 'Eterno Riposo',
    thanksgiving: 'Ringraziamento',
    vocations: 'Vocazioni e Vita Consacrata',
    church_mission: 'Per la Chiesa, Sacerdoti e Vescovi',
    world_peace_wisdom: 'Pace Mondiale e Sapienza',
    special: 'Intenzione Speciale',
  },
  fr: {
    health: 'Santé et Guérison',
    family_peace: 'Famille et Réconciliation',
    work_needs: 'Travail et Nécessités',
    departed: 'Repos Éternel',
    thanksgiving: 'Action de Grâce',
    vocations: 'Vocations et Vie Consacrée',
    church_mission: 'Pour l’Église, les Prêtres et les Évêques',
    world_peace_wisdom: 'Paix dans le Monde et Sagesse',
    special: 'Intention Particulière',
  },
  pl: {
    health: 'Zdrowie i Uzdrowienie',
    family_peace: 'Rodzina i Pojednanie',
    work_needs: 'Praca i Potrzeby',
    departed: 'Wieczny Odpoczynek',
    thanksgiving: 'Dziękczynienie',
    vocations: 'Powołania i Życie Konsekrowane',
    church_mission: 'Za Kościół, Kapłanów i Biskupów',
    world_peace_wisdom: 'Pokój na Świecie i Mądrość',
    special: 'Intencja Specjalna',
  },
  de: {
    health: 'Gesundheit & Heilung',
    family_peace: 'Familie & Versöhnung',
    work_needs: 'Arbeit & Nöte',
    departed: 'Ewige Ruhe',
    thanksgiving: 'Danksagung',
    vocations: 'Berufungen & Geistliches Leben',
    church_mission: 'Für die Kirche, Priester und Bischöfe',
    world_peace_wisdom: 'Weltfrieden & Weisheit',
    special: 'Besonderes Anliegen',
  },
  tl: {
    health: 'Kalusugan at Pagpapagaling',
    family_peace: 'Pamilya at Pagkakasundo',
    work_needs: 'Trabaho at Pangangailangan',
    departed: 'Kapayapaang Walang Hanggan',
    thanksgiving: 'Pasasalamat',
    vocations: 'Bokasyon at Buhay Konsagrado',
    church_mission: 'Para sa Simbahan, mga Pari at Obispo',
    world_peace_wisdom: 'Kapayapaan sa Daigdig at Karunungan',
    special: 'Natatanging Kahilingan',
  },
  ko: {
    health: '건강과 치유',
    family_peace: '가정의 평화와 화해',
    work_needs: '일터와 생계의 필요',
    departed: '영원한 안식 (연령)',
    thanksgiving: '감사 기도',
    vocations: '성소와 봉헌 생활',
    church_mission: '교회와 사제·주교단을 위하여',
    world_peace_wisdom: '세계 평화와 지혜',
    special: '특별 기도 지향',
  },
  vi: {
    health: 'Sức Khỏe & Chữa Lành',
    family_peace: 'Gia Đình & Hòa Giải',
    work_needs: 'Công Việc & Nhu Cầu',
    departed: 'Các Đẳng Linh Hồn',
    thanksgiving: 'Tạ Ơn Chúa',
    vocations: 'Ơn Gọi & Đời Sống Thánh Hiến',
    church_mission: 'Cầu Cho Hội Thánh, Linh Mục & Giám Mục',
    world_peace_wisdom: 'Hòa Bình Thế Giới & ơn Khôn Ngoan',
    special: 'Ý Chỉ Đặc Biệt',
  },
  ml: {
    health: 'ആരോഗ്യവും രോഗശാന്തിയും',
    family_peace: 'കുടുംബ സമാധാനവും അനുരഞ്ജനവും',
    work_needs: 'തൊഴിലും ആവശ്യങ്ങളും',
    departed: 'നിത്യശാന്തി',
    thanksgiving: 'കൃതജ്ഞതാ പ്രാർത്ഥന',
    vocations: 'ദൈവവിളിയും സമർപ്പിത ജീവിതവും',
    church_mission: 'സഭയ്ക്കും വൈദികർക്കും മെത്രാന്മാർക്കും വേണ്ടി',
    world_peace_wisdom: 'ലോകസമാധാനവും ജ്ഞാനവും',
    special: 'പ്രത്യേക നിയോഗം',
  },
  id: {
    health: 'Kesehatan & Kesembuhan',
    family_peace: 'Keluarga & Rekonsiliasi',
    work_needs: 'Pekerjaan & Kebutuhan',
    departed: 'Istirahat Kekal',
    thanksgiving: 'Ucapan Syukur',
    vocations: 'Panggilan & Hidup Bakti',
    church_mission: 'Bagi Gereja, Imam, dan Uskup',
    world_peace_wisdom: 'Perdamaian Dunia & Kebijaksanaan',
    special: 'Intensi Khusus',
  },
  sw: {
    health: 'Afya na Uponyaji',
    family_peace: 'Familia na Upatanisho',
    work_needs: 'Kazi na Mahitaji',
    departed: 'Pumziko la Milele',
    thanksgiving: 'Shukrani',
    vocations: 'Miito na Maisha ya Wakfu',
    church_mission: 'Kwa ajili ya Kanisa, Mapadre na Maaskofu',
    world_peace_wisdom: 'Amani ya Dunia na Hekima',
    special: 'Nia Maalum',
  },
  hr: {
    health: 'Zdravlje i Ozdravljenje',
    family_peace: 'Obitelj i Pomirenje',
    work_needs: 'Posao i Potrebe',
    departed: 'Vječni Pokoj',
    thanksgiving: 'Zahvala',
    vocations: 'Zvanja i Posvećeni Život',
    church_mission: 'Za Crkvu, Svećenike i Biskupe',
    world_peace_wisdom: 'Mir u Svijetu i Mudrost',
    special: 'Posebna Nakana',
  },
  ht: {
    health: 'Sante ak Gerizon',
    family_peace: 'Fanmi ak Rekonsilyasyon',
    work_needs: 'Travay ak Bezwen',
    departed: 'Repo Etènèl',
    thanksgiving: 'Aksyon de Gras',
    vocations: 'Vokasyon ak Lavi Konsakre',
    church_mission: 'Pou Legliz la, Prèt ak Evèk yo',
    world_peace_wisdom: 'Lapè nan Mond lan ak Sajès',
    special: 'Entansyon Espesyal',
  },
};

const OFFICIAL_GLOBAL_CAUSES_I18N: Record<string, Record<string, { title: string; description: string }>> = {
  church: {
    es: {
      title: 'Por la Iglesia, los sacerdotes y obispos',
      description: 'Oremos por la Santa Iglesia de Dios, por la fidelidad de sus sacerdotes y obispos y la santificación de todo el pueblo fiel en comunión con Pedro.',
    },
    en: {
      title: 'For the Church, priests, and bishops',
      description: "Let us pray for God's Holy Church, for the faithfulness of its priests and bishops, and the sanctification of all faithful people in communion with Peter.",
    },
    pt: {
      title: 'Pela Igreja, os sacerdotes e bispos',
      description: 'Oremos pela Santa Igreja de Deus, pela fidelidade dos seus sacerdotes e bispos e pela santificação de todo o povo fiel em comunhão com Pedro.',
    },
    it: {
      title: 'Per la Chiesa, i sacerdoti e i vescovi',
      description: 'Preghiamo per la Santa Chiesa di Dio, per la fedeltà dei suoi sacerdoti e vescovi e la santificazione di tutto il popolo fedele in comunione con Pietro.',
    },
    fr: {
      title: "Pour l'Église, les prêtres et les évêques",
      description: "Prions pour la Sainte Église de Dieu, pour la fidélité de ses prêtres et évêques et la sanctification de tout le peuple fidèle en communion avec Pierre.",
    },
    pl: {
      title: 'Za Kościół, kapłanów i biskupów',
      description: 'Módlmy się za Święty Kościół Boży, o wierność jego kapłanów i biskupów oraz uświęcenie całego ludu wiernego w komunii z Piotrem.',
    },
    de: {
      title: 'Für die Kirche, die Priester und Bischöfe',
      description: 'Beten wir für die heilige Kirche Gottes, für die Treue ihrer Priester und Bischöfe und für die Heiligung des ganzen gläubigen Volkes in Gemeinschaft mit Petrus.',
    },
    tl: {
      title: 'Para sa Simbahan, mga pari at obispo',
      description: 'Manalangin tayo para sa Banal na Simbahan ng Diyos, sa katapatan ng kanyang mga pari at obispo, at sa pagpapabanal ng buong sambayanang tapat kaisa ni Pedro.',
    },
    ko: {
      title: '교회와 사제, 주교단을 위하여',
      description: '하느님의 거룩한 교회와 사제, 주교들의 충실함, 그리고 베드로와 일치 안에서 모든 신자들의 성화를 위하여 기도합시다.',
    },
    vi: {
      title: 'Cầu cho Hội Thánh, các linh mục và giám mục',
      description: 'Chúng ta hãy cầu nguyện cho Hội Thánh Chúa, cho sự trung thành của các linh mục, giám mục và sự thánh hóa của toàn thể đoàn dân tín hữu hiệp thông cùng Thánh Phêrô.',
    },
    ml: {
      title: 'തിരുസഭയ്ക്കും വൈദികർക്കും മെത്രാന്മാർക്കും വേണ്ടി',
      description: 'ദൈവത്തിന്റെ പരിശുദ്ധ സഭയ്ക്കും വൈദികരുടെയും മെത്രാന്മാരുടെയും വിശ്വസ്തതയ്ക്കും പത്രോസിനോടുള്ള കൂട്ടായ്മയിൽ എല്ലാ വിശ്വാസികളുടെയും വിശുദ്ധീകരണത്തിനും വേണ്ടി പ്രാർത്ഥിക്കാം.',
    },
    id: {
      title: 'Bagi Gereja, para imam, dan uskup',
      description: 'Marilah berdoa bagi Gereja Allah yang kudus, kesetiaan para imam dan uskup, serta pengudusan seluruh umat beriman dalam persekutuan dengan Petrus.',
    },
    sw: {
      title: 'Kwa ajili ya Kanisa, mapadre na maaskofu',
      description: 'Tuombee Kanisa Takatifu la Mungu, uaminifu wa mapadre na maaskofu wake, na utakaso wa waamini wote katika umoja na Petro.',
    },
    hr: {
      title: 'Za Crkvu, svećenike i biskupe',
      description: 'Molimo za svetu Crkvu Božju, za vjernost njezinih svećenika i biskupa te za posvećenje cijeloga vjernoga puka u zajedništvu s Petrom.',
    },
    ht: {
      title: 'Pou Legliz la, prèt yo ak evèk yo',
      description: 'Ann lapriyè pou Legliz Sen Bondye a, pou fidelite prèt ak evèk li yo, epi pou sanktifikasyon tout pèp fidèl la nan kominyon ak Pyè.',
    },
  },
  peace: {
    es: {
      title: 'Por la paz en las naciones en guerra y el consuelo de las víctimas',
      description: 'Suplicamos el cese del fuego, la reconciliación entre los pueblos heridos por el odio y el socorro para los refugiados y huérfanos.',
    },
    en: {
      title: 'For peace in nations at war and solace for victims',
      description: 'We pray for ceasefires, reconciliation among peoples wounded by hatred, and relief for refugees and orphans.',
    },
    pt: {
      title: 'Pela paz nas nações em guerra e o consolo das vítimas',
      description: 'Suplicamos pelo cessar-fogo, reconciliação entre os povos feridos pelo ódio e alívio para os refugiados e órfãos.',
    },
    it: {
      title: 'Per la pace nelle nazioni in guerra e il conforto delle vittime',
      description: "Supplichiamo per il cessate il fuoco, la riconciliazione tra i popoli feriti dall'odio e il soccorso ai rifugiati e agli orfani.",
    },
    fr: {
      title: 'Pour la paix dans les nations en guerre et le réconfort des victimes',
      description: 'Nous supplions pour le cessez-le-feu, la réconciliation entre les peuples blessés par la haine et le secours aux réfugiés et orphelins.',
    },
    pl: {
      title: 'O pokój w narodach ogarniętych wojną i pocieszenie dla ofiar',
      description: 'Błagamy o zawieszenie broni, pojednanie między narodami zranionymi nienawiścią oraz ratunek dla uchodźców i sierot.',
    },
    de: {
      title: 'Für den Frieden in kriegführenden Nationen und den Trost der Opfer',
      description: 'Wir flehen um Waffenstillstand, Versöhnung zwischen den vom Hass verwundeten Völkern und Hilfe für Flüchtlinge und Waisen.',
    },
    tl: {
      title: 'Para sa kapayapaan sa mga bansang may digmaan at kaaliwan ng mga biktima',
      description: 'Nagsusumamo tayo para sa pagtigil ng putukan, pagkakasundo ng mga bayang sinugatan ng poot, at saklolo para sa mga refugee at ulila.',
    },
    ko: {
      title: '전쟁 중인 나라들의 평화와 희생자들의 위로를 위하여',
      description: '휴전과 증오로 상처받은 민족들의 화해, 그리고 난민과 고아들을 향한 구원의 손길을 간절히 청합니다.',
    },
    vi: {
      title: 'Cầu cho hòa bình tại các quốc gia chiến tranh và an ủi các nạn nhân',
      description: 'Chúng con tha thiết nài xin lệnh ngừng bắn, sự hòa giải giữa các dân tộc bị tổn thương vì hận thù, và sự cứu trợ cho những người tị nạn cùng trẻ mồ côi.',
    },
    ml: {
      title: 'യുദ്ധക്കെടുതി അനുഭവിക്കുന്ന രാജ്യങ്ങളിലെ സമാധാനത്തിനും ഇരകളുടെ ആശ്വാസത്തിനും വേണ്ടി',
      description: 'വെടിനിർത്തലിനും വിദ്വേഷത്താൽ മുറിവേറ്റ ജനതകൾ തമ്മിലുള്ള അനുരഞ്ജനത്തിനും അഭയാർത്ഥികൾക്കും അനാഥർക്കുമുള്ള സഹായത്തിനും വേണ്ടി ഞങ്ങൾ പ്രാർത്ഥിക്കുന്നു.',
    },
    id: {
      title: 'Bagi perdamaian di bangsa-bangsa yang dilanda perang dan penghiburan bagi korban',
      description: 'Kami memohon gencatan senjata, rekonsiliasi antar bangsa yang terluka oleh kebencian, serta bantuan bagi para pengungsi dan anak yatim.',
    },
    sw: {
      title: 'Kwa ajili ya amani katika mataifa yenye vita na faraja kwa wahanga',
      description: 'Tunaomba kusitishwa kwa mapigano, upatanisho kati ya watu waliojeruhiwa na chuki, na misaada kwa wakimbizi na yatima.',
    },
    hr: {
      title: 'Za mir u narodima pogođenim ratom i utjehu žrtava',
      description: 'Usrdno molimo za prekid vatre, pomirenje među narodima ranjenim mržnjom i pomoć izbjeglicama i siročadi.',
    },
    ht: {
      title: 'Pou lapè nan peyi ki nan lagè ak konsolasyon pou viktim yo',
      description: 'Nou sipliye pou sispann tire, rekonsilyasyon ant pèp ki blese pa lahèn, ak sekou pou refijye ak òfelen yo.',
    },
  },
  humanitarian: {
    es: {
      title: 'Por los damnificados de catástrofes naturales y emergencias humanitarias',
      description: 'Por las familias que han perdido su hogar ante terremotos, inundaciones y sequías, para que encuentren auxilio solidario y esperanza.',
    },
    en: {
      title: 'For victims of natural disasters and humanitarian emergencies',
      description: 'For families who have lost their homes in earthquakes, floods, and droughts, that they may find solidarity and hope.',
    },
    pt: {
      title: 'Pelos desabrigados de desastres naturais e emergências humanitárias',
      description: 'Pelas famílias que perderam seus lares em terremotos, inundações e secas, para que encontrem auxílio solidário e esperança.',
    },
    it: {
      title: 'Per i colpiti da catastrofi naturali ed emergenze umanitarie',
      description: 'Per le famiglie che hanno perso la propria casa a causa di terremoti, alluvioni e siccità, affinché trovino soccorso solidale e speranza.',
    },
    fr: {
      title: 'Pour les sinistrés des catastrophes naturelles et urgences humanitaires',
      description: "Pour les familles ayant perdu leur foyer lors de séismes, inondations et sécheresses, afin qu'elles trouvent secours et espérance.",
    },
    pl: {
      title: 'Za poszkodowanych w katastrofach naturalnych i kryzysach humanitarnych',
      description: 'Za rodziny, które straciły dom w trzęsieniach ziemi, powodziach i suszach, aby odnalazły braterską pomoc i nadzieję.',
    },
    de: {
      title: 'Für die Opfer von Naturkatastrophen und humanitären Notlagen',
      description: 'Für die Familien, die durch Erdbeben, Überschwemmungen und Dürren ihre Heimat verloren haben, damit sie geschwisterliche Hilfe und Hoffnung finden.',
    },
    tl: {
      title: 'Para sa mga biktima ng likas na sakuna at kagipitang pantao',
      description: 'Para sa mga pamilyang nawalan ng tahanan sa lindol, baha, at tagtuyot, upang makatagpo sila ng mapagkalingang tulong at pag-asa.',
    },
    ko: {
      title: '자연재해 피해자와 인도주의적 위기에 처한 이들을 위하여',
      description: '지진, 홍수, 가뭄으로 삶의 터전을 잃은 가정들이 연대의 도움과 희망을 찾을 수 있도록 기도합니다.',
    },
    vi: {
      title: 'Cầu cho các nạn nhân thiên tai và những hoàn cảnh khẩn cấp nhân đạo',
      description: 'Cầu cho những gia đình bị mất nhà cửa vì động đất, lũ lụt và hạn hán, xin cho họ tìm được sự nâng đỡ đầy tình huynh đệ và niềm hy vọng.',
    },
    ml: {
      title: 'പ്രകൃതിദുരന്തങ്ങളാലും മാനുഷിക പ്രതിസന്ധികളാലും ദുരിതമനുഭവിക്കുന്നവർക്കായി',
      description: 'ഭൂകമ്പം, പ്രളയം, വരൾച്ച എന്നിവയാൽ ഭവനങ്ങൾ നഷ്ടപ്പെട്ട കുടുംബങ്ങൾക്ക് സാന്ത്വനവും പ്രതീക്ഷയും ലഭിക്കുന്നതിനായി പ്രാർത്ഥിക്കുന്നു.',
    },
    id: {
      title: 'Bagi korban bencana alam dan kedaruratan kemanusiaan',
      description: 'Bagi keluarga-keluarga yang kehilangan tempat tinggal akibat gempa bumi, banjir, dan kekeringan, agar menemukan pertolongan penuh solidaritas dan harapan.',
    },
    sw: {
      title: 'Kwa ajili ya wahanga wa majanga ya asili na dharura za kibinadamu',
      description: 'Kwa familia zilizopoteza makazi kwa matetemeko ya ardhi, mafuriko na ukame, ili zipate msaada wa mshikamano na matumaini.',
    },
    hr: {
      title: 'Za stradale u prirodnim katastrofama i humanitarnim krizama',
      description: 'Za obitelji koje su izgubile domove u potresima, poplavama i sušama, da pronađu bratsku pomoć i nadu.',
    },
    ht: {
      title: 'Pou viktim katastwòf natirèl ak ijans imanitè yo',
      description: 'Pou fanmi ki pèdi kay yo nan tranblemanntè, inondasyon ak sechrès, pou yo jwenn sekou ak espwa nan solidarite.',
    },
  },
};

function resolveLocalizedIntention(
  item: Intention,
  activeLocale: string
): { title: string; description: string } {
  const norm = (activeLocale || 'es').toLowerCase().slice(0, 2);

  if (item.translations_json && typeof item.translations_json === 'object') {
    const transObj = item.translations_json as Record<string, unknown>;
    const localeTrans = transObj[norm] as { title?: string; description?: string } | undefined;
    if (localeTrans && typeof localeTrans === 'object' && localeTrans.title && localeTrans.description) {
      return { title: localeTrans.title, description: localeTrans.description };
    }
  }

  const id = item.id || '';
  const cat = item.category_key || '';
  const lowerTitle = (item.title || '').toLowerCase();

  let causeKey: 'church' | 'peace' | 'humanitarian' | null = null;
  if (
    id === 'global-cause-church' ||
    cat === 'church_mission' ||
    lowerTitle.includes('iglesia') ||
    lowerTitle.includes('sacerdotes') ||
    lowerTitle.includes('priests') ||
    lowerTitle.includes('bishops')
  ) {
    causeKey = 'church';
  } else if (
    id === 'global-cause-peace' ||
    cat === 'world_peace_wisdom' ||
    lowerTitle.includes('paz en las naciones') ||
    lowerTitle.includes('peace in nations') ||
    lowerTitle.includes('paix dans les nations') ||
    lowerTitle.includes('pokój w narodach') ||
    lowerTitle.includes('frieden')
  ) {
    causeKey = 'peace';
  } else if (
    id === 'global-cause-humanitarian' ||
    lowerTitle.includes('damnificados') ||
    lowerTitle.includes('catástrofes') ||
    lowerTitle.includes('disasters') ||
    lowerTitle.includes('desastres') ||
    lowerTitle.includes('humanitarias') ||
    lowerTitle.includes('humanitarian')
  ) {
    causeKey = 'humanitarian';
  }

  if (causeKey) {
    const langEntry = OFFICIAL_GLOBAL_CAUSES_I18N[causeKey][norm] || OFFICIAL_GLOBAL_CAUSES_I18N[causeKey].es;
    if (langEntry) {
      return { title: langEntry.title, description: langEntry.description };
    }
  }

  return {
    title: item.title || '',
    description: item.description || item.text || item.title || '',
  };
}

const SEARCH_COMMUNITY_PLACEHOLDER: Record<string, string> = {
  es: "Buscar peticiones por intención o autor...",
  en: "Search petitions by intention or author...",
  pt: "Pesquisar pedidos por intenção ou autor...",
  it: "Cerca richieste per intenzione o autore...",
  fr: "Rechercher des demandes par intention ou auteur...",
  pl: "Szukaj próśb według intencji lub autora...",
  de: "Bitten nach Anliegen oder Autor suchen...",
  tl: "Maghanap ng mga kahilingan ayon sa layunin o may-akda...",
  ko: "지향이나 작성자로 청원 검색...",
  vi: "Tìm kiếm lời cầu nguyện theo ý chỉ hoặc tác giả...",
  ml: "നിയോഗമോ രചയിതാവോ അനുസരിച്ച് അപേക്ഷകൾ തിരയുക...",
  id: "Cari permohonan berdasarkan intensi atau penulis...",
  sw: "Tafuta maombi kwa nia au mwandishi...",
  hr: "Pretraži molbe po nakani ili autoru...",
  ht: "Chèche demann pa entansyon oswa otè...",
};

const COMMUNITY_ALL_CATEGORIES: Record<string, string> = {
  es: "Todas",
  en: "All",
  pt: "Todas",
  it: "Tutte",
  fr: "Toutes",
  pl: "Wszystkie",
  de: "Alle",
  tl: "Lahat",
  ko: "전체",
  vi: "Tất cả",
  ml: "എല്ലാം",
  id: "Semua",
  sw: "Zote",
  hr: "Sve",
  ht: "Tout",
};

const CLEAR_COMMUNITY_SEARCH: Record<string, string> = {
  es: "Limpiar búsqueda",
  en: "Clear search",
  pt: "Limpar pesquisa",
  it: "Cancella ricerca",
  fr: "Effacer la recherche",
  pl: "Wyczyść wyszukiwanie",
  de: "Suche löschen",
  tl: "Linisin ang paghahanap",
  ko: "검색 지우기",
  vi: "Xóa tìm kiếm",
  ml: "തിരച്ചിൽ മായ്ക്കുക",
  id: "Hapus pencarian",
  sw: "Futa utafutaji",
  hr: "Očisti pretragu",
  ht: "Efase rechèch la",
};

const PETITION_SINGULAR: Record<string, string> = {
  es: "petición",
  en: "petition",
  pt: "pedido",
  it: "richiesta",
  fr: "demande",
  pl: "prośba",
  de: "Bitte",
  tl: "kahilingan",
  ko: "청원",
  vi: "lời cầu",
  ml: "അപേക്ഷ",
  id: "permohonan",
  sw: "ombi",
  hr: "molba",
  ht: "demann",
};

const PETITION_PLURAL: Record<string, string> = {
  es: "peticiones",
  en: "petitions",
  pt: "pedidos",
  it: "richieste",
  fr: "demandes",
  pl: "prośby",
  de: "Bitten",
  tl: "mga kahilingan",
  ko: "청원",
  vi: "các lời cầu",
  ml: "അപേക്ഷകൾ",
  id: "permohonan",
  sw: "maombi",
  hr: "molbe",
  ht: "demann yo",
};

const YOU_LABEL: Record<string, string> = {
  es: "Tú",
  en: "You",
  pt: "Você",
  it: "Tu",
  fr: "Vous",
  pl: "Ty",
  de: "Du",
  tl: "Ikaw",
  ko: "나",
  vi: "Bạn",
  ml: "നിങ്ങൾ",
  id: "Anda",
  sw: "Wewe",
  hr: "Ti",
  ht: "Ou menm",
};

const COMMUNITY_MEMBER_LABEL: Record<string, string> = {
  es: "Un miembro de la comunidad",
  en: "A community member",
  pt: "Um membro da comunidade",
  it: "Un membro della comunità",
  fr: "Un membre de la communauté",
  pl: "Członek wspólnoty",
  de: "Ein Mitglied der Gemeinschaft",
  tl: "Isang kasapi ng komunidad",
  ko: "공동체 일원",
  vi: "Một thành viên cộng đoàn",
  ml: "സമൂഹത്തിലെ ഒരംഗം",
  id: "Seorang anggota komunitas",
  sw: "Mshiriki wa jumuiya",
  hr: "Član zajednice",
  ht: "Yon manm nan kominote a",
};

const NO_COMMUNITY_PETITIONS_FOUND: Record<string, (q: string) => string> = {
  es: (q) => `No se encontraron peticiones en la comunidad para "${q}".`,
  en: (q) => `No petitions found in the community for "${q}".`,
  pt: (q) => `Nenhum pedido encontrado na comunidade para "${q}".`,
  it: (q) => `Nessuna richiesta trovata nella comunità per "${q}".`,
  fr: (q) => `Aucune demande trouvée dans la communauté pour « ${q} ».`,
  pl: (q) => `Nie znaleziono próśb we wspólnocie dla „${q}”.`,
  de: (q) => `Keine Bitten in der Gemeinschaft für „${q}“ gefunden.`,
  tl: (q) => `Walang natagpuang kahilingan sa komunidad para sa "${q}".`,
  ko: (q) => `"${q}"에 대한 공동체 청원을 찾을 수 없습니다.`,
  vi: (q) => `Không tìm thấy lời cầu nguyện nào trong cộng đoàn cho "${q}".`,
  ml: (q) => `"${q}" എന്നതിനായി സമൂഹത്തിൽ അപേക്ഷകളൊന്നും കണ്ടെത്തിയില്ല.`,
  id: (q) => `Tidak ada permohonan yang ditemukan di komunitas untuk "${q}".`,
  sw: (q) => `Hakuna maombi yaliyopatikana katika jumuiya kwa "${q}".`,
  hr: (q) => `Nisu pronađene molbe u zajednici za "${q}".`,
  ht: (q) => `Pa gen demann ki jwenn nan kominote a pou "${q}".`,
};

const NO_MY_MATCH_MSG: Record<string, (q: string) => string> = {
  es: (q) => `No tienes peticiones que coincidan con "${q}".`,
  en: (q) => `You have no petitions matching "${q}".`,
  pt: (q) => `Você não tem pedidos correspondentes a "${q}".`,
  it: (q) => `Non hai richieste corrispondenti a "${q}".`,
  fr: (q) => `Vous n'avez aucune demande correspondant à « ${q} ».`,
  pl: (q) => `Nie masz próśb pasujących do „${q}”.`,
  de: (q) => `Sie haben keine Bitten, die zu „${q}“ passen.`,
  tl: (q) => `Wala kang mga kahilingan na tumutugma sa "${q}".`,
  ko: (q) => `"${q}"와(과) 일치하는 청원이 없습니다.`,
  vi: (q) => `Bạn không có lời cầu nào khớp với "${q}".`,
  ml: (q) => `"${q}" എന്നതിന് പൊരുത്തപ്പെടുന്ന അപേക്ഷകളൊന്നും നിങ്ങൾക്കില്ല.`,
  id: (q) => `Anda tidak memiliki permohonan yang cocok dengan "${q}".`,
  sw: (q) => `Huna maombi yanayolingana na "${q}".`,
  hr: (q) => `Nemate molbi koje odgovaraju "${q}".`,
  ht: (q) => `Ou pa gen okenn demann ki koresponn ak "${q}".`,
};

const NO_MY_PETITIONS_YET: Record<string, string> = {
  es: "Aún no has publicado intenciones en la comunidad.",
  en: "You have not published any intentions in the community yet.",
  pt: "Você ainda não publicou intenções na comunidade.",
  it: "Non hai ancora pubblicato intenzioni nella comunità.",
  fr: "Vous n'avez pas encore publié d'intentions dans la communauté.",
  pl: "Nie opublikowałeś jeszcze intencji we wspólnocie.",
  de: "Sie haben noch keine Gebetsanliegen in der Gemeinschaft veröffentlicht.",
  tl: "Hindi ka pa naglalathala ng mga layunin sa komunidad.",
  ko: "아직 공동체에 기도 지향을 게시하지 않았습니다.",
  vi: "Bạn chưa đăng ý nguyện nào trong cộng đoàn.",
  ml: "നിങ്ങൾ ഇതുവരെ സമൂഹത്തിൽ പ്രാർത്ഥനാ നിയോഗങ്ങൾ പ്രസിദ്ധീകരിച്ചിട്ടില്ല.",
  id: "Anda belum mempublikasikan intensi di komunitas.",
  sw: "Bado hujachapisha nia katika jumuiya.",
  hr: "Još niste objavili nakane u zajednici.",
  ht: "Ou poko pibliye entansyon nan kominote a.",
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

  // Categorías i18n sincronizadas en 15 idiomas
  const fb = CATEGORY_LABELS_FALLBACK[locale] || CATEGORY_LABELS_FALLBACK.es;
  const categories = [
    { id: 'health', label: dict?.Categories?.health || fb.health },
    { id: 'thanksgiving', label: dict?.Categories?.thanksgiving || fb.thanksgiving },
    { id: 'peace_family', label: dict?.Categories?.peace_family || fb.family_peace },
    { id: 'work_needs', label: dict?.Categories?.work_needs || fb.work_needs },
    { id: 'departed', label: dict?.Categories?.departed || fb.departed },
    { id: 'special', label: dict?.Categories?.special || fb.special },
    { id: 'church_mission', label: dict?.Categories?.church_mission || fb.church_mission },
    { id: 'world_peace_wisdom', label: dict?.Categories?.world_peace_wisdom || fb.world_peace_wisdom }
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
      safeSetItem('lumenpax_granted_intentions', JSON.stringify(next));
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
    const { title: displayTitle, description: displayText } = resolveLocalizedIntention(item, locale);
    setActiveIntention({
      ...item,
      title: displayTitle,
      description: displayText,
    });
    setSelectedCommitmentType(null);
  }, [locale]);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const savedName = safeGetItem('lumenpax_user_name') || safeGetItem('user_name');
        if (savedName) {
          setUserName(savedName);
        }
        const rawGranted = safeGetItem('lumenpax_granted_intentions');
        if (rawGranted) {
          const parsedGranted = JSON.parse(rawGranted);
          if (Array.isArray(parsedGranted)) setGrantedIds(parsedGranted);
        }
        const rawReports = safeGetItem('lumenpax_intention_reports');
        if (rawReports) {
          const parsedReports = JSON.parse(rawReports);
          if (parsedReports && typeof parsedReports === 'object' && !Array.isArray(parsedReports)) {
            setReportsMap(parsedReports);
          }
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
        }, () => {
          // Offline / fallo de red silencioso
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
      safeSetItem('lumenpax_user_name', clean);
      safeSetItem('user_name', clean);
      setIsEditingName(false);
    }
  };

  const handlePrayerAction = (type: 'cirio' | 'rosario' | 'novenario') => {
    if (!activeIntention) return;
    
    const textToSave = activeIntention.description || activeIntention.title || 'Intención comunitaria';
    safeSetItem('dedicated_intention', JSON.stringify({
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
      safeSetItem('lumenpax_intention_reports', JSON.stringify(updated));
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
        const { title: locTitle, description: locDesc } = resolveLocalizedIntention(item, locale);
        const title = (item.title || '').toLowerCase();
        const desc = (item.description || item.text || '').toLowerCase();
        const author = (item.author || '').toLowerCase();
        return (
          title.includes(q) ||
          desc.includes(q) ||
          author.includes(q) ||
          locTitle.toLowerCase().includes(q) ||
          locDesc.toLowerCase().includes(q)
        );
      });
    }
    return list;
  }, [sortedCommunityList, communityCatFilter, communitySearch, locale]);

  const filteredMyIntentionsList = useMemo(() => {
    let list = myIntentionsList;
    if (communityCatFilter !== 'all') {
      list = list.filter((item) => item.category_key === communityCatFilter);
    }
    const q = communitySearch.trim().toLowerCase();
    if (q) {
      list = list.filter((item) => {
        const { title: locTitle, description: locDesc } = resolveLocalizedIntention(item, locale);
        const title = (item.title || '').toLowerCase();
        const desc = (item.description || item.text || '').toLowerCase();
        return (
          title.includes(q) ||
          desc.includes(q) ||
          locTitle.toLowerCase().includes(q) ||
          locDesc.toLowerCase().includes(q)
        );
      });
    }
    return list;
  }, [myIntentionsList, communityCatFilter, communitySearch, locale]);

  return (
    <main className="min-h-[100dvh] flex flex-col font-sans bg-background text-text-main p-4 pb-28 transition-colors duration-300">
      {/* Header */}
      <header className="mb-6 flex flex-col gap-2 relative">
        <div className="flex items-center justify-center">
          <h1 className="text-2xl font-serif text-[#111113] dark:text-[#E5C158] tracking-wider text-center font-bold">
            {dict.Nav?.community || "Comunidad"}
          </h1>
        </div>
        <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] text-center font-serif">
          Unidos en la fe y la comunión de los santos
        </p>
      </header>

      {/* Identificación de Usuario */}
      {isEditingName ? (
        <form onSubmit={saveName} className="mb-6 bg-surface dark:bg-white/5 border border-black/10 dark:border-white/15 rounded-xl p-4 flex flex-col gap-3 max-w-md mx-auto w-full shadow-sm">
          <label className="text-sm text-[#3F3F46] dark:text-[#E4E4E7]">
            {dict.Altar?.name_placeholder || "¿Cómo te gustaría que te llamemos en la comunidad?"}
          </label>
          <div className="flex gap-2">
            <input 
              type="text" 
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Tu nombre (ej. Juan P.)"
              className="flex-1 bg-black/5 dark:bg-black/50 border border-black/10 dark:border-white/15 rounded-lg px-3 py-2 text-sm text-[#111113] dark:text-[#F4F4F5] focus:outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37]/50"
              autoFocus
            />
            <button type="submit" className="bg-[#D4AF37] text-[#111113] px-4 rounded-lg text-sm font-semibold hover:bg-[#ebd074] transition-colors cursor-pointer">
              Guardar
            </button>
          </div>
        </form>
      ) : (
        <div className="mb-6 flex justify-center">
          <button
            type="button"
            onClick={() => setIsEditingName(true)}
            className="bg-[#F3EFE6] dark:bg-[#27272A] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 rounded-full px-4 py-2 flex items-center gap-2.5 cursor-pointer transition-all shadow-sm"
          >
            <span className="text-sm text-[#3F3F46] dark:text-[#E4E4E7]">Identificado como: <strong className="text-[#111113] dark:text-[#F4F4F5] font-semibold">{userName || "Invitado"}</strong></span>
            <span className="text-sm text-[#78530D] dark:text-[#E5C158] uppercase font-bold tracking-wider underline">Editar</span>
          </button>
        </div>
      )}

      <Tabs defaultValue="muro" className="w-full flex flex-col items-center flex-1">
        <TabsList className="w-full max-w-md mb-4 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/15 p-1 rounded-xl">
          <TabsTrigger value="mis-intenciones" className="flex-1 py-2.5 text-sm font-semibold rounded-lg data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#111113] transition-all">
            {dict.Community?.my_intentions || "Mis Intenciones"} ({myIntentionsList.length})
          </TabsTrigger>
          <TabsTrigger value="muro" className="flex-1 py-2.5 text-sm font-semibold rounded-lg data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#111113] transition-all">
            {dict.Community?.wall || "Muro Comunitario"}
          </TabsTrigger>
        </TabsList>

        {/* Botón de ancho completo limpio para Nueva Petición */}
        <div className="w-full max-w-md mb-4">
          <button
            type="button"
            onClick={() => setIsCreating(true)}
            className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] py-3.5 px-4 rounded-xl inline-flex items-center justify-center text-center gap-2 shadow-md hover:shadow-lg active:scale-[0.99] transition-all font-bold uppercase tracking-wider text-sm min-h-[48px] cursor-pointer"
          >
            <Plus size={18} strokeWidth={2.5} className="shrink-0" />
            <span>{(dict.Community?.new_petition || "Nueva Petición").replace(/^\+\s*/, '')}</span>
          </button>
        </div>

        {/* Barra de Búsqueda y Filtros de la Comunidad */}
        <div className="w-full max-w-md mb-5 flex flex-col gap-2.5">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#3F3F46] dark:text-[#E4E4E7] pointer-events-none" size={16} />
            <input
              type="text"
              value={communitySearch}
              onChange={(e) => setCommunitySearch(e.target.value)}
              placeholder={SEARCH_COMMUNITY_PLACEHOLDER[locale] || SEARCH_COMMUNITY_PLACEHOLDER.es}
              className="w-full bg-[#EAE4D7] dark:bg-[#1E1E22] text-text-main text-sm border border-black/15 dark:border-white/15 rounded-xl pl-9 pr-9 py-2.5 outline-none placeholder:text-[#52525B] dark:placeholder:text-[#D4D4D8] focus:border-[#78530D] dark:focus:border-[#D4AF37] transition-colors"
            />
            {communitySearch && (
              <button
                type="button"
                onClick={() => setCommunitySearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-white p-1 cursor-pointer transition-colors"
                title={CLEAR_COMMUNITY_SEARCH[locale] || CLEAR_COMMUNITY_SEARCH.es}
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
              className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all cursor-pointer inline-flex items-center justify-center text-center ${
                communityCatFilter === 'all'
                  ? 'bg-[#78530D] text-white dark:bg-[#D4AF37] dark:text-[#111113] shadow-xs'
                  : 'bg-black/5 dark:bg-white/5 text-[#3F3F46] dark:text-[#E4E4E7] border border-black/15 dark:border-white/15 hover:border-[#78530D] dark:hover:border-[#D4AF37]'
              }`}
            >
              {COMMUNITY_ALL_CATEGORIES[locale] || COMMUNITY_ALL_CATEGORIES.es}
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCommunityCatFilter(cat.id)}
                className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all cursor-pointer inline-flex items-center justify-center text-center ${
                  communityCatFilter === cat.id
                    ? 'bg-[#78530D] text-white dark:bg-[#D4AF37] dark:text-[#111113] shadow-xs'
                    : 'bg-black/5 dark:bg-white/5 text-[#3F3F46] dark:text-[#E4E4E7] border border-black/15 dark:border-white/15 hover:border-[#78530D] dark:hover:border-[#D4AF37]'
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
            labelSingular={PETITION_SINGULAR[locale] || PETITION_SINGULAR.es}
            labelPlural={PETITION_PLURAL[locale] || PETITION_PLURAL.es}
          />
        </div>

        {/* PESTAÑA: MIS INTENCIONES */}
        <TabsContent value="mis-intenciones" className="w-full max-w-md flex flex-col gap-4">
          <CatholicScriptureBanner verseId="mt18_20" locale={locale} />
          {myIntentionsList.length === 0 ? (
            <div className="bg-surface dark:bg-[#1a1a1c] border border-black/10 dark:border-white/10 rounded-xl p-8 text-center flex flex-col items-center gap-3">
              <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7]">{NO_MY_PETITIONS_YET[locale] || NO_MY_PETITIONS_YET.es}</p>
              <button
                onClick={() => setIsCreating(true)}
                className="text-sm text-[#78530D] dark:text-[#E5C158] font-semibold uppercase tracking-wider hover:underline cursor-pointer"
              >
                + {(dict.Community?.new_petition || "Nueva Petición").replace(/^\+\s*/, '')}
              </button>
            </div>
          ) : filteredMyIntentionsList.length === 0 ? (
            <div className="bg-surface dark:bg-[#1a1a1c] border border-black/10 dark:border-white/10 rounded-2xl p-8 text-center flex flex-col items-center gap-3 shadow-sm search-result-item">
              <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center text-[#78530D] dark:text-[#E5C158]">
                <Search size={22} className="opacity-85" />
              </div>
              <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] font-serif leading-relaxed break-words">
                {(NO_MY_MATCH_MSG[locale] || NO_MY_MATCH_MSG.es)(communitySearch)}
              </p>
              <button
                type="button"
                onClick={() => { setCommunitySearch(''); setCommunityCatFilter('all'); }}
                className="px-4 py-2 rounded-xl text-sm font-semibold uppercase tracking-wider bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[#3F3F46] dark:text-[#E4E4E7] border border-black/10 dark:border-white/15 transition-colors cursor-pointer"
              >
                {CLEAR_COMMUNITY_SEARCH[locale] || CLEAR_COMMUNITY_SEARCH.es}
              </button>
            </div>
          ) : (
            filteredMyIntentionsList.map((item, index) => {
              const { title: displayTitle, description: displayText } = resolveLocalizedIntention(item, locale);
              const origin = typeof window !== 'undefined' ? window.location.origin : 'https://www.lumenpax.org';
              const intentionTitle = displayTitle || displayText || 'Intención de oración';
              const shareUrl = `${origin}/${locale}/comunidad?id=${item.id}`;
              const shareTitle = dict.Community?.share_title || 'LumenPax — Cadena de Oración';
              const shareMessage = getShareMessage(locale, userName, intentionTitle);

              return (
                <IntentionCard 
                  key={item.id}
                  id={item.id}
                  author={userName || (YOU_LABEL[locale] || "Tú")}
                  title={displayTitle}
                  text={displayText}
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
          <CatholicScriptureBanner verseId="mt7_7" locale={locale} />
          {isLoading && intentions.length === 0 ? (
            <div className="flex justify-center items-center py-12 text-[#D4AF37]">
              <Loader2 className="animate-spin" size={24} />
            </div>
          ) : sortedCommunityList.length === 0 ? (
            <div className="bg-surface dark:bg-[#1a1a1c] border border-black/10 dark:border-white/10 rounded-2xl p-8 text-center flex flex-col items-center gap-3 shadow-sm">
              <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] font-serif leading-relaxed">
                {resolveDictionaryText(
                  dict?.Intercession,
                  'first_community_intention',
                  {
                    es: 'Sé el primero en publicar una intención para la comunidad.',
                    en: 'Be the first to share a prayer intention with the community.',
                  },
                  locale
                )}
              </p>
              <button
                onClick={() => setIsCreating(true)}
                className="text-sm text-[#78530D] dark:text-[#E5C158] font-semibold uppercase tracking-wider hover:underline cursor-pointer"
              >
                + {(dict.Community?.new_petition || "Nueva Petición").replace(/^\+\s*/, '')}
              </button>
            </div>
          ) : filteredCommunityList.length === 0 ? (
            <div className="bg-surface dark:bg-[#1a1a1c] border border-black/10 dark:border-white/10 rounded-2xl p-8 text-center flex flex-col items-center gap-3 shadow-sm search-result-item">
              <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 border border-[#78530D]/30 dark:border-[#D4AF37]/30 flex items-center justify-center text-[#78530D] dark:text-[#E5C158]">
                <Search size={22} className="opacity-85" />
              </div>
              <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] font-serif leading-relaxed break-words">
                {(NO_COMMUNITY_PETITIONS_FOUND[locale] || NO_COMMUNITY_PETITIONS_FOUND.es)(communitySearch)}
              </p>
              <button
                type="button"
                onClick={() => { setCommunitySearch(''); setCommunityCatFilter('all'); }}
                className="px-4 py-2 rounded-xl text-sm font-semibold uppercase tracking-wider bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[#3F3F46] dark:text-[#E4E4E7] border border-black/10 dark:border-white/15 transition-colors cursor-pointer"
              >
                {CLEAR_COMMUNITY_SEARCH[locale] || CLEAR_COMMUNITY_SEARCH.es}
              </button>
            </div>
          ) : (
            filteredCommunityList.map((item, index) => {
              const { title: displayTitle, description: displayText } = resolveLocalizedIntention(item, locale);
              const isGrace = Boolean(item.is_granted || grantedIds.includes(item.id) || item.category_key === 'thanksgiving');
              const origin = typeof window !== 'undefined' ? window.location.origin : 'https://www.lumenpax.org';
              const intentionTitle = displayTitle || displayText || 'Intención de oración';
              const shareUrl = `${origin}/${locale}/comunidad?id=${item.id}${isGrace ? '&grace=1' : ''}`;
              const shareTitle = isGrace ? 'LumenPax — 🕊️ Acción de Gracias' : (dict.Community?.share_title || 'LumenPax — Cadena de Oración');
              const shareMessage = getShareMessage(locale, userName, intentionTitle, isGrace);
              const isMyIntention = Boolean(item.user_token && item.user_token === userToken);

              return (
                <IntentionCard 
                  key={item.id}
                  id={item.id}
                  author={item.author || (item.user_token === userToken ? (userName || (YOU_LABEL[locale] || "Tú")) : (COMMUNITY_MEMBER_LABEL[locale] || "Un miembro de la comunidad"))}
                  title={displayTitle}
                  text={displayText}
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
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="comunidad-create-title"
            className="relative bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] rounded-3xl p-6 sm:p-7 w-full max-w-md border border-[#D6CFC2] dark:border-[#D4AF37]/30 shadow-2xl animate-in zoom-in-95 duration-200 max-h-[85dvh] flex flex-col overflow-y-auto z-10"
          >
            <div className="flex items-center justify-between gap-3 w-full mb-4">
              <h3 id="comunidad-create-title" className="font-serif text-[#78530D] dark:text-[#E5C158] text-2xl font-bold break-words">
                {dict.Community?.new_petition || "Nueva Petición Pública"}
              </h3>
              <button 
                type="button"
                onClick={() => { setIsCreating(false); setModerationAlert(null); }} 
                className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] text-[#111113] dark:text-[#F4F4F5] transition-colors cursor-pointer"
                aria-label={dict?.Accessibility?.close_dialog || "Cerrar"}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {/* Alerta Litúrgica de Moderación */}
            {moderationAlert && (
              <div role="alert" className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D4AF37] text-[#111113] dark:text-[#F4F4F5] rounded-2xl p-4 mb-4 shadow-xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="p-1.5 rounded-lg bg-[#D4AF37]/15 text-[#78530D] dark:text-[#E5C158] shrink-0 mt-0.5">
                  <ShieldAlert size={18} aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs sm:text-sm uppercase tracking-wider font-bold text-[#78530D] dark:text-[#E5C158] mb-1">
                    Aviso de Caridad Litúrgica
                  </h4>
                  <p className="text-sm text-[#111113] dark:text-[#F4F4F5] leading-relaxed break-words">
                    {moderationAlert}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setModerationAlert(null)}
                  className="shrink-0 w-8 h-8 inline-flex items-center justify-center rounded-full bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] transition-colors cursor-pointer"
                  aria-label={dict?.Accessibility?.close_dialog || "Cerrar aviso"}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            )}

            <div className="bg-[#D4AF37]/10 border border-[#78530D]/30 dark:border-[#D4AF37]/30 rounded-2xl p-3.5 mb-5 flex items-start gap-2.5">
              <span className="text-base shrink-0 mt-0.5">🌐</span>
              <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed break-words">
                Esta intención se publicará en el <strong>{dict.Community?.wall || "Muro Comunitario"}</strong> para que otros fieles se unan en oración por ti.
              </p>
            </div>
            
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5 relative">
                <label className="text-xs sm:text-sm uppercase tracking-widest text-[#3F3F46] dark:text-[#E4E4E7] font-bold">
                  1. {resolveDictionaryText(dict?.Intercession, 'form_category', { es: 'Categoría de la Petición', en: 'Petition Category' }, locale)}
                </label>
                <div className="relative">
                  <select 
                    value={newCat} 
                    onChange={e => setNewCat(e.target.value)}
                    className="bg-[#E5DFD3] dark:bg-black/60 border border-black/15 dark:border-white/15 rounded-xl px-4 py-3.5 text-sm text-[#111113] dark:text-white focus:outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37] w-full appearance-none font-medium"
                  >
                    {categories.map(c => <option key={c.id} value={c.id} className="bg-[#F3EFE6] text-[#111113] dark:bg-[#18181B] dark:text-white">{c.label}</option>)}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#78530D] dark:text-[#D4AF37]">
                    <svg width="12" height="8" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs sm:text-sm uppercase tracking-widest text-[#3F3F46] dark:text-[#E4E4E7] font-bold">
                  2. {resolveDictionaryText(dict?.Intercession, 'form_title_optional', { es: 'Título breve (opcional)', en: 'Brief title (optional)' }, locale)}
                </label>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  placeholder={resolveDictionaryText(dict?.Intercession, 'form_title_optional', { es: 'Título breve (opcional)', en: 'Brief title (optional)' }, locale)}
                  maxLength={60}
                  className="bg-[#E5DFD3] dark:bg-black/60 border border-black/15 dark:border-white/15 rounded-xl px-4 py-3 text-sm text-[#111113] dark:text-white focus:outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37] w-full"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs sm:text-sm uppercase tracking-widest text-[#3F3F46] dark:text-[#E4E4E7] font-bold">
                  3. {resolveDictionaryText(dict?.Intercession, 'form_write_petition', { es: 'Escribe tu petición de oración...', en: 'Write your prayer petition...' }, locale)}
                </label>
                <textarea 
                  value={newText}
                  onChange={e => setNewText(e.target.value)}
                  placeholder={resolveDictionaryText(dict?.Intercession, 'form_write_petition', { es: 'Escribe tu petición de oración...', en: 'Write your prayer petition...' }, locale)}
                  className="bg-[#E5DFD3] dark:bg-black/60 border border-black/15 dark:border-white/15 rounded-xl px-4 py-3 text-sm text-[#111113] dark:text-white focus:outline-none focus:border-[#78530D] dark:focus:border-[#D4AF37] w-full resize-none h-28 leading-relaxed"
                  maxLength={300}
                />
              </div>

              <label className="flex items-center gap-3 p-3.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/15 dark:border-white/15 cursor-pointer select-none transition-colors hover:border-[#78530D] dark:hover:border-[#D4AF37]/50">
                <input 
                  type="checkbox"
                  checked={isCommunityNovena}
                  onChange={e => setIsCommunityNovena(e.target.checked)}
                  className="w-4 h-4 rounded text-[#D4AF37] focus:ring-[#D4AF37] accent-[#D4AF37]"
                />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-[#111113] dark:text-[#F4F4F5]">
                    {resolveDictionaryText(dict?.Intercession, 'form_propose_novena', { es: 'Proponer Novena Comunitaria (9 días)', en: 'Propose Community Novena (9 days)' }, locale)}
                  </span>
                  <span className="text-sm text-[#3F3F46] dark:text-[#E4E4E7]">
                    {resolveDictionaryText(dict?.Intercession, 'novena_9_days_desc', { es: 'Unión espiritual de 9 días continuos en comunión con la Iglesia.', en: '9 continuous days of spiritual union in communion with the Church.' }, locale)}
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
                    <span>{resolveDictionaryText(dict?.Intercession, 'form_publishing', { es: 'Publicando en el altar...', en: 'Publishing to the altar...' }, locale)}</span>
                  </>
                ) : (
                  <>
                    <Plus size={18} strokeWidth={3} />
                    <span>{resolveDictionaryText(dict?.Intercession, 'form_publish_btn', { es: 'Publicar Intención', en: 'Publish Intention' }, locale)}</span>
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
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="comunidad-join-title"
            className="relative bg-[#FDFBF7] dark:bg-[#18181B] text-[#111113] dark:text-[#F4F4F5] rounded-3xl p-6 sm:p-7 w-full max-w-md border border-[#D6CFC2] dark:border-[#D4AF37]/30 shadow-2xl animate-in zoom-in-95 duration-200 max-h-[85dvh] flex flex-col overflow-y-auto z-10"
          >
            <div className="flex items-center justify-between gap-3 w-full mb-4">
              <h3 id="comunidad-join-title" className="font-serif text-[#78530D] dark:text-[#E5C158] text-xl font-bold break-words">
                {dict.Community?.join_prayer || "Me uno en oración"}
              </h3>
              <button 
                type="button"
                onClick={() => setActiveIntention(null)} 
                className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] text-[#111113] dark:text-[#F4F4F5] transition-colors cursor-pointer"
                aria-label={dict?.Accessibility?.close_dialog || "Cerrar"}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] mb-4 leading-relaxed">
              {dict.Community?.choose_action || "¿Cómo deseas acompañar esta intención?"}
            </p>

            <div className="bg-[#F3EFE6] dark:bg-[#27272A] border border-[#D6CFC2] dark:border-zinc-700 rounded-2xl p-4 mb-5">
              {formatQuotedDevotionalText(activeIntention.description || activeIntention.title, '"', '"') && (
                <p className="text-sm italic text-[#111113] dark:text-[#F4F4F5] leading-relaxed font-serif break-words">
                  {formatQuotedDevotionalText(activeIntention.description || activeIntention.title, '"', '"')}
                </p>
              )}
              {activeIntention.author && (
                <span className="block text-sm font-semibold text-[#3F3F46] dark:text-[#E4E4E7] mt-2">
                  — {activeIntention.author}
                </span>
              )}
            </div>

            {selectedCommitmentType ? (
              <div className="flex flex-col gap-3 animate-in fade-in duration-200">
                <div className="flex items-center gap-2.5 mb-1">
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] shrink-0">
                    {selectedCommitmentType === 'cirio' ? <Flame size={20} /> : <CalendarClock size={20} />}
                  </div>
                  <div>
                    <h4 className="font-serif text-[#78530D] dark:text-[#E5C158] text-lg font-bold">
                      {selectedCommitmentType === 'cirio' 
                        ? (dict.Altar?.light_candle || "Oración de Altar (Cirio)") 
                        : (dict.Community?.start_novena || "Compromiso de Novenario")}
                    </h4>
                    <span className="text-sm text-[#3F3F46] dark:text-[#E4E4E7]">
                      {resolveDictionaryText(dict?.Intercession, 'novena_9_days_desc', { es: 'Unión espiritual de 9 días continuos en comunión con la Iglesia.', en: '9 continuous days of spiritual union in communion with the Church.' }, locale)}
                    </span>
                  </div>
                </div>

                {formatQuotedDevotionalText(activeIntention.title || activeIntention.description, '"', '"') && (
                  <div className="bg-[#EAE4D7] dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-2xl p-4 my-2">
                    <p className="text-sm italic text-[#111113] dark:text-[#F4F4F5] font-serif leading-relaxed break-words">
                      {formatQuotedDevotionalText(activeIntention.title || activeIntention.description, '"', '"')}
                    </p>
                  </div>
                )}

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
                  className="w-full inline-flex items-center justify-center text-center gap-2 py-3.5 px-4 rounded-xl border border-black/15 dark:border-[#3F3F46] hover:border-[#78530D] dark:hover:border-[#D4AF37] text-sm font-semibold text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] bg-black/5 dark:bg-[#121214] transition-all cursor-pointer active:scale-95 shadow-sm"
                >
                  <Bell size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
                  <span>{dict?.Reminders?.activate_btn ? dict.Reminders.activate_btn.replace(/^\[\s*|\s*\]$/g, '') : "🔔 Activar recordatorio en la app"}</span>
                </button>

                {/* Botón Principal para confirmar y redirigir */}
                <button
                  type="button"
                  onClick={() => handlePrayerAction(selectedCommitmentType)}
                  className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-bold text-sm uppercase tracking-wider py-3.5 px-4 rounded-xl transition-transform active:scale-95 shadow-md inline-flex items-center justify-center text-center cursor-pointer"
                >
                  {selectedCommitmentType === 'cirio' ? "Continuar a mi Altar" : "Comenzar el Novenario"}
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedCommitmentType(null)}
                  className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#111113] dark:hover:text-white py-1 text-center underline cursor-pointer"
                >
                  ← Volver a opciones
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => setSelectedCommitmentType('cirio')}
                  className="w-full bg-[#D4AF37] hover:bg-[#ebd074] text-[#111113] font-semibold text-sm py-3.5 px-4 rounded-xl flex items-center gap-3 transition-colors active:scale-98 shadow-sm cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center text-[#111113] shrink-0">
                    <Flame size={20} />
                  </div>
                  <div className="text-left min-w-0">
                    <div className="font-bold">{dict.Altar?.light_candle || "Encender Cirio"}</div>
                    <div className="text-sm opacity-90 font-normal break-words">Ofrece la llama de la fe en tu altar</div>
                  </div>
                </button>

                <button 
                  onClick={() => handlePrayerAction('rosario')}
                  className="w-full bg-surface dark:bg-white/5 hover:bg-black/5 dark:hover:bg-white/10 border border-black/15 dark:border-white/15 text-text-main font-semibold text-sm py-3.5 px-4 rounded-xl flex items-center gap-3 transition-colors active:scale-98 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] shrink-0">
                    <RosaryIcon size={20} />
                  </div>
                  <div className="text-left min-w-0">
                    <div className="font-bold text-[#78530D] dark:text-[#E5C158]">{dict.Altar?.pray_rosary || "Santo Rosario"}</div>
                    <div className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-normal break-words">
                      {resolveDictionaryText(dict?.Intercession, 'dedicate_prayer_desc', { es: 'Dedica una oración o Avemaría por esta intención comunitaria.', en: 'Dedicate a prayer or Hail Mary for this community intention.' }, locale)}
                    </div>
                  </div>
                </button>

                <button 
                  onClick={() => setSelectedCommitmentType('novenario')}
                  className="w-full bg-surface dark:bg-white/5 hover:bg-black/5 dark:hover:bg-white/10 border border-black/15 dark:border-white/15 text-text-main font-semibold text-sm py-3.5 px-4 rounded-xl flex items-center gap-3 transition-colors active:scale-98 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] shrink-0">
                    <CalendarClock size={20} />
                  </div>
                  <div className="text-left min-w-0">
                    <div className="font-bold text-[#78530D] dark:text-[#E5C158]">{dict.Community?.start_novena || "Iniciar Novenario"}</div>
                    <div className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-normal break-words">
                      {resolveDictionaryText(dict?.Intercession, 'novena_9_days_short', { es: 'Novena (9 días)', en: 'Novena (9 days)' }, locale)}
                    </div>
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
                  className="w-full inline-flex items-center justify-center text-center gap-2.5 py-3.5 px-4 rounded-xl border border-black/15 dark:border-[#3F3F46] hover:border-[#78530D] dark:hover:border-[#D4AF37] text-sm font-semibold text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] bg-black/5 dark:bg-white/5 hover:bg-[#D4AF37]/10 transition-all cursor-pointer active:scale-98 shadow-sm"
                >
                  <Bell size={16} className="text-[#78530D] dark:text-[#D4AF37] shrink-0" />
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
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#18181B]/95 text-[#F4F4F5] border border-[#D4AF37]/50 shadow-[0_10px_30px_rgba(0,0,0,0.6)] backdrop-blur-md px-5 py-3 rounded-full flex items-center gap-2.5 text-sm font-medium animate-in fade-in slide-in-from-bottom-3 duration-300 pointer-events-none"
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
          
          {Boolean(text && text.trim()) && (
            <p className="text-lg leading-relaxed italic text-[#18181B] dark:text-[#F4F4F5] font-serif">
              &quot;<SearchHighlight text={text.trim()} query={searchQuery} />&quot;
            </p>
          )}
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
              className={`py-1.5 px-3 rounded-lg border text-xs sm:text-sm font-serif font-semibold transition-all cursor-pointer inline-flex items-center justify-center text-center gap-1.5 ${
                isGrace
                  ? 'border-[#78530D] dark:border-[#D4AF37] bg-[#D4AF37]/20 text-[#78530D] dark:text-[#E5C158]'
                  : 'border-[#78530D]/50 dark:border-[#D4AF37]/50 hover:border-[#78530D] dark:hover:border-[#D4AF37] text-[#78530D] dark:text-[#E5C158] hover:bg-[#D4AF37]/10 bg-transparent'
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
          className="inline-flex items-center justify-center text-center gap-2 text-xs sm:text-sm font-semibold text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] transition-all group/btn min-h-[44px] py-2 px-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 active:scale-95 cursor-pointer"
        >
          <Heart size={18} className="transition-transform group-hover/btn:scale-110 text-[#78530D] dark:text-[#D4AF37] shrink-0" />
          <span>{joinPrayerText} ({prayers})</span>
        </button>
        
        <ShareButton
          title={shareTitle}
          text={shareMessage}
          url={shareUrl}
          fallbackMessage={fallbackMessage}
          className="inline-flex items-center justify-center text-center gap-1.5 text-xs sm:text-sm text-[#3F3F46] dark:text-[#E4E4E7] hover:text-[#78530D] dark:hover:text-[#E5C158] border border-black/15 dark:border-[#3F3F46] hover:border-[#78530D] dark:hover:border-[#D4AF37]/50 px-3 py-1.5 rounded-xl transition-all duration-200 font-medium min-h-[40px] hover:bg-[#D4AF37]/10 active:scale-95 cursor-pointer"
        >
          {isGrace ? (
            <span className="text-base mr-1">🕊️</span>
          ) : (
            <Share2 size={15} className="text-[#3F3F46] dark:text-[#E4E4E7] group-hover:text-[#78530D] dark:group-hover:text-[#D4AF37] transition-colors shrink-0" />
          )}
          <span className="tracking-wide">{shareCauseText || "Compartir Causa"}</span>
        </ShareButton>
      </div>
    </div>
  )
}
