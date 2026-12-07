import type { APIRoute } from 'astro';
import { BREEDS } from '../data/breeds';
import { liveTools } from '../data/tools';

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: 'daily' | 'weekly' | 'monthly';
  priority?: string;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() ?? 'https://petconditionscore.com').replace(/\/$/, '');
  const defaultLastmod = '2026-12-07';

  const staticEntries: SitemapEntry[] = [
    { path: '/', lastmod: defaultLastmod, changefreq: 'weekly', priority: '1.0' },
    { path: '/calculators/', lastmod: defaultLastmod, changefreq: 'weekly', priority: '0.9' },
    { path: '/breeds/', lastmod: defaultLastmod, changefreq: 'weekly', priority: '0.8' },
    { path: '/methodology/', lastmod: defaultLastmod, changefreq: 'monthly', priority: '0.7' },
    { path: '/about/', lastmod: defaultLastmod, changefreq: 'monthly', priority: '0.5' },
    { path: '/contact/', lastmod: defaultLastmod, changefreq: 'monthly', priority: '0.4' },
    { path: '/privacy-policy/', lastmod: defaultLastmod, changefreq: 'monthly', priority: '0.3' },
    { path: '/terms/', lastmod: defaultLastmod, changefreq: 'monthly', priority: '0.3' },
  ];

  const toolEntries: SitemapEntry[] = liveTools().map((tool) => ({
    path: `/calculators/${tool.slug}/`,
    lastmod: tool.dateModified ?? defaultLastmod,
    changefreq: 'monthly',
    priority: tool.tier === 1 ? '0.9' : '0.8',
  }));

  // Only include indexable (verified) breed pages; draft breeds carry `noindex, follow`.
  const breedEntries: SitemapEntry[] = BREEDS.filter((b) => b.verified).map((breed) => ({
    path: `/breeds/${breed.slug}/`,
    lastmod: breed.updatedAt || defaultLastmod,
    changefreq: 'monthly',
    priority: '0.7',
  }));

  const entries = [...staticEntries, ...toolEntries, ...breedEntries];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map((entry) => {
    const loc = escapeXml(base + entry.path);
    return `  <url>
    <loc>${loc}</loc>${entry.lastmod ? `\n    <lastmod>${entry.lastmod}</lastmod>` : ''}${entry.changefreq ? `\n    <changefreq>${entry.changefreq}</changefreq>` : ''}${entry.priority ? `\n    <priority>${entry.priority}</priority>` : ''}
  </url>`;
  })
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
