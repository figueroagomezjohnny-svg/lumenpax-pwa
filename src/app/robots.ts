import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const aiAndSearchBots = [
    'Googlebot',
    'Bingbot',
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'PerplexityBot',
    'Google-Extended',
    'Applebot',
  ];

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/*/admin', '/api/admin'],
      },
      ...aiAndSearchBots.map((bot) => ({
        userAgent: bot,
        allow: '/',
        disallow: ['/admin', '/*/admin', '/api/admin'],
      })),
    ],
    sitemap: 'https://www.lumenpax.org/sitemap.xml',
    host: 'https://www.lumenpax.org',
  };
}
