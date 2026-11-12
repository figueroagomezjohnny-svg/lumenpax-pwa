import type { Metadata } from 'next';
import Link from 'next/link';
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
  Info
} from 'lucide-react';
import { getDictionary } from '../dictionaries';

export const revalidate = 86400;

const LEGAL_METADATA_TITLES: Record<string, { title: string; description: string }> = {
  es: {
    title: 'Términos, Privacidad & Sostenimiento | LumenPax',
    description: 'Marco ético, arquitectura Zero-Knowledge y transparencia del santuario digital LumenPax.',
  },
  en: {
    title: 'Terms, Privacy & Stewardship | LumenPax',
    description: 'Ethical framework, Zero-Knowledge architecture, and transparency of the LumenPax digital sanctuary.',
  },
  pt: {
    title: 'Termos, Privacidade & Sustento | LumenPax',
    description: 'Marco ético, arquitetura Zero-Knowledge e transparência do santuário digital LumenPax.',
  },
  it: {
    title: 'Termini, Privacy & Sostegno | LumenPax',
    description: 'Quadro etico, architettura Zero-Knowledge e trasparenza del santuario digitale LumenPax.',
  },
  fr: {
    title: 'Conditions, Confidentialité & Soutien | LumenPax',
    description: 'Cadre éthique, architecture Zero-Knowledge et transparence du sanctuaire numérique LumenPax.',
  },
  pl: {
    title: 'Warunki, Prywatność & Wsparcie | LumenPax',
    description: 'Ramy etyczne, architektura Zero-Knowledge i przejrzystość cyfrowego sanktuarium LumenPax.',
  },
  de: {
    title: 'Nutzungsbedingungen, Datenschutz & Unterstützung | LumenPax',
    description: 'Ethischer Rahmen, Zero-Knowledge-Architektur und Transparenz des digitalen Heiligtums LumenPax.',
  },
  tl: {
    title: 'Mga Tuntunin, Privacy at Pagtangkilik | LumenPax',
    description: 'Balangkas na etikal, arkitekturang Zero-Knowledge, at pagiging bukas ng digital na santuwaryo ng LumenPax.',
  },
  ko: {
    title: '이용약관, 개인정보 보호 및 후원 | LumenPax',
    description: 'LumenPax 디지털 성소의 윤리적 기준, 제로 지식(Zero-Knowledge) 아키텍처 및 투명성 안내.',
  },
  vi: {
    title: 'Điều khoản, Quyền riêng tư & Đồng hành | LumenPax',
    description: 'Khuôn khổ đạo đức, kiến trúc Zero-Knowledge và sự minh bạch của đền thánh kỹ thuật số LumenPax.',
  },
  ml: {
    title: 'നിബന്ധനകൾ, സ്വകാര്യത & പരിപാലനം | LumenPax',
    description: 'LumenPax ഡിജിറ്റൽ സങ്കേതത്തിന്റെ ധാർമ്മിക ചട്ടക്കൂടും സീറോ-നോളജ് സുരക്ഷയും സുതാര്യതയും.',
  },
  id: {
    title: 'Ketentuan, Privasi & Dukungan | LumenPax',
    description: 'Kerangka etis, arsitektur Zero-Knowledge, dan transparansi tempat suci digital LumenPax.',
  },
  sw: {
    title: 'Masharti, Faragha na Ulezi | LumenPax',
    description: 'Mfumo wa kimaadili, usanifu wa Zero-Knowledge na uwazi wa patakatifu pa kidijitali pa LumenPax.',
  },
  hr: {
    title: 'Uvjeti, Privatnost i Podrška | LumenPax',
    description: 'Etički okvir, Zero-Knowledge arhitektura i transparentnost digitalnog svetišta LumenPax.',
  },
  ht: {
    title: 'Kondisyon, Konfidansyalite ak Soutyen | LumenPax',
    description: 'Kad etik, achitekti Zero-Knowledge ak transparans sanktyè dijital LumenPax la.',
  },
};

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const meta = LEGAL_METADATA_TITLES[locale] || LEGAL_METADATA_TITLES.es;
  const { buildLocaleAlternates } = await import('@/i18n');
  return {
    title: meta.title,
    description: meta.description,
    alternates: buildLocaleAlternates(locale, '/legales'),
  };
}

export default async function LegalesPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const lDict = dict.Legal || {};

  return (
    <main className="min-h-[100dvh] flex flex-col font-sans bg-[#FDFBF7] dark:bg-[#121214] text-[#1C1917] dark:text-[#F4F4F5] transition-colors duration-300 pb-36">
      {/* 1. BARRA SUPERIOR DE NAVEGACIÓN LITÚRGICA */}
      <header className="sticky top-0 z-40 bg-[#FDFBF7]/90 dark:bg-[#121214]/90 backdrop-blur-md border-b border-[#E5DFD3] dark:border-[#27272A] px-4 py-3 transition-colors">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          <Link
            href={`/${locale}/ajustes`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-[#78530D] dark:text-[#E5C158] hover:text-[#111113] dark:hover:text-white py-1.5 px-2.5 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-all cursor-pointer"
          >
            <ChevronLeft size={18} className="text-[#78530D] dark:text-[#E5C158]" />
            <span>{lDict.back_to_settings || "Volver a Custodia"}</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="text-xs sm:text-sm font-mono text-[#3F3F46] dark:text-[#E4E4E7] border border-[#D6CFC2] dark:border-[#3F3F46] px-3 py-1 rounded-full font-semibold">
              {lDict.last_updated || "Versión 1.0 — Octubre 2026"}
            </span>
          </div>
        </div>

        {/* Barra de anclas directas para lectura rápida */}
        <div className="max-w-3xl mx-auto pt-2 pb-1 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <a
            href="#privacidad"
            className="shrink-0 text-sm font-semibold uppercase tracking-wider px-4 py-2 min-h-[42px] whitespace-nowrap rounded-xl bg-[#F3EFE6] dark:bg-[#18181B] hover:bg-[#EAE4D7] dark:hover:bg-[#27272A] border border-[#D6CFC2] dark:border-[#3F3F46] text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#E5C158] transition-all flex items-center gap-2 shadow-2xs"
          >
            <ShieldCheck size={16} className="text-[#78530D] dark:text-[#E5C158]" />
            <span>{lDict.nav_privacy || "Privacidad Zero-Knowledge"}</span>
          </a>
          <a
            href="#terminos"
            className="shrink-0 text-sm font-semibold uppercase tracking-wider px-4 py-2 min-h-[42px] whitespace-nowrap rounded-xl bg-[#F3EFE6] dark:bg-[#18181B] hover:bg-[#EAE4D7] dark:hover:bg-[#27272A] border border-[#D6CFC2] dark:border-[#3F3F46] text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#E5C158] transition-all flex items-center gap-2 shadow-2xs"
          >
            <Scale size={16} className="text-[#78530D] dark:text-[#E5C158]" />
            <span>{lDict.nav_terms || "Términos de Servicio"}</span>
          </a>
          <a
            href="#sostenimiento"
            className="shrink-0 text-sm font-semibold uppercase tracking-wider px-4 py-2 min-h-[42px] whitespace-nowrap rounded-xl bg-[#F3EFE6] dark:bg-[#18181B] hover:bg-[#EAE4D7] dark:hover:bg-[#27272A] border border-[#D6CFC2] dark:border-[#3F3F46] text-[#111113] dark:text-[#F4F4F5] hover:text-[#78530D] dark:hover:text-[#E5C158] transition-all flex items-center gap-2 shadow-2xs"
          >
            <HeartHandshake size={16} className="text-[#78530D] dark:text-[#E5C158]" />
            <span>{lDict.nav_stewardship || "Aviso Legal & Sostenimiento"}</span>
          </a>
        </div>
      </header>

      {/* 2. ENCABEZADO MONOLÍTICO TIPO CANTERÍA */}
      <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 pt-8 pb-6 text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#78530D] dark:text-[#E5C158] bg-[#D4AF37]/10 dark:bg-[#D4AF37]/15 px-4 py-1.5 rounded-full border border-[#D4AF37]/30">
          <ShieldCheck size={14} />
          <span>{lDict.header_subtitle || "LumenPax — Transparencia Litúrgica"}</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111113] dark:text-[#F4F4F5] leading-tight">
          {lDict.title || "Términos, Privacidad & Sostenimiento"}
        </h1>

        <p className="text-base sm:text-lg font-serif italic text-[#3F3F46] dark:text-[#E4E4E7] max-w-xl mx-auto leading-relaxed">
          {lDict.subtitle || "Marco ético, soberanía de datos y transparencia del santuario digital LumenPax."}
        </p>
      </div>

      {/* 3. SECCIONES ANCLA */}
      <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 space-y-12">
        {/* ======================================================== */}
        {/* SECCIÓN A: POLÍTICA DE PRIVACIDAD (ZERO-KNOWLEDGE) */}
        {/* ======================================================== */}
        <section id="privacidad" className="scroll-mt-28 space-y-5">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#F3EFE6] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#27272A] space-y-6 shadow-sm transition-colors">
            <div className="flex items-center justify-between gap-3 border-b border-[#E5DFD3] dark:border-[#27272A] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#EAE4D7] dark:bg-[#27272A] flex items-center justify-center text-[#78530D] dark:text-[#E5C158] shadow-sm">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                    {lDict.privacy_title || "1. Política de Privacidad & Arquitectura Zero-Knowledge"}
                  </h2>
                  <span className="text-sm font-semibold uppercase tracking-wider text-[#78530D] dark:text-[#E5C158]">
                    {lDict.privacy_tag || "Soberanía de Datos & Cero Rastreo"}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed font-sans">
              {lDict.privacy_intro || "LumenPax ha sido concebido desde sus cimientos arquitectónicos como un espacio sagrado de recogimiento interior. Tu relación con Dios y tu vida de oración pertenecen exclusivamente a tu fuero íntimo. Por ello, operamos bajo un principio estricto de Conocimiento Cero (Zero-Knowledge)."}
            </p>

            {/* Cuadrícula de 4 pilares de privacidad */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/70 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158]">
                  <EyeOff size={18} />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide">
                    {lDict.privacy_p1_title || "Cero Cookies de Terceros y Cero Publicidad:"}
                  </h3>
                </div>
                <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
                  {lDict.privacy_p1_desc || "No insertamos píxeles de seguimiento, herramientas de telemetría invasiva, analítica publicitaria de terceros ni rastreadores de comportamiento. No comercializamos, perfilamos ni cedemos jamás los hábitos de los fieles."}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/70 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158]">
                  <Lock size={18} />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide">
                    {lDict.privacy_p2_title || "Sin Registro de Correos ni Contraseñas:"}
                  </h3>
                </div>
                <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
                  {lDict.privacy_p2_desc || "LumenPax no solicita tu correo electrónico, número telefónico ni credenciales para orar. Tu sesión en el santuario se mantiene de forma 100% anónima mediante un token criptográfico generado localmente en tu propio dispositivo."}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/70 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158]">
                  <HardDrive size={18} />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide">
                    {lDict.privacy_p3_title || "Almacenamiento Local y Datos en Servidor:"}
                  </h3>
                </div>
                <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
                  {lDict.privacy_p3_desc || "Las intenciones no compartidas residen exclusivamente en el almacenamiento local del dispositivo. Las publicadas en el Muro Comunitario se transmiten al servidor para su moderación y se almacenan asociadas a un token anónimo."}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/70 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158]">
                  <CreditCard size={18} />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide">
                    {lDict.privacy_p4_title || "Privacidad en Pasarelas de Pago:"}
                  </h3>
                </div>
                <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
                  {lDict.privacy_p4_desc || "Cuando un bienhechor asume un compromiso voluntario de Custodio, la pasarela financiera procesa la transacción de forma aislada. La vinculación a tu dispositivo se realiza mediante un identificador criptográfico opaco (user_token), sin asociar tu fe a perfiles públicos."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* SECCIÓN B: TÉRMINOS Y CONDICIONES DE USO */}
        {/* ======================================================== */}
        <section id="terminos" className="scroll-mt-28 space-y-5">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#F3EFE6] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#27272A] space-y-6 shadow-sm transition-colors">
            <div className="flex items-center justify-between gap-3 border-b border-[#E5DFD3] dark:border-[#27272A] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#EAE4D7] dark:bg-[#27272A] flex items-center justify-center text-[#78530D] dark:text-[#E5C158] shadow-sm">
                  <Scale size={22} />
                </div>
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                    {lDict.terms_title || "2. Términos y Condiciones de Uso del Santuario"}
                  </h2>
                  <span className="text-sm font-semibold uppercase tracking-wider text-[#78530D] dark:text-[#E5C158]">
                    {lDict.terms_tag || "Convivencia Sacra & Muro Comunitario"}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed font-sans">
              {lDict.terms_intro || "El acceso a LumenPax implica la aceptación de estas normas fraternas, cuyo único propósito es resguardar la santidad, serenidad y veracidad litúrgica de la comunidad de oración."}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/70 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158]">
                  <Church size={18} />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide">
                    {lDict.terms_p1_title || "Propósito Devocional y Sagrado:"}
                  </h3>
                </div>
                <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
                  {lDict.terms_p1_desc || "LumenPax está destinado exclusivamente a la oración cristiana, la intercesión por los afligidos, la devoción mariana y la comunión eclesial en fidelidad a las enseñanzas de la Santa Iglesia Católica. Queda prohibido utilizar la plataforma para fines comerciales, proselitismo ideológico, controversias mundanas o lucro personal."}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/70 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158]">
                  <Users size={18} />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide">
                    {lDict.terms_p2_title || "Reglas del Muro de Intercesión y Círculos:"}
                  </h3>
                </div>
                <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
                  {lDict.terms_p2_desc || "Al compartir peticiones, el usuario se compromete a formular intenciones dignas, respetuosas y verídicas. Queda estrictamente prohibida la inclusión de datos personales de terceros sin su consentimiento, expresiones de odio, lenguaje soez o contenidos contrarios a la doctrina cristiana."}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/70 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158]">
                  <ShieldAlert size={18} />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide">
                    {lDict.terms_community_title || "Cuidado Comunitario de la Paz del Santuario:"}
                  </h3>
                </div>
                <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
                  {lDict.terms_community_desc || "Para resguardar el recogimiento de los fieles, cada tarjeta pública cuenta con un botón discreto de reporte comunitario (⚑ Reportar). Si una petición acumula 3 reportes, se oculta preventivamente del muro público hasta ser revisada de forma exclusiva por el equipo de administración central."}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/70 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158]">
                  <Clock size={18} />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide">
                    {lDict.terms_p4_title || "Disponibilidad del Servicio (Tal cual / As-is):"}
                  </h3>
                </div>
                <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
                  {lDict.terms_p4_desc || "Servicio ofrecido \"tal cual\" (as-is), sin garantías de disponibilidad ininterrumpida. LumenPax no asume responsabilidades contractuales por interrupciones técnicas o contingencias ajenas."}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/70 border border-[#E5DFD3] dark:border-[#27272A] space-y-2 sm:col-span-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158]">
                  <Church size={18} />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide">
                    {lDict.terms_p5_title || "Propiedad Intelectual y Arte Sacro:"}
                  </h3>
                </div>
                <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
                  {lDict.terms_p5_desc || "El arte sacro, el código fuente y las pistas sonoras de audio coral son propiedad del proyecto o se emplean bajo licencias respetuosas de arte sacro y de dominio público con la debida reverencia."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* SECCIÓN C: AVISO LEGAL Y SOSTENIMIENTO */}
        {/* ======================================================== */}
        <section id="sostenimiento" className="scroll-mt-28 space-y-5">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#F3EFE6] dark:bg-[#18181B] border border-[#E5DFD3] dark:border-[#27272A] space-y-6 shadow-sm transition-colors">
            <div className="flex items-center justify-between gap-3 border-b border-[#E5DFD3] dark:border-[#27272A] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#EAE4D7] dark:bg-[#27272A] flex items-center justify-center text-[#78530D] dark:text-[#E5C158] shadow-sm">
                  <HeartHandshake size={22} />
                </div>
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                    {lDict.stewardship_title || "3. Aviso Legal, Naturaleza de la Iniciativa & Sostenimiento"}
                  </h2>
                  <span className="text-sm font-semibold uppercase tracking-wider text-[#78530D] dark:text-[#E5C158]">
                    {lDict.stewardship_tag || "Transparencia & Independencia"}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed font-sans">
              {lDict.stewardship_intro || "La fraternidad y la caridad cristiana se fundamentan en la verdad. A continuación declaramos el estatus legal y la naturaleza de las ofrendas en este santuario digital:"}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/70 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158]">
                  <Church size={18} />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide">
                    {lDict.stewardship_p1_title || "Iniciativa Laica e Independiente:"}
                  </h3>
                </div>
                <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
                  {lDict.stewardship_p1_desc || "Iniciativa privada de fieles laicos, sin vínculo orgánico con la Santa Sede o diócesis particulares."}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/70 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158]">
                  <CreditCard size={18} />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide">
                    {lDict.stewardship_p2_title || "Naturaleza de los Aportes Voluntarios de Custodia:"}
                  </h3>
                </div>
                <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
                  {lDict.stewardship_p2_desc || "Los aportes voluntarios de los Custodios son ofrendas libres para infraestructura y mantenimiento del santuario, y no constituyen donaciones caritativas deducibles (501c3). Pagos en criptomonedas son irreversibles."}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/70 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158]">
                  <Info size={18} />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide">
                    {lDict.stewardship_p3_title || "Tratamiento Fiscal y Descargo:"}
                  </h3>
                </div>
                <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
                  {lDict.stewardship_p3_desc || "Al ser LumenPax un proyecto tecnológico independiente autogestionado, las aportaciones de los Custodios no constituyen donaciones legalmente deducibles de impuestos bajo regímenes de beneficencia o entidades sin ánimo de lucro oficiales, salvo disposición explícita en jurisdicciones concretas."}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FDFBF7] dark:bg-[#27272A]/70 border border-[#E5DFD3] dark:border-[#27272A] space-y-2">
                <div className="flex items-center gap-2 text-[#78530D] dark:text-[#E5C158]">
                  <HeartHandshake size={18} />
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide">
                    {lDict.stewardship_p4_title || "Acceso Universal Gratuito:"}
                  </h3>
                </div>
                <p className="text-base text-[#111113] dark:text-[#F4F4F5] leading-relaxed">
                  {lDict.stewardship_p4_desc || "El acceso al Altar, al Santo Rosario completo con audio coral, al Santoral dinámico, a las oraciones del catecismo y a las causas comunitarias es y será siempre 100% gratuito y sin barreras económicas para todo fiel en cualquier lugar del mundo."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. CIERRE CON RETORNO A CUSTODIA */}
        <div className="text-center pt-4 pb-8 space-y-3">
          <Link
            href={`/${locale}/ajustes`}
            className="inline-flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#78530D] dark:text-[#E5C158] hover:text-[#111113] dark:hover:text-white border border-[#B8B0A0] dark:border-[#3F3F46] hover:border-[#78530D] dark:hover:border-[#E5C158] min-h-[46px] px-6 py-3 rounded-xl transition-all shadow-sm"
          >
            <ChevronLeft size={18} />
            <span>{lDict.back_to_settings || "Volver a Custodia & Sostenimiento"}</span>
          </Link>
          <p className="text-sm text-[#3F3F46] dark:text-[#E4E4E7] font-sans">
            LumenPax — Pax et Bonum
          </p>
        </div>
      </div>
    </main>
  );
}
