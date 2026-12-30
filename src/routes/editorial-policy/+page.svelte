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

	const title = 'Editorial Policy: Sources, AI Use & Corrections | GBookInsider';
	const description =
		'Where GBookInsider gets its Googlebook specs and prices, how we use AI, how we handle review laptops and how we fix mistakes.';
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
			{ name: 'Editorial & AI Policy', path: '/editorial-policy' }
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
	subtitle="Where our facts come from, how we use AI and how we fix mistakes."
	updatedAt="December 29, 2026"
>
	<section>
		<h2>1. Where our facts come from</h2>
		<p>
			We look first at the laptop maker's own pages and Google's published specs. When we rely on another publication, we link to it. Each model page shows where we saw the price and the date we checked it.
		</p>
	</section>

	<section>
		<h2>2. Specs are not reviews</h2>
		<p>
			We have not tested these laptops ourselves yet. Battery hours are estimates from Google or the maker, and we label them as claimed. Our buying advice is based on published specs and prices.
		</p>
		<p>
			We will call an article a review only after we have used the laptop. Each review will say how we got it, how long we used it and how we tested it.
		</p>
	</section>

	<section>
		<h2>3. Laptops lent to us</h2>
		<p>
			If a company lends or gives us a laptop, we will say so in the article. Companies don't get to approve our coverage.
		</p>
	</section>

	<section>
		<h2>4. How we use AI</h2>
		<p>
			We use AI tools to help write and edit text, organize spec data and build this site. AI can make mistakes. We are responsible for everything we publish, and we link to sources so you can check it.
		</p>
	</section>

	<section id="corrections">
		<h2>5. Fixing mistakes</h2>
		<p>
			Email <a href="mailto:editorial@gbookinsider.com">editorial@gbookinsider.com</a> with a link to the correct information. We fix confirmed mistakes and list important ones here, with the date and what changed.
		</p>
		<p>
			<strong>Corrections so far:</strong> none since launch.
		</p>
	</section>

	<section>
		<h2>6. Independence</h2>
		<p>
			No company pays for a place, a ranking or a positive comment on this site. If that ever changes, or we add affiliate links, we will say so clearly.
		</p>
	</section>
</LegalShell>
