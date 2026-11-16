"use server";

import { headers } from 'next/headers';
import { supabaseAdmin } from '@/lib/supabase/server';
import { 
  validateIntention, 
  normalizeAndCheck,
  checkServerSemanticModeration,
  LOCALIZED_MODERATION_WARNINGS 
} from '@/lib/moderation';
import { checkRateLimit, getClientIp, getRateLimitMessage } from '@/lib/rateLimit';
import { sanitizeText, validateIntentionInput } from '@/lib/security';

export interface GlobalCauseItem {
  id: string;
  category_key: string;
  title: string;
  description: string;
  prayers_count: number;
  candles_count: number;
  created_at: string;
  is_global_cause: boolean;
  is_public: boolean;
  translations_json?: Record<string, { title: string; description: string }> | null;
  is_granted?: boolean;
  reports_count?: number;
}

export interface ClosedCircleItem {
  id: string;
  category_key: string;
  title: string;
  description: string;
  prayers_count: number;
  candles_count: number;
  created_at: string;
  is_public: boolean;
  is_global_cause: boolean;
  is_granted?: boolean;
  reports_count?: number;
  author?: string;
  participants?: Array<{ name: string; role?: string }>;
}

const FALLBACK_GLOBAL_CAUSES: Record<string, Array<{
  id: string;
  category_key: string;
  title: string;
  description: string;
  prayers_count: number;
  candles_count: number;
}>> = {
  es: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: 'Por la Iglesia, los sacerdotes y obispos',
      description: 'Oremos por la Santa Iglesia de Dios, por la fidelidad de sus sacerdotes y obispos y la santificación de todo el pueblo fiel en comunión con Pedro.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'Por la paz en las naciones en guerra y el consuelo de las víctimas',
      description: 'Suplicamos el cese del fuego, la reconciliación entre los pueblos heridos por el odio y el socorro para los refugiados y huérfanos.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'Por los damnificados de catástrofes naturales y emergencias humanitarias',
      description: 'Por las familias que han perdido su hogar ante terremotos, inundaciones y sequías, para que encuentren auxilio solidario y esperanza.',
      prayers_count: 0,
      candles_count: 0,
    },
  ],
  en: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: 'For the Church, priests, and bishops',
      description: "Let us pray for God's Holy Church, for the faithfulness of its priests and bishops, and the sanctification of all faithful people in communion with Peter.",
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'For peace in nations at war and solace for victims',
      description: 'We pray for ceasefires, reconciliation among peoples wounded by hatred, and relief for refugees and orphans.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'For victims of natural disasters and humanitarian emergencies',
      description: 'For families who have lost their homes in earthquakes, floods, and droughts, that they may find solidarity and hope.',
      prayers_count: 0,
      candles_count: 0,
    },
  ],
  pt: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: 'Pela Igreja, os sacerdotes e bispos',
      description: 'Oremos pela Santa Igreja de Deus, pela fidelidade dos seus sacerdotes e bispos e pela santificação de todo o povo fiel em comunhão com Pedro.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'Pela paz nas nações em guerra e o consolo das vítimas',
      description: 'Suplicamos pelo cessar-fogo, reconciliação entre os povos feridos pelo ódio e alívio para os refugiados e órfãos.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'Pelos desabrigados de desastres naturais e emergências humanitárias',
      description: 'Pelas famílias que perderam seus lares em terremotos, inundações e secas, para que encontrem auxílio solidário e esperança.',
      prayers_count: 0,
      candles_count: 0,
    },
  ],
  it: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: 'Per la Chiesa, i sacerdoti e i vescovi',
      description: 'Preghiamo per la Santa Chiesa di Dio, per la fedeltà dei suoi sacerdoti e vescovi e la santificazione di tutto il popolo fedele in comunione con Pietro.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'Per la pace nelle nazioni in guerra e il conforto delle vittime',
      description: "Supplichiamo per il cessate il fuoco, la riconciliazione tra i popoli feriti dall'odio e il soccorso ai rifugiati e agli orfani.",
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'Per i colpiti da catastrofi naturali ed emergenze umanitarie',
      description: 'Per le famiglie che hanno perso la propria casa a causa di terremoti, alluvioni e siccità, affinché trovino soccorso solidale e speranza.',
      prayers_count: 0,
      candles_count: 0,
    },
  ],
  fr: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: "Pour l'Église, les prêtres et les évêques",
      description: "Prions pour la Sainte Église de Dieu, pour la fidélité de ses prêtres et évêques et la sanctification de tout le peuple fidèle en communion avec Pierre.",
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'Pour la paix dans les nations en guerre et le réconfort des victimes',
      description: 'Nous supplions pour le cessez-le-feu, la réconciliation entre les peuples blessés par la haine et le secours aux réfugiés et orphelins.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'Pour les sinistrés des catastrophes naturelles et urgences humanitaires',
      description: "Pour les familles ayant perdu leur foyer lors de séismes, inondations et sécheresses, afin qu'elles trouvent secours et espérance.",
      prayers_count: 0,
      candles_count: 0,
    },
  ],
  pl: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: 'Za Kościół, kapłanów i biskupów',
      description: 'Módlmy się za Święty Kościół Boży, o wierność jego kapłanów i biskupów oraz uświęcenie całego ludu wiernego w komunii z Piotrem.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'O pokój w narodach ogarniętych wojną i pocieszenie dla ofiar',
      description: 'Błagamy o zawieszenie broni, pojednanie między narodami zranionymi nienawiścią oraz ratunek dla uchodźców i sierot.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'Za poszkodowanych w katastrofach naturalnych i kryzysach humanitarnych',
      description: 'Za rodziny, które straciły dom w trzęsieniach ziemi, powodziach i suszach, aby odnalazły braterską pomoc i nadzieję.',
      prayers_count: 0,
      candles_count: 0,
    },
  ],
  de: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: 'Für die Kirche, die Priester und Bischöfe',
      description: 'Beten wir für die heilige Kirche Gottes, für die Treue ihrer Priester und Bischöfe und für die Heiligung des ganzen gläubigen Volkes in Gemeinschaft mit Petrus.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'Für den Frieden in kriegführenden Nationen und den Trost der Opfer',
      description: 'Wir flehen um Waffenstillstand, Versöhnung zwischen den vom Hass verwundeten Völkern und Hilfe für Flüchtlinge und Waisen.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'Für die Opfer von Naturkatastrophen und humanitären Notlagen',
      description: 'Für die Familien, die durch Erdbeben, Überschwemmungen und Dürren ihre Heimat verloren haben, damit sie geschwisterliche Hilfe und Hoffnung finden.',
      prayers_count: 0,
      candles_count: 0,
    },
  ],
  tl: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: 'Para sa Simbahan, mga pari at obispo',
      description: 'Manalangin tayo para sa Banal na Simbahan ng Diyos, sa katapatan ng kanyang mga pari at obispo, at sa pagpapabanal ng buong sambayanang tapat kaisa ni Pedro.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'Para sa kapayapaan sa mga bansang may digmaan at kaaliwan ng mga biktima',
      description: 'Nagsusumamo tayo para sa pagtigil ng putukan, pagkakasundo ng mga bayang sinugatan ng poot, at saklolo para sa mga refugee at ulila.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'Para sa mga biktima ng likas na sakuna at kagipitang pantao',
      description: 'Para sa mga pamilyang nawalan ng tahanan sa lindol, baha, at tagtuyot, upang makatagpo sila ng mapagkalingang tulong at pag-asa.',
      prayers_count: 0,
      candles_count: 0,
    },
  ],
  ko: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: '교회와 사제, 주교단을 위하여',
      description: '하느님의 거룩한 교회와 사제, 주교들의 충실함, 그리고 베드로와 일치 안에서 모든 신자들의 성화를 위하여 기도합시다.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: '전쟁 중인 나라들의 평화와 희생자들의 위로를 위하여',
      description: '휴전과 증오로 상처받은 민족들의 화해, 그리고 난민과 고아들을 향한 구원의 손길을 간절히 청합니다.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: '자연재해 피해자와 인도주의적 위기에 처한 이들을 위하여',
      description: '지진, 홍수, 가뭄으로 삶의 터전을 잃은 가정들이 연대의 도움과 희망을 찾을 수 있도록 기도합니다.',
      prayers_count: 0,
      candles_count: 0,
    },
  ],
  vi: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: 'Cầu cho Hội Thánh, các linh mục và giám mục',
      description: 'Chúng ta hãy cầu nguyện cho Hội Thánh Chúa, cho sự trung thành của các linh mục, giám mục và sự thánh hóa của toàn thể đoàn dân tín hữu hiệp thông cùng Thánh Phêrô.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'Cầu cho hòa bình tại các quốc gia chiến tranh và an ủi các nạn nhân',
      description: 'Chúng con tha thiết nài xin lệnh ngừng bắn, sự hòa giải giữa các dân tộc bị tổn thương vì hận thù, và sự cứu trợ cho những người tị nạn cùng trẻ mồ côi.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'Cầu cho các nạn nhân thiên tai và những hoàn cảnh khẩn cấp nhân đạo',
      description: 'Cầu cho những gia đình bị mất nhà cửa vì động đất, lũ lụt và hạn hán, xin cho họ tìm được sự nâng đỡ đầy tình huynh đệ và niềm hy vọng.',
      prayers_count: 0,
      candles_count: 0,
    },
  ],
  ml: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: 'തിരുസഭയ്ക്കും വൈദികർക്കും മെത്രാന്മാർക്കും വേണ്ടി',
      description: 'ദൈവത്തിന്റെ പരിശുദ്ധ സഭയ്ക്കും വൈദികരുടെയും മെത്രാന്മാരുടെയും വിശ്വസ്തതയ്ക്കും പത്രോസിനോടുള്ള കൂട്ടായ്മയിൽ എല്ലാ വിശ്വാസികളുടെയും വിശുദ്ധീകരണത്തിനും വേണ്ടി പ്രാർത്ഥിക്കാം.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'യുദ്ധക്കെടുതി അനുഭവിക്കുന്ന രാജ്യങ്ങളിലെ സമാധാനത്തിനും ഇരകളുടെ ആശ്വാസത്തിനും വേണ്ടി',
      description: 'വെടിനിർത്തലിനും വിദ്വേഷത്താൽ മുറിവേറ്റ ജനതകൾ തമ്മിലുള്ള അനുരഞ്ജനത്തിനും അഭയാർത്ഥികൾക്കും അനാഥർക്കുമുള്ള സഹായത്തിനും വേണ്ടി ഞങ്ങൾ പ്രാർത്ഥിക്കുന്നു.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'പ്രകൃതിദുരന്തങ്ങളാലും മാനുഷിക പ്രതിസന്ധികളാലും ദുരിതമനുഭവിക്കുന്നവർക്കായി',
      description: 'ഭൂകമ്പം, പ്രളയം, വരൾച്ച എന്നിവയാൽ ഭവനങ്ങൾ നഷ്ടപ്പെട്ട കുടുംബങ്ങൾക്ക് സാന്ത്വനവും പ്രതീക്ഷയും ലഭിക്കുന്നതിനായി പ്രാർത്ഥിക്കുന്നു.',
      prayers_count: 0,
      candles_count: 0,
    },
  ],
  id: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: 'Bagi Gereja, para imam, dan uskup',
      description: 'Marilah berdoa bagi Gereja Allah yang kudus, kesetiaan para imam dan uskup, serta pengudusan seluruh umat beriman dalam persekutuan dengan Petrus.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'Bagi perdamaian di bangsa-bangsa yang dilanda perang dan penghiburan bagi korban',
      description: 'Kami memohon gencatan senjata, rekonsiliasi antar bangsa yang terluka oleh kebencian, serta bantuan bagi para pengungsi dan anak yatim.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'Bagi korban bencana alam dan kedaruratan kemanusiaan',
      description: 'Bagi keluarga-keluarga yang kehilangan tempat tinggal akibat gempa bumi, banjir, dan kekeringan, agar menemukan pertolongan penuh solidaritas dan harapan.',
      prayers_count: 0,
      candles_count: 0,
    },
  ],
  sw: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: 'Kwa ajili ya Kanisa, mapadre na maaskofu',
      description: 'Tuombee Kanisa Takatifu la Mungu, uaminifu wa mapadre na maaskofu wake, na utakaso wa waamini wote katika umoja na Petro.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'Kwa ajili ya amani katika mataifa yenye vita na faraja kwa wahanga',
      description: 'Tunaomba kusitishwa kwa mapigano, upatanisho kati ya watu waliojeruhiwa na chuki, na misaada kwa wakimbizi na yatima.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'Kwa ajili ya wahanga wa majanga ya asili na dharura za kibinadamu',
      description: 'Kwa familia zilizopoteza makazi kwa matetemeko ya ardhi, mafuriko na ukame, ili zipate msaada wa mshikamano na matumaini.',
      prayers_count: 0,
      candles_count: 0,
    },
  ],
  hr: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: 'Za Crkvu, svećenike i biskupe',
      description: 'Molimo za svetu Crkvu Božju, za vjernost njezinih svećenika i biskupa te za posvećenje cijeloga vjernoga puka u zajedništvu s Petrom.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'Za mir u narodima pogođenim ratom i utjehu žrtava',
      description: 'Usrdno molimo za prekid vatre, pomirenje među narodima ranjenim mržnjom i pomoć izbjeglicama i siročadi.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'Za stradale u prirodnim katastrofama i humanitarnim krizama',
      description: 'Za obitelji koje su izgubile domove u potresima, poplavama i sušama, da pronađu bratsku pomoć i nadu.',
      prayers_count: 0,
      candles_count: 0,
    },
  ],
  ht: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: 'Pou Legliz la, prèt yo ak evèk yo',
      description: 'Ann lapriyè pou Legliz Sen Bondye a, pou fidelite prèt ak evèk li yo, epi pou sanktifikasyon tout pèp fidèl la nan kominyon ak Pyè.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'Pou lapè nan peyi ki nan lagè ak konsolasyon pou viktim yo',
      description: 'Nou sipliye pou sispann tire, rekonsilyasyon ant pèp ki blese pa lahèn, ak sekou pou refijye ak òfelen yo.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'Pou viktim katastwòf natirèl ak ijans imanitè yo',
      description: 'Pou fanmi ki pèdi kay yo nan tranblemanntè, inondasyon ak sechrès, pou yo jwenn sekou ak espwa nan solidarite.',
      prayers_count: 0,
      candles_count: 0,
    },
  ],
  la: [
    {
      id: 'global-cause-church',
      category_key: 'church_mission',
      title: 'Pro Ecclesia, sacerdotibus et episcopis',
      description: 'Oremus pro Sancta Ecclesia Dei, pro fidelitate sacerdotum et episcoporum eius, atque pro sanctificatione totius populi fidelis in communione cum Petro.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-peace',
      category_key: 'world_peace_wisdom',
      title: 'Pro pace in nationibus bello vexatis et solacio victimarum',
      description: 'Supplicamus pro armistitio, reconciliatione inter populos odio vulneratos, et auxilio pro profugis atque orphanis.',
      prayers_count: 0,
      candles_count: 0,
    },
    {
      id: 'global-cause-humanitarian',
      category_key: 'special',
      title: 'Pro calamitatibus naturalibus et necessitatibus humanitariis afflictis',
      description: 'Pro familiis quae domos suas terrae motibus, inundationibus et siccitate amiserunt, ut auxilium fraternale et spem inveniant.',
      prayers_count: 0,
      candles_count: 0,
    },
  ],
};

/**
 * Obtiene las Causas del Mundo (creadas y moderadas por LumenPax)
 * Consulta en Supabase registros con is_global_cause = true y is_public = true ordenados por prayers_count descendente.
 * Aplica traducciones según idioma activo o utiliza el fallback canónico en 6 idiomas.
 */
export async function getGlobalCausesAction(locale: string = 'es'): Promise<GlobalCauseItem[]> {
  const normLocale = locale.toLowerCase().slice(0, 2);
  const fallbacks = (FALLBACK_GLOBAL_CAUSES[normLocale] || FALLBACK_GLOBAL_CAUSES.es).map(c => ({
    ...c,
    created_at: new Date().toISOString(),
    is_global_cause: true,
    is_public: true,
    translations_json: null,
  }));

  try {
    const { data, error } = await supabaseAdmin
      .from('intentions')
      .select('id, category_key, title, description, prayers_count, candles_count, created_at, is_global_cause, is_public, translations_json')
      .eq('is_global_cause', true)
      .eq('is_public', true)
      .order('prayers_count', { ascending: false })
      .limit(30);

    if (error || !data || data.length === 0) {
      return fallbacks;
    }

    return data
      .filter((item) => {
        const rep =
          item.translations_json && typeof item.translations_json === 'object' && typeof (item.translations_json as Record<string, unknown>).reports_count === 'number'
            ? ((item.translations_json as Record<string, unknown>).reports_count as number)
            : 0;
        return rep < 3;
      })
      .map((item) => {
        let finalTitle = item.title;
        let finalDesc = item.description;
        let reportsCount = 0;

        if (item.translations_json && typeof item.translations_json === 'object') {
          const transObj = item.translations_json as Record<string, unknown>;
          if (typeof transObj.reports_count === 'number') {
            reportsCount = transObj.reports_count;
          }
          const trans = transObj[normLocale] as { title?: string; description?: string } | undefined;
          if (trans && typeof trans === 'object') {
            if (trans.title) finalTitle = trans.title;
            if (trans.description) finalDesc = trans.description;
          }
        }

        // Sincronización oficial de las causas de la Santa Sede en los 15 idiomas canónicos
        const officialList = FALLBACK_GLOBAL_CAUSES[normLocale] || FALLBACK_GLOBAL_CAUSES.es;
        const officialMatch = officialList.find((c) => {
          if (c.id === item.id) return true;
          const lowerTitle = (item.title || '').toLowerCase();
          if (c.id === 'global-cause-church' && (item.category_key === 'church_mission' || lowerTitle.includes('iglesia') || lowerTitle.includes('church') || lowerTitle.includes('sacerdotes'))) return true;
          if (c.id === 'global-cause-peace' && (item.category_key === 'world_peace_wisdom' || lowerTitle.includes('paz') || lowerTitle.includes('peace') || lowerTitle.includes('paix') || lowerTitle.includes('pokój') || lowerTitle.includes('frieden'))) return true;
          if (c.id === 'global-cause-humanitarian' && (lowerTitle.includes('damnificados') || lowerTitle.includes('desastres') || lowerTitle.includes('catástrofes') || lowerTitle.includes('disaster') || lowerTitle.includes('humanitarias') || lowerTitle.includes('humanitarian'))) return true;
          return false;
        });

        if (officialMatch) {
          const transObj = (item.translations_json && typeof item.translations_json === 'object') ? (item.translations_json as Record<string, unknown>) : null;
          const hasExactLocaleTrans = Boolean(transObj && transObj[normLocale] && typeof transObj[normLocale] === 'object');
          if (!hasExactLocaleTrans) {
            finalTitle = officialMatch.title;
            finalDesc = officialMatch.description;
          }
        }

        return {
          id: item.id,
          category_key: item.category_key,
          title: finalTitle,
          description: finalDesc,
          prayers_count: item.prayers_count ?? 0,
          candles_count: item.candles_count ?? 0,
          created_at: item.created_at,
          is_global_cause: true,
          is_public: true,
          translations_json: item.translations_json,
          reports_count: reportsCount,
        };
      });
  } catch (err) {
    console.error('[Intercesión] Error al cargar Causas del Mundo:', err);
    return fallbacks;
  }
}

/**
 * Obtiene los Círculos Cerrados de Oración según los UUIDs guardados en localStorage
 */
export async function getJoinedCirclesAction(ids: string[]): Promise<ClosedCircleItem[]> {
  if (!Array.isArray(ids) || ids.length === 0) return [];
  const cleanIds = ids.filter(id => typeof id === 'string' && id.length > 5).slice(0, 50);
  if (cleanIds.length === 0) return [];

  try {
    const { data, error } = await supabaseAdmin
      .from('intentions')
      .select('id, category_key, title, description, prayers_count, candles_count, created_at, is_public, is_global_cause, author, translations_json')
      .in('id', cleanIds)
      .eq('is_public', false);

    if (error || !data) return [];

    return data.map((item) => {
      const trans = item.translations_json && typeof item.translations_json === 'object'
        ? (item.translations_json as Record<string, unknown>)
        : null;
      const isGranted =
        item.category_key === 'thanksgiving' ||
        Boolean(trans?.is_granted);

      const rawParticipants = Array.isArray(trans?.participants)
        ? (trans!.participants as Array<{ name: string; role?: string }>)
        : [];
      const participants = rawParticipants.length > 0
        ? rawParticipants
        : item.author
        ? [{ name: item.author }]
        : [];

      return {
        id: item.id,
        category_key: item.category_key,
        title: item.title,
        description: item.description,
        prayers_count: item.prayers_count ?? 0,
        candles_count: item.candles_count ?? 0,
        created_at: item.created_at,
        is_public: false,
        is_global_cause: false,
        is_granted: isGranted,
        author: item.author || undefined,
        participants,
      };
    });
  } catch (err) {
    console.error('[Intercesión] Error al consultar círculos cerrados:', err);
    return [];
  }
}

/**
 * Consulta una intención individual por id (para links virales ?id=)
 */
export async function getIntentionByIdAction(
  id: string,
  locale: string = 'es'
): Promise<GlobalCauseItem | ClosedCircleItem | null> {
  if (!id || typeof id !== 'string') return null;

  // Si es uno de los fallbacks globales canónicos
  if (id.startsWith('global-cause-')) {
    const normLocale = locale.toLowerCase().slice(0, 2);
    const list = FALLBACK_GLOBAL_CAUSES[normLocale] || FALLBACK_GLOBAL_CAUSES.es;
    const match = list.find(c => c.id === id);
    if (match) {
      return {
        ...match,
        created_at: new Date().toISOString(),
        is_global_cause: true,
        is_public: true,
        translations_json: null,
        is_granted: false,
      };
    }
  }

  try {
    const { data, error } = await supabaseAdmin
      .from('intentions')
      .select('id, category_key, title, description, prayers_count, candles_count, created_at, is_global_cause, is_public, translations_json')
      .eq('id', id)
      .maybeSingle();

    if (error || !data) return null;

    const normLocale = locale.toLowerCase().slice(0, 2);
    let finalTitle = data.title;
    let finalDesc = data.description;

    if (data.translations_json && typeof data.translations_json === 'object') {
      const trans = data.translations_json[normLocale] || data.translations_json['es'];
      if (trans && typeof trans === 'object') {
        if (trans.title) finalTitle = trans.title;
        if (trans.description) finalDesc = trans.description;
      }
    }

    const isGranted =
      data.category_key === 'thanksgiving' ||
      Boolean(data.translations_json && typeof data.translations_json === 'object' && (data.translations_json as Record<string, unknown>).is_granted);

    return {
      id: data.id,
      category_key: data.category_key,
      title: finalTitle,
      description: finalDesc,
      prayers_count: data.prayers_count ?? 0,
      candles_count: data.candles_count ?? 0,
      created_at: data.created_at,
      is_global_cause: Boolean(data.is_global_cause),
      is_public: Boolean(data.is_public),
      translations_json: data.translations_json,
      is_granted: isGranted,
    };
  } catch (err) {
    console.error('[Intercesión] Error al consultar intención por ID:', err);
    return null;
  }
}

/**
 * Server Action para crear un Círculo Cerrado de Oración (Exclusivo Custodios)
 * Registra en Supabase con is_public = false e is_global_cause = false
 */
export async function createClosedCircleAction(input: {
  user_token: string;
  category_key: string;
  title: string;
  description: string;
  locale?: string;
  author?: string;
}): Promise<{ success: boolean; data?: { id: string; created_at: string }; error?: string }> {
  const locale = (input.locale || 'es').toLowerCase();
  const warningMessage =
    LOCALIZED_MODERATION_WARNINGS[locale.substring(0, 2)] ||
    LOCALIZED_MODERATION_WARNINGS.es;

  // Rate Limiting anti-spam
  try {
    const headersList = await headers();
    const ip = getClientIp(headersList);
    const limit = checkRateLimit(ip, 'create_closed_circle', 6, 60);
    if (!limit.allowed) {
      return { success: false, error: getRateLimitMessage(locale) };
    }
  } catch {
    // Si falla lectura de headers, continuar de forma segura
  }

  // Validación y sanitización
  const schemaValidation = validateIntentionInput(input);
  if (!schemaValidation.isValid) {
    return { success: false, error: schemaValidation.error };
  }

  const { cleanTitle, cleanDescription, cleanCategory, cleanUserToken } = schemaValidation;

  // Moderación estricta NLP
  const modResult = validateIntention(cleanTitle, cleanDescription, locale);
  if (!modResult.isValid) {
    return { success: false, error: modResult.localizedMessage || warningMessage };
  }

  const rawAuthor = input.author ? sanitizeText(input.author, 60) : '';
  if (rawAuthor && !normalizeAndCheck(rawAuthor, locale).isValid) {
    return { success: false, error: warningMessage };
  }

  // Moderación semántica opcional
  const combinedText = `${cleanTitle} ${cleanDescription}`.trim();
  const aiCheck = await checkServerSemanticModeration(combinedText);
  if (aiCheck.flagged) {
    return { success: false, error: warningMessage };
  }

  try {
    const authorName = rawAuthor || null;
    const transJson: Record<string, unknown> = {};
    if (authorName) {
      transJson.participants = [{ name: authorName, role: 'fundador', at: new Date().toISOString() }];
    }

    const { data, error } = await supabaseAdmin
      .from('intentions')
      .insert([
        {
          user_token: cleanUserToken,
          category_key: cleanCategory,
          title: cleanTitle,
          description: cleanDescription,
          language_code: locale.substring(0, 2),
          is_public: false,
          is_global_cause: false,
          prayers_count: 1,
          candles_count: 1,
          author: authorName,
          translations_json: authorName ? transJson : null,
        },
      ])
      .select('id, created_at')
      .single();

    if (error || !data) {
      console.error('[Intercesión] Error insertando círculo cerrado:', error);
      return { success: false, error: 'Error al registrar el círculo cerrado en el santuario.' };
    }

    return { success: true, data };
  } catch (err) {
    console.error('[Intercesión] Excepción en createClosedCircleAction:', err);
    return { success: false, error: 'Error inesperado al crear el círculo de oración.' };
  }
}

/**
 * Server Action para unirse en oración (incrementar prayers_count y opcionalmente candles_count)
 */
export async function joinPrayerCommitAction(input: {
  id: string;
  type: 'cirio' | 'rosario' | 'novena';
  user_token?: string;
  participant_name?: string;
  participant_role?: string;
}): Promise<{ success: boolean; newPrayersCount?: number; newCandlesCount?: number; error?: string }> {
  const { id, type } = input;
  if (!id) return { success: false, error: 'ID requerido' };

  try {
    const headersList = await headers();
    const ip = getClientIp(headersList);
    const limit = checkRateLimit(ip, 'join_prayer_commit', 30, 60);
    if (!limit.allowed) {
      return { success: false, error: getRateLimitMessage('es') };
    }
  } catch {
    // Si falla lectura de headers, continuar de forma segura
  }

  if (id.startsWith('global-cause-')) {
    return {
      success: true,
      newPrayersCount: 1,
      newCandlesCount: type === 'cirio' ? 1 : 0,
    };
  }

  try {
    const { data: current, error: getError } = await supabaseAdmin
      .from('intentions')
      .select('prayers_count, candles_count, translations_json')
      .eq('id', id)
      .maybeSingle();

    if (getError || !current) {
      return { success: false, error: 'Intención no encontrada.' };
    }

    const nextPrayers = (current.prayers_count ?? 0) + 1;
    const nextCandles = type === 'cirio' ? (current.candles_count ?? 0) + 1 : (current.candles_count ?? 0);

    const updates: Record<string, unknown> = {
      prayers_count: nextPrayers,
      candles_count: nextCandles,
    };

    if (input.participant_name && input.participant_name.trim()) {
      const pName = sanitizeText(input.participant_name, 60);
      const pRole = input.participant_role ? sanitizeText(input.participant_role, 40) : undefined;
      if (
        pName &&
        normalizeAndCheck(pName, 'es').isValid &&
        (!pRole || normalizeAndCheck(pRole, 'es').isValid)
      ) {
        const existingTrans = (current.translations_json && typeof current.translations_json === 'object')
          ? { ...(current.translations_json as Record<string, unknown>) }
          : {};
        const currentParticipants = Array.isArray(existingTrans.participants)
          ? [...existingTrans.participants]
          : [];
        currentParticipants.push({ name: pName, role: pRole, at: new Date().toISOString() });
        updates.translations_json = { ...existingTrans, participants: currentParticipants };
      }
    }

    const { error: updateError } = await supabaseAdmin
      .from('intentions')
      .update(updates)
      .eq('id', id);

    if (updateError) {
      return { success: false, error: 'Error al registrar el compromiso de oración.' };
    }

    // Actualizar métricas globales silenciosas
    try {
      const today = new Date().toISOString().split('T')[0];
      const { data: metricRow } = await supabaseAdmin
        .from('daily_metrics')
        .select('prayers_joined_count')
        .eq('date', today)
        .eq('country_code', 'GLOBAL')
        .maybeSingle();

      if (metricRow) {
        await supabaseAdmin
          .from('daily_metrics')
          .update({ prayers_joined_count: (metricRow.prayers_joined_count || 0) + 1 })
          .eq('date', today)
          .eq('country_code', 'GLOBAL');
      }
    } catch {
      // no bloqueante
    }

    return {
      success: true,
      newPrayersCount: nextPrayers,
      newCandlesCount: nextCandles,
    };
  } catch (err) {
    console.error('[Intercesión] Error en joinPrayerCommitAction:', err);
    return { success: false, error: 'Error inesperado del servidor.' };
  }
}

/**
 * Server Action para declarar una Gracia Concedida (Acción de Gracias)
 * en intenciones y círculos cerrados en Supabase.
 */
export async function declareGraceGrantedAction(
  id: string,
  userToken?: string
): Promise<{ success: boolean; error?: string }> {
  void userToken;
  if (!id || typeof id !== 'string') {
    return { success: false, error: 'ID de intención inválido.' };
  }

  try {
    const headersList = await headers();
    const ip = getClientIp(headersList);
    const limit = checkRateLimit(ip, 'declare_grace', 10, 60);
    if (!limit.allowed) {
      return { success: false, error: getRateLimitMessage('es') };
    }

    const { data: current, error: getError } = await supabaseAdmin
      .from('intentions')
      .select('id, translations_json, category_key, user_token')
      .eq('id', id)
      .maybeSingle();

    if (getError || !current) {
      return { success: false, error: 'Intención no encontrada en el santuario.' };
    }

    const currentTrans = (current.translations_json && typeof current.translations_json === 'object')
      ? current.translations_json
      : {};

    const updatedTranslations = {
      ...currentTrans,
      is_granted: true,
      granted_at: new Date().toISOString(),
    };

    const { error: updateError } = await supabaseAdmin
      .from('intentions')
      .update({
        translations_json: updatedTranslations,
        category_key: 'thanksgiving',
      })
      .eq('id', id);

    if (updateError) {
      console.error('[Intercesión] Error al declarar gracia concedida:', updateError);
      return { success: false, error: 'Error al actualizar el estado de gracia concedida.' };
    }

    return { success: true };
  } catch (err) {
    console.error('[Intercesión] Excepción en declareGraceGrantedAction:', err);
    return { success: false, error: 'Error inesperado al declarar gracia.' };
  }
}

/**
 * Server Action para reporte comunitario discreto ([ ⚑ Reportar ]).
 * - Rate limit estricto: máximo 2 reportes por día (86400s) por usuario/dispositivo.
 * - Si acumula 3 reportes, NO se borra de la base de datos:
 *   se oculta preventivamente (is_public: false, moderation_status: 'flagged')
 *   y pasa a la cola de "Revisión Humana" en /admin.
 */
export async function reportIntentionAction(
  id: string,
  userToken?: string
): Promise<{ success: boolean; reportsCount: number; hidden: boolean; rateLimited?: boolean; error?: string }> {
  if (!id || typeof id !== 'string') {
    return { success: false, reportsCount: 0, hidden: false, error: 'ID de intención inválido' };
  }

  if (id.startsWith('global-cause-')) {
    return { success: true, reportsCount: 1, hidden: false };
  }

  try {
    // 1. Escudo Anti-Brigading: Rate limit de 2 reportes por día por dispositivo
    const headerList = await headers();
    const clientIp = getClientIp(headerList);
    const identifier = userToken && userToken.trim() ? `${userToken.trim()}:${clientIp}` : clientIp;
    const rateCheck = checkRateLimit(identifier, 'intention_report', 2, 86400);

    if (!rateCheck.allowed) {
      return {
        success: false,
        reportsCount: 0,
        hidden: false,
        rateLimited: true,
        error: 'Has alcanzado el límite de 2 reportes comunitarios por día.',
      };
    }

    const { data: current, error: getError } = await supabaseAdmin
      .from('intentions')
      .select('id, translations_json, is_public')
      .eq('id', id)
      .maybeSingle();

    if (getError || !current) {
      return { success: true, reportsCount: 1, hidden: false };
    }

    const rawTrans =
      current.translations_json && typeof current.translations_json === 'object'
        ? (current.translations_json as Record<string, unknown>)
        : {};
    const prevReports = typeof rawTrans.reports_count === 'number' ? rawTrans.reports_count : 0;
    const nextReports = prevReports + 1;
    const shouldHide = nextReports >= 3;

    const updatedTrans = {
      ...rawTrans,
      reports_count: nextReports,
      last_reported_at: new Date().toISOString(),
      ...(shouldHide
        ? {
            moderation_status: 'flagged',
            flagged_at: new Date().toISOString(),
          }
        : {}),
    };

    await supabaseAdmin
      .from('intentions')
      .update({
        translations_json: updatedTrans,
        ...(shouldHide ? { is_public: false } : {}),
      })
      .eq('id', id);

    return {
      success: true,
      reportsCount: nextReports,
      hidden: shouldHide,
      rateLimited: false,
    };
  } catch (err) {
    console.error('[Intercesión] Error en reportIntentionAction:', err);
    return { success: true, reportsCount: 1, hidden: false };
  }
}


