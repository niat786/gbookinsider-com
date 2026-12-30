import {
	GOOGLEBOOKS,
	SHARED_GOOGLEBOOK_PLATFORM,
	type GooglebookModel
} from '#lib/data/googlebooks.js';
import { getProductPhoto } from '#lib/data/photos.js';
import type { BlogArticle } from '#lib/data/articles.js';

export const SITE_URL = 'https://gbookinsider.com';
export const SITE_NAME = 'GBookInsider';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/hero-googlebook.jpg`;
export const ROBOTS_INDEX =
	'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
export const ROBOTS_NOINDEX = 'noindex, follow';

export interface FaqItem {
	question: string;
	answer: string;
}

/**
 * Date each page's content last changed. Update an entry only when that page
 * really changes; the sitemap and page data both read from here.
 */
export const PAGE_UPDATED: Record<string, string> = {
	'/': '2026-12-29',
	'/compare': '2026-12-29',
	'/about': '2026-12-29',
	'/editorial-policy': '2026-12-29',
	'/contact': '2026-12-29',
	'/privacy': '2026-12-29',
	'/cookies': '2026-12-29',
	'/terms': '2026-12-29',
	'/disclaimer': '2026-12-29',
	'/devices/acer-googlebook-14': '2026-12-29',
	'/devices/dell-xps-googlebook': '2026-12-29',
	'/devices/lenovo-googlebook-15': '2026-12-29',
	'/devices/asus-googlebook-14': '2026-12-29',
	'/devices/hp-googlebook-14': '2026-12-29'
};

/** Turns an article date such as "Dec 29, 2026" into "2026-12-29". */
export function toIsoDate(value: string): string | undefined {
	const parsed = new Date(`${value} UTC`);
	return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString().slice(0, 10);
}

export const HOME_FAQS: FaqItem[] = [
	{
		question: 'What is a Googlebook?',
		answer:
			"A Googlebook is a laptop that runs Googlebook OS, Google's system that combines Android with parts of ChromeOS. Google works with Acer, ASUS, Dell, HP and Lenovo, who make the laptops. All five first models have Gemini AI features built in."
	},
	{
		question: 'How much does a Googlebook cost?',
		answer:
			'US list prices start at $899 for the Acer Googlebook 14, $999 for the XPS Googlebook, $1,099.99 for the Lenovo Googlebook 15, $1,199.99 for the HP Googlebook 14 with 256 GB of storage, and $1,299 for the ASUS Googlebook 14. Shops often run sales, so check the current price before you buy.'
	},
	{
		question: 'Which Googlebook has the longest battery life?',
		answer:
			"The HP Googlebook 14 has the highest estimate, at up to 19 hours, followed by the XPS Googlebook at up to 18 hours. These are Google's figures from web-browsing tests. Expect less in everyday use."
	},
	{
		question: 'Which Googlebook works with a pen and folds into a tablet?',
		answer:
			'The Acer Googlebook 14. It is the only one of the five with a 360-degree hinge, and it supports USI 2.0 pens, which are sold separately.'
	},
	{
		question: 'Which Googlebooks use Intel and which use Snapdragon?',
		answer:
			'The Acer, ASUS and Lenovo models use Intel Core Ultra chips. The XPS Googlebook and HP Googlebook 14 use the Qualcomm Snapdragon X Elite. The two Snapdragon models have the highest battery estimates.'
	},
	{
		question: 'Can I buy a Googlebook in Pakistan?',
		answer:
			'We have not seen an official launch announced for Pakistan. If you import one, check the warranty terms with the seller first, because cover may not apply outside the country of sale.'
	}
];

/** The build can return a relative or full asset address; always use the live domain. */
export function absoluteUrl(path: string): string {
	return `${SITE_URL}${new URL(path, SITE_URL).pathname}`;
}

/**
 * Safely serialize JSON-LD for embedding inside a <script type="application/ld+json"> tag.
 * Escapes `<` so `</script>` can never break out of the script element.
 */
export function serializeJsonLd(
	data: Record<string, unknown> | Array<Record<string, unknown>>
): string {
	return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function buildOrganizationNode(): Record<string, unknown> {
	return {
		'@type': 'Organization',
		'@id': `${SITE_URL}/#organization`,
		name: SITE_NAME,
		url: SITE_URL,
		logo: `${SITE_URL}/images/logo-512.png`,
		description:
			'Independent comparisons, specs and prices for Googlebook laptops from Acer, ASUS, Dell, HP and Lenovo.',
		publishingPrinciples: `${SITE_URL}/editorial-policy`,
		correctionsPolicy: `${SITE_URL}/editorial-policy#corrections`,
		contactPoint: {
			'@type': 'ContactPoint',
			contactType: 'editorial',
			email: 'editorial@gbookinsider.com',
			url: `${SITE_URL}/contact`
		}
	};
}

export function buildWebPageJsonLd(options: {
	type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
	title: string;
	description: string;
	path: string;
	dateModified?: string;
}): Record<string, unknown> {
	return {
		'@context': 'https://schema.org',
		'@graph': [
			buildOrganizationNode(),
			{
				'@type': options.type ?? 'WebPage',
				'@id': `${SITE_URL}${options.path}#webpage`,
				url: `${SITE_URL}${options.path}`,
				name: options.title,
				description: options.description,
				dateModified: options.dateModified ?? PAGE_UPDATED[options.path],
				isPartOf: { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL },
				publisher: { '@id': `${SITE_URL}/#organization` }
			}
		]
	};
}

export function buildProductJsonLd(model: GooglebookModel): Record<string, unknown> {
	const additionalProperty: Array<Record<string, unknown>> = [
		{ '@type': 'PropertyValue', name: 'Form Factor', value: model.formFactorDetail },
		{ '@type': 'PropertyValue', name: 'Display', value: model.displaySpec },
		{ '@type': 'PropertyValue', name: 'Processor', value: model.processor },
		{ '@type': 'PropertyValue', name: 'NPU', value: `Up to ${model.npuTops} TOPS` },
		{ '@type': 'PropertyValue', name: 'Memory', value: model.ramOptions },
		{ '@type': 'PropertyValue', name: 'Storage', value: model.storageOptions },
		{ '@type': 'PropertyValue', name: 'Weight', value: model.weightDisplay },
		{ '@type': 'PropertyValue', name: 'Rated Battery Life', value: model.batteryClaim },
		{ '@type': 'PropertyValue', name: 'Ports', value: model.ports },
		{ '@type': 'PropertyValue', name: 'Security', value: model.securityChip },
		{ '@type': 'PropertyValue', name: 'Operating System', value: model.osVersion }
	];

	if (model.thicknessMm) {
		additionalProperty.push({
			'@type': 'PropertyValue',
			name: 'Thickness',
			value: model.thicknessMm
		});
	}

	const photo = getProductPhoto(model);

	return {
		'@context': 'https://schema.org',
		'@type': 'Product',
		name: model.name,
		...(photo ? { image: absoluteUrl(photo.url) } : {}),
		description: model.summary,
		category: 'Laptop Computers > Googlebook',
		url: `${SITE_URL}/devices/${model.slug}`,
		sameAs: model.officialUrl,
		brand: {
			'@type': 'Brand',
			name: model.brandName
		},
		offers: {
			'@type': 'Offer',
			priceCurrency: 'USD',
			price: model.priceUsd,
			url: model.priceSourceUrl,
			areaServed: {
				'@type': 'Country',
				name: 'United States'
			}
		},
		additionalProperty
	};
}

export function buildBreadcrumbJsonLd(
	items: Array<{ name: string; path: string }>
): Record<string, unknown> {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: item.name,
			item: `${SITE_URL}${item.path}`
		}))
	};
}

export function buildFaqJsonLd(faqs: FaqItem[]): Record<string, unknown> {
	return {
		'@type': 'FAQPage',
		mainEntity: faqs.map((faq) => ({
			'@type': 'Question',
			name: faq.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: faq.answer
			}
		}))
	};
}

export function buildHomeJsonLd(): Record<string, unknown> {
	return {
		'@context': 'https://schema.org',
		'@graph': [
			buildOrganizationNode(),
			{
				'@type': 'WebSite',
				'@id': `${SITE_URL}/#website`,
				name: SITE_NAME,
				url: SITE_URL,
				publisher: { '@id': `${SITE_URL}/#organization` },
				description:
					'Independent comparisons, specs and prices for Googlebook laptops from Acer, ASUS, Dell, HP and Lenovo.'
			},
			{
				'@type': 'ItemList',
				name: 'Googlebook laptops',
				description: SHARED_GOOGLEBOOK_PLATFORM.regionalAvailabilityNote,
				numberOfItems: GOOGLEBOOKS.length,
				itemListElement: GOOGLEBOOKS.map((model, index) => ({
					'@type': 'ListItem',
					position: index + 1,
					url: `${SITE_URL}/devices/${model.slug}`,
					name: model.name
				}))
			},
			buildFaqJsonLd(HOME_FAQS)
		]
	};
}

export function buildArticleJsonLd(article: BlogArticle): Record<string, unknown> {
	return {
		'@context': 'https://schema.org',
		'@type': 'Article',
		headline: article.title,
		description: article.excerpt,
		datePublished: toIsoDate(article.date),
		dateModified: toIsoDate(article.date),
		image: article.coverImage ? `${SITE_URL}${article.coverImage}` : DEFAULT_OG_IMAGE,
		author: {
			'@type': 'Person',
			name: article.author
		},
		publisher: buildOrganizationNode(),
		mainEntityOfPage: `${SITE_URL}/blog/${article.slug}`
	};
}
