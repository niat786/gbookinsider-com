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
		'GBookInsider is not affiliated with Google or any laptop maker. How we use trademarks, images, prices and affiliate links.';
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
	subtitle="Who we are not, how we use brand names, and how links work."
	updatedAt="December 29, 2026"
>
	<section>
		<h2>1. We are independent</h2>
		<p>
			GBookInsider is not run, approved or sponsored by Google, Acer, ASUS, Dell, HP or Lenovo.
		</p>
	</section>

	<section>
		<h2>2. Trademarks</h2>
		<p>
			Google, Googlebook, Android, ChromeOS and Gemini are trademarks of Google LLC. Acer, ASUS, Dell, XPS, HP, Lenovo, Intel, Snapdragon and other names are trademarks of their owners. We use them only to say which products we mean.
		</p>
	</section>

	<section>
		<h2>3. Images</h2>
		<p>
			Laptop images are illustrations unless a photo credit is shown. Credited photos belong to the maker named. They may not match the real product. See the maker's own page for accurate photos.
		</p>
	</section>

	<section>
		<h2>4. Specs, prices and battery life</h2>
		<p>
			We have not tested these laptops ourselves unless an article says so. Battery hours are estimates published by Google or the maker. Prices are US list prices on the date shown and may have changed.
		</p>
	</section>

	<section id="affiliate">
		<h2>5. Affiliate links</h2>
		<p>
			We don't use affiliate links today, and nobody pays us to list or rank a laptop. If we start earning commission from links, we will say so next to those links and update this page.
		</p>
	</section>
</LegalShell>
