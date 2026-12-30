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
		'The rules for using GBookInsider: check details before you buy, how to reuse our data feed, and the limits of our responsibility.';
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
	subtitle="The rules for using GBookInsider and its data."
	updatedAt="December 29, 2026"
>
	<section>
		<h2>1. Using this site</h2>
		<p>
			These terms apply when you use gbookinsider.com. If you don't agree with them, please don't use the site.
		</p>
		{#if SITE_OWNER.name}
			<p>GBookInsider is run by {SITE_OWNER.name}{SITE_OWNER.location ? `, ${SITE_OWNER.location}` : ''}.</p>
		{/if}
	</section>

	<section>
		<h2>2. Check before you buy</h2>
		<p>
			We compare specs and prices using the sources linked on each model page. Prices, stock and specs change, and they differ by country. Always confirm the details with the seller before you buy. We don't sell laptops and are not part of any purchase you make.
		</p>
	</section>

	<section>
		<h2>3. Fair use of the site</h2>
		<p>
			Please don't:
		</p>
		<ul>
			<li>break the law or try to disrupt the site</li>
			<li>try to get into systems you have no permission to use</li>
			<li>send so many automated requests that you slow the site for others</li>
		</ul>
	</section>

	<section>
		<h2>4. Our content and data feeds</h2>
		<p>
			Our writing, page design and comparison tools belong to GBookInsider. You may quote short parts if you credit us with a link.
		</p>
		<p>
			You may use the <a href="/api/googlebooks.json">JSON feed</a> and <a href="/llms.txt">text feed</a> if you credit GBookInsider with a link. We may change or stop them at any time.
		</p>
	</section>

	<section>
		<h2>5. Our responsibility to you</h2>
		<p>
			We work to keep the site accurate, but we provide it as it is and can't promise it is always correct or available. To the extent the law allows, we are not liable for losses caused by relying on this site.
		</p>
		<p>
			Nothing in these terms limits any right or liability that the law does not allow us to limit. If you are a consumer, your legal rights stay in place.
		</p>
	</section>

	<section>
		<h2>6. Links</h2>
		<p>
			We link to other websites but don't control them and are not responsible for what they publish.
		</p>
	</section>

	<section>
		<h2>7. Changes</h2>
		<p>
			We may update these terms. The date at the top shows the latest version, which applies from the day it is published.
		</p>
	</section>

	<section>
		<h2>8. Law and contact</h2>
		{#if SITE_OWNER.governingLaw}
			<p>These terms are governed by the laws of {SITE_OWNER.governingLaw}. If you are a consumer, you also keep the protections of the country where you live.</p>
		{/if}
		<p>
			If one part of these terms can't be enforced, the rest still applies.
		</p>
		<p>
			Questions? Email <a href="mailto:editorial@gbookinsider.com">editorial@gbookinsider.com</a>.
		</p>
	</section>
</LegalShell>
