import { NextRequest, NextResponse } from 'next/server';
import { getDailyLiturgy } from '@/lib/liturgy';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const locale = searchParams.get('locale') || 'es';
  const dateParam = searchParams.get('date'); // YYYY-MM-DD from user's local device timezone
  const tzParam = searchParams.get('tz') || undefined;

  let targetDate: Date | undefined = undefined;
  if (dateParam && /^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
    const [y, m, d] = dateParam.split('-').map(Number);
    targetDate = new Date(y, m - 1, d, 12, 0, 0);
  }

  const liturgy = await getDailyLiturgy(locale, targetDate, tzParam);
  return NextResponse.json(liturgy);
}

