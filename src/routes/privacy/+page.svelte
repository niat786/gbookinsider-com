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

	const title = 'Privacy Policy | GBookInsider';
	const description =
		'How GBookInsider handles visitor data, server logs, email correspondence, and privacy rights. Zero third-party advertising trackers or data sales.';
	const canonicalUrl = `${SITE_URL}/privacy`;

	const pageJsonLd = serializeJsonLd(
		buildWebPageJsonLd({
			type: 'WebPage',
			title,
			description,
			path: '/privacy'
		})
	);
	const breadcrumbJsonLd = serializeJsonLd(
		buildBreadcrumbJsonLd([
			{ name: 'Home', path: '/' },
			{ name: 'Privacy Policy', path: '/privacy' }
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
	title="Privacy Policy"
	subtitle="How GBookInsider handles connection data, email correspondence, and your privacy rights."
	updatedAt="December 30, 2026"
>
	<section>
		<h2>1. Overview</h2>
		<p>
			GBookInsider is designed for private, account-free browsing. You can inspect every specification sheet and use the comparison tools without registering. We do not sell personal information, run third-party advertising networks, or embed cross-site tracking pixels.
		</p>
	</section>

	<section>
		<h2>2. Data controller and contact</h2>
		{#if SITE_OWNER.name}
			<p>GBookInsider is operated by {SITE_OWNER.name}{SITE_OWNER.location ? ` (${SITE_OWNER.location})` : ''}.</p>
		{/if}
		<p>
			For privacy questions or data requests, contact <a href="mailto:privacy@gbookinsider.com">privacy@gbookinsider.com</a>.
		</p>
	</section>

	<section>
		<h2>3. Technical server logs</h2>
		<p>
			When you request a page, our web infrastructure automatically processes standard connection metadata such as IP address, user-agent string, requested URL, timestamp, and HTTP status code. This information is used strictly for site delivery, security monitoring, abuse prevention, and diagnostics under our legitimate interest in maintaining a reliable service.
		</p>
		{#if SITE_OWNER.hostingProvider}
			<p>Hosting infrastructure is provided by {SITE_OWNER.hostingProvider}.</p>
		{/if}
		{#if SITE_OWNER.logRetention}
			<p>Technical logs are retained for {SITE_OWNER.logRetention}.</p>
		{:else}
			<p>Technical logs are retained only for as long as necessary for security and operational diagnostics.</p>
		{/if}
	</section>

	<section>
		<h2>4. Direct email correspondence</h2>
		<p>
			If you email us with a specification correction, privacy inquiry, or press message, we use your email address and message content solely to respond and address your request. We retain correspondence only as long as necessary to resolve the matter or meet legal obligations, and you may request earlier deletion at any time.
		</p>
		{#if SITE_OWNER.emailProvider}
			<p>Email delivery is processed by {SITE_OWNER.emailProvider}.</p>
		{/if}
	</section>

	<section>
		<h2>5. Browser storage and preferences</h2>
		<p>
			If you toggle between light and dark display modes, your browser stores that preference locally on your device. This preference is never transmitted to our servers. Full details are listed in our <a href="/cookies">Cookie Policy</a>.
		</p>
	</section>

	<section>
		<h2>6. Service providers and international transfers</h2>
		<p>
			Infrastructure and email service providers process limited technical or correspondence data strictly on our behalf to operate the website and inbox. We do not disclose visitor data to data brokers or advertising platforms. We may disclose information only when required by applicable law.
		</p>
		{#if SITE_OWNER.dataLocations}
			<p>Service providers may process data in {SITE_OWNER.dataLocations}.</p>
		{:else}
			<p>Service providers may process data outside your country of residence under applicable legal safeguards.</p>
		{/if}
	</section>

	<section>
		<h2>7. Your privacy rights</h2>
		<p>
			Depending on your jurisdiction (including under the GDPR, UK GDPR, and CCPA/CPRA), you may have the right to:
		</p>
		<ul>
			<li>Request access to the personal data we hold about you</li>
			<li>Request correction or deletion of your personal data</li>
			<li>Object to or request restriction of certain processing</li>
			<li>Request portability of data you provided to us</li>
			<li>Lodge a complaint with your local data protection authority</li>
		</ul>
		<p>
			To exercise any right, email <a href="mailto:privacy@gbookinsider.com">privacy@gbookinsider.com</a>. We respond to verified requests within 30 days.
		</p>
	</section>

	<section>
		<h2>8. Third-party websites</h2>
		<p>
			GBookInsider links to official manufacturer product pages and external publications. Once you leave gbookinsider.com, those websites operate under their own privacy policies and data practices.
		</p>
	</section>

	<section>
		<h2>9. Children's privacy</h2>
		<p>
			GBookInsider is intended for a general audience and does not knowingly collect personal information from children under 13 (or the applicable age of digital consent in your jurisdiction).
		</p>
	</section>

	<section>
		<h2>10. Policy updates</h2>
		<p>
			We update this Privacy Policy and its effective date whenever our practices change, including prior to introducing any analytics, advertising, or account features.
		</p>
	</section>
</LegalShell>
