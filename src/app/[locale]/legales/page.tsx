import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import LegalTabsNav from './LegalTabsNav';
import {
  ChevronLeft,
  ShieldCheck,
  Scale,
  HeartHandshake,
  Lock,
  EyeOff,
  HardDrive,
  CreditCard,
  Church,
  Users,
  ShieldAlert,
  Clock,
  Info,
  Wallet,
  Sparkles,
  FileText,
} from 'lucide-react';
import { getDictionary } from '../dictionaries';

export const revalidate = 86400;

interface LegalLocaleContent {
  metaTitle: string;
  metaDesc: string;
  backCustodios: string;
  versionBadge: string;
  tabPrivacy: string;
  tabTerms: string;
  tabStewardship: string;
  headerBadge: string;
  title: string;
  subtitle: string;
  stewardshipTitle: string;
  stewardshipTag: string;
  stewardshipIntro: string;
  p1Title: string;
  p1Desc: string;
  p2Title: string;
  p2Desc: string;
  p3Title: string;
  p3Desc: string;
  p4Title: string;
  p4Desc: string;
  p5Title: string;
  p5Desc: string;
  freeCardTitle: string;
  freeCardDesc: string;
  paidCardLabel: string;
  laPrivacy?: {
    title: string;
    tag: string;
    intro: string;
    p1Title: string;
    p1Desc: string;
    p2Title: string;
    p2Desc: string;
    p3Title: string;
    p3Desc: string;
    p4Title: string;
    p4Desc: string;
  };
  laTerms?: {
    title: string;
    tag: string;
    intro: string;
    p1Title: string;
    p1Desc: string;
    p2Title: string;
    p2Desc: string;
    p3Title: string;
    p3Desc: string;
    p4Title: string;
    p4Desc: string;
    p5Title: string;
    p5Desc: string;
  };
}

const LEGAL_I18N: Record<string, LegalLocaleContent> = {
  es: {
    metaTitle: 'Términos, Privacidad & Sostenimiento | LumenPax',
    metaDesc: 'Marco ético, arquitectura Zero-Knowledge y modelo transparente de sostenimiento del santuario digital LumenPax.',
    backCustodios: 'Custodios',
    versionBadge: 'Versión 1.0 — 2026',
    tabPrivacy: '1. Privacidad',
    tabTerms: '2. Términos',
    tabStewardship: '3. Sostenimiento',
    headerBadge: 'LumenPax — Transparencia Litúrgica',
    title: 'Términos, Privacidad & Sostenimiento',
    subtitle: 'Marco ético, soberanía de datos y modelo dual transparente del santuario digital LumenPax.',
    stewardshipTitle: '3. Aviso Legal, Naturaleza de la Iniciativa & Sostenimiento',
    stewardshipTag: 'Transparencia, Pagos & Independencia',
    stewardshipIntro: 'La fraternidad cristiana exige plena claridad. Declaramos el estatus jurídico de LumenPax, las condiciones de pago y la distinción exacta entre acceso gratuito y modalidades de sostenimiento:',
    p1Title: 'Iniciativa Laica Independiente (No Deducible):',
    p1Desc: 'LumenPax es un proyecto tecnológico privado e independiente de fieles laicos, sin vínculo orgánico con la Santa Sede o diócesis particulares. Los aportes sostienen la infraestructura técnica y no constituyen donaciones caritativas fiscalmente deducibles (como 501(c)(3) o equivalentes).',
    p2Title: 'Pagos con Tarjeta, Billeteras y Criptomonedas (USDT / USDC):',
    p2Desc: 'Aceptamos tarjetas bancarias, Apple Pay / Google Pay y criptomonedas estables USDT y USDC. Las transferencias en USDT/USDC son estrictamente irreversibles una vez confirmadas en la cadena de bloques.',
    p3Title: 'Cancelación sin Penalizaciones:',
    p3Desc: 'La suscripción de Custodio Familiar ($7,99 USD/mes o $69 USD/año) puede cancelarse en cualquier momento sin penalizaciones ni permanencia forzosa; el acceso continúa activo hasta finalizar el período ya abonado. El Kit de Vigilia ($4,99 USD) es un pago único de 30 días sin renovación automática.',
    p4Title: 'Entrega Inmediata de Bienes Digitales:',
    p4Desc: 'Las llaves anónimas (LUMEN-XXXX), las Salas Privadas de Vigilia (hasta 25 personas), los Recordatorios a 300 DPI, el Audio Coral Offline y las 10 Llaves Fraternas se habilitan de forma inmediata tras confirmar el pago. Por tratarse de bienes digitales de entrega instantánea, los cargos completados no son reembolsables salvo imperativo legal.',
    p5Title: 'Descuento Automático de Upgrade:',
    p5Desc: 'Quien active primero un Kit de Vigilia ($4,99 USD) recibe un crédito automático de $4,99 USD al pasar a Custodio Familiar ($7,99 USD/mes o $69 USD/año).',
    freeCardTitle: 'Acceso Universal Gratuito vs. Modalidades de Sostenimiento:',
    freeCardDesc: 'El Acceso Universal Gratuito cubre de forma permanente el Altar Tríptico, el Cirio de 7 días, el Santo Rosario y Novenas en texto (con conmutador al Latín), el Santoral dinámico, el Devocionario y el Muro Comunitario.',
    paidCardLabel: 'El Audio Coral Offline, las Salas Privadas de Vigilia (hasta 25 personas), los Recordatorios Imprimibles a 300 DPI y las 10 Llaves Fraternas sin registro pertenecen al Kit de Vigilia ($4,99 USD pago único, 30 días) y a Custodio Familiar ($7,99 USD/mes o $69 USD/año).',
  },
  en: {
    metaTitle: 'Terms, Privacy & Stewardship | LumenPax',
    metaDesc: 'Ethical framework, Zero-Knowledge architecture, and transparent stewardship model of LumenPax.',
    backCustodios: 'Custodians',
    versionBadge: 'Version 1.0 — 2026',
    tabPrivacy: '1. Privacy',
    tabTerms: '2. Terms',
    tabStewardship: '3. Stewardship',
    headerBadge: 'LumenPax — Liturgical Transparency',
    title: 'Terms, Privacy & Stewardship',
    subtitle: 'Ethical framework, data sovereignty, and transparent dual stewardship at LumenPax.',
    stewardshipTitle: '3. Legal Notice, Initiative Nature & Stewardship',
    stewardshipTag: 'Transparency, Payments & Independence',
    stewardshipIntro: 'Christian fraternity requires complete clarity. Below we declare LumenPax’s legal status, payment terms, and the exact boundary between free universal access and stewardship plans:',
    p1Title: 'Independent Lay Initiative (Non-Tax-Deductible):',
    p1Desc: 'LumenPax is an independent private technological initiative by lay faithful, with no organic tie to the Holy See or particular dioceses. Contributions sustain server and audio infrastructure and do not constitute tax-deductible charitable donations (such as 501(c)(3)).',
    p2Title: 'Card, Wallet & Cryptocurrency Payments (USDT / USDC):',
    p2Desc: 'We accept bank cards, Apple Pay / Google Pay, and USDT / USDC stablecoins. Cryptocurrency payments in USDT/USDC are strictly irreversible once confirmed on-chain.',
    p3Title: 'No-Penalty Cancellation Policy:',
    p3Desc: 'Family Custodian subscriptions ($7.99 USD/month or $69 USD/year) may be cancelled anytime with zero penalties or lock-in; access remains active until the end of the paid period. The Vigil Kit ($4.99 USD) is a one-time 30-day payment with no auto-renewal.',
    p4Title: 'Immediate Digital Goods Delivery:',
    p4Desc: 'Anonymous keys (LUMEN-XXXX), Private Vigil Rooms (up to 25 people), 300 DPI Printable Keepsakes, Offline Choral Audio, and 10 Fraternal Keys are delivered immediately upon payment confirmation. Due to immediate digital fulfillment, completed charges are non-refundable unless required by mandatory law.',
    p5Title: 'Automatic Vigil Credit:',
    p5Desc: 'Upgrading from an active Vigil Kit ($4.99 USD) to Family Custodian ($7.99 USD/mo or $69 USD/yr) automatically applies a $4.99 USD discount.',
    freeCardTitle: 'Free Universal Access vs. Stewardship Plans:',
    freeCardDesc: 'Free Universal Access permanently covers the Triptych Altar, 7-day Candle, text Holy Rosary & Novenas (with Liturgical Latin switch), dynamic Santoral, Devocionario, and Community Wall.',
    paidCardLabel: 'Offline Choral Audio, Private Vigil Rooms (up to 25 people), 300 DPI Keepsakes, and 10 registration-free Fraternal Keys belong to the Vigil Kit ($4.99 USD one-time, 30 days) and Family Custodian ($7.99 USD/month or $69 USD/year).',
  },
  pt: {
    metaTitle: 'Termos, Privacidade & Sustento | LumenPax',
    metaDesc: 'Marco ético, arquitetura Zero-Knowledge e modelo transparente de sustento do LumenPax.',
    backCustodios: 'Custódios',
    versionBadge: 'Versão 1.0 — 2026',
    tabPrivacy: '1. Privacidade',
    tabTerms: '2. Termos',
    tabStewardship: '3. Sustento',
    headerBadge: 'LumenPax — Transparência Litúrgica',
    title: 'Termos, Privacidade & Sustento',
    subtitle: 'Marco ético, soberania de dados e modelo dual transparente do santuário LumenPax.',
    stewardshipTitle: '3. Aviso Legal, Natureza da Iniciativa & Sustento',
    stewardshipTag: 'Transparência, Pagamentos & Independência',
    stewardshipIntro: 'A fraternidade cristã exige clareza total. Declaramos o estatuto jurídico da LumenPax, condições de pagamento e a distinção exata entre acesso gratuito e planos de sustento:',
    p1Title: 'Iniciativa Laica Independente (Não Dedutível):',
    p1Desc: 'LumenPax é uma iniciativa tecnológica privada de fiéis leigos, sem vínculo orgânico com a Santa Sé ou dioceses. Os aportes sustentam a infraestrutura e não constituem doações dedutíveis de impostos (como 501(c)(3)).',
    p2Title: 'Pagamentos por Cartão, Carteiras e Cripto (USDT / USDC):',
    p2Desc: 'Aceitamos cartões, Apple Pay / Google Pay e criptomoedas USDT e USDC. Transferências em USDT/USDC são irreversíveis após confirmação em blockchain.',
    p3Title: 'Cancelamento sem Multas:',
    p3Desc: 'O Custódio Familiar ($7,99 USD/mês ou $69 USD/ano) pode ser cancelado a qualquer momento sem multas, mantendo acesso até o fim do período pago. O Kit de Vigília ($4,99 USD) é pagamento único de 30 dias sem renovação.',
    p4Title: 'Entrega Imediata de Bens Digitais:',
    p4Desc: 'Chaves anônimas (LUMEN-XXXX), Salas Privadas de Vigília (25 pessoas), Lembranças a 300 DPI, Áudio Coral Offline e 10 Chaves Fraternas são entregues imediatamente após confirmação, sem reembolso salvo exigência legal.',
    p5Title: 'Crédito Automático de Vigília:',
    p5Desc: 'Ao migrar de um Kit de Vigília ($4,99 USD) para Custódio Familiar, o desconto de $4,99 USD é aplicado automaticamente.',
    freeCardTitle: 'Acesso Universal Gratuito vs. Modalidades de Sustento:',
    freeCardDesc: 'O Acesso Universal Gratuito cobre o Altar Tríptico, Círio de 7 dias, Santo Rosário e Novenas em texto (com seletor de Latim), Santoral dinâmico, Devocionário e Mural Comunitário.',
    paidCardLabel: 'Áudio Coral Offline, Salas Privadas de Vigília (25 pessoas), Lembranças a 300 DPI e 10 Chaves Fraternas pertencem ao Kit de Vigília ($4,99 USD único, 30 dias) e ao Custódio Familiar ($7,99 USD/mês ou $69 USD/ano).',
  },
  it: {
    metaTitle: 'Termini, Privacy & Sostegno | LumenPax',
    metaDesc: 'Quadro etico, architettura Zero-Knowledge e modello trasparente di sostegno LumenPax.',
    backCustodios: 'Custodi',
    versionBadge: 'Versione 1.0 — 2026',
    tabPrivacy: '1. Privacy',
    tabTerms: '2. Termini',
    tabStewardship: '3. Sostegno',
    headerBadge: 'LumenPax — Trasparenza Liturgica',
    title: 'Termini, Privacy & Sostegno',
    subtitle: 'Quadro etico, sovranità dei dati e modello duale trasparente di LumenPax.',
    stewardshipTitle: '3. Avviso Legale, Natura dell’Iniziativa & Sostegno',
    stewardshipTag: 'Trasparenza, Pagamenti & Indipendenza',
    stewardshipIntro: 'La fraternità cristiana richiede piena trasparenza. Di seguito dichiariamo lo status legale di LumenPax, le clausole di pagamento e i limiti tra accesso gratuito e piani di sostegno:',
    p1Title: 'Iniziativa Laica Indipendente (Non Deducibile):',
    p1Desc: 'LumenPax è un’iniziativa tecnologica privata di fedeli laici senza legami organici con la Santa Sede o diocesi. I contributi sostengono l’infrastruttura e non sono donazioni fiscalmente deducibili (es. 501(c)(3)).',
    p2Title: 'Pagamenti con Carte, Wallet e Cripto (USDT / USDC):',
    p2Desc: 'Accettiamo carte bancarie, Apple Pay / Google Pay e stablecoin USDT / USDC. I pagamenti in USDT/USDC sono irreversibili una volta confermati su blockchain.',
    p3Title: 'Cancellazione senza Penali:',
    p3Desc: 'L’abbonamento Custode Familiare ($7,99 USD/mese o $69 USD/anno) può essere annullato in qualsiasi momento senza penali. Il Kit di Veglia ($4,99 USD) è un pagamento unico di 30 giorni senza rinnovo automatico.',
    p4Title: 'Consegna Immediata di Beni Digitali:',
    p4Desc: 'Chiavi anonime (LUMEN-XXXX), Sale di Veglia (25 persone), Ricordini a 300 DPI, Audio Corale Offline e 10 Chiavi Fraterne vengono erogati immediatamente dopo il pagamento e non sono rimborsabili salvo obbligo di legge.',
    p5Title: 'Sconto Automatico da Kit di Veglia:',
    p5Desc: 'Passando da un Kit di Veglia attivo ($4,99 USD) a Custode Familiare, viene applicato uno sconto automatico di $4,99 USD.',
    freeCardTitle: 'Accesso Universale Gratuito vs. Piani di Sostegno:',
    freeCardDesc: 'L’Accesso Universale Gratuito copre Altare Trittico, Cero di 7 giorni, Santo Rosario e Novene in testo (con selettore Latino), Santorale dinamico, Devozionario e Muro Comunitario.',
    paidCardLabel: 'Audio Corale Offline, Sale Private di Veglia (25 persone), Ricordini a 300 DPI e 10 Chiavi Fraterne appartengono al Kit di Veglia ($4,99 USD unico, 30 giorni) e a Custode Familiare ($7,99 USD/mese o $69 USD/anno).',
  },
  fr: {
    metaTitle: 'Conditions, Confidentialité & Soutien | LumenPax',
    metaDesc: 'Cadre éthique, architecture Zero-Knowledge et modèle transparent de soutien LumenPax.',
    backCustodios: 'Gardiens',
    versionBadge: 'Version 1.0 — 2026',
    tabPrivacy: '1. Confidentialité',
    tabTerms: '2. Conditions',
    tabStewardship: '3. Soutien',
    headerBadge: 'LumenPax — Transparence Liturgique',
    title: 'Conditions, Confidentialité & Soutien',
    subtitle: 'Cadre éthique, souveraineté des données et modèle dual transparent de LumenPax.',
    stewardshipTitle: '3. Mentions Légales, Nature & Soutien',
    stewardshipTag: 'Transparence, Paiements & Indépendance',
    stewardshipIntro: 'La fraternité exige la vérité. Voici le statut juridique de LumenPax, les conditions de paiement et la distinction exacte entre accès gratuit et formules de soutien :',
    p1Title: 'Initiative Laïque Indépendante (Non Déductible) :',
    p1Desc: 'LumenPax est un projet technologique privé de fidèles laïcs, sans lien organique avec le Saint-Siège ni les diocèses. Les contributions financent l’infrastructure et ne constituent pas des dons déductibles (type 501(c)(3)).',
    p2Title: 'Paiements par Carte, Portefeuilles et Crypto (USDT / USDC) :',
    p2Desc: 'Nous acceptons cartes bancaires, Apple Pay / Google Pay et cryptomonnaies USDT / USDC. Les transactions en USDT/USDC sont strictement irréversibles.',
    p3Title: 'Résiliation sans Pénalité :',
    p3Desc: 'Gardien Familial ($7,99 USD/mois ou $69 USD/an) est résiliable à tout moment sans pénalité ; l’accès reste actif jusqu’au terme de la période payée. Le Kit de Veillée ($4,99 USD) est un paiement unique de 30 jours sans renouvellement.',
    p4Title: 'Livraison Numérique Immédiate :',
    p4Desc: 'Clés anonymes (LUMEN-XXXX), Salles Privées (25 personnes), Mémentos à 300 DPI, Audio Choral Hors Ligne et 10 Clés Fraternelles sont livrés immédiatement après paiement, sans remboursement sauf disposition légale impérative.',
    p5Title: 'Crédit Automatique de Veillée :',
    p5Desc: 'En passant d’un Kit de Veillée actif ($4,99 USD) à Gardien Familial, une remise automatique de $4,99 USD est appliquée.',
    freeCardTitle: 'Accès Universel Gratuit vs. Formules de Soutien :',
    freeCardDesc: 'L’Accès Universel Gratuit couvre l’Autel Triptyque, le Cierge de 7 jours, le Saint Rosaire et les Neuvaines en texte (avec sélecteur Latin), le Sanctoral dynamique, le Dévotionnaire et le Mur Communautaire.',
    paidCardLabel: 'L’Audio Choral Hors Ligne, les Salles Privées de Veillée (25 personnes), les Mémentos à 300 DPI et les 10 Clés Fraternelles appartiennent au Kit de Veillée ($4,99 USD unique, 30 jours) et à Gardien Familial ($7,99 USD/mois ou $69 USD/an).',
  },
  pl: {
    metaTitle: 'Warunki, Prywatność & Wsparcie | LumenPax',
    metaDesc: 'Ramy etyczne, architektura Zero-Knowledge i przejrzysty model wsparcia LumenPax.',
    backCustodios: 'Kustosze',
    versionBadge: 'Wersja 1.0 — 2026',
    tabPrivacy: '1. Prywatność',
    tabTerms: '2. Warunki',
    tabStewardship: '3. Wsparcie',
    headerBadge: 'LumenPax — Przejrzystość Liturgiczna',
    title: 'Warunki, Prywatność & Wsparcie',
    subtitle: 'Ramy etyczne, suwerenność danych i podwójny model wsparcia sanktuarium LumenPax.',
    stewardshipTitle: '3. Nota Prawna, Charakter Inicjatywy & Wsparcie',
    stewardshipTag: 'Przejrzystość, Płatności & Niezależność',
    stewardshipIntro: 'Braterstwo wymaga pełnej przejrzystości. Poniżej określamy status prawny LumenPax, zasady płatności oraz granicę między dostępem bezpłatnym a planami wsparcia:',
    p1Title: 'Niezależna Inicjatywa Świecka (Bez Odliczeń Podatkowych):',
    p1Desc: 'LumenPax jest niezależnym projektem świeckich bez powiązań organicznych ze Stolicą Apostolską ani diecezjami. Wpłaty utrzymują infrastrukturę i nie są darowiznami odliczanymi od podatku (np. 501(c)(3)).',
    p2Title: 'Płatności Kartą, Portfelem i Krypto (USDT / USDC):',
    p2Desc: 'Akceptujemy karty płatnicze, Apple Pay / Google Pay oraz stablecoiny USDT / USDC. Płatności w USDT/USDC są nieodwracalne po zatwierdzeniu w sieci blockchain.',
    p3Title: 'Anulowanie bez Kar Umownych:',
    p3Desc: 'Subskrypcję Kustosza Rodzinnego ($7,99 USD/mies. lub $69 USD/rok) można anulować w każdej chwili bez kar. Pakiet Czuwania ($4,99 USD) to opłata jednorazowa na 30 dni bez odnawiania.',
    p4Title: 'Natychmiastowa Dostawa Treści Cyfrowych:',
    p4Desc: 'Anonimowe klucze (LUMEN-XXXX), Sale Czuwania (25 osób), Obrazki 300 DPI, Chorał Audio Offline i 10 Kluczy Braterskich dostarczane są natychmiast po płatności i nie podlegają zwrotowi poza wyjątkami ustawowymi.',
    p5Title: 'Automatyczna Zniżka z Pakietu Czuwania:',
    p5Desc: 'Przejście z aktywnego Pakietu Czuwania ($4,99 USD) na Kustosza Rodzinnego automatycznie odlicza $4,99 USD.',
    freeCardTitle: 'Powszechny Bezpłatny Dostęp vs. Plany Wsparcia:',
    freeCardDesc: 'Powszechny Bezpłatny Dostęp obejmuje Ołtarz Tryptykowy, 7-dniową Świecę, tekstowy Różaniec i Nowenny (z przełącznikiem Łaciny), dynamiczny Kalendarz Świętych, Modlitewnik i Ścianę Wspólnoty.',
    paidCardLabel: 'Chorał Audio Offline, Prywatne Sale Czuwania (25 osób), Obrazki 300 DPI oraz 10 Kluczy Braterskich należą do Pakietu Czuwania ($4,99 USD jednorazowo, 30 dni) oraz Kustosza Rodzinnego ($7,99 USD/mies. lub $69 USD/rok).',
  },
  de: {
    metaTitle: 'Nutzungsbedingungen, Datenschutz & Unterstützung | LumenPax',
    metaDesc: 'Ethischer Rahmen, Zero-Knowledge-Architektur und transparentes Unterstützungsmodell von LumenPax.',
    backCustodios: 'Hüter',
    versionBadge: 'Version 1.0 — 2026',
    tabPrivacy: '1. Datenschutz',
    tabTerms: '2. Bedingungen',
    tabStewardship: '3. Unterstützung',
    headerBadge: 'LumenPax — Liturgische Transparenz',
    title: 'Bedingungen, Datenschutz & Unterstützung',
    subtitle: 'Ethischer Rahmen, Datensouveränität und transparentes duales Modell von LumenPax.',
    stewardshipTitle: '3. Rechtlicher Hinweis, Rechtsnatur & Unterstützung',
    stewardshipTag: 'Transparenz, Zahlungen & Unabhängigkeit',
    stewardshipIntro: 'Christliche Geschwisterlichkeit erfordert Klarheit. Nachfolgend erklären wir den rechtlichen Status von LumenPax, die Zahlungsbedingungen und die Abgrenzung zwischen kostenlosem Zugang und Unterstützungsmodellen:',
    p1Title: 'Unabhängige Laieninitiative (Nicht steuerlich absetzbar):',
    p1Desc: 'LumenPax ist ein privates Technologieprojekt von Laien ohne organische Verbindung zum Heiligen Stuhl oder Diözesen. Beiträge finanzieren den Betrieb und sind keine steuerlich absetzbaren Spenden (wie 501(c)(3)).',
    p2Title: 'Karten-, Wallet- und Krypto-Zahlungen (USDT / USDC):',
    p2Desc: 'Wir akzeptieren Bankkarten, Apple Pay / Google Pay sowie USDT / USDC. Krypto-Transaktionen (USDT/USDC) sind nach Bestätigung unumkehrbar.',
    p3Title: 'Kündigung ohne Vertragsstrafe:',
    p3Desc: 'Der Familienhüter ($7,99 USD/Monat oder $69 USD/Jahr) ist jederzeit straffrei kündbar. Das Vigil-Paket ($4,99 USD) ist eine Einmalzahlung für 30 Tage ohne automatische Verlängerung.',
    p4Title: 'Sofortige digitale Bereitstellung:',
    p4Desc: 'Anonyme Schlüssel (LUMEN-XXXX), Vigil-Räume (bis 25 Personen), 300-DPI-Andenken, Offline-Choral-Audio und 10 brüderliche Schlüssel werden sofort nach Zahlung bereitgestellt und sind außer bei zwingendem Recht nicht erstattungsfähig.',
    p5Title: 'Automatische Anrechnung:',
    p5Desc: 'Beim Wechsel von einem aktiven Vigil-Paket ($4,99 USD) zum Familienhüter werden $4,99 USD automatisch angerechnet.',
    freeCardTitle: 'Universeller Kostenloser Zugang vs. Unterstützungsmodelle:',
    freeCardDesc: 'Der kostenlose Zugang umfasst dauerhaft den Triptychon-Altar, die 7-Tage-Kerze, Text-Rosenkranz & Novenen (mit Lateinschalter), den Heiligenkalender, das Andachtsbuch und die Gebetswand.',
    paidCardLabel: 'Offline-Choral-Audio, Private Vigil-Räume (25 Personen), 300-DPI-Andenken und 10 brüderliche Schlüssel gehören zum Vigil-Paket ($4,99 USD einmalig, 30 Tage) und zum Familienhüter ($7,99 USD/Monat oder $69 USD/Jahr).',
  },
  tl: {
    metaTitle: 'Mga Tuntunin, Privacy at Pagtustos | LumenPax',
    metaDesc: 'Balangkas na etikal, arkitekturang Zero-Knowledge at malinaw na modelo ng pagtustos ng LumenPax.',
    backCustodios: 'Mga Tagapangalaga',
    versionBadge: 'Bersyon 1.0 — 2026',
    tabPrivacy: '1. Privacy',
    tabTerms: '2. Tuntunin',
    tabStewardship: '3. Pagtustos',
    headerBadge: 'LumenPax — Kalinawang Liturhiko',
    title: 'Mga Tuntunin, Privacy at Pagtustos',
    subtitle: 'Balangkas na etikal, soberanya ng datos, at dalawang modelo ng pagtustos ng LumenPax.',
    stewardshipTitle: '3. Paunawang Legal, Katangian ng Inisyatiba at Pagtustos',
    stewardshipTag: 'Kalinawan, Pagbabayad at Kalayaan',
    stewardshipIntro: 'Ang kapatirang Kristiyano ay nangangailangan ng ganap na kalinawan ukol sa legal na katayuan ng LumenPax, pagbabayad, at hangganan ng libreng serbisyo:',
    p1Title: 'Malayang Inisyatiba ng mga Layko (Hindi Tax-Deductible):',
    p1Desc: 'Ang LumenPax ay pribadong teknolohikal na inisyatiba ng mga layko na walang organikong ugnayan sa Banal na Luklukan o diyosesis. Ang mga kontribusyon ay hindi donasyong mababawas sa buwis.',
    p2Title: 'Mga Card, Wallet at Cryptocurrency (USDT / USDC):',
    p2Desc: 'Tumatanggap kami ng mga card, Apple Pay / Google Pay, at USDT / USDC. Ang mga bayad sa USDT/USDC ay hindi na mababawi kapag nakumpirma sa blockchain.',
    p3Title: 'Pagkansela nang Walang Multa:',
    p3Desc: 'Ang Tagapangalaga ng Pamilya ($7.99 USD/buwan o $69 USD/taon) ay maaaring kanselahin anumang oras nang walang multa. Ang Kit ng Vigil ($4.99 USD) ay isang bayad para sa 30 araw na walang awtomatikong pagbabago.',
    p4Title: 'Agarang Paghahatid ng Digital na Serbisyo:',
    p4Desc: 'Ang mga susi (LUMEN-XXXX), Silid ng Vigil (25 katao), 300 DPI na Alaala, Offline Koro Audio at 10 Susi ng Kapatiran ay agad ibinibigay pagkabayad at hindi mare-refund maliban kung hinihingi ng batas.',
    p5Title: 'Awtomatikong Diskwento sa Pag-upgrade:',
    p5Desc: 'Awtomatikong ibabawas ang $4.99 USD kung mag-a-upgrade mula sa aktibong Kit ng Vigil patungong Tagapangalaga ng Pamilya.',
    freeCardTitle: 'Libreng Pandaigdigang Access vs. Mga Plano ng Pagtustos:',
    freeCardDesc: 'Ang Libreng Pandaigdigang Access ay sumasaklaw sa Triptych Altar, 7-araw na Kandila, tekstong Banal na Rosaryo at Nobena (may Latin switch), Santoral, Devocionario at Pader ng Pamayanan.',
    paidCardLabel: 'Ang Offline Koro Audio, Pribadong Silid ng Vigil (25 katao), 300 DPI na Alaala at 10 Susi ng Kapatiran ay bahagi ng Kit ng Vigil ($4.99 USD isang bayad, 30 araw) at Tagapangalaga ng Pamilya ($7.99 USD/buwan o $69 USD/taon).',
  },
  ko: {
    metaTitle: '이용약관, 개인정보 보호 및 후원 | LumenPax',
    metaDesc: 'LumenPax 디지털 성소의 윤리적 기준, 제로 지식 아키텍처 및 투명한 이중 후원 모델 안내.',
    backCustodios: '수호자',
    versionBadge: '버전 1.0 — 2026',
    tabPrivacy: '1. 개인정보',
    tabTerms: '2. 이용약관',
    tabStewardship: '3. 후원 안내',
    headerBadge: 'LumenPax — 전례적 투명성',
    title: '이용약관, 개인정보 보호 및 후원',
    subtitle: 'LumenPax의 윤리적 원칙, 데이터 주권 및 투명한 이중 후원 구조.',
    stewardshipTitle: '3. 법적 고지, 프로젝트 성격 및 후원 안내',
    stewardshipTag: '투명성, 결제 및 독립성',
    stewardshipIntro: '그리스도교 형제애는 진실 위에 세워집니다. LumenPax의 법적 지위, 결제 조건 및 무료 이용과 후원 플랜의 구분을 명확히 밝힙니다:',
    p1Title: '독립적인 평신도 이니셔티브 (세액공제 불가):',
    p1Desc: 'LumenPax는 교황청이나 특정 교구와 조직적 연계가 없는 평신도들의 독립적인 기술 프로젝트입니다. 후원금은 인프라 유지에 사용되며 세금 공제 대상 기부금(예: 501(c)(3))이 아닙니다.',
    p2Title: '카드, 디지털 지갑 및 암호화폐 결제 (USDT / USDC):',
    p2Desc: '신용/체크카드, Apple Pay / Google Pay 및 USDT / USDC 스테이블코인을 지원합니다. USDT/USDC 결제는 블록체인 전송 확정 후 절대 취소할 수 없습니다.',
    p3Title: '위약금 없는 언제든 해지:',
    p3Desc: '가족 수호자($7.99 USD/월 또는 $69 USD/년)는 위약금 없이 언제든 해지할 수 있습니다. 철야 키트($4.99 USD)는 자동 갱신 없는 30일 일회성 결제입니다.',
    p4Title: '디지털 재화의 즉시 제공:',
    p4Desc: '익명 열쇠(LUMEN-XXXX), 비공개 철야 기도실(최대 25명), 300 DPI 인쇄 카드, 오프라인 합창 오디오 및 형제애 열쇠 10개는 결제 즉시 제공되므로 법적 의무가 없는 한 환불되지 않습니다.',
    p5Title: '자동 업그레이드 할인:',
    p5Desc: '활성 철야 키트($4.99 USD)에서 가족 수호자로 전환 시 $4.99 USD가 자동 차감됩니다.',
    freeCardTitle: '보편적 무료 이용 vs. 후원 모델:',
    freeCardDesc: '보편적 무료 이용에는 삼단 제대, 7일 봉헌초, 텍스트 묵주기도 및 9일 기도(라틴어 전환 포함), 동적 성인 축일, 기도서 및 공동체 나눔판이 포함됩니다.',
    paidCardLabel: '오프라인 합창 오디오, 비공개 철야 기도실(25명), 300 DPI 기념 카드 및 무가입 형제애 열쇠 10개는 철야 키트($4.99 USD 일회성, 30일)와 가족 수호자($7.99 USD/월 또는 $69 USD/년)에 포함됩니다.',
  },
  vi: {
    metaTitle: 'Điều khoản, Quyền riêng tư & Duy trì | LumenPax',
    metaDesc: 'Khuôn khổ đạo đức, kiến trúc Zero-Knowledge và mô hình duy trì minh bạch của LumenPax.',
    backCustodios: 'Quản Thủ',
    versionBadge: 'Phiên bản 1.0 — 2026',
    tabPrivacy: '1. Riêng tư',
    tabTerms: '2. Điều khoản',
    tabStewardship: '3. Duy trì',
    headerBadge: 'LumenPax — Minh Bạch Phụng Vụ',
    title: 'Điều khoản, Quyền riêng tư & Duy trì',
    subtitle: 'Khuôn khổ đạo đức, chủ quyền dữ liệu và mô hình duy trì kép minh bạch tại LumenPax.',
    stewardshipTitle: '3. Thông Báo Pháp Lý, Bản Chất & Duy Trì',
    stewardshipTag: 'Minh Bạch, Thanh Toán & Độc Lập',
    stewardshipIntro: 'Tình huynh đệ đòi hỏi sự minh bạch tuyệt đối. Dưới đây là tư cách pháp lý của LumenPax, điều khoản thanh toán và ranh giới rõ ràng giữa quyền lợi miễn phí và các gói duy trì:',
    p1Title: 'Sáng Kiến Giáo Dân Độc Lập (Không Khấu Trừ Thuế):',
    p1Desc: 'LumenPax là dự án công nghệ độc lập của giáo dân, không trực thuộc Tòa Thánh hay giáo phận nào. Các khoản đóng góp duy trì hạ tầng không phải là khoản từ thiện được khấu trừ thuế.',
    p2Title: 'Thanh Toán Thẻ, Ví & Tiền Mã Hóa (USDT / USDC):',
    p2Desc: 'Hỗ trợ thẻ ngân hàng, Apple Pay / Google Pay và USDT / USDC. Giao dịch USDT/USDC không thể hoàn tác sau khi xác nhận trên chuỗi khối.',
    p3Title: 'Hủy Bỏ Không Phạt:',
    p3Desc: 'Gói Người Canh Giữ Gia Đình ($7,99 USD/tháng hoặc $69 USD/năm) có thể hủy bất cứ lúc nào không mất phí phạt. Bộ Canh Thức ($4,99 USD) là thanh toán một lần 30 ngày không gia hạn.',
    p4Title: 'Cung Cấp Hàng Hóa Số Tức Thì:',
    p4Desc: 'Khóa ẩn danh (LUMEN-XXXX), Phòng Canh Thức (25 người), Thẻ 300 DPI, Âm thanh Hợp xướng Ngoại tuyến và 10 Khóa Huynh Đệ được kích hoạt ngay sau khi thanh toán và không hoàn lại trừ khi luật định bắt buộc.',
    p5Title: 'Khấu Trừ Tự Động Khi Nâng Cấp:',
    p5Desc: 'Nâng cấp từ Bộ Canh Thức đang hoạt động ($4,99 USD) lên Người Canh Giữ Gia Đình được tự động trừ $4,99 USD.',
    freeCardTitle: 'Quyền Truy Cập Miễn Phí Phổ Quát vs. Gói Duy Trì:',
    freeCardDesc: 'Truy cập miễn phí bao gồm Bàn Thờ Tam Bình, Nến 7 ngày, Kinh Mân Côi & Tuần Cửu Nhật văn bản (kèm nút chuyển tiếng Latinh), Lịch Các Thánh, Sách Nguyện và Tường Cộng Đồng.',
    paidCardLabel: 'Âm thanh Hợp xướng Ngoại tuyến, Phòng Canh Thức Riêng (25 người), Thẻ In 300 DPI và 10 Khóa Huynh Đệ thuộc về Bộ Canh Thức ($4,99 USD một lần, 30 ngày) và Người Canh Giữ Gia Đình ($7,99 USD/tháng hoặc $69 USD/năm).',
  },
  ml: {
    metaTitle: 'നിബന്ധനകൾ, സ്വകാര്യത & പരിപാലനം | LumenPax',
    metaDesc: 'LumenPax ഡിജിറ്റൽ സങ്കേതത്തിന്റെ ധാർമ്മിക ചട്ടക്കൂടും സുതാര്യതയും.',
    backCustodios: 'കാവൽക്കാർ',
    versionBadge: 'പതിപ്പ് 1.0 — 2026',
    tabPrivacy: '1. സ്വകാര്യത',
    tabTerms: '2. നിബന്ധനകൾ',
    tabStewardship: '3. പരിപാലനം',
    headerBadge: 'LumenPax — ആരാധനാ സുതാര്യത',
    title: 'നിബന്ധനകൾ, സ്വകാര്യത & പരിപാലനം',
    subtitle: 'LumenPax സങ്കേതത്തിന്റെ ധാർമ്മിക ചട്ടക്കൂടും ഇരട്ട പരിപാലന മാതൃകയും.',
    stewardshipTitle: '3. നിയമ അറിയിപ്പും പരിപാലനവും',
    stewardshipTag: 'സുതാര്യതയും സ്വാതന്ത്ര്യവും',
    stewardshipIntro: 'LumenPax-ന്റെ നിയമപരമായ നിലയും പേയ്‌മെന്റ് വ്യവസ്ഥകളും സൗജന്യ സേവനങ്ങളുടെ പരിധിയും ചുവടെ വ്യക്തമാക്കുന്നു:',
    p1Title: 'സ്വതന്ത്ര അൽമായ സംരംഭം (നികുതി ഇളവില്ല):',
    p1Desc: 'വത്തിക്കാനുമായോ രൂപതകളുമായോ ഔദ്യോഗിക ബന്ധമില്ലാത്ത സ്വതന്ത്ര അൽമായ സംരംഭമാണ് LumenPax. സംഭാവനകൾക്ക് നികുതി ഇളവ് ലഭിക്കില്ല.',
    p2Title: 'കാർഡുകൾ, വാലറ്റുകൾ & ക്രിപ്‌റ്റോ (USDT / USDC):',
    p2Desc: 'കാർഡുകൾ, Apple Pay / Google Pay, USDT / USDC എന്നിവ സ്വീകരിക്കുന്നു. USDT/USDC ഇടപാടുകൾ തിരിച്ചെടുക്കാനാവാത്തതാണ്.',
    p3Title: 'പിഴയില്ലാതെ റദ്ദാക്കാം:',
    p3Desc: 'കുടുംബ കാവൽക്കാരൻ ($7.99/മാസം അല്ലെങ്കിൽ $69/വർഷം) എപ്പോൾ വേണമെങ്കിലും പിഴയില്ലാതെ റദ്ദാക്കാം. ജാഗരണ കിറ്റ് ($4.99) പുതുക്കലില്ലാത്ത 30 ദിവസത്തെ ഒറ്റത്തവണ പേയ്‌മെന്റാണ്.',
    p4Title: 'ഡിജിറ്റൽ സേവനങ്ങളുടെ ഉടനടി ലഭ്യത:',
    p4Desc: 'LUMEN-XXXX താക്കോലുകൾ, ജാഗരണ മുറികൾ (25 പേർ), 300 DPI കാർഡുകൾ, ഓഫ്‌ലൈൻ ക്വയർ ഓഡിയോ, 10 താക്കോലുകൾ എന്നിവ ഉടനടി ലഭ്യമാകുന്നതിനാൽ റീഫണ്ട് ബാധകമല്ല.',
    p5Title: 'യാന്ത്രിക കിഴിവ്:',
    p5Desc: 'ജാഗരണ കിറ്റിൽ ($4.99) നിന്ന് കുടുംബ കാവൽക്കാരനിലേക്ക് മാറുമ്പോൾ $4.99 സ്വയമേവ കിഴിവ് ലഭിക്കും.',
    freeCardTitle: 'സൗജന്യ ആഗോള പ്രവേശനം vs. പരിപാലന പ്ലാനുകൾ:',
    freeCardDesc: 'ത്രിമുഖ അൾത്താര, 7 ദിവസത്തെ തിരി, ടെക്സ്റ്റ് ജപമാലയും നൊവേനയും (ലാറ്റിൻ സ്വിച്ച് സഹിതം), വിശുദ്ധരുടെ കലണ്ടർ, പ്രാർത്ഥനാപുസ്തകം, കമ്മ്യൂണിറ്റി വാൾ എന്നിവ എല്ലാവർക്കും സൗജന്യമാണ്.',
    paidCardLabel: 'ഓഫ്‌ലൈൻ ക്വയർ ഓഡിയോ, സ്വകാര്യ ജാഗരണ മുറികൾ (25 പേർ), 300 DPI കാർഡുകൾ, 10 താക്കോലുകൾ എന്നിവ ജാഗരണ കിറ്റിലും ($4.99 ഒറ്റത്തവണ, 30 ദിവസം) കുടുംബ കാവൽക്കാരനിലും ($7.99/മാസം അല്ലെങ്കിൽ $69/വർഷം) ഉൾപ്പെടുന്നു.',
  },
  id: {
    metaTitle: 'Ketentuan, Privasi & Dukungan | LumenPax',
    metaDesc: 'Kerangka etis, arsitektur Zero-Knowledge, dan model pemeliharaan ganda LumenPax.',
    backCustodios: 'Penjaga',
    versionBadge: 'Versi 1.0 — 2026',
    tabPrivacy: '1. Privasi',
    tabTerms: '2. Ketentuan',
    tabStewardship: '3. Dukungan',
    headerBadge: 'LumenPax — Transparansi Liturgis',
    title: 'Ketentuan, Privasi & Dukungan',
    subtitle: 'Kerangka etis, kedaulatan data, dan model pemeliharaan ganda yang transparan.',
    stewardshipTitle: '3. Pemberitahuan Hukum, Sifat Inisiatif & Dukungan',
    stewardshipTag: 'Transparansi, Pembayaran & Kemandirian',
    stewardshipIntro: 'Persaudaraan menuntut kejelasan penuh. Berikut status hukum LumenPax, ketentuan pembayaran, serta batas akses gratis dan paket dukungan:',
    p1Title: 'Inisiatif Awam Independen (Non-Deduktibel Pajak):',
    p1Desc: 'LumenPax adalah inisiatif teknologi swasta umat awam tanpa keterkaitan organik dengan Takhta Suci atau keuskupan. Kontribusi membiayai infrastruktur dan bukan sumbangan bebas pajak.',
    p2Title: 'Pembayaran Kartu, Dompet & Kripto (USDT / USDC):',
    p2Desc: 'Kami menerima kartu, Apple Pay / Google Pay, dan USDT / USDC. Transaksi kripto USDT/USDC bersifat final dan tidak dapat dibatalkan setelah dikonfirmasi.',
    p3Title: 'Pembatalan Tanpa Denda:',
    p3Desc: 'Penjaga Keluarga ($7,99 USD/bulan atau $69 USD/tahun) dapat dibatalkan kapan saja tanpa penalti. Kit Vigili ($4,99 USD) adalah pembayaran tunggal 30 hari tanpa perpanjangan otomatis.',
    p4Title: 'Pengiriman Barang Digital Instan:',
    p4Desc: 'Kunci anonim (LUMEN-XXXX), Ruang Vigili (25 orang), Kartu 300 DPI, Audio Paduan Suara Offline, dan 10 Kunci Persaudaraan langsung aktif setelah pembayaran dan tidak dapat dikembalikan kecuali diwajibkan hukum.',
    p5Title: 'Kredit Otomatis Kit Vigili:',
    p5Desc: 'Beralih dari Kit Vigili aktif ($4,99 USD) ke Penjaga Keluarga otomatis memberikan potongan $4,99 USD.',
    freeCardTitle: 'Akses Universal Gratis vs. Paket Dukungan:',
    freeCardDesc: 'Akses Universal Gratis mencakup Altar Triptych, Lilin 7 hari, Rosario & Novena teks (dengan sakelar Latin), Kalender Orang Kudus, Buku Doa, dan Dinding Komunitas.',
    paidCardLabel: 'Audio Paduan Suara Offline, Ruang Vigili Pribadi (25 orang), Kartu 300 DPI, dan 10 Kunci Persaudaraan termasuk dalam Kit Vigili ($4,99 USD sekali bayar, 30 hari) dan Penjaga Keluarga ($7,99 USD/bulan atau $69 USD/tahun).',
  },
  sw: {
    metaTitle: 'Masharti, Faragha & Utunzaji | LumenPax',
    metaDesc: 'Mfumo wa kimaadili, usanifu wa Zero-Knowledge na mfumo pacha wa uwazi wa LumenPax.',
    backCustodios: 'Walinzi',
    versionBadge: 'Toleo 1.0 — 2026',
    tabPrivacy: '1. Faragha',
    tabTerms: '2. Masharti',
    tabStewardship: '3. Utunzaji',
    headerBadge: 'LumenPax — Uwazi wa Kiliturujia',
    title: 'Masharti, Faragha & Utunzaji',
    subtitle: 'Mfumo wa kimaadili, uhuru wa data na uwazi wa mfumo pacha wa LumenPax.',
    stewardshipTitle: '3. Ilani ya Kisheria, Asili & Utunzaji',
    stewardshipTag: 'Uwazi, Malipo & Uhuru',
    stewardshipIntro: 'Udugu wa Kikristo unahitaji uwazi kamili kuhusu hadhi ya kisheria, malipo na mipaka ya huduma za bure:',
    p1Title: 'Mpango Huru wa Walei (Hauondolewi Kodi):',
    p1Desc: 'LumenPax ni mradi huru wa walei bila uhusiano wa kitaasisi na Kiti Kitakatifu au majimbo. Michango huendesha miundombinu na si misaada inayopunguzwa kodi.',
    p2Title: 'Kadi, Pochi & Sarafu za Kidijitali (USDT / USDC):',
    p2Desc: 'Tunapokea kadi, Apple Pay / Google Pay na USDT / USDC. Malipo ya USDT/USDC hayarudishwi yakishathibitishwa.',
    p3Title: 'Kughairi Bila Adhabu:',
    p3Desc: 'Mlinzi wa Familia ($7.99 USD/mwezi au $69 USD/mwaka) inaweza kughairiwa wakati wowote bila adhabu. Kifurushi cha Kesha ($4.99 USD) ni malipo ya mara moja ya siku 30 bila usasishaji.',
    p4Title: 'Utoaji wa Papo Hapo wa Bidhaa za Kidijitali:',
    p4Desc: 'Funguo fiche (LUMEN-XXXX), Vyumba vya Kesha (watu 25), Kumbukumbu za 300 DPI, Sauti ya Kwaya Offline na Funguo 10 hutolewa papo hapo na hazirejeshwi isipokuwa kwa sheria.',
    p5Title: 'Punguzo la Kiotomatiki:',
    p5Desc: 'Ukiboresha kutoka Kifurushi cha Kesha ($4.99 USD) hadi Mlinzi wa Familia, $4.99 USD hupunguzwa kiotomatiki.',
    freeCardTitle: 'Ufikiaji wa Bure kwa Wote vs. Mipango ya Utunzaji:',
    freeCardDesc: 'Ufikiaji wa Bure unajumuisha Madhabahu, Mshumaa wa siku 7, Rozari na Novena za maandishi (na swichi ya Kilatini), Watakatifu, Kitabu cha Sala na Ukuta wa Jamii.',
    paidCardLabel: 'Sauti ya Kwaya Offline, Vyumba vya Kesha (watu 25), Kumbukumbu za 300 DPI na Funguo 10 za Kidugu zipo kwenye Kifurushi cha Kesha ($4.99 USD mara moja, siku 30) na Mlinzi wa Familia ($7.99 USD/mwezi au $69 USD/mwaka).',
  },
  hr: {
    metaTitle: 'Uvjeti, Privatnost & Održavanje | LumenPax',
    metaDesc: 'Etički okvir, Zero-Knowledge arhitektura i transparentni dvojni model svetišta LumenPax.',
    backCustodios: 'Čuvari',
    versionBadge: 'Verzija 1.0 — 2026',
    tabPrivacy: '1. Privatnost',
    tabTerms: '2. Uvjeti',
    tabStewardship: '3. Održavanje',
    headerBadge: 'LumenPax — Liturgijska Transparentnost',
    title: 'Uvjeti, Privatnost & Održavanje',
    subtitle: 'Etički okvir, suverenitet podataka i transparentni dvojni model LumenPax-a.',
    stewardshipTitle: '3. Pravna Obavijest, Narav Inicijative & Održavanje',
    stewardshipTag: 'Transparentnost, Plaćanja & Neovisnost',
    stewardshipIntro: 'Kršćansko bratstvo počiva na istini. Navodimo pravni status, uvjete plaćanja te jasnu granicu između besplatnog pristupa i modela održavanja:',
    p1Title: 'Neovisna Laička Inicijativa (Bez Poreznih Olakšica):',
    p1Desc: 'LumenPax je privatni laički tehnološki projekt bez organske veze sa Svetom Stolicom ili biskupijama. Prilozi održavaju infrastrukturu i nisu porezno odbitne donacije.',
    p2Title: 'Kartice, Novčanici i Kriptovalute (USDT / USDC):',
    p2Desc: 'Prihvaćamo kartice, Apple Pay / Google Pay te USDT / USDC. Transakcije u USDT/USDC su nepovratne nakon potvrde na blockchainu.',
    p3Title: 'Otkazivanje bez Penala:',
    p3Desc: 'Obiteljski Čuvar ($7,99 USD/mj. ili $69 USD/god.) može se otkazati u bilo kojem trenutku bez penala. Paket Bdijenja ($4,99 USD) je jednokratno plaćanje za 30 dana bez obnove.',
    p4Title: 'Trenutna Isporuka Digitalnih Dobara:',
    p4Desc: 'Anonimni ključevi (LUMEN-XXXX), Sobe Bdijenja (25 osoba), Uspomene u 300 DPI, Offline Zborski Audio i 10 Bratskih Ključeva isporučuju se odmah i nisu povratni osim kad zakon to nalaže.',
    p5Title: 'Automatski Popust za Nadogradnju:',
    p5Desc: 'Prelaskom s aktivnog Paketa Bdijenja ($4,99 USD) na Obiteljskog Čuvara automatski se odbija $4,99 USD.',
    freeCardTitle: 'Besplatni Univerzalni Pristup vs. Paketi Održavanja:',
    freeCardDesc: 'Besplatni pristup uključuje Triptih Oltar, 7-dnevnu Svijeću, tekstualnu Krunicu i Devetnice (s prekidačem za latinski), dinamički Kalendar Svetaca, Molitvenik i Zid Zajednice.',
    paidCardLabel: 'Offline Zborski Audio, Privatne Sobe Bdijenja (25 osoba), Uspomene u 300 DPI i 10 Bratskih Ključeva dio su Paketa Bdijenja ($4,99 USD jednokratno, 30 dana) i Obiteljskog Čuvara ($7,99 USD/mj. ili $69 USD/god.).',
  },
  ht: {
    metaTitle: 'Kondisyon, Konfidansyalite & Soutyen | LumenPax',
    metaDesc: 'Kad etik, achitekti Zero-Knowledge ak modèl doub soutyen transparan LumenPax la.',
    backCustodios: 'Koustòd',
    versionBadge: 'Vèsyon 1.0 — 2026',
    tabPrivacy: '1. Konfidansyalite',
    tabTerms: '2. Kondisyon',
    tabStewardship: '3. Soutyen',
    headerBadge: 'LumenPax — Transparans Litijik',
    title: 'Kondisyon, Konfidansyalite & Soutyen',
    subtitle: 'Kad etik, souverènte done ak modèl doub soutyen transparan LumenPax la.',
    stewardshipTitle: '3. Avi Legal, Nati Inisyativ la & Soutyen',
    stewardshipTag: 'Transparans, Peman & Endepandans',
    stewardshipIntro: 'Fratènite kretyen mande tout verite. Men estati legal LumenPax, kondisyon peman ak diferans ant aksè gratis ak fòmil soutyen yo:',
    p1Title: 'Inisyativ Layik Endepandan (Pa Dediktib nan Taks):',
    p1Desc: 'LumenPax se yon pwojè prive fidèl layik san lyen òganik ak Sentesyèj oswa dyosèz yo. Kontribisyon yo soutni enfrastrikti a epi yo pa donasyon ki dediktib nan enpo.',
    p2Title: 'Kat, Bous Dijital & Kriptomonnen (USDT / USDC):',
    p2Desc: 'Nou aksepte kat bankè, Apple Pay / Google Pay ak USDT / USDC. Peman USDT/USDC pa ka retounen yon fwa yo konfime sou blockchain lan.',
    p3Title: 'Anilasyon San Penalite:',
    p3Desc: 'Koustòd Fanmi ($7,99 USD/mwa oswa $69 USD/ane) ka anile nenpòt ki lè san penalite. Twous Veye ($4,99 USD) se yon peman yon sèl fwa pou 30 jou san renouvèlman.',
    p4Title: 'Livrezon Imedya Byen Dijital:',
    p4Desc: 'Kle anonim (LUMEN-XXXX), Sal Veye (25 moun), Souvni 300 DPI, Odyo Koral San Entènèt ak 10 Kle Fratènèl yo aktive tousuit apre peman epi yo pa ranbousab sòf si lalwa egzije sa.',
    p5Title: 'Rabè Otomatik:',
    p5Desc: 'Lè w pase soti nan yon Twous Veye aktif ($4,99 USD) pou ale nan Koustòd Fanmi, $4,99 USD dedui otomatikman.',
    freeCardTitle: 'Aksè Inivèsèl Gratis vs. Fòmil Soutyen:',
    freeCardDesc: 'Aksè Gratis la kouvri Otèl Triptik la, Balèn 7 jou a, Sen Rozè ak Novèn an tèks (ak bouton Laten), Kalendriye Sen yo, Liv Lapriyè ak Mi Kominote a.',
    paidCardLabel: 'Odyo Koral San Entènèt, Sal Veye Prive (25 moun), Souvni 300 DPI ak 10 Kle Fratènèl fè pati Twous Veye ($4,99 USD yon sèl fwa, 30 jou) ak Koustòd Fanmi ($7,99 USD/mwa oswa $69 USD/ane).',
  },
  la: {
    metaTitle: 'Leges, Secretum & Sustentatio | LumenPax',
    metaDesc: 'Ordo ethicus, architectura Zero-Knowledge et ratio duplex sustentationis LumenPax.',
    backCustodios: 'Custodes',
    versionBadge: 'Editio 1.0 — 2026',
    tabPrivacy: '1. Secretum',
    tabTerms: '2. Leges',
    tabStewardship: '3. Sustentatio',
    headerBadge: 'LumenPax — Perspicuitas Liturgica',
    title: 'Leges, Secretum & Sustentatio',
    subtitle: 'Ordo ethicus, tutela datorum et perspicuitas rationis duplicis LumenPax.',
    stewardshipTitle: '3. Monitum Legale, Natura Operis & Sustentatio',
    stewardshipTag: 'Perspicuitas, Solutiones & Libertas',
    stewardshipIntro: 'Fraternitas christiana claritatem postulat. Hic statum legalem LumenPax, conditiones solutionis et distinctionem inter aditum gratuitum et sustentationem declaramus:',
    p1Title: 'Inceptum Laicorum Independens (Sine Deductione Tributaria):',
    p1Desc: 'LumenPax est opus privatum fidelium laicorum sine nexu organico cum Sancta Sede vel dioecesibus. Oblationes infrastructuram sustinent neque sunt donationes tributo deducibiles.',
    p2Title: 'Chartae, Marsupia & Cryptomonetae (USDT / USDC):',
    p2Desc: 'Accipimus chartas argentarias, Apple Pay / Google Pay et USDT / USDC. Translationes USDT/USDC post confirmationem irreversibiles sunt.',
    p3Title: 'Abrogatio Sine Poena:',
    p3Desc: 'Custos Familiaris ($7,99 USD/mense vel $69 USD/anno) quovis tempore sine poena abrogari potest. Apparatus Vigiliarum ($4,99 USD) est solutio semel facta pro 30 diebus sine renovatione.',
    p4Title: 'Traditio Immediata Bonorum Digitalium:',
    p4Desc: 'Claves anonymae (LUMEN-XXXX), Conclavia Vigiliarum (25 personae), Monumenta 300 DPI, Audio Chorale Sine Reti et 10 Claves Fraternae statim traduntur neque restituuntur nisi lege cogente.',
    p5Title: 'Deductio Automatica:',
    p5Desc: 'Qui ex Apparatu Vigiliarum activo ($4,99 USD) ad Custodem Familiarem transit, deductionem $4,99 USD automatice accipit.',
    freeCardTitle: 'Aditus Universalis Gratuitus vs. Sustentationes:',
    freeCardDesc: 'Aditus Gratuitus perpetuo comprehendit Altare Triptychum, Cereum 7 dierum, Rosarium et Novenas scriptas (cum commutatore Latino), Sanctoralem dynamicum, Enchiridion et Murum Communitatis.',
    paidCardLabel: 'Audio Chorale Sine Reti, Conclavia Privata Vigiliarum (25 personae), Monumenta 300 DPI et 10 Claves Fraternae ad Apparatum Vigiliarum ($4,99 USD semel, 30 dies) et Custodem Familiarem ($7,99 USD/mense vel $69 USD/anno) pertinent.',
    laPrivacy: {
      title: '1. Ratio Secreti & Architectura Zero-Knowledge',
      tag: 'Tutela Datorum & Nullum Vestigium',
      intro: 'LumenPax ab initio ut locus sacer silentii interioris conditum est. Oratio tua cum Deo secreto intimo servatur sub principio Zero-Knowledge.',
      p1Title: 'Nulla Cookies Tertiorum & Nulla Praeconia:',
      p1Desc: 'Nulla instrumenta vestigationis aut praeconia inserimus nec mores fidelium vendimus.',
      p2Title: 'Sine Inscriptione Epistularum vel Tesserarum:',
      p2Desc: 'Nullam inscriptionem aut numerum telephonicum petimus; sessio tua per tessera cryptographica locali servatur.',
      p3Title: 'Depositio Localis & Datorum Custodia:',
      p3Desc: 'Intentiones privatae in instrumento tuo manent; petitiones publicae in Muro Communitatis sub signo anonymo moderantur.',
      p4Title: 'Secretum in Solutionibus:',
      p4Desc: 'Transactiones pecuniariae separatim tractantur et per signum opacum (user_token) instrumenti tui sine nominibus publicis ligantur.',
    },
    laTerms: {
      title: '2. Leges & Conditiones Usus Sanctuarii',
      tag: 'Convictus Sacer & Murus Communitatis',
      intro: 'Ingressus in LumenPax observantiam harum normarum fraternum ad pacem et veritatem liturgicam servandam implicat.',
      p1Title: 'Finis Devotionalis & Sacer:',
      p1Desc: 'LumenPax soli orationi christianae et communioni ecclesiali secundum doctrinam Ecclesiae Catholicae destinatur, prohibito omni quaestu mercatorio.',
      p2Title: 'Regulae Muri Intercessionis:',
      p2Desc: 'Petitiones dignae et veraces sunto, sine datis alienis, odio vel verbis profanis.',
      p3Title: 'Custodia Pacis Communitaria:',
      p3Desc: 'Quaelibet petitio publica notam moderationis habet; post 3 delationes ad recognitionem occultatur.',
      p4Title: 'Disponibilitas Operis (As-is):',
      p4Desc: 'Servitium prout est sine cautione perpetuae interruptionis praebetur.',
      p5Title: 'Proprietas Intellectualis & Ars Sacra:',
      p5Desc: 'Ars sacra, codex et cantus chorales ad proiectum pertinent vel sub licentiis publicis cum reverentia adhibentur.',
    },
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const meta = LEGAL_I18N[locale] || LEGAL_I18N.es;
  const { buildLocaleAlternates } = await import('@/i18n');
  return {
    title: meta.metaTitle,
    description: meta.metaDesc,
    alternates: buildLocaleAlternates(locale, '/legales'),
  };
}

export default async function LegalesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const lDict = dict.Legal || {};
  const t = LEGAL_I18N[locale] || LEGAL_I18N.es;
  const isLatin = locale === 'la';

  const privacyTitle = isLatin && t.laPrivacy ? t.laPrivacy.title : lDict.privacy_title || '1. Política de Privacidad & Arquitectura Zero-Knowledge';
  const privacyTag = isLatin && t.laPrivacy ? t.laPrivacy.tag : lDict.privacy_tag || 'Soberanía de Datos & Cero Rastreo';
  const privacyIntro = isLatin && t.laPrivacy ? t.laPrivacy.intro : lDict.privacy_intro || 'LumenPax ha sido concebido desde sus cimientos arquitectónicos como un espacio sagrado de recogimiento interior. Operamos bajo un principio estricto de Conocimiento Cero (Zero-Knowledge).';
  const privacyP1Title = isLatin && t.laPrivacy ? t.laPrivacy.p1Title : lDict.privacy_p1_title || 'Cero Cookies de Terceros y Cero Publicidad:';
  const privacyP1Desc = isLatin && t.laPrivacy ? t.laPrivacy.p1Desc : lDict.privacy_p1_desc || 'No insertamos píxeles de seguimiento, telemetría invasiva ni analítica publicitaria de terceros.';
  const privacyP2Title = isLatin && t.laPrivacy ? t.laPrivacy.p2Title : lDict.privacy_p2_title || 'Sin Registro de Correos ni Contraseñas:';
  const privacyP2Desc = isLatin && t.laPrivacy ? t.laPrivacy.p2Desc : lDict.privacy_p2_desc || 'LumenPax no solicita tu correo electrónico ni credenciales para orar. Tu sesión es 100% anónima mediante token criptográfico local.';
  const privacyP3Title = isLatin && t.laPrivacy ? t.laPrivacy.p3Title : lDict.privacy_p3_title || 'Almacenamiento Local y Datos en Servidor:';
  const privacyP3Desc = isLatin && t.laPrivacy ? t.laPrivacy.p3Desc : lDict.privacy_p3_desc || 'Las intenciones privadas residen en tu dispositivo. Las publicadas en el Muro Comunitario se asocian únicamente a un token anónimo.';
  const privacyP4Title = isLatin && t.laPrivacy ? t.laPrivacy.p4Title : lDict.privacy_p4_title || 'Privacidad en Pasarelas de Pago:';
  const privacyP4Desc = isLatin && t.laPrivacy ? t.laPrivacy.p4Desc : lDict.privacy_p4_desc || 'La pasarela procesa la transacción de forma aislada mediante un identificador opaco (user_token) sin exponer tu identidad.';

  const termsTitle = isLatin && t.laTerms ? t.laTerms.title : lDict.terms_title || '2. Términos y Condiciones de Uso del Santuario';
  const termsTag = isLatin && t.laTerms ? t.laTerms.tag : lDict.terms_tag || 'Convivencia Sacra & Muro Comunitario';
  const termsIntro = isLatin && t.laTerms ? t.laTerms.intro : lDict.terms_intro || 'El acceso a LumenPax implica la aceptación de estas normas fraternas para resguardar la paz y veracidad litúrgica.';
  const termsP1Title = isLatin && t.laTerms ? t.laTerms.p1Title : lDict.terms_p1_title || 'Propósito Devocional y Sagrado:';
  const termsP1Desc = isLatin && t.laTerms ? t.laTerms.p1Desc : lDict.terms_p1_desc || 'LumenPax está destinado exclusivamente a la oración cristiana y comunión eclesial en fidelidad a la Iglesia Católica.';
  const termsP2Title = isLatin && t.laTerms ? t.laTerms.p2Title : lDict.terms_p2_title || 'Reglas del Muro de Intercesión:';
  const termsP2Desc = isLatin && t.laTerms ? t.laTerms.p2Desc : lDict.terms_p2_desc || 'Las peticiones deben ser dignas, respetuosas y verídicas, sin datos personales de terceros ni lenguaje ofensivo.';
  const termsP3Title = isLatin && t.laTerms ? t.laTerms.p3Title : lDict.terms_community_title || 'Cuidado Comunitario de la Paz:';
  const termsP3Desc = (isLatin && t.laTerms ? t.laTerms.p3Desc : lDict.terms_community_desc || 'Cada tarjeta pública cuenta con un botón discreto de reporte comunitario. Si acumula 3 reportes, se oculta preventivamente hasta su revisión.').replace(/⚑\s*/g, '');
  const termsP4Title = isLatin && t.laTerms ? t.laTerms.p4Title : lDict.terms_p4_title || 'Disponibilidad del Servicio (Tal cual / As-is):';
  const termsP4Desc = isLatin && t.laTerms ? t.laTerms.p4Desc : lDict.terms_p4_desc || 'Servicio ofrecido "tal cual" (as-is), sin garantías de disponibilidad ininterrumpida.';
  const termsP5Title = isLatin && t.laTerms ? t.laTerms.p5Title : lDict.terms_p5_title || 'Propiedad Intelectual y Arte Sacro:';
  const termsP5Desc = isLatin && t.laTerms ? t.laTerms.p5Desc : lDict.terms_p5_desc || 'El arte sacro, código y pistas corales son propiedad del proyecto o se emplean bajo licencias respetuosas.';

  return (
    <main className="min-h-[100dvh] flex flex-col font-sans bg-[#FDFBF7] dark:bg-[#121214] text-[#111113] dark:text-[#F4F4F5] transition-colors duration-300 pb-28">
      {/* 1. BARRA SUPERIOR DE NAVEGACIÓN LITÚRGICA */}
      <header className="sticky top-0 z-40 bg-[#FDFBF7]/95 dark:bg-[#121214]/95 backdrop-blur-md border-b border-[#E5DFD3] dark:border-[#27272A] px-4 py-3 transition-colors">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          <Link
            href={`/${locale}/ajustes`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-[#78530D] dark:text-[#E5C158] hover:text-[#111113] dark:hover:text-white py-1.5 px-2.5 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-all cursor-pointer"
          >
            <ChevronLeft size={18} className="text-[#78530D] dark:text-[#E5C158]" />
            <span>{t.backCustodios}</span>
          </Link>

          <span className="text-xs sm:text-sm font-mono text-[#3F3F46] dark:text-[#E4E4E7] border border-[#E5DFD3] dark:border-[#27272A] bg-[#F3EFE6] dark:bg-[#18181B] px-3 py-1 rounded-full font-semibold lining-nums tabular-nums">
            {t.versionBadge}
          </span>
        </div>

        {/* 3 pestañas visibles en fila única (grid-cols-3) con persistencia en URL (?tab= + #hash) */}
        <Suspense
          fallback={
            <nav aria-label={t.title} className="max-w-3xl mx-auto pt-2.5 pb-1 grid grid-cols-3 gap-2">
              <a
                href="#privacidad"
                className="min-w-0 min-h-[44px] px-2 sm:px-3 py-2 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#3F3F46] text-[#111113] dark:text-[#F4F4F5] flex flex-wrap items-center justify-center gap-1.5 text-[clamp(11px,2.9vw,14px)] font-semibold tracking-wide text-center leading-snug shadow-2xs lining-nums tabular-nums break-words"
              >
                <ShieldCheck size={15} aria-hidden="true" className="text-[#78530D] dark:text-[#D4AF37] shrink-0 hidden sm:inline" />
                <span className="break-words leading-snug">{t.tabPrivacy}</span>
              </a>
              <a
                href="#terminos"
                className="min-w-0 min-h-[44px] px-2 sm:px-3 py-2 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#3F3F46] text-[#111113] dark:text-[#F4F4F5] flex flex-wrap items-center justify-center gap-1.5 text-[clamp(11px,2.9vw,14px)] font-semibold tracking-wide text-center leading-snug shadow-2xs lining-nums tabular-nums break-words"
              >
                <Scale size={15} aria-hidden="true" className="text-[#78530D] dark:text-[#D4AF37] shrink-0 hidden sm:inline" />
                <span className="break-words leading-snug">{t.tabTerms}</span>
              </a>
              <a
                href="#sostenimiento"
                className="min-w-0 min-h-[44px] px-2 sm:px-3 py-2 rounded-xl bg-[#F3EFE6] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#3F3F46] text-[#111113] dark:text-[#F4F4F5] flex flex-wrap items-center justify-center gap-1.5 text-[clamp(11px,2.9vw,14px)] font-semibold tracking-wide text-center leading-snug shadow-2xs lining-nums tabular-nums break-words"
              >
                <HeartHandshake size={15} aria-hidden="true" className="text-[#78530D] dark:text-[#D4AF37] shrink-0 hidden sm:inline" />
                <span className="break-words leading-snug">{t.tabStewardship}</span>
              </a>
            </nav>
          }
        >
          <LegalTabsNav
            title={t.title}
            tabPrivacy={t.tabPrivacy}
            tabTerms={t.tabTerms}
            tabStewardship={t.tabStewardship}
          />
        </Suspense>
      </header>

      {/* 2. ENCABEZADO MONOLÍTICO */}
      <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 pt-8 pb-6 text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/10 dark:bg-[#D4AF37]/15 px-4 py-1.5 rounded-full border border-[#78530D]/25 dark:border-[#D4AF37]/30">
          <ShieldCheck size={14} />
          <span>{t.headerBadge}</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111113] dark:text-[#F4F4F5] leading-tight">
          {t.title}
        </h1>

        <p className="text-base sm:text-lg font-serif italic text-[#3F3F46] dark:text-[#E4E4E7] max-w-xl mx-auto leading-relaxed">
          {t.subtitle}
        </p>
      </div>

      {/* 3. SECCIONES ANCLA */}
      <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 space-y-10">
        {/* SECCIÓN 1: POLÍTICA DE PRIVACIDAD (ZERO-KNOWLEDGE) */}
        <section id="privacidad" className="scroll-mt-32 space-y-5">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#F3EFE6] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#27272A] space-y-6 shadow-sm transition-colors">
            <div className="flex items-center gap-3 border-b border-[#E5DFD3] dark:border-[#27272A] pb-4">
              <div className="w-10 h-10 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#3F3F46] flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] shadow-2xs shrink-0">
                <ShieldCheck size={22} />
              </div>
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#111113] dark:text-[#F4F4F5] lining-nums tabular-nums">
                  {privacyTitle}
                </h2>
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#78530D] dark:text-[#E5C158]">
                  {privacyTag}
                </span>
              </div>
            </div>

            <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed font-sans">
              {privacyIntro}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/80 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#D4AF37]">
                  <EyeOff size={18} className="shrink-0" />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide text-[#111113] dark:text-[#F4F4F5]">
                    {privacyP1Title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                  {privacyP1Desc}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/80 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#D4AF37]">
                  <Lock size={18} className="shrink-0" />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide text-[#111113] dark:text-[#F4F4F5]">
                    {privacyP2Title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed lining-nums tabular-nums">
                  {privacyP2Desc}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/80 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#D4AF37]">
                  <HardDrive size={18} className="shrink-0" />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide text-[#111113] dark:text-[#F4F4F5]">
                    {privacyP3Title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                  {privacyP3Desc}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/80 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#D4AF37]">
                  <CreditCard size={18} className="shrink-0" />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide text-[#111113] dark:text-[#F4F4F5]">
                    {privacyP4Title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                  {privacyP4Desc}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 2: TÉRMINOS Y CONDICIONES DE USO */}
        <section id="terminos" className="scroll-mt-32 space-y-5">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#F3EFE6] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#27272A] space-y-6 shadow-sm transition-colors">
            <div className="flex items-center gap-3 border-b border-[#E5DFD3] dark:border-[#27272A] pb-4">
              <div className="w-10 h-10 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#3F3F46] flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] shadow-2xs shrink-0">
                <Scale size={22} />
              </div>
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#111113] dark:text-[#F4F4F5] lining-nums tabular-nums">
                  {termsTitle}
                </h2>
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#78530D] dark:text-[#E5C158]">
                  {termsTag}
                </span>
              </div>
            </div>

            <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed font-sans">
              {termsIntro}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/80 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#D4AF37]">
                  <Church size={18} className="shrink-0" />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide text-[#111113] dark:text-[#F4F4F5]">
                    {termsP1Title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                  {termsP1Desc}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/80 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#D4AF37]">
                  <Users size={18} className="shrink-0" />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide text-[#111113] dark:text-[#F4F4F5]">
                    {termsP2Title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                  {termsP2Desc}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/80 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#D4AF37]">
                  <ShieldAlert size={18} className="shrink-0" />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide text-[#111113] dark:text-[#F4F4F5]">
                    {termsP3Title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed lining-nums tabular-nums">
                  {termsP3Desc}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/80 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#D4AF37]">
                  <Clock size={18} className="shrink-0" />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide text-[#111113] dark:text-[#F4F4F5]">
                    {termsP4Title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                  {termsP4Desc}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/80 border border-[#E5DFD3] dark:border-[#27272A] space-y-2 sm:col-span-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#D4AF37]">
                  <FileText size={18} className="shrink-0" />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide text-[#111113] dark:text-[#F4F4F5]">
                    {termsP5Title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                  {termsP5Desc}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 3: AVISO LEGAL, NATURALEZA DE LA INICIATIVA & SOSTENIMIENTO */}
        <section id="sostenimiento" className="scroll-mt-32 space-y-5">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#F3EFE6] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#27272A] space-y-6 shadow-sm transition-colors">
            <div className="flex items-center gap-3 border-b border-[#E5DFD3] dark:border-[#27272A] pb-4">
              <div className="w-10 h-10 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A] border border-[#E5DFD3] dark:border-[#3F3F46] flex items-center justify-center text-[#78530D] dark:text-[#D4AF37] shadow-2xs shrink-0">
                <HeartHandshake size={22} />
              </div>
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#111113] dark:text-[#F4F4F5] lining-nums tabular-nums">
                  {t.stewardshipTitle}
                </h2>
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#78530D] dark:text-[#E5C158]">
                  {t.stewardshipTag}
                </span>
              </div>
            </div>

            <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed font-sans">
              {t.stewardshipIntro}
            </p>

            {/* Tarjeta destacada: Acceso Universal Gratuito vs. Modalidades de Sostenimiento */}
            <div className="p-5 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A] border-2 border-[#78530D]/45 dark:border-[#D4AF37]/45 space-y-3 shadow-2xs">
              <div className="flex items-center gap-2 text-[#78530D] dark:text-[#D4AF37]">
                <Sparkles size={18} className="shrink-0" />
                <h3 className="font-serif text-base sm:text-lg font-bold text-[#111113] dark:text-[#F4F4F5]">
                  {t.freeCardTitle}
                </h3>
              </div>
              <p className="text-sm sm:text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed lining-nums tabular-nums">
                {t.freeCardDesc}
              </p>
              <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed pt-2 border-t border-[#E5DFD3] dark:border-[#3F3F46] lining-nums tabular-nums">
                {t.paidCardLabel}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/80 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#D4AF37]">
                  <Church size={18} className="shrink-0" />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide text-[#111113] dark:text-[#F4F4F5]">
                    {t.p1Title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed lining-nums tabular-nums">
                  {t.p1Desc}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/80 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#D4AF37]">
                  <Wallet size={18} className="shrink-0" />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide text-[#111113] dark:text-[#F4F4F5]">
                    {t.p2Title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed">
                  {t.p2Desc}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/80 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#D4AF37]">
                  <Clock size={18} className="shrink-0" />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide text-[#111113] dark:text-[#F4F4F5]">
                    {t.p3Title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed lining-nums tabular-nums">
                  {t.p3Desc}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/80 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#D4AF37]">
                  <CreditCard size={18} className="shrink-0" />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide text-[#111113] dark:text-[#F4F4F5]">
                    {t.p4Title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed lining-nums tabular-nums">
                  {t.p4Desc}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/80 border border-[#E5DFD3] dark:border-[#27272A] space-y-2 sm:col-span-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#D4AF37]">
                  <Info size={18} className="shrink-0" />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide text-[#111113] dark:text-[#F4F4F5]">
                    {t.p5Title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#3F3F46] dark:text-[#E4E4E7] leading-relaxed lining-nums tabular-nums">
                  {t.p5Desc}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Cierre limpio sin botón duplicado */}
        <footer className="text-center pt-2 pb-4">
          <p className="text-sm font-serif italic text-[#3F3F46] dark:text-[#E4E4E7]">
            LumenPax — Pax et Bonum
          </p>
        </footer>
      </div>
    </main>
  );
}
