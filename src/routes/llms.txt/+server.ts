import type { RequestHandler } from './$types';
import { GOOGLEBOOKS, SHARED_GOOGLEBOOK_PLATFORM } from '#lib/data/googlebooks.js';
import { PUBLISHED_ARTICLES } from '#lib/data/articles.js';
import { SITE_URL } from '#lib/seo.js';

export const GET: RequestHandler = () => {
	const modelLines = GOOGLEBOOKS.map(
		(m) =>
			`- [${m.name}](${SITE_URL}/devices/${m.slug}): $${m.priceUsd.toLocaleString()} US | ${m.formFactor} | ${m.displaySpec} | ${m.processor} (up to ${m.npuTops} TOPS NPU) | ${m.weightDisplay} | ${m.batteryClaim}`
	).join('\n');

	const articleSection =
		PUBLISHED_ARTICLES.length > 0
			? `\n## Published Guides & Reviews\n\n${PUBLISHED_ARTICLES.map(
					(a) => `- [${a.title}](${SITE_URL}/blog/${a.slug}): ${a.excerpt}`
				).join('\n')}\n`
			: '';

	const body = `# GBookInsider

> Independent comparisons, specs and prices for all five Googlebook laptops from Acer, ASUS, Dell (XPS), HP, and Lenovo.

${SHARED_GOOGLEBOOK_PLATFORM.regionalAvailabilityNote}

## Machine-Readable Feeds

- [Full Markdown Dossier](${SITE_URL}/llms-full.txt): Complete specifications, side-by-side comparison table, shared Googlebook OS features, and official manufacturer links in one file.
- [JSON Spec Feed](${SITE_URL}/api/googlebooks.json): Typed JSON dataset of all five official Googlebook laptops and shared platform capabilities.
- [XML Sitemap](${SITE_URL}/sitemap.xml): Full list of canonical URLs.

## Googlebook Laptops

${modelLines}

## Tools & Editorial Standards

- [Side-by-Side Comparator](${SITE_URL}/compare): Compare up to three Googlebook laptops across price, silicon, NPU, display, weight, battery, and ports.
- [About & Methodology](${SITE_URL}/about): Primary source verification and site mission.
- [Editorial Policy](${SITE_URL}/editorial-policy): Source verification, testing standards, and corrections policy.
- [Contact & Corrections](${SITE_URL}/contact): Report hardware specification updates or reach the editorial team.
- [Privacy Policy](${SITE_URL}/privacy) | [Cookie Policy](${SITE_URL}/cookies) | [Terms of Use](${SITE_URL}/terms) | [Affiliate & Independence Disclaimer](${SITE_URL}/disclaimer)
${articleSection}
## Official Sources

- [Googlebook Official Hub](${SHARED_GOOGLEBOOK_PLATFORM.officialSiteUrl})
${GOOGLEBOOKS.map((m) => `- [${m.name} Official Page](${m.officialUrl})`).join('\n')}
`;

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
