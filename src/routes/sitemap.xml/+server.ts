import type { RequestHandler } from './$types';
import { GOOGLEBOOKS } from '#lib/data/googlebooks.js';
import { PUBLISHED_ARTICLES } from '#lib/data/articles.js';
import { PAGE_UPDATED, SITE_URL, toIsoDate } from '#lib/seo.js';

export const GET: RequestHandler = () => {
	const staticPaths = [
		'/',
		'/compare',
		'/about',
		'/editorial-policy',
		'/contact',
		'/privacy',
		'/cookies',
		'/terms',
		'/disclaimer'
	];

	if (PUBLISHED_ARTICLES.length > 0) {
		staticPaths.push('/blog');
	}

	const devicePaths = GOOGLEBOOKS.map((m) => `/devices/${m.slug}`);
	const articlePaths = PUBLISHED_ARTICLES.map((a) => `/blog/${a.slug}`);

	const allPaths = [...staticPaths, ...devicePaths, ...articlePaths];
	const articleDates = new Map(
		PUBLISHED_ARTICLES.map((a) => [`/blog/${a.slug}`, toIsoDate(a.date)])
	);
	const lastmodTag = (path: string) => {
		const date = PAGE_UPDATED[path] ?? articleDates.get(path);
		return date ? `\n    <lastmod>${date}</lastmod>` : '';
	};

	const urls = allPaths
		.map(
			(path) => `  <url>
    <loc>${SITE_URL}${path}</loc>${lastmodTag(path)}
  </url>`
		)
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
