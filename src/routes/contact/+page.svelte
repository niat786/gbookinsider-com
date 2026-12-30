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

	const title = 'Contact GBookInsider: Report a Mistake';
	const description =
		'Report a wrong price or spec, make a privacy or copyright request, or contact GBookInsider about press and review laptops.';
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
	title="Contact us"
	subtitle="Report a mistake, ask about your data or get in touch."
	updatedAt="December 29, 2026"
>
	<section>
		<h2>Report a mistake</h2>
		<p>
			Found a wrong price or spec? Email <a href="mailto:editorial@gbookinsider.com">editorial@gbookinsider.com</a> with the laptop name and a link to the correct information. We aim to check and fix confirmed mistakes within 48 hours.
		</p>
	</section>

	<section>
		<h2>Privacy requests</h2>
		<p>
			To ask about, correct or delete your personal data, email <a href="mailto:privacy@gbookinsider.com">privacy@gbookinsider.com</a>. Our <a href="/privacy">Privacy Policy</a> explains your rights.
		</p>
	</section>

	<section>
		<h2>Copyright or trademark concerns</h2>
		<p>
			Email <a href="mailto:privacy@gbookinsider.com">privacy@gbookinsider.com</a>. Please include the page address, what the problem is, proof that you own the work or act for the owner, and how to reach you. We will review it and reply.
		</p>
	</section>

	<section>
		<h2>Press and review laptops</h2>
		<p>
			Email <a href="mailto:press@gbookinsider.com">press@gbookinsider.com</a>. Lending us a laptop does not buy a positive review. See our <a href="/editorial-policy">Editorial Policy</a>.
		</p>
	</section>

	<section>
		<h2>Who runs this site</h2>
		{#if SITE_OWNER.name}
			<p>GBookInsider is run by {SITE_OWNER.name}{SITE_OWNER.location ? `, ${SITE_OWNER.location}` : ''}.</p>
		{/if}
		<p>
			GBookInsider is an independent website. We can't help with orders, repairs or warranties. Please contact the laptop maker or the shop.
		</p>
	</section>
</LegalShell>
