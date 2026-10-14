import type { Metadata } from 'next';
import InvitacionClient from './InvitacionClient';

export const metadata: Metadata = {
  title: 'Llave de Acompañamiento · LumenPax',
  description: 'Has recibido una Llave de Acompañamiento para custodiar un altar de oración en LumenPax.',
};

export default async function InvitacionPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ key?: string | string[] }>;
}) {
  const { locale } = await params;
  const { key } = await searchParams;
  const invitationKey = (Array.isArray(key) ? key[0] : key || '').trim().toUpperCase();

  return <InvitacionClient locale={locale} invitationKey={invitationKey} />;
}
