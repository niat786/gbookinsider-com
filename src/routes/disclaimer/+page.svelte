<script lang="ts">
	import LegalShell from '#lib/components/LegalShell.svelte';
	import {
		DEFAULT_OG_IMAGE,
		ROBOTS_INDEX,
		SITE_NAME,
		SITE_URL,
		buildBreadcrumbJsonLd,
		buildWebPageJsonLd,
		serializeJsonLd
	} from '#lib/seo.js';

	const title = 'Disclaimer & Affiliate Policy | GBookInsider';
	const description =
		'Non-affiliation notice, trademark ownership, product imagery attribution, specification verification, and affiliate disclosure for GBookInsider.';
	const canonicalUrl = `${SITE_URL}/disclaimer`;

	const pageJsonLd = serializeJsonLd(
		buildWebPageJsonLd({
			type: 'WebPage',
			title,
			description,
			path: '/disclaimer'
		})
	);
	const breadcrumbJsonLd = serializeJsonLd(
		buildBreadcrumbJsonLd([
			{ name: 'Home', path: '/' },
			{ name: 'Disclaimer & Affiliate Policy', path: '/disclaimer' }
		])
	);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="robots" content={ROBOTS_INDEX} />
	<link rel="canonical" href={canonicalUrl} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:image" content={DEFAULT_OG_IMAGE} />
	<meta name="twitter:card" content="summary_large_image" />
	{@html `<script type="application/ld+json">${pageJsonLd}</script>`}
	{@html `<script type="application/ld+json">${breadcrumbJsonLd}</script>`}
</svelte:head>

<LegalShell
	title="Disclaimer &amp; Affiliate Policy"
	subtitle="Non-affiliation statement, trademark attribution, product imagery credits, and commercial disclosure."
	updatedAt="December 30, 2026"
>
	<section>
		<h2>1. Non-affiliation statement</h2>
		<p>
			GBookInsider is an independent hardware reference publication. We are not affiliated with, authorized by, endorsed by, or officially connected with Google LLC, Alphabet Inc., Acer Inc., ASUSTeK Computer Inc., Dell Technologies, HP Inc., or Lenovo Group Limited.
		</p>
	</section>

	<section>
		<h2>2. Trademark ownership</h2>
		<p>
			Google, Googlebook, Android, ChromeOS, Gemini, and Titan are trademarks of Google LLC. Acer, ASUS, Dell, XPS, HP, Lenovo, Intel, Core Ultra, Qualcomm, and Snapdragon are trademarks of their respective owners. All trademarks and model names are used strictly for nominative identification and factual hardware comparison.
		</p>
	</section>

	<section>
		<h2>3. Product photography and visual assets</h2>
		<p>
			Product photographs displayed on GBookInsider are attributed to their respective manufacturers and are used solely to identify the hardware models covered. Always refer to official manufacturer product pages for the most up-to-date visual details and regional color options.
		</p>
	</section>

	<section>
		<h2>4. Specifications, pricing, and battery estimates</h2>
		<p>
			Specifications and battery life figures are sourced from official manufacturer documentation and Google's published materials. Battery hours reflect manufacturer estimates under vendor test conditions and will vary with workload, brightness, and configuration. US list prices are verified as of the date noted on each model page and are subject to change by retailers.
		</p>
	</section>

	<section id="affiliate">
		<h2>5. Affiliate disclosure</h2>
		<p>
			GBookInsider does not currently participate in paid affiliate programs, and no brand pays for listing, ranking, or favorable coverage. If affiliate links are introduced in the future, they will be clearly disclosed in accordance with FTC endorsement guidelines adjacent to the relevant links and on this page, without influencing editorial independence.
		</p>
	</section>
</LegalShell>
