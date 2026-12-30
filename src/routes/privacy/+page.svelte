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
		'What data GBookInsider handles, why, who receives it and how to use your privacy rights. No ads, analytics or tracking pixels.';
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
	subtitle="What data this site handles, why, and the choices you have."
	updatedAt="December 29, 2026"
>
	<section>
		<h2>1. The short version</h2>
		<p>
			You can use GBookInsider without an account. We don't run ads, analytics or tracking pixels, and we don't sell personal data. We handle only the basic connection data every website receives, and anything you send us by email.
		</p>
	</section>

	<section>
		<h2>2. Who is responsible</h2>
		{#if SITE_OWNER.name}
			<p>GBookInsider is run by {SITE_OWNER.name}{SITE_OWNER.location ? `, ${SITE_OWNER.location}` : ''}.</p>
		{/if}
		<p>
			For any question about your data, email <a href="mailto:privacy@gbookinsider.com">privacy@gbookinsider.com</a>.
		</p>
	</section>

	<section>
		<h2>3. Server logs</h2>
		<p>
			When you open a page, the company that hosts this site may record your IP address, browser type, the page you asked for and the time. This keeps the site working and helps stop attacks. Our legal basis is our legitimate interest in running a secure website.
		</p>
		{#if SITE_OWNER.hostingProvider}
			<p>Our host is {SITE_OWNER.hostingProvider}.</p>
		{/if}
		{#if SITE_OWNER.logRetention}
			<p>Logs are kept for {SITE_OWNER.logRetention}.</p>
		{:else}
			<p>Logs are kept only as long as needed for security and fault-finding.</p>
		{/if}
	</section>

	<section>
		<h2>4. When you email us</h2>
		<p>
			We use your address and message to reply and to act on what you asked. Our legal basis is our legitimate interest in answering you. We keep emails only as long as we need them for that, or as long as the law requires. You can ask us to delete them sooner.
		</p>
		{#if SITE_OWNER.emailProvider}
			<p>Our email is handled by {SITE_OWNER.emailProvider}.</p>
		{/if}
	</section>

	<section>
		<h2>5. Your theme choice</h2>
		<p>
			If you switch between light and dark, your browser saves that choice on your device. It is not sent to us. See the <a href="/cookies">Cookie Policy</a>.
		</p>
	</section>

	<section>
		<h2>6. Who else receives data</h2>
		<p>
			Our hosting and email companies process data for us so the site and our inbox can work. We don't share data with advertisers. Fonts and images load from our own site, not from other companies. We may share data if the law requires it.
		</p>
		{#if SITE_OWNER.dataLocations}
			<p>These companies may process data in {SITE_OWNER.dataLocations}.</p>
		{:else}
			<p>These companies may process data outside your country.</p>
		{/if}
		<p>
			Where the law requires it, we rely on approved safeguards for those transfers. Email us to ask which ones apply.
		</p>
	</section>

	<section>
		<h2>7. Your rights</h2>
		<p>
			Depending on where you live, you can ask us to:
		</p>
		<ul>
			<li>give you a copy of your data</li>
			<li>correct or delete it</li>
			<li>limit how we use it, or stop using it</li>
			<li>move it to another service</li>
		</ul>
		<p>
			Email <a href="mailto:privacy@gbookinsider.com">privacy@gbookinsider.com</a> and we will reply within one month. We may need to confirm who you are first. You can also complain to your local data protection authority.
		</p>
	</section>

	<section>
		<h2>8. Links to other sites</h2>
		<p>
			We link to laptop makers, shops and other publications. Their own privacy policies apply once you leave this site.
		</p>
	</section>

	<section>
		<h2>9. Children</h2>
		<p>
			This site is for a general audience. We don't knowingly collect personal data from children.
		</p>
	</section>

	<section>
		<h2>10. Changes</h2>
		<p>
			We will update this page and its date if our practices change, including before we add analytics, ads or affiliate links.
		</p>
	</section>
</LegalShell>
