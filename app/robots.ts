import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  // Remplace par ton vrai nom de domaine en production (ex: https://autobi.cg)
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://autobi.app';

  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/roadmap',
          '/contact',
          '/legal',
        ],
        disallow: [
          '/dashboard/',
          '/api/',
          '/auth/',
        ],
      },
      // Autorisation explicite des robots d'indexation IA (SEO moderne / GEO)
      {
        userAgent: ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'Google-Extended', 'PerplexityBot'],
        allow: ['/', '/llms.txt'],
        disallow: ['/dashboard/', '/api/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}