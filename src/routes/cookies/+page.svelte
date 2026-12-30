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
		'GBookInsider does not set advertising or analytics cookies. Review the single local browser preference used for light and dark mode.';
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
	subtitle="How GBookInsider uses local browser storage without third-party tracking cookies."
	updatedAt="December 30, 2026"
>
	<section>
		<h2>1. No advertising or tracking cookies</h2>
		<p>
			GBookInsider does not place advertising cookies, cross-site analytics cookies, or social media tracking pixels on your device. Because we do not use non-essential tracking cookies, we do not display intrusive third-party consent popups.
		</p>
	</section>

	<section>
		<h2>2. Essential local browser storage</h2>
		<p>
			We store a single functional preference locally in your browser, and only if you choose to switch display themes:
		</p>
		<ul>
			<li><strong>gbi-theme</strong> saves your chosen light or dark appearance locally in your browser until you clear site data. This value is never transmitted to our servers.</li>
		</ul>
		<p>
			Devices added to your comparison tray are held only in temporary page memory during your active tab session and clear automatically when you reload or close the tab.
		</p>
	</section>

	<section>
		<h2>3. Managing or clearing site data</h2>
		<p>
			You can remove stored site data at any time through your browser's privacy or site settings for gbookinsider.com. Once cleared, the site reverts to your operating system's default light or dark theme.
		</p>
	</section>

	<section>
		<h2>4. External websites</h2>
		<p>
			Official manufacturer product pages and retailer links open external websites that may set their own cookies in accordance with their respective cookie policies.
		</p>
	</section>

	<section>
		<h2>5. Changes to this policy</h2>
		<p>
			If we introduce optional features in the future that require non-essential cookies, we will update this Cookie Policy beforehand and present clear consent controls where required by applicable law.
		</p>
	</section>
</LegalShell>
