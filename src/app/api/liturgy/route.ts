import { NextRequest, NextResponse } from 'next/server';
import { getDailyLiturgy } from '@/lib/liturgy';
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rateLimit';
import { resolveTimezone, TIMEZONE_COOKIE } from '@/lib/saints';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const locale = searchParams.get('locale') || 'es';

  const ip = getClientIp(request);
  const limit = checkRateLimit(ip, 'api_liturgy', 60, 60);
  if (!limit.allowed) {
    return rateLimitResponse(locale, limit.resetSeconds);
  }

  const dateParam = searchParams.get('date'); // YYYY-MM-DD from user's local device timezone
  const tzParam = searchParams.get('tz');
  const tzCookie = request.cookies.get(TIMEZONE_COOKIE)?.value;
  const tzHeader = request.headers.get('x-vercel-ip-timezone');
  const country = request.headers.get('x-vercel-ip-country') || request.headers.get('cf-ipcountry');
  const resolvedTz = resolveTimezone(tzHeader, country, tzParam || tzCookie);

  const targetDate = dateParam && /^\d{4}-\d{2}-\d{2}$/.test(dateParam) ? dateParam : undefined;
  const liturgy = await getDailyLiturgy(locale, targetDate, resolvedTz);
  return NextResponse.json(liturgy);
}

