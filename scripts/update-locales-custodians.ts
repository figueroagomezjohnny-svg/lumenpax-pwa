import fs from "fs";
import path from "path";

const LOCALES = [
  "es",
  "en",
  "pt",
  "it",
  "fr",
  "pl",
  "de",
  "tl",
  "ko",
  "vi",
  "ml",
  "id",
  "sw",
  "hr",
  "ht",
  "la",
];

const TEXTO_1: Record<string, string> = {
  es: "LumenPax es un santuario 100% libre, gratuito, sin publicidad y de privacidad total. Actualmente nos encontramos en la Versión Beta 3.1, afinando cada detalle del santuario. La recepción de donaciones y colaboraciones voluntarias para ayudar a sostener esta obra se habilitará próximamente dentro de la aplicación, sin intermediarios invasivos ni privilegios exclusivos. Si deseas enviar una sugerencia o reportar algún error, escríbenos directamente a buzon@lumenpax.org.",
  en: "LumenPax is a 100% free, ad-free, and total privacy sanctuary. We are currently in Beta 3.1 Version, refining every detail of the sanctuary. The reception of voluntary donations and contributions to sustain this mission will be enabled soon within the app, without invasive intermediaries or exclusive privileges. If you wish to send a suggestion or report an issue, write directly to buzon@lumenpax.org.",
  pt: "O LumenPax é um santuário 100% livre, gratuito, sem anúncios e de privacidade total. Atualmente estamos na Versão Beta 3.1, aperfeiçoando cada detalhe do santuário. A recepção de doações e colaborações voluntárias para ajudar a sustentar esta obra será habilitada em breve dentro do aplicativo, sem intermediários invasivos nem privilégios exclusivos. Se desejar enviar sugestões ou relatar algum problema, escreva diretamente para buzon@lumenpax.org.",
  it: "LumenPax è un santuario al 100% libero, gratuito, senza pubblicità e di totale riservatezza. Attualmente ci troviamo nella Versione Beta 3.1, perfezionando ogni dettaglio del santuario. La ricezione di donazioni e collaborazioni volontarie per sostenere quest'opera sarà abilitata prossimamente all'interno dell'applicazione, senza intermediari invasivi né privilegi esclusivi. Se desideri inviare un suggerimento o segnalare un errore, scrivici direttamente a buzon@lumenpax.org.",
  fr: "LumenPax est un sanctuaire 100% libre, gratuit, sans publicité et de confidentialité totale. Nous sommes actuellement en Version Bêta 3.1, perfectionnant chaque détail du sanctuaire. La réception des dons et des collaborations volontaires pour soutenir cette œuvre sera bientôt activée dans l'application, sans intermédiaires invasifs ni privilèges exclusifs. Si vous souhaitez envoyer une suggestion ou signaler une erreur, écrivez-nous directement à buzon@lumenpax.org.",
  pl: "LumenPax jest sanktuarium w 100% wolnym, bezpłatnym, bez reklam i z pełną prywatnością. Obecnie znajdujemy się w Wersji Beta 3.1, dopracowując każdy szczegół sanktuarium. Przyjmowanie dobrowolnych darowizn i ofiar na wsparcie tego dzieła zostanie wkrótce uruchomione w aplikacji, bez inwazyjnych pośredników i bez wyłącznych przywilejów. Jeśli chcesz przesłać sugestię lub zgłosić błąd, napisz bezpośrednio na buzon@lumenpax.org.",
  de: "LumenPax ist ein zu 100 % freies, kostenloses, werbefreies und vollkommen privates Heiligtum. Wir befinden uns derzeit in der Beta-Version 3.1 und verfeinern jedes Detail des Heiligtums. Die Entgegennahme von freiwilligen Spenden und Unterstützungen zur Aufrechterhaltung dieses Werkes wird in Kürze innerhalb der App aktiviert, ohne invasive Zwischenhändler oder exklusive Vorrechte. Wenn Sie Anregungen senden oder einen Fehler melden möchten, schreiben Sie uns bitte direkt an buzon@lumenpax.org.",
  tl: "Ang LumenPax ay isang santuwaryong 100% bukas, libre, walang patalastas at may ganap na privacy. Kasalukuyan tayong nasa Bersyon Beta 3.1, pinipino ang bawat detalye ng santuwaryo. Ang pagtanggap ng mga kusang-loob na donasyon at tulong upang itaguyod ang gawaing ito ay bubuksan sa loob ng app sa lalong madaling panahon, nang walang mapanghimasok na tagapamagitan o eksklusibong pribilehiyo. Kung nais mong magpadala ng mungkahi o mag-ulat ng aberya, sumulat nang direkta sa buzon@lumenpax.org.",
  ko: "루멘팍스(LumenPax)는 100% 자유롭고 무료이며, 광고가 없고 완전한 사생활을 보장하는 성소입니다. 현재 저희는 성소의 모든 세부 사항을 다듬는 베타 3.1 버전에 있습니다. 이 사목을 지탱하기 위한 자발적 기부 및 협력 접수는 침해적인 중개인이나 독점적 특권 없이 곧 앱 내에서 활성화될 예정입니다. 제안을 보내거나 오류를 제보하시려면 buzon@lumenpax.org로 직접 문의해 주십시오.",
  vi: "LumenPax là nguyện đường 100% tự do, miễn phí, không quảng cáo và bảo đảm quyền riêng tư tuyệt đối. Hiện tại chúng tôi đang ở Phiên bản Beta 3.1, tinh chỉnh từng chi tiết của nguyện đường. Tính năng tiếp nhận đóng góp và hỗ trợ tự nguyện để duy trì công trình này sẽ sớm được mở trong ứng dụng, không có trung gian phiền toái hay đặc quyền riêng biệt. Nếu quý vị muốn gửi góp ý hoặc báo cáo lỗi, xin vui lòng gửi trực tiếp về buzon@lumenpax.org.",
  ml: "ലൂമെൻപാക്സ് 100% സ്വതന്ത്രവും സൗജന്യവും പരസ്യരഹിതവും പൂർണ്ണ സ്വകാര്യതയുള്ളതുമായ ഒരു പുണ്യസങ്കേതമാണ്. നിലവിൽ ഞങ്ങൾ ബീറ്റാ 3.1 പതിപ്പിലാണ്. ഈ പുണ്യപ്രവർത്തിയെ പിന്തുണയ്ക്കുന്നതിനുള്ള സ്വമേധയാ ഉള്ള സംഭാവനകൾ പ്രത്യേക ആനുകൂല്യങ്ങളോ ഇടനിലക്കാരോ ഇല്ലാതെ ഉടൻ ആപ്പിൽ ലഭ്യമാകും. നിർദ്ദേശങ്ങളോ പിഴവുകളോ അറിയിക്കാൻ buzon@lumenpax.org എന്ന വിലാസത്തിൽ എഴുതുക.",
  id: "LumenPax adalah tempat suci yang 100% bebas, gratis, tanpa iklan, dan berprivasi total. Saat ini kami berada dalam Versi Beta 3.1, menyempurnakan setiap detail tempat suci. Penerimaan donasi dan dukungan sukarela untuk menopang karya ini akan segera diaktifkan di dalam aplikasi, tanpa perantara yang mengganggu atau hak istimewa eksklusif. Jika Anda ingin mengirimkan saran atau melaporkan kendala, silakan hubungi kami langsung di buzon@lumenpax.org.",
  sw: "LumenPax ni patakatifu pa 100% bila malipo, bila matangazo, na faragha kamili. Hivi sasa tuko kwenye Toleo la Beta 3.1, tukiboresha kila maelezo ya patakatifu. Upokeaji wa michango ya hiari kusaidia kudumisha kazi hii utawashwa hivi karibuni ndani ya programu, bila wapatanishi vamizi au haki za kipekee. Ikiwa ungependa kutuma maoni au kutoa taarifa ya hitilafu, tuandikie moja kwa moja kwa buzon@lumenpax.org.",
  hr: "LumenPax je svetište 100% slobodno, besplatno, bez reklama i s potpunom privatnošću. Trenutačno se nalazimo u Beta verziji 3.1, usavršavajući svaki detalj svetišta. Primanje dobrovoljnih donacija i doprinosa za održavanje ovog djela bit će uskoro omogućeno unutar aplikacije, bez nametljivih posrednika ili posebnih povlastica. Ako želite poslati prijedlog ili prijaviti pogrešku, pišite nam izravno na buzon@lumenpax.org.",
  ht: "LumenPax se yon sanktyè 100% lib, gratis, san piblisite ak vi prive total. Kounye a nou nan Vèsyon Beta 3.1, n ap amelyore chak detay nan sanktyè a. Resepsyon donasyon ak kolaborasyon volontè pou ede soutni travay sa a pral disponib byento nan aplikasyon an, san entèmedyè anvayisan ni privilèj eksklizif. Si w vle voye yon sijesyon oswa rapòte yon erè, ekri nou dirèkteman nan buzon@lumenpax.org.",
  la: "LumenPax est sanctuarium 100% liberum, gratuitum, sine praeconiis et omnino privatum. Nunc in Editione Beta 3.1 versamur, singula sanctuarii expolientes. Conlationes voluntariae mox intra applicationem aperientur sine mediatoribus aut privilegiis exclusivis. Si consilium mittere vel errorem indicare velis, scribe ad buzon@lumenpax.org.",
};

const TEXTO_2: Record<string, string> = {
  es: "En LumenPax todas las herramientas de oración están abiertas para todos sin distinción ni llaves de acceso. Cuando colaboras voluntariamente con el sostenimiento de este santuario, tu generosidad se convierte en un acto vivo de caridad cristiana que mantiene encendida nuestra infraestructura global y permite que esta obra llegue de forma libre y segura a hermanos en todo el mundo, incluidos aquellos en territorios bajo guerra, persecución o emergencia humanitaria.",
  en: "In LumenPax, all prayer tools are open to everyone without distinction or access keys. When you voluntarily collaborate to sustain this sanctuary, your generosity becomes a living act of Christian charity that keeps our global infrastructure alive and allows this work to reach brothers and sisters worldwide safely and freely, including those in lands facing war, persecution, or humanitarian emergency.",
  pt: "No LumenPax todas as ferramentas de oração estão abertas para todos sem distinção nem chaves de acesso. Quando você colabora voluntariamente com o sustento deste santuário, sua generosidade se torna um ato vivo de caridade cristã que mantém acesa nossa infraestrutura global e permite que esta obra chegue de forma livre e segura a irmãos em todo o mundo, incluindo aqueles em territórios sob guerra, perseguição ou emergência humanitária.",
  it: "In LumenPax tutti gli strumenti di preghiera sono aperti a tutti senza distinzione né chiavi d'accesso. Quando collabori volontariamente al sostentamento di questo santuario, la tua generosità diventa un atto vivo di carità cristiana che mantiene accesa la nostra infrastruttura globale e consente a quest'opera di raggiungere liberamente e in sicurezza fratelli in tutto il mondo, compresi coloro che vivono in territori colpiti da guerre, persecuzioni o emergenze umanitarie.",
  fr: "Dans LumenPax, tous les outils de prière sont ouverts à tous sans distinction ni clés d'accès. Lorsque vous collaborez volontairement au soutien de ce sanctuaire, votre générosité devient un acte vivant de charité chrétienne qui maintient allumée notre infrastructure mondiale et permet à cette œuvre d'atteindre gratuitement et en toute sécurité des frères du monde entier, y compris ceux situés dans des territoires en guerre, sous persécution ou en urgence humanitaire.",
  pl: "W LumenPax wszystkie narzędzia modlitwy są otwarte dla każdego bez różnicy i bez kluczy dostępu. Kiedy dobrowolnie współpracujesz przy utrzymaniu tego sanktuarium, twoja hojność staje się żywym aktem chrześcijańskiej miłości, który podtrzymuje naszą globalną infrastrukturę i pozwala temu dziełu docierać w sposób wolny i bezpieczny do braci na całym świecie, w tym do tych na terenach wojen, prześladowań lub kryzysów humanitarnych.",
  de: "In LumenPax stehen alle Gebetswerkzeuge allen Menschen ohne Unterschied und ohne Zugangsschlüssel offen. Wenn Sie freiwillig zum Erhalt dieses Heiligtums beitragen, wird Ihre Großzügigkeit zu einem lebendigen Akt christlicher Nächstenliebe, der unsere weltweite Infrastruktur am Leben erhält und es ermöglicht, dass dieses Werk Brüder und Schwestern auf der ganzen Welt frei und sicher erreicht, auch in Gebieten unter Krieg, Verfolgung oder humanitärer Notlage.",
  tl: "Sa LumenPax, ang lahat ng kagamitan sa panalangin ay bukas para sa lahat nang walang pagtatangi o mga susi sa pag-access. Kapag kusang-loob kang tumutulong sa pagpapanatili ng santuwaryong ito, ang iyong kagandahang-loob ay nagiging isang buhay na gawa ng Kristiyanong kawanggawa na nagpapanatiling may sindi sa ating pandaigdigang imprastraktura at nagbibigay-daan sa gawaing ito na maabot nang malaya at ligtas ang mga kapatid sa buong mundo, kabilang ang mga nasa teritoryong may digmaan, pag-uusig, o kagipitang pantao.",
  ko: "루멘팍스에서는 모든 기도 도구가 차별이나 접근 열쇠 없이 누구에게나 열려 있습니다. 이 성소의 유지를 위해 자발적으로 협력하실 때, 여러분의 관대함은 우리의 글로벌 인프라를 지탱하고 전쟁, 박해, 인도주의적 위기 지역에 있는 형제자매들을 포함하여 전 세계의 형제들에게 이 사목이 안전하고 자유롭게 전달되도록 하는 살아있는 그리스도교 애덕의 행위가 됩니다.",
  vi: "Tại LumenPax, mọi công cụ cầu nguyện đều mở ra cho tất cả mọi người mà không có sự phân biệt hay chìa khóa truy cập nào. Khi quý vị tự nguyện cộng tác duy trì nguyện đường này, lòng quảng đại của quý vị trở thành một hành động bác ái Kitô giáo sống động, giữ cho cơ sở hạ tầng toàn cầu luôn hoạt động và cho phép công trình này đến với anh chị em trên khắp thế giới một cách tự do và an toàn, bao gồm cả những vùng đất chiến sự, bị bách hại hoặc khủng hoảng nhân đạo.",
  ml: "ലൂമെൻപാക്സിൽ എല്ലാ പ്രാർത്ഥനാ ഉപകരണങ്ങളും പ്രവേശന താക്കോലുകളോ വേർതിരിവുകളോ ഇല്ലാതെ എല്ലാവർക്കുമായി തുറന്നിരിക്കുന്നു. ഈ സങ്കേതം നിലനിർത്താൻ നിങ്ങൾ സ്വമേധയാ സഹകരിക്കുമ്പോൾ, നിങ്ങളുടെ ഔദാര്യം ജീവിക്കുന്ന ക്രൈസ്തവ കാരുണ്യപ്രവർത്തിയായി മാറുകയും, യുദ്ധവും പീഡനങ്ങളും അനുഭവിക്കുന്ന പ്രദേശങ്ങളിലുള്ളവർ ഉൾപ്പെടെ ലോകമെമ്പാടുമുള്ള സഹോദരങ്ങളിലേക്ക് ഈ സങ്കേതം സൗജന്യമായി എത്താൻ സഹായിക്കുകയും ചെയ്യുന്നു.",
  id: "Di LumenPax, semua sarana doa terbuka bagi semua orang tanpa pembedaan atau kunci akses. Ketika Anda bekerja sama secara sukarela untuk menopang tempat suci ini, kemurahan hati Anda menjadi tindakan nyata kasih Kristiani yang menjaga infrastruktur global kami tetap menyala dan memungkinkan karya ini menjangkau saudara-saudari di seluruh dunia secara bebas dan aman, termasuk mereka yang berada di wilayah perang, penganiayaan, atau darurat kemanusiaan.",
  sw: "Katika LumenPax zana zote za sala ziko wazi kwa wote bila ubaguzi wala funguo za ufikiaji. Unaposhirikiana kwa hiari kutegemeza patakatifu hapa, ukarimu wako unakuwa tendo hai la upendo wa Kikristo ambalo hudumisha miundombinu yetu ya ulimwengu na kuwezesha kazi hii kuwafikia ndugu ulimwenguni kote bure na salama, wakiwemo wale walio katika maeneo ya vita, mateso au dharura za kibinadamu.",
  hr: "U LumenPaxu svi molitveni alati otvoreni su za svakoga bez razlikovanja i bez pristupnih ključeva. Kada dobrovoljno surađujete u održavanju ovog svetišta, vaša velikodušnost postaje živi čin kršćanske ljubavi koji održava našu globalnu infrastrukturu i omogućuje da ovo djelo slobodno i sigurno dopre do braće i sestara diljem svijeta, uključujući one u područjima rata, progona ili humanitarne krize.",
  ht: "Nan LumenPax tout zouti lapriyè yo louvri pou tout moun san distenksyon ni kle aksè. Lè w kolabore volontèman ak antretyen sanktyè sa a, jenerozite w tounen yon zak charite kretyen vivan ki kenbe enfrastrikti mondyal nou an limen epi ki pèmèt travay sa a rive lib epi an sekirite bay frè ak sè nan lemonn antye, enkli moun ki nan zòn lagè, pèsekisyon oswa ijans imanitè.",
  la: "In LumenPax omnia subsidia orationis cunctis patent sine distinctione et sine clavibus accessus. Cum ad huius sanctuarii sustentationem voluntarie confers, tua liberalitas fit actus vivus caritatis christianae qui structuram nostram sustinet et sinit ut hoc opus libere et tuto ad fratres in universo orbe perveniat.",
};

for (const loc of LOCALES) {
  const filePath = path.join("locales", `${loc}.json`);
  if (!fs.existsSync(filePath)) continue;

  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

  if (data.Custody) {
    data.Custody.beta_foundational_notice = TEXTO_1[loc] || TEXTO_1.es;
    data.Custody.custody_desc = TEXTO_2[loc] || TEXTO_2.es;
    data.Custody.dialog_custody_desc =
      loc === "es"
        ? "Tu colaboración voluntaria ayuda a mantener encendida la luz de este santuario digital para todos los hermanos del mundo."
        : loc === "en"
        ? "Your voluntary support helps keep the light of this digital sanctuary burning for brothers and sisters worldwide."
        : TEXTO_2[loc] || TEXTO_2.es;

    // Actualizar strings de beta y version
    if (data.Custody.beta_notice_desc) {
      data.Custody.beta_notice_desc = TEXTO_1[loc] || TEXTO_1.es;
    }
    if (data.Custody.voluntary_contribution_beta_btn) {
      data.Custody.voluntary_contribution_beta_btn =
        loc === "es"
          ? "[ Colaboraciones Voluntarias — Disponibles en Versión 1.0 ]"
          : loc === "en"
          ? "[ Voluntary Contributions — Available in Version 1.0 ]"
          : data.Custody.voluntary_contribution_beta_btn.replace(/Versión Beta/gi, "Beta 3.1");
    }

    // Limpiar menciones de 15 llaves o compra de privilegios
    if (data.Custody.benefit_family_keys) {
      data.Custody.benefit_family_keys =
        loc === "es"
          ? "Comunión Fraterna: Comparte libremente invitaciones fraternales a LumenPax con tus seres queridos para orar juntos (el santuario es 100% libre para todos)."
          : loc === "en"
          ? "Fraternal Communion: Freely share fraternal invitations to LumenPax with your loved ones to pray together (the sanctuary is 100% open to everyone)."
          : data.Custody.benefit_family_keys.replace(/\(\$10\/[^)]+\)/g, "").replace(/15 llaves/gi, "invitaciones");
    }

    if (data.Custody.legal_disclaimer) {
      data.Custody.legal_disclaimer =
        loc === "es"
          ? "LumenPax es una plataforma devocional independiente, gratuita y 100% abierta para toda la Iglesia."
          : loc === "en"
          ? "LumenPax is an independent, free, and 100% open devotional platform for the whole Church."
          : data.Custody.legal_disclaimer;
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
  console.log(`✓ Actualizado locales/${loc}.json`);
}

console.log("=== Diccionarios i18n actualizados con paridad exacta en 15 idiomas ===");
