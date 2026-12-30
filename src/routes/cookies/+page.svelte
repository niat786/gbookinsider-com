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

	const title = 'Cookie Policy | GBookInsider';
	const description =
		'GBookInsider sets no advertising or tracking cookies. See the one setting we save in your browser and how to clear it.';
	const canonicalUrl = `${SITE_URL}/cookies`;

	const pageJsonLd = serializeJsonLd(
		buildWebPageJsonLd({
			type: 'WebPage',
			title,
			description,
			path: '/cookies'
		})
	);
	const breadcrumbJsonLd = serializeJsonLd(
		buildBreadcrumbJsonLd([
			{ name: 'Home', path: '/' },
			{ name: 'Cookie Policy', path: '/cookies' }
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
	title="Cookie Policy"
	subtitle="This site sets no advertising or tracking cookies."
	updatedAt="December 29, 2026"
>
	<section>
		<h2>1. What we store on your device</h2>
		<p>
			We store one item, and only if you press the light or dark button:
		</p>
		<ul>
			<li><strong>gbi-theme</strong> remembers whether you chose light or dark. It stays in your browser until you clear this site's data. It is never sent to us.</li>
		</ul>
		<p>
			Laptops you add to the comparison tray are kept only while the site is open. They clear when you reload or close the tab.
		</p>
	</section>

	<section>
		<h2>2. What we don't use</h2>
		<p>
			We don't use advertising cookies, analytics or social media trackers, so there is no cookie banner.
		</p>
	</section>

	<section>
		<h2>3. How to clear it</h2>
		<p>
			Open your browser's settings and clear the site data for gbookinsider.com. The site will then follow your device's light or dark setting.
		</p>
	</section>

	<section>
		<h2>4. Other websites</h2>
		<p>
			Laptop makers and shops we link to may set their own cookies once you visit them.
		</p>
	</section>

	<section>
		<h2>5. Changes</h2>
		<p>
			If we add analytics or anything else that needs your permission, we will update this page first and ask you where the law requires it.
		</p>
	</section>
</LegalShell>
