<script lang="ts">
	import LegalShell from '#lib/components/LegalShell.svelte';
	import { SITE_OWNER } from '#lib/site-config.js';
	import {
		DEFAULT_OG_IMAGE,
		ROBOTS_INDEX,
		SITE_NAME,
		SITE_URL,
		buildBreadcrumbJsonLd,
		buildWebPageJsonLd,
		serializeJsonLd
	} from '#lib/seo.js';

	const title = 'Contact & Spec Corrections | GBookInsider';
	const description =
		'Contact GBookInsider to submit hardware specification corrections, privacy or trademark inquiries, or press information.';
	const canonicalUrl = `${SITE_URL}/contact`;

	const pageJsonLd = serializeJsonLd(
		buildWebPageJsonLd({
			type: 'ContactPage',
			title,
			description,
			path: '/contact'
		})
	);
	const breadcrumbJsonLd = serializeJsonLd(
		buildBreadcrumbJsonLd([
			{ name: 'Home', path: '/' },
			{ name: 'Contact', path: '/contact' }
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
	title="Contact &amp; Corrections"
	subtitle="Reach the GBookInsider editorial team for specification updates, privacy inquiries, or press correspondence."
	updatedAt="December 30, 2026"
>
	<section>
		<h2>1. Specification and pricing corrections</h2>
		<p>
			If you spot an outdated US price, revised configuration option, or regional availability announcement, email <a href="mailto:editorial@gbookinsider.com">editorial@gbookinsider.com</a> with the laptop model name and a link to the official source. Confirmed updates are typically verified and published within 48 hours.
		</p>
	</section>

	<section>
		<h2>2. Privacy and data requests</h2>
		<p>
			To exercise your privacy rights or ask about how GBookInsider handles data, email <a href="mailto:privacy@gbookinsider.com">privacy@gbookinsider.com</a>. Details on our data practices are outlined in our <a href="/privacy">Privacy Policy</a>.
		</p>
	</section>

	<section>
		<h2>3. Copyright and trademark inquiries</h2>
		<p>
			Rights holders with copyright, attribution, or trademark inquiries can contact <a href="mailto:privacy@gbookinsider.com">privacy@gbookinsider.com</a>. Please include the page URL, a description of the concern, confirmation of ownership or authorization, and your contact details.
		</p>
	</section>

	<section>
		<h2>4. Press and product announcements</h2>
		<p>
			Manufacturers and PR teams sharing official datasheets, regional launch updates, or review unit availability may contact <a href="mailto:press@gbookinsider.com">press@gbookinsider.com</a>. All coverage remains independent under our <a href="/editorial-policy">Editorial Policy</a>.
		</p>
	</section>

	<section>
		<h2>5. Customer support notice</h2>
		{#if SITE_OWNER.name}
			<p>GBookInsider is published by {SITE_OWNER.name}{SITE_OWNER.location ? ` (${SITE_OWNER.location})` : ''}.</p>
		{/if}
		<p>
			Because GBookInsider is an independent publication, we cannot assist with retail orders, returns, repairs, or hardware warranties. For support with a purchased device, please contact the laptop manufacturer or retailer directly.
		</p>
	</section>
</LegalShell>
