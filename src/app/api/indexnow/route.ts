import { NextResponse } from 'next/server';
import { SUPPORTED_LOCALES } from '@/i18n';
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rateLimit';

const INDEXNOW_KEY = 'c94e82dfa54746f398715bd529731206';
const INDEXNOW_HOST = 'www.lumenpax.org';
const INDEXNOW_KEY_LOCATION = 'https://www.lumenpax.org/lumenpax-indexnow-key.txt';

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(ip, 'api_indexnow', 5, 60);
    if (!limit.allowed) {
      return rateLimitResponse('es', limit.resetSeconds);
    }
    const mainRoutes = [
      '',
      '/rezo',
      '/santoral',
      '/parroquias',
      '/intercesion',
      '/comunidad',
      '/ajustes',
      '/devocionario',
      '/novena',
      '/embed/altar',
    ];

    const urlList: string[] = [];
    for (const locale of SUPPORTED_LOCALES) {
      for (const route of mainRoutes) {
        urlList.push(`https://${INDEXNOW_HOST}/${locale}${route}`);
      }
    }

    const payload = {
      host: INDEXNOW_HOST,
      key: INDEXNOW_KEY,
      keyLocation: INDEXNOW_KEY_LOCATION,
      urlList,
    };

    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    const isOk = response.ok || response.status === 200 || response.status === 202;
    const responseText = await response.text().catch(() => '');

    if (!isOk) {
      return NextResponse.json({
        success: false,
        status: response.status,
        message: responseText || 'Error notificando a IndexNow',
        urlCount: urlList.length,
      }, { status: response.status >= 400 && response.status < 600 ? response.status : 500 });
    }

    return NextResponse.json({
      success: true,
      status: response.status,
      message: 'IndexNow notificado con éxito a Bing, Copilot y ChatGPT Search',
      urlCount: urlList.length,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error en IndexNow API:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Error interno al enviar a IndexNow',
    }, { status: 500 });
  }
}
