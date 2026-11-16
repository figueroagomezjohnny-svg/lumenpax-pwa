import type { Metadata } from 'next';
import InvitacionClient from './InvitacionClient';
import { buildLocaleAlternates } from '@/i18n';
import { getDictionary } from '../dictionaries';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function extractInvitationKey(key?: string | string[]): string {
  return (Array.isArray(key) ? key[0] : key || '').trim().toUpperCase();
}

function buildInvitationTargetHref(
  locale: string,
  paramsObj: Record<string, string | string[] | undefined>
): string {
  const rawRedirect = paramsObj.redirect ?? paramsObj.next;
  const candidate = (Array.isArray(rawRedirect) ? rawRedirect[0] : rawRedirect || '').trim();
  const isSafeLocalPath =
    candidate.startsWith(`/${locale}`) &&
    !candidate.startsWith('//') &&
    !candidate.includes('://') &&
    !candidate.includes('\\');

  const [basePath, existingQuery = ''] = (isSafeLocalPath ? candidate : `/${locale}`).split('?');
  const mergedParams = new URLSearchParams(existingQuery);

  for (const [paramKey, paramVal] of Object.entries(paramsObj)) {
    if (paramKey === 'key' || paramKey === 'redirect' || paramKey === 'next') continue;
    const val = Array.isArray(paramVal) ? paramVal[0] : paramVal;
    if (typeof val === 'string' && val.trim() && !mergedParams.has(paramKey)) {
      mergedParams.set(paramKey, val);
    }
  }

  const qs = mergedParams.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const [{ locale }, resolvedParams, dict] = await Promise.all([
    params,
    searchParams,
    params.then(({ locale: loc }) => getDictionary(loc)),
  ]);
  const invitationKey = extractInvitationKey(resolvedParams.key);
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
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ locale }, resolvedParams, dict] = await Promise.all([
    params,
    searchParams,
    params.then(({ locale: loc }) => getDictionary(loc)),
  ]);
  const invitationKey = extractInvitationKey(resolvedParams.key);
  const targetHref = buildInvitationTargetHref(locale, resolvedParams);

  return (
    <InvitacionClient
      locale={locale}
      invitationKey={invitationKey}
      targetHref={targetHref}
      dict={(dict.Invitation || {}) as Record<string, string>}
    />
  );
}
