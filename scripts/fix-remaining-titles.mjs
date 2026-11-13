#!/usr/bin/env node
import { sb, fetchAll } from './_db.mjs';

const FIXES_15 = {
  '3ccd0737': {
    en: 'Lord of Miracles (Christ of Pachacamilla)', pt: 'Senhor dos Milagres (Cristo de Pachacamilla)',
    it: 'Signore dei Miracoli (Cristo di Pachacamilla)', fr: 'Seigneur des Miracles (Christ de Pachacamilla)',
    pl: 'Pan Cudów (Chrystus z Pachacamilla)', de: 'Herr der Wunder (Christus von Pachacamilla)',
    tl: 'Panginoon ng mga Himala (Kristo ng Pachacamilla)', ko: '주님 기적의 그리스도 (파차카미야)',
    vi: 'Chúa Làm Phép Lạ (Đức Kitô thành Pachacamilla)', ml: 'കർത്താവായ അത്ഭുതനാഥൻ (പച്ചക്കമില്ല)',
    id: 'Tuhan Penuh Mukjizat (Kristus dari Pachacamilla)', sw: 'Bwana wa Miujiza (Kristo wa Pachacamilla)',
    hr: 'Gospodin od Čudesa (Krist iz Pachacamille)', ht: 'Seyè Mirak yo (Kris nan Pachacamilla)',
  },
  'ef2850d9': {
    it: 'Cattedra di San Pietro, Apostolo', pl: 'Katedra Świętego Piotra, Apostoła',
    tl: 'Luklukan ni San Pedro, Apostol', ko: '성 베드로 사도좌',
    vi: 'Tông Tòa Thánh Phêrô, Tông Đồ', ml: 'വിശുദ്ധ പത്രോസ് അപ്പസ്തോലന്റെ സിംഹാസനം',
    id: 'Takhta Santo Petrus, Rasul', sw: 'Kiti cha Mtakatifu Petro, Mtume',
    hr: 'Katedra Svetog Petra, Apostola', ht: 'Chèz Sen Pyè, Apot',
  },
  '1b7b191f': {
    it: 'Conversione di San Paolo, Apostolo', ko: '성 바오로 사도의 회심',
    vi: 'Thánh Phaolô Tông Đồ Trở Lại', ml: 'വിശുദ്ധ പൗലോസ് അപ്പസ്തോലന്റെ മാനസാന്തരം',
    id: 'Pertobatan Santo Paulus, Rasul', sw: 'Kuongoka kwa Mtakatifu Paulo, Mtume',
    hr: 'Obraćenje Svetog Pavla, Apostola', ht: 'Konvèsyon Sen Pòl, Apot',
  },
  'c0fdcfef': {
    en: 'The Most Holy Name of Mary', pt: 'Santíssimo Nome de Maria',
    it: 'Santissimo Nome di Maria', fr: 'Très Saint Nom de Marie',
    pl: 'Najświętsze Imię Maryi', de: 'Unsere Liebe Frau Mariä Namen',
    tl: 'Kalinis-linisang Pangalan ni Maria', ko: '성모 마리아의 지극히 거룩하신 이름',
    vi: 'Đức Mẹ Danh Thánh Maria', ml: 'പരിശുദ്ധ മറിയത്തിന്റെ തിരുനാമം',
    id: 'Bunda Maria Nama Tersuci', sw: 'Bikira Maria Jina Takatifu Zaidi',
    hr: 'Gospa od Presvetog Imena Marijina', ht: 'Nòtre-Dam Non Trè Sen Mari',
  },
  '42b97ffa': {
    it: 'Commemorazione di tutti i fedeli defunti', ko: '모든 죽은 이들을 기억하는 위령의 날',
    vi: 'Cầu Hồn Các Tín Hữu Đã Qua Đời', ml: 'സകല മരിച്ച വിശ്വാസികളുടെയും തിരുനാൾ',
    id: 'Arwah Semua Orang Beriman', sw: 'Marehemu Wote Waaminifu',
    hr: 'Dušni dan (Spomen svih vjernih mrtvih)', ht: 'Tout Fidèl Defen yo',
  },
  'fe340d27': {
    en: 'Annunciation of the Lord', pt: 'Anunciação do Senhor',
    it: 'Annunciazione del Signore', fr: 'Annonciation du Seigneur',
    pl: 'Zwiastowanie Pańskie', de: 'Verkündigung des Herrn',
    tl: 'Pagbabalita ng Panginoon', ko: '주님 탄생 예고',
    vi: 'Truyền Tin Chúa Giáng Sinh', ml: 'മംഗളവാർത്ത തിരുനാൾ',
    id: 'Kabar Sukacita Tuhan', sw: 'Kupashwa Habari njema ya Bwana',
    hr: 'Navještenje Gospodinovo', ht: 'Anonsyasyon Seyè a',
  },
  '2e367d9b': {
    ko: '성 요한 세례자의 탄생', vi: 'Sinh Nhật Thánh Gioan Tẩy Giả',
    ml: 'വിശുദ്ധ സ്നാപക യോഹന്നാന്റെ ജനനം', id: 'Kelahiran Santo Yohanes Pembaptis',
    sw: 'Kuzaliwa kwa Mtakatifu Yohane Mbatizaji', hr: 'Rođenje Svetog Ivana Krstitelja',
    ht: 'Nesans Sen Jan Batis',
  },
  'a503136c': {
    pt: 'Nossa Senhora da Imaculada Conceição', ko: '원죄 없이 잉태되신 동정 마리아',
    vi: 'Đức Mẹ Vô Nhiễm Nguyên Tội', ml: 'അമലോത്ഭവ മാതാവ്',
    id: 'Bunda Maria Dikandung Tanpa Noda', sw: 'Bikira Maria Mkingiwa Dhambi ya Asili',
    hr: 'Bezgrešno Začeće Blažene Djevice Marije', ht: 'Nòtre-Dam Konsepsyon Imakile',
  },
  'be0c0974': {
    de: 'Unsere Liebe Frau Mariä Heimsuchung', tl: 'Mahal na Birhen ng Pagdalaw',
    hr: 'Gospa od Pohoda (Pohođenje Blažene Djevice Marije)',
  },
  'eb44f36b': { hr: 'Gospa od Quinchea' },
  'a92b4146': { en: 'Our Lady, Mary Help of Christians' },
  'd3b132e6': { tl: 'Pinagpalang Miguel Agustín Pro, Pari at Martir' },
  '5ffd65e8': { de: 'Heilige Perpetua und Felizitas, Märtyrerinnen' },
  '662c4538': { de: 'Heilige Anastasia und Basilissa, Märtyrerinnen', tl: 'Mga Banal na Anastasia at Basilisa, Martir' },
  'a09e77cb': { de: 'Heilige Franziska Xaveria Cabrini' },
  'b0f7484b': { de: 'Heiliger Joseph von Calasanza' },
  'bdd82cd6': { de: 'Heiliges Jesuskind von Cebu (Santo Niño)' },
  'ab883a75': {
    it: 'Signore Gesù Nazareno di San Pablo', fr: 'Seigneur Jésus Nazaréen de San Pablo',
    ml: 'കർത്താവായ നസറായൻ (സാൻ പാബ്ലോ)',
  },
  '6b11cde5': { ml: 'കർത്താവായ ക്വിയാപ്പോ കറുത്ത നസറായൻ' },
};

async function main() {
  const catalog = await fetchAll('saints_catalog', 'id, canonical_name');
  for (const [prefix, langsMap] of Object.entries(FIXES_15)) {
    const row = catalog.find((c) => c.id.startsWith(prefix));
    if (!row) continue;
    for (const [lang, title] of Object.entries(langsMap)) {
      await sb.from('saints_translations').update({ title }).eq('saint_id', row.id).eq('language_code', lang);
    }
    console.log(`✅ Corregidos ${Object.keys(langsMap).length} títulos para ${row.canonical_name}`);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
