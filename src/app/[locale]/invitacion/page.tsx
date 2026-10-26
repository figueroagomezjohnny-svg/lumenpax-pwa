import type { Metadata } from 'next';
import InvitacionClient from './InvitacionClient';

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
  const [{ locale }, { key }] = await Promise.all([params, searchParams]);
  const invitationKey = extractInvitationKey(key);

  const title = invitationKey
    ? `Llave de Acompañamiento (${invitationKey}) · LumenPax`
    : 'Llave de Acompañamiento · LumenPax';

  const description =
    'Has recibido una Llave de Acompañamiento para custodiar y sostener un altar de oración en LumenPax.';

  const ogImageUrl = `/api/og/estampa?title=${encodeURIComponent('Llave de Acompañamiento')}&text=${encodeURIComponent(description)}&subtitle=${encodeURIComponent(invitationKey || 'Custodia Sagrada')}&format=og&locale=${locale}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: 'Llave de Custodia LumenPax',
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
  const [{ locale }, { key }] = await Promise.all([params, searchParams]);
  const invitationKey = extractInvitationKey(key);

  return <InvitacionClient locale={locale} invitationKey={invitationKey} />;
}
