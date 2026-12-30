<script lang="ts">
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

	const title = 'About GBookInsider: Who We Are & How We Work';
	const description =
		'GBookInsider compares Googlebook laptops in plain words, links to its sources and says clearly what has not been tested.';
	const canonicalUrl = `${SITE_URL}/about`;

	const pageJsonLd = serializeJsonLd(
		buildWebPageJsonLd({
			type: 'AboutPage',
			title,
			description,
			path: '/about'
		})
	);
	const breadcrumbJsonLd = serializeJsonLd(
		buildBreadcrumbJsonLd([
			{ name: 'Home', path: '/' },
			{ name: 'About', path: '/about' }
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

<main id="main-content" class="about-shell">
	<header class="about-hero glass-panel-strong">
		<h1>We help you pick the right Googlebook.</h1>
		<p>
			GBookInsider compares the Googlebook laptops made by Acer, ASUS, Dell, HP and Lenovo. We put prices, specs and drawbacks in one place, in plain words, and link to our sources.
		</p>
	</header>

	{#if SITE_OWNER.name}
		<section class="editorial-pledge glass-panel">
			<h2>Who runs this site</h2>
			<p>
				GBookInsider is run by {SITE_OWNER.name}{SITE_OWNER.location
					? `, based in ${SITE_OWNER.location}`
					: ''}. {SITE_OWNER.bio}
			</p>
		</section>
	{/if}

	<section class="pillars-grid" aria-label="How we work">
		<article class="pillar-card glass-panel">
			<span class="pillar-num mono-metric">Sources</span>
			<h2>You can check our facts</h2>
			<p>Every model page links to the maker's or store's page. It also shows where we saw the price and when.</p>
		</article>

		<article class="pillar-card glass-panel">
			<span class="pillar-num mono-metric">Testing</span>
			<h2>We say what we have not tested</h2>
			<p>We have not used these laptops ourselves yet. Battery hours are claims from Google or the maker, and we label them that way.</p>
		</article>

		<article class="pillar-card glass-panel">
			<span class="pillar-num mono-metric">AI</span>
			<h2>We tell you how we use AI</h2>
			<p>AI tools help us write, organize data and build the site. We are responsible for what we publish.</p>
		</article>

		<article class="pillar-card glass-panel">
			<span class="pillar-num mono-metric">Mistakes</span>
			<h2>We fix errors in the open</h2>
			<p>Tell us if something is wrong. We aim to fix confirmed mistakes within 48 hours, and we list important ones on our policy page.</p>
		</article>
	</section>

	<section class="editorial-pledge glass-panel">
		<h2>Independent</h2>
		<p>
			We are not connected to Google or any laptop maker, and nobody pays us to list or rank a laptop.
		</p>
		<div class="pledge-links">
			<a href="/editorial-policy" class="glass-pill is-active">Editorial Policy</a>
			<a href="/contact" class="glass-pill">Report a mistake</a>
			<a href="/disclaimer" class="glass-pill">Disclaimer</a>
			<a href="/privacy" class="glass-pill">Privacy Policy</a>
		</div>
	</section>
</main>

<style>
	.about-shell {
		max-inline-size: 74rem;
		margin-inline: auto;
		padding-inline: clamp(0.75rem, 2.5vw, 2rem);
		padding-block: 1.25rem 4.5rem;
		display: grid;
		gap: 1.4rem;
	}

	.about-hero {
		padding: clamp(1.5rem, 3.2vw, 2.6rem);
		display: grid;
		gap: 0.85rem;
		justify-items: start;
	}

	.about-hero h1 {
		margin: 0;
		font-size: clamp(1.85rem, 3.6vw, 2.65rem);
		line-height: 1.12;
		letter-spacing: -0.03em;
		max-inline-size: 22ch;
	}

	.about-hero p {
		margin: 0;
		max-inline-size: 64ch;
		color: var(--ink-secondary);
		font-size: 1rem;
		line-height: 1.65;
	}

	.pillars-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(17rem, 1fr));
		gap: 1rem;
	}

	.pillar-card {
		padding: 1.3rem;
		display: grid;
		gap: 0.55rem;
		align-content: start;
	}

	.pillar-num {
		display: inline-block;
		justify-self: start;
		padding: 0.2rem 0.58rem;
		border-radius: 8px;
		background: var(--accent-soft);
		color: var(--accent-strong);
		font-size: 0.8rem;
		font-weight: 700;
	}

	.pillar-card h2 {
		margin: 0;
		font-size: 1.08rem;
	}

	.pillar-card p {
		margin: 0;
		font-size: 0.88rem;
		line-height: 1.62;
		color: var(--ink-secondary);
	}

	.editorial-pledge {
		padding: 1.5rem;
		display: grid;
		gap: 0.85rem;
	}

	.editorial-pledge h2 {
		margin: 0;
		font-size: 1.2rem;
	}

	.editorial-pledge p {
		margin: 0;
		max-inline-size: 68ch;
		color: var(--ink-secondary);
		font-size: 0.94rem;
		line-height: 1.68;
	}

	.pledge-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.55rem;
	}
</style>
