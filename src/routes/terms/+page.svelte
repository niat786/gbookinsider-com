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

	const title = 'Terms of Use | GBookInsider';
	const description =
		'Terms governing your use of GBookInsider hardware specifications, comparison tools, intellectual property, and external product links.';
	const canonicalUrl = `${SITE_URL}/terms`;

	const pageJsonLd = serializeJsonLd(
		buildWebPageJsonLd({
			type: 'WebPage',
			title,
			description,
			path: '/terms'
		})
	);
	const breadcrumbJsonLd = serializeJsonLd(
		buildBreadcrumbJsonLd([
			{ name: 'Home', path: '/' },
			{ name: 'Terms of Use', path: '/terms' }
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
	title="Terms of Use"
	subtitle="Terms governing access to GBookInsider hardware specifications, comparison tools, and editorial content."
	updatedAt="December 30, 2026"
>
	<section>
		<h2>1. Acceptance of terms</h2>
		<p>
			By accessing or using gbookinsider.com, you agree to these Terms of Use. If you do not agree with these terms, please discontinue use of the website.
		</p>
		{#if SITE_OWNER.name}
			<p>GBookInsider is operated by {SITE_OWNER.name}{SITE_OWNER.location ? ` (${SITE_OWNER.location})` : ''}.</p>
		{/if}
	</section>

	<section>
		<h2>2. Informational purpose and purchasing verification</h2>
		<p>
			GBookInsider provides hardware specifications, US list prices, and side-by-side comparisons for informational purposes only. Retail pricing, stock status, and regional configurations can change without notice. Always confirm final specifications, warranty terms, and pricing directly with the manufacturer or authorized retailer before purchasing. GBookInsider does not sell hardware and is not a party to any transaction between you and a retailer.
		</p>
	</section>

	<section>
		<h2>3. Acceptable use</h2>
		<p>
			When using this website, you agree not to:
		</p>
		<ul>
			<li>Use the site for any unlawful purpose or in a manner that disrupts service availability</li>
			<li>Attempt unauthorized access to servers, networks, or underlying infrastructure</li>
			<li>Place excessive automated request loads that degrade performance for other visitors</li>
		</ul>
	</section>

	<section>
		<h2>4. Intellectual property and attribution</h2>
		<p>
			Original text, layout design, and interactive comparison tools on GBookInsider belong to GBookInsider. You may quote brief excerpts or reference specification summaries for editorial, educational, or research purposes provided you include clear attribution and a link back to the corresponding GBookInsider page.
		</p>
		<p>
			Third-party brand names, product names, and credited product photographs remain the property of their respective owners.
		</p>
	</section>

	<section>
		<h2>5. Disclaimer of warranties and limitation of liability</h2>
		<p>
			While we take care to verify specifications against official sources, the website and its content are provided on an "as-is" and "as-available" basis without warranties of any kind, express or implied. To the fullest extent permitted by law, GBookInsider is not liable for indirect, incidental, or consequential losses arising from reliance on information published on this site.
		</p>
		<p>
			Nothing in these terms excludes or limits any consumer right or liability that cannot be lawfully excluded under applicable law.
		</p>
	</section>

	<section>
		<h2>6. Third-party links</h2>
		<p>
			Outbound links to manufacturer stores and external sites are provided for convenience and source verification. GBookInsider does not control external websites and is not responsible for their content, pricing, or availability.
		</p>
	</section>

	<section>
		<h2>7. Changes and severability</h2>
		<p>
			We may revise these Terms of Use from time to time. The effective date at the top of this page reflects the current version. If any provision is found unenforceable, the remaining provisions continue in full effect.
		</p>
	</section>

	<section>
		<h2>8. Governing law and contact</h2>
		{#if SITE_OWNER.governingLaw}
			<p>These terms are governed by the laws of {SITE_OWNER.governingLaw}, without affecting mandatory consumer protections in your country of residence.</p>
		{/if}
		<p>
			Questions regarding these terms may be sent to <a href="mailto:editorial@gbookinsider.com">editorial@gbookinsider.com</a>.
		</p>
	</section>
</LegalShell>
