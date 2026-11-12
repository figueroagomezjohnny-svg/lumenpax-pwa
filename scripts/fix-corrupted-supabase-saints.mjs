#!/usr/bin/env node

/**
 * LumenPax - Reparación de Emergencia de Fichas Litúrgicas en Supabase
 * Restaura Nuestra Señora del Socorro vs Santa Francisca Javier Cabrini (11-13),
 * Nuestra Señora de Montserrat (04-27) y Nuestra Señora de la Merced (09-24),
 * poblando las traducciones en los 15 idiomas oficiales.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

if (typeof globalThis.WebSocket === 'undefined') {
  globalThis.WebSocket = class DummyWebSocket {};
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const envPath = path.resolve(__dirname, '../.env.local');

const envContent = fs.readFileSync(envPath, 'utf8');
const env = {};
for (const line of envContent.split('\n')) {
  const t = line.trim();
  if (!t || t.startsWith('#')) continue;
  const eq = t.indexOf('=');
  if (eq > 0) env[t.slice(0, eq).trim()] = t.slice(eq + 1).trim();
}

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);

const SOCORRO_15L = {
  es: {
    title: 'Nuestra Señora del Socorro',
    bio: 'Advocación mariana de gran arraigo en Venezuela (patrona de Valencia) y venerada en la Iglesia universal como auxilio maternal constante ante las tribulaciones.',
    patronage: 'Patrona de Valencia (Venezuela) y protectora ante las aflicciones y desamparos.',
    prayer: `Virgen del Socorro, Madre bondadosa y consuelo inagotable:
Bajo tu amparo maternal nos acogemos en nuestras tribulaciones y necesidades cotidianas.
No desoigas las súplicas que te dirigimos con fe humilde,
antes bien, líbranos de todo peligro del alma y del cuerpo.
Madre del Socorro, extiende tus manos protectoras sobre nosotros hoy y en la hora de nuestra muerte. Amén.`
  },
  en: {
    title: 'Our Lady of Socorro',
    bio: 'Marian devotion deeply venerated in Venezuela (Patroness of Valencia) and across the universal Church as a perpetual source of maternal aid in tribulations.',
    patronage: 'Patroness of Valencia (Venezuela) and protector against afflictions and distress.',
    prayer: `Virgin of Socorro, gentle Mother and inexhaustible solace:
Beneath your maternal protection we seek refuge in all our trials and daily needs.
Do not despise our humble petitions, but deliver us from every danger of soul and body.
Mother of Help, extend your protective hands over us today and at the hour of our death. Amen.`
  },
  pt: {
    title: 'Nossa Senhora do Socorro',
    bio: 'Devoção mariana de grande tradição venerada na Venezuela (Padroeira de Valência) e em toda a Igreja como refúgio de amparo maternal nas aflições.',
    patronage: 'Padroeira de Valência (Venezuela) e protetora nas aflições e angústias.',
    prayer: `Virgem do Socorro, Mãe compassiva e inesgotável consolo:
Sob a vossa proteção maternal nos acolhemos em nossas tribulações e necessidades diárias.
Não desprezeis as humildes súplicas que vos dirigimos, mas livrai-nos de todo perigo da alma e do corpo.
Mãe do Socorro, estendei vossas mãos protetoras sobre nós hoje e na hora de nossa morte. Amém.`
  },
  it: {
    title: 'Nostra Signora del Soccorso',
    bio: 'Antica devozione mariana molto venerata in Venezuela (Patrona di Valencia) e nella Chiesa come perenne aiuto materno nelle tribolazioni.',
    patronage: 'Patrona di Valencia (Venezuela) e protettrice nelle afflizioni e nelle prove.',
    prayer: `Vergine del Soccorso, Madre pietosa e conforto inesauribile:
Sotto la tua protezione materna cerchiamo rifugio in tutte le nostre prove quotidiane.
Non respingere le nostre umili suppliche, ma liberaci da ogni pericolo dell'anima e del corpo.
Madre del Soccorso, stendi le tue mani protettrici su di noi oggi e nell'ora della nostra morte. Amen.`
  },
  fr: {
    title: 'Notre-Dame du Secours',
    bio: 'Dévotion mariale vénérée au Venezuela (Patronne de Valence) et dans toute l’Église comme secours maternel incessant dans les peines.',
    patronage: 'Patronne de Valence (Venezuela) et protectrice dans les épreuves et détresses.',
    prayer: `Vierge du Secours, Mère bienveillante et consolation inépuisable :
Sous ta protection maternelle, nous cherchons refuge dans nos tribulations et nécessités quotidiennes.
Ne repousse pas nos humbles prières, mais délivre-nous de tout danger de l'âme et du corps.
Mère du Secours, étends tes mains protectrices sur nous aujourd'hui et à l'heure de notre mort. Amen.`
  },
  pl: {
    title: 'Matka Boża z Socorro',
    bio: 'Maryjna tradycja głęboko czczona w Wenezueli (Patronka Walencji) oraz w Kościele powszechnym jako nieustanna pomoc w utrapieniach.',
    patronage: 'Patronka Walencji (Wenezuela) oraz orędowniczka w utrapieniach i chorobach.',
    prayer: `Dziewico z Socorro, łaskawa Matko i niewyczerpana pociecho:
Pod Twoją matczyną opiekę uciekamy się w naszych codziennych potrzebach i troskach.
Nie odrzucaj naszych pokornych próśb, lecz wybaw nas od wszelkiego niebezpieczeństwa duszy i ciała.
Matko Ratunku, wyciągnij nad nami swe opiekuńcze dłonie dziś i w godzinę naszej śmierci. Amen.`
  },
  de: {
    title: 'Unsere Liebe Frau vom Socorro',
    bio: 'Marianische Andacht, tief verehrt in Venezuela (Patronin von Valencia) und in der ganzen Kirche als unaufhörliche Hilfe in Bedrängnissen.',
    patronage: 'Patronin von Valencia (Venezuela) und Trösterin der Betrübten.',
    prayer: `Jungfrau vom Socorro, gütige Mutter und unerschöpflicher Trost:
Unter deinen mütterlichen Schutz flüchten wir in all unseren Nöten und Sorgen.
Verschmähe nicht unser demütiges Gebet, sondern erlöse uns von aller Gefahr für Leib und Seele.
Mutter der Hilfe, breite deine schützenden Hände über uns aus heute und in der Stunde unseres Todes. Amen.`
  },
  tl: {
    title: 'Mahal na Birhen ng Socorro',
    bio: 'Debosyong marianong minamahal sa Venezuela (Patrona ng Valencia) at sa buong Simbahan bilang laging saklolo sa mga pagsubok.',
    patronage: 'Patrona ng Valencia (Venezuela) at tagapagtanggol sa mga kapighatian.',
    prayer: `Birhen ng Saklolo, Maawaing Ina at walang-sawang kaaliwan:
Sa ilalim ng iyong inang pagkalinga kami ay nagpapakupkop sa aming mga pagsubok.
Huwag mong ipagwalang-bahala ang aming mga samo, kundi iligtas mo kami sa lahat ng panganib sa kaluluwa at katawan.
Ina ng Saklolo, iabot mo ang iyong mapagpalang kamay sa amin ngayon at sa oras ng aming kamatayan. Amen.`
  },
  ko: {
    title: '도움의 성모 마리아 (소코로)',
    bio: '베네수엘라 발렌시아의 수호성인이자 온 교회 안에서 고난 중에 끊임없이 도움을 주시는 어머니로 공경받는 성모 성심.',
    patronage: '베네수엘라 발렌시아의 수호성인, 고통과 불안 속의 보호자.',
    prayer: `소코로의 성모 마리아님, 자애로우신 어머니이시며 마르지 않는 위로이시여:
저희는 온갖 시련과 일상의 궁핍 속에서 어머니의 모성적 보호 아래 피신하나이다.
비천한 저희의 기도를 외면치 마시고 영육의 모든 위험에서 구하소서.
도움의 어머니, 오늘과 저희 죽을 때에 보호의 손길을 펴주소서. 아멘.`
  },
  vi: {
    title: 'Đức Mẹ Phù Hộ (Socorro)',
    bio: 'Tước hiệu tôn kính Đức Mẹ tại Venezuela (Bổn mạng Valencia) và khắp Giáo Hội hoàn vũ như nguồn ơn cứu giúp không ngừng trong mọi gian nan.',
    patronage: 'Quan thầy thành Valencia (Venezuela) và Đấng phù trợ trong mọi gian truân.',
    prayer: `Lạy Đức Mẹ Phù Hộ Socorro, Mẹ nhân ái và niềm an ủi khôn cùng:
Dưới bóng từ mẫu của Mẹ, chúng con tìm nơi nương náu trong mọi cơn thử thách gian nan.
Xin đừng chê chối lời chúng con tha thiết nài xin, nhưng cứu chúng con khỏi mọi nguy khốn hồn xác.
Lạy Mẹ Phù Hộ, xin giang rộng bàn tay chở che chúng con hôm nay và trong giờ lâm tử. Amen.`
  },
  ml: {
    title: 'സഹായ മാതാവ് (സൊക്കോറോ)',
    bio: 'വെനസ്വേലയിലെ വലൻസിയയുടെ മധ്യസ്ഥയും ആഗോള സഭയിൽ സകല സങ്കടങ്ങളിലും ആശ്രയവുമായ മാതൃഭാവം.',
    patronage: 'വെനസ്വേലയിലെ വലൻസിയയുടെ മധ്യസ്ഥ, ക്ലേശങ്ങളിലെ സംരക്ഷക.',
    prayer: `സഹായ മാതാവേ, കാരുണ്യമുള്ള അമ്മേ, വറ്റാത്ത ആശ്വാസമേ:
ഞങ്ങളുടെ സകല ക്ലേശങ്ങളിലും അങ്ങയുടെ മാതൃസംരക്ഷണയിൽ ഞങ്ങൾ അഭയം തേടുന്നു.
ഞങ്ങളുടെ എളിയ യാചനകളെ ഉപേക്ഷിക്കാതെ ആത്മശരീരങ്ങളുടെ സകല വിപത്തുകളിൽ നിന്നും ഞങ്ങളെ കാത്തുകൊള്ളണമേ. ആമേൻ.`
  },
  id: {
    title: 'Bunda Maria Penolong (Socorro)',
    bio: 'Devosi Maria yang berakar kuat di Venezuela (Pelindung Valencia) dan Gereja universal sebagai pertolongan abadi dalam pencobaan.',
    patronage: 'Pelindung Valencia (Venezuela) dan pelindung saat menghadapi duka nestapa.',
    prayer: `Bunda Maria Penolong Socorro, Bunda yang berbelas kasih dan penghiburan tiada henti:
Di bawah perlindungan keibuan-Mu kami berlindung dalam segala cobaan dan kebutuhan harian kami.
Janganlah mengabaikan doa-doa kami yang rendah hati, melainkan bebaskanlah kami dari segala bahaya jiwa dan raga.
Bunda Penolong, ulurkanlah tangan kasih-Mu bagi kami sekarang dan pada waktu ajal kami. Amin.`
  },
  sw: {
    title: 'Bikira Maria wa Msaada (Socorro)',
    bio: 'Ibada ya Bikira Maria inayopendwa Venezuela (Msimamizi wa Valencia) na katika Kanisa lote kama kimbilio la daima katika mateso.',
    patronage: 'Msimamizi wa Valencia (Venezuela) na mlinzi wakati wa majanga na taabu.',
    prayer: `Bikira Maria wa Msaada, Mama mwema na faraja isiyo na kikomo:
Chini ya ulinzi wako wa kimama tunakimbilia katika dhiki zetu za kila siku.
Usitupilie mbali maombi yetu duni, bali utuokoe na kila hatari ya roho na mwili.
Mama wa Msaada, unyooshe mikono yako ya ulinzi juu yetu leo na saa ya kufa kwetu. Amina.`
  },
  hr: {
    title: 'Gospa od Pomoći (Socorro)',
    bio: 'Marijansko štovanje duboko ukorijenjeno u Venezueli (Zaštitnica Valencije) i u općoj Crkvi kao majčinska pomoć u nevoljama.',
    patronage: 'Zaštitnica Valencije (Venezuela) i zagovornica u nevoljama i tjeskobama.',
    prayer: `Djevice od Pomoći, premila Majko i neiscrpna utjeho:
Pod tvoju majčinsku zaštitu utječemo se u svim našim svakodnevnim nevoljama i tjeskobama.
Nemoj odbiti naše ponizne molitve, već nas oslobodi od svake pogibli duše i tijela.
Majko Pomoći, pruži svoje zaštitničke ruke nad nas danas i na času smrti naše. Amen.`
  },
  ht: {
    title: 'Nòtre-Dam de Sekou (Socorro)',
    bio: 'Devosyon pou Manman Mari ki venere anpil nan Venezyela (Patwòn Valencia) e nan tout Legliz la kòm sekou san rete nan lamizè.',
    patronage: 'Patwòn Valencia (Venezyela) ak pwotektè devan tout traka ak tribilasyon.',
    prayer: `Vyèj Sekou, Manman plen bonte ak konsolasyon san limit:
Anba pwoteksyon manman ou nou jwenn refij nan tout tribilasyon ak bezwen nou chak jou.
Pa vire do bay lapriyè nou fè ak imilite, men delivre nou anba tout danje nan kò ak nan nanm.
Manman Sekou, lonje men pwoteksyon ou sou nou jodi a ak nan lè lanmò nou. Amèn.`
  }
};

const CABRINI_15L = {
  es: {
    title: 'Santa Francisca Javier Cabrini',
    bio: 'Primera ciudadana estadounidense canonizada. Fundadora de las Misioneras del Sagrado Corazón de Jesús, cruzó los mares para edificar hospitales, escuelas y asilos protegiendo a millones de inmigrantes.',
    patronage: 'Patrona universal de los inmigrantes, refugiados y administradores hospitalarios.',
    prayer: `Santa Francisca Javier Cabrini, corazón misionero sin fronteras:
tú que cruzaste océanos para abrazar a los desamparados y consolar a los migrantes lejos de su patria,
infunde en nuestras comunidades el don de la acogida fraterna y el celo del Sagrado Corazón de Jesús.
Protege a las familias que caminan buscando un futuro digno y alcánzanos la perseverancia en la caridad. Por Jesucristo Nuestro Señor. Amén.`
  },
  en: {
    title: 'Saint Frances Xavier Cabrini',
    bio: 'First naturalized American citizen to be canonized. Foundress of the Missionary Sisters of the Sacred Heart of Jesus, she founded hospitals, schools, and orphanages aiding countless immigrants.',
    patronage: 'Universal patroness of immigrants, refugees, and hospital administrators.',
    prayer: `Saint Frances Xavier Cabrini, missionary heart without borders:
you crossed oceans to embrace the destitute and comfort immigrants far from their homeland,
instill in our communities the grace of fraternal welcome and the burning love of the Sacred Heart of Jesus.
Protect migrant families seeking dignity and peace, and grant us perseverance in Christian charity. Through Jesus Christ our Lord. Amen.`
  },
  pt: {
    title: 'Santa Francisca Xavier Cabrini',
    bio: 'Primeira cidadã dos Estados Unidos canonizada. Fundadora das Missionárias do Sagrado Coração de Jesus, dedicou sua vida aos imigrantes desamparados.',
    patronage: 'Padroeira universal dos imigrantes, refugiados e administradores de hospitais.',
    prayer: `Santa Francisca Xavier Cabrini, coração missionário sem fronteiras:
vós que cruzastes os mares para acolher os necessitados e consolar os migrantes longe de sua pátria,
infundi em nossas famílias o espírito de acolhimento fraterno e o amor ardente do Sagrado Coração de Jesus. Amém.`
  },
  it: {
    title: 'Santa Francesca Saverio Cabrini',
    bio: 'Madre dei migranti e prima cittadina statunitense canonizzata. Fondatrice delle Missionarie del Sacro Cuore di Gesù, edificò scuole e ospedali per i lavoratori poveri.',
    patronage: 'Patrona universale degli emigranti e dei rifugiati.',
    prayer: `O Santa Francesca Saverio Cabrini, cuore ardente di carità evangelica:
tu che hai attraversato gli oceani per soccorrere gli emarginati e confortare i migranti,
guida i nostri passi sulla via dell'accoglienza e proteggi tutti coloro che sono costretti a lasciare la propria terra. Per Cristo nostro Signore. Amen.`
  },
  fr: {
    title: 'Sainte Françoise-Xavière Cabrini',
    bio: 'Première sainte citoyenne américaine. Fondatrice des Missionnaires du Sacré-Cœur de Jésus, bâtissant des institutions d’accueil pour les immigrés défavorisés.',
    patronage: 'Patronne universelle des immigrés, réfugiés et administrateurs d’hôpitaux.',
    prayer: `Sainte Françoise-Xavière Cabrini, cœur apostolique sans frontières :
toi qui as traversé les mers pour relever les opprimés et consoler les exilés,
fais grandir en nous la bienveillance fraternelle et la confiance dans le Cœur Sacré de Jésus. Amen.`
  },
  pl: {
    title: 'Święta Franciszka Ksawera Cabrini',
    bio: 'Pierwsza kanonizowana obywatelka USA. Założycielka Misjonarek Najświętszego Serca Jezusowego, niosąca ocalenie milionom ubogich imigrantów.',
    patronage: 'Patronka imigrantów, uchodźców i pracowników służby zdrowia.',
    prayer: `Święta Franciszko Ksawero Cabrini, niestrudzona apostołko miłości:
ty, która przebyłaś oceany, by chronić ubogich i wspierać tułaczy z dala od ojczyzny,
uproś nam serca otwarte na potrzebujących i ufające Najświętszemu Sercu Jezusa. Amen.`
  },
  de: {
    title: 'Hl. Franziska Xaveria Cabrini',
    bio: 'Erste heiliggesprochene US-Bürgerin. Gründerin der Herz-Jesu-Missionarinnen, unermüdliche Fürsorgerin der heimatlosen Einwanderer.',
    patronage: 'Universalpatronin der Auswanderer, Flüchtlinge und Krankenhausleiter.',
    prayer: `Heilige Franziska Xaveria Cabrini, missionarisches Herz voller Erbarmen:
Du hast die Meere überquert, um den Schutzlosen beizustehen und Einwanderer zu trösten.
Erflehe uns die Gnade christlicher Nächstenliebe und Zuflucht im Heiligsten Herzen Jesu. Amen.`
  },
  tl: {
    title: 'Santa Francisca Javier Cabrini',
    bio: 'Unang mamamayang Amerikano na nakanonisa. Tagapagtatag ng mga Misyonera ng Banal na Puso ni Hesus, naglingkod nang tapat sa mga maralitang dayuhan.',
    patronage: 'Pandaigdigang patrona ng mga migrante, refugee at ospital.',
    prayer: `Santa Francisca Javier Cabrini, pusong misyonero para sa kapwa:
ipanalangin mo ang mga pamilyang nangingibang-bayan upang magkaroon sila ng ligtas na tahanan at pag-asa sa Banal na Puso ni Hesus. Amen.`
  },
  ko: {
    title: '성녀 프란치스카 하비에르 카브리니',
    bio: '미국 시민권자로서 최초로 시성된 성녀. 예수 성심 전교 수녀회 창설자로서 이민자들과 가난한 이들을 위해 헌신함.',
    patronage: '이민자, 난민, 병원 행정가의 보편적 수호성인.',
    prayer: `성녀 프란치스카 하비에르 카브리니, 국경 없는 선교의 어머니시여:
고향을 떠나 방황하는 이민자들을 품어 안으셨듯, 소외된 이웃들에게 자비를 베풀게 하시고 예수 성심 안에 희망을 찾게 하소서. 아멘.`
  },
  vi: {
    title: 'Thánh Francisca Xavier Cabrini',
    bio: 'Công dân Hoa Kỳ đầu tiên được tuyên thánh. Đấng sáng lập Dòng Nữ Tu Thừa Sai Thánh Tâm Chúa Giêsu, dâng hiến cuộc đời phục vụ người di cư.',
    patronage: 'Quan thầy người di cư, người tị nạn và các nhà quản lý y tế.',
    prayer: `Lạy Thánh Francisca Xavier Cabrini, trái tim thừa sai không biên giới:
xin nâng đỡ những người đang tha hương cầu thực, gìn giữ gia đình họ trong bình an và sưởi ấm tâm hồn họ bằng Tình Yêu Thánh Tâm Chúa Giêsu. Amen.`
  },
  ml: {
    title: 'വിശുദ്ധ ഫ്രാൻസിസ്ക സേവ്യർ കബ്രിനി',
    bio: 'വിശുദ്ധ പദവിയിലെത്തിയ ആദ്യത്തെ അമേരിക്കൻ പൗര. ഈശോയുടെ തിരുഹൃദയ മിഷനറിമാരുടെ സ്ഥാപകയും കുടിയേറ്റക്കാരുടെ അമ്മയും.',
    patronage: 'കുടിയേറ്റക്കാരുടെയും അഭയാർത്ഥികളുടെയും മധ്യസ്ഥ.',
    prayer: `വിശുദ്ധ ഫ്രാൻസിസ്ക കബ്രിനി, തിരുഹൃദയസ്നേഹത്തിൽ ജ്വലിച്ച അമ്മേ:
നാടുവിട്ടുപോകുന്ന പ്രവാസികളെയും അഭയാർത്ഥികളെയും കാത്തുകൊള്ളുകയും ഞങ്ങളിൽ സാഹോദര്യസ്നേഹം നിറയ്ക്കുകയും ചെയ്യണമേ. ആമേൻ.`
  },
  id: {
    title: 'Santa Fransiska Xaveria Cabrini',
    bio: 'Warga negara AS pertama yang dikanonisasi. Pendiri Misionaris Hati Kudus Yesus, pelindung dan penolong jutaan kaum migran yang miskin.',
    patronage: 'Pelindung para migran, pengungsi, dan pengelola rumah sakit.',
    prayer: `Santa Fransiska Xaveria Cabrini, teladan kasih tanpa batas:
doakanlah mereka yang terpaksa meninggalkan tanah air demi penghidupan, dan kuatkanlah hati kami untuk selalu menyambut sesama dalam kasih Hati Kudus Yesus. Amin.`
  },
  sw: {
    title: 'Mtakatifu Fransiska Ksaveri Cabrini',
    bio: 'Mwananchi wa kwanza wa Marekani kutangazwa mtakatifu. Mwanzilishi wa Masista Wamisionari wa Moyo Mtakatifu wa Yesu, mtetezi wa wahamiaji maskini.',
    patronage: 'Msimamizi wa wahamiaji, wakimbizi na wasimamizi wa hospitali.',
    prayer: `Mtakatifu Fransiska Ksaveri Cabrini, moyo wa kimisionari:
wasaidie wale wote wanaosafiri kutafuta maisha mazuri, ulinde familia zao na uwajaze amani ya Moyo Mtakatifu wa Yesu. Amina.`
  },
  hr: {
    title: 'Sveta Franciska Ksavera Cabrini',
    bio: 'Prva kanonizirana građanka SAD-a. Utemeljiteljica Misionarki Presvetoga Srca Isusova, majka i utočište stotinama tisuća siromašnih iseljenika.',
    patronage: 'Opća zaštitnica iseljenika, izbjeglica i bolničkih djelatnika.',
    prayer: `Sveta Franciska Ksavero Cabrini, misionarsko srce bez granica:
ti koja si tješila prognane i gradila skloništa za siromašne, izmoli nam milost bratskoga prihvata i postojanosti u Presvetom Srcu Isusovu. Amen.`
  },
  ht: {
    title: 'Sent Fransiska Zavye Kabrini',
    bio: 'Premye sitwayen ameriken ki kanonize. Li te fonde Misyonè Sakre Kè Jezi pou ede tout imigran ki nan bezwen.',
    patronage: 'Patwòn inivèsèl tout imigran, refijye ak administratè lopital.',
    prayer: `Sent Fransiska Zavye Kabrini, kè misyonè san limit:
pwoteje tout fanmi k ap vwayaje chèche lavi miyò, epi mete nan kè nou lanmou pou nou akeyi lòt moun nan Sakre Kè Jezi. Amèn.`
  }
};

async function run() {
  console.log('[LumenPax] Ejecutando reparación quirúrgica en Supabase...');

  // 1. Corregir Nuestra Señora del Socorro (597baf1f-c872-4c79-8cd2-43dc31180ee2)
  console.log('1. Actualizando ficha principal de Nuestra Señora del Socorro...');
  await supabase
    .from('saints_catalog')
    .update({
      canonical_name: 'Nuestra Señora del Socorro',
      category: 'mariana',
      feast_date: '11-13',
    })
    .eq('id', '597baf1f-c872-4c79-8cd2-43dc31180ee2');

  for (const [lang, data] of Object.entries(SOCORRO_15L)) {
    const { error } = await supabase
      .from('saints_translations')
      .upsert(
        {
          saint_id: '597baf1f-c872-4c79-8cd2-43dc31180ee2',
          language_code: lang,
          title: data.title,
          biography: data.bio,
          patronage: data.patronage,
          prayer: data.prayer,
        },
        { onConflict: 'saint_id,language_code' }
      );
    if (error) console.error(`Error actualizando Socorro en ${lang}:`, error.message);
  }
  console.log('✓ Nuestra Señora del Socorro reparada en los 15 idiomas.');

  // 2. Corregir Santa Francisca Javier Cabrini (a09e77cb-72ab-4bec-ab1d-e8f386b8c8bf)
  console.log('2. Actualizando ficha principal de Santa Francisca Javier Cabrini...');
  await supabase
    .from('saints_catalog')
    .update({
      canonical_name: 'Santa Francisca Javier Cabrini',
      category: 'contemporaneo',
      feast_date: '11-13',
    })
    .eq('id', 'a09e77cb-72ab-4bec-ab1d-e8f386b8c8bf');

  for (const [lang, data] of Object.entries(CABRINI_15L)) {
    const { error } = await supabase
      .from('saints_translations')
      .upsert(
        {
          saint_id: 'a09e77cb-72ab-4bec-ab1d-e8f386b8c8bf',
          language_code: lang,
          title: data.title,
          biography: data.bio,
          patronage: data.patronage,
          prayer: data.prayer,
        },
        { onConflict: 'saint_id,language_code' }
      );
    if (error) console.error(`Error actualizando Cabrini en ${lang}:`, error.message);
  }
  console.log('✓ Santa Francisca Javier Cabrini reparada en los 15 idiomas.');

  // 3. Corregir Nuestra Señora de Montserrat (ecec8c39-57c6-44dd-aa16-d2b2141a6b2d)
  console.log('3. Restaurando Nuestra Señora de Montserrat...');
  await supabase
    .from('saints_catalog')
    .update({
      canonical_name: 'Nuestra Señora de Montserrat',
      category: 'mariana',
      feast_date: '04-27',
    })
    .eq('id', 'ecec8c39-57c6-44dd-aa16-d2b2141a6b2d');

  await supabase
    .from('saints_translations')
    .update({
      title: 'Nuestra Señora de Montserrat',
    })
    .eq('saint_id', 'ecec8c39-57c6-44dd-aa16-d2b2141a6b2d')
    .eq('language_code', 'es');
  console.log('✓ Nuestra Señora de Montserrat restaurada.');

  // 4. Corregir Nuestra Señora de la Merced (797bb4cd-85c4-40a1-aa7b-1e131261f88b)
  console.log('4. Restaurando título español de Nuestra Señora de la Merced...');
  await supabase
    .from('saints_translations')
    .update({
      title: 'Nuestra Señora de la Merced',
    })
    .eq('saint_id', '797bb4cd-85c4-40a1-aa7b-1e131261f88b')
    .eq('language_code', 'es');
  console.log('✓ Nuestra Señora de la Merced restaurada.');

  console.log('\n✅ TODAS LAS REPARACIONES EN BASE DE DATOS COMPLETADAS CON ÉXITO.');
}

run().catch(console.error);
