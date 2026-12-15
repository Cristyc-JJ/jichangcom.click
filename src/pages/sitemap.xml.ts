import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { BRANDS, VERIFIED_DATE } from '@/data/brands';

const SITE = 'https://jichangcom.click';

const CORE_ROUTES: { path: string; changefreq: string; priority: string }[] = [
  { path: '/', changefreq: 'daily', priority: '1.0' },
  { path: '/recommendation/', changefreq: 'daily', priority: '0.9' },
  { path: '/ranking/', changefreq: 'daily', priority: '0.9' },
  { path: '/brands/', changefreq: 'weekly', priority: '0.9' },
  { path: '/compare/', changefreq: 'weekly', priority: '0.9' },
  { path: '/reviews/', changefreq: 'weekly', priority: '0.8' },
  { path: '/stability/', changefreq: 'weekly', priority: '0.8' },
  { path: '/protocols/', changefreq: 'weekly', priority: '0.8' },
  { path: '/buying-guide/', changefreq: 'weekly', priority: '0.8' },
  { path: '/knowledge/', changefreq: 'weekly', priority: '0.8' },
  { path: '/guides/', changefreq: 'weekly', priority: '0.8' },
  { path: '/faq/', changefreq: 'weekly', priority: '0.7' },
  { path: '/blog/', changefreq: 'daily', priority: '0.8' },
];

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');

  const urls: { loc: string; lastmod: string; changefreq: string; priority: string }[] = [];

  for (const r of CORE_ROUTES) {
    urls.push({
      loc: `${SITE}${r.path}`,
      lastmod: VERIFIED_DATE,
      changefreq: r.changefreq,
      priority: r.priority,
    });
  }

  for (const b of BRANDS) {
    urls.push({
      loc: `${SITE}/brands/${b.slug}/`,
      lastmod: b.verifiedDate,
      changefreq: 'weekly',
      priority: b.isFeaturedTop ? '0.9' : '0.8',
    });
  }

  for (const p of posts) {
    urls.push({
      loc: `${SITE}/blog/${p.id}/`,
      lastmod: p.data.updatedDate,
      changefreq: p.data.isPillar ? 'weekly' : 'monthly',
      priority: p.data.isPillar ? '0.8' : '0.7',
    });
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
