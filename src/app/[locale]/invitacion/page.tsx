import type { Metadata } from 'next';
import InvitacionClient from './InvitacionClient';
import { buildLocaleAlternates } from '@/i18n';
import { getDictionary } from '../dictionaries';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function extractInvitationKey(key?: string | string[]): string {
  return (Array.isArray(key) ? key[0] : key || '').trim().toUpperCase();
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ key?: string | string[] }>;
}): Promise<Metadata> {
  const [{ locale }, { key }, dict] = await Promise.all([
    params,
    searchParams,
    params.then(({ locale: loc }) => getDictionary(loc)),
  ]);
  const invitationKey = extractInvitationKey(key);
  const inv = (dict.Invitation || {}) as Record<string, string>;

  const baseTitle = inv.meta_title || 'Invitación Fraterna a la Custodia | LumenPax';
  const title = invitationKey ? `${inv.badge || 'LumenPax'} (${invitationKey}) · LumenPax` : baseTitle;

  const description =
    inv.meta_description ||
    'Has sido invitado a custodiar tu altar católico personal con acceso completo y sin cuentas ni contraseñas.';

  const ogImageUrl = `/api/og/estampa?title=${encodeURIComponent(inv.badge || 'LumenPax')}&text=${encodeURIComponent(description)}&subtitle=${encodeURIComponent(invitationKey || 'LumenPax')}&format=og&locale=${locale}`;

  return {
    title,
    description,
    alternates: buildLocaleAlternates(locale, '/invitacion'),
    openGraph: {
      title,
      description,
      type: 'website',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: baseTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export default async function InvitacionPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ key?: string | string[] }>;
}) {
  const [{ locale }, { key }, dict] = await Promise.all([
    params,
    searchParams,
    params.then(({ locale: loc }) => getDictionary(loc)),
  ]);
  const invitationKey = extractInvitationKey(key);

  return (
    <InvitacionClient
      locale={locale}
      invitationKey={invitationKey}
      dict={(dict.Invitation || {}) as Record<string, string>}
    />
  );
}
