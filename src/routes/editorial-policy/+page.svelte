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

	const title = 'Editorial Policy & Fact-Checking Standards | GBookInsider';
	const description =
		'How GBookInsider verifies hardware specifications and US pricing, separates official specs from hands-on reviews, maintains independence, and handles corrections.';
	const canonicalUrl = `${SITE_URL}/editorial-policy`;

	const pageJsonLd = serializeJsonLd(
		buildWebPageJsonLd({
			type: 'WebPage',
			title,
			description,
			path: '/editorial-policy'
		})
	);
	const breadcrumbJsonLd = serializeJsonLd(
		buildBreadcrumbJsonLd([
			{ name: 'Home', path: '/' },
			{ name: 'Editorial Policy', path: '/editorial-policy' }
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
	title="Editorial Policy"
	subtitle="Our standards for primary-source verification, hardware testing, editorial independence, and corrections."
	updatedAt="December 30, 2026"
>
	<section>
		<h2>1. Primary-source verification</h2>
		<p>
			Every hardware specification on GBookInsider is verified against official manufacturer product pages and Google's published Googlebook documentation, including listings from Acer, ASUS, Dell, HP, and Lenovo. Every device page links directly to its official product listing and notes the source and date of the listed US price so readers can confirm current configurations before buying.
		</p>
		<p>
			When a manufacturer publishes a specification range (such as memory from 16 GB to 64 GB or battery estimates between 16 and 18 hours), we report the full range. Where regional launch dates or local retail availability have not been announced, we state that clearly rather than speculating.
		</p>
	</section>

	<section>
		<h2>2. Published specifications vs. hands-on reviews</h2>
		<p>
			We maintain a clear distinction between manufacturer-published specifications and independent hands-on testing. Battery endurance figures shown in our specification tables are manufacturer or Google estimates and are always labeled as claimed.
		</p>
		<p>
			We publish a full review only after completing dedicated model research or hands-on evaluation. Every review will disclose how the unit was obtained, the exact configuration tested, and the testing criteria used.
		</p>
	</section>

	<section>
		<h2>3. Review units and briefings</h2>
		<p>
			If a manufacturer loans or provides a laptop for evaluation, we disclose that relationship clearly at the top of the article. Manufacturers do not receive pre-publication review of our conclusions, and hardware loans never influence our recommendations.
		</p>
	</section>

	<section id="corrections">
		<h2>4. Corrections and updates</h2>
		<p>
			Laptop configurations, regional SKUs, and retail pricing change over time. If you notice an inaccurate specification, broken manufacturer link, or updated price, email <a href="mailto:editorial@gbookinsider.com">editorial@gbookinsider.com</a> with the model name and a link to the official source. Confirmed corrections are applied promptly, with material updates noted on the affected page.
		</p>
	</section>

	<section>
		<h2>5. Editorial independence</h2>
		<p>
			GBookInsider is an independent publication. No manufacturer, retailer, or third party can pay for placement in our specification matrix, comparison tools, or buying recommendations. Any future commercial or affiliate relationships will be disclosed clearly alongside the relevant links and in our <a href="/disclaimer">Disclaimer &amp; Affiliate Policy</a>.
		</p>
	</section>
</LegalShell>
