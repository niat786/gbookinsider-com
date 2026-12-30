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

	const title = 'About GBookInsider | Independent Googlebook Hardware Guide';
	const description =
		'Learn how GBookInsider compares official Googlebook laptops from Acer, ASUS, Dell (XPS), HP, and Lenovo using verified manufacturer specifications and clear sourcing.';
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
		<h1>Accurate Googlebook specs, compared side by side.</h1>
		<p>
			GBookInsider is an independent hardware reference covering the official Googlebook laptops from Acer, ASUS, Dell (XPS), HP, and Lenovo. We organize verified specifications, US pricing, port layouts, and key tradeoffs in one place so buyers can compare models quickly and accurately.
		</p>
	</header>

	{#if SITE_OWNER.name}
		<section class="editorial-pledge glass-panel">
			<h2>Publisher</h2>
			<p>
				GBookInsider is published by {SITE_OWNER.name}{SITE_OWNER.location
					? `, based in ${SITE_OWNER.location}`
					: ''}. {SITE_OWNER.bio}
			</p>
		</section>
	{/if}

	<section class="pillars-grid" aria-label="Our editorial standards">
		<article class="pillar-card glass-panel">
			<span class="pillar-num mono-metric">Primary Sources</span>
			<h2>Verifiable hardware data</h2>
			<p>
				Every device page links directly to the official manufacturer listing and records where and when US pricing was checked.
			</p>
		</article>

		<article class="pillar-card glass-panel">
			<span class="pillar-num mono-metric">Accuracy</span>
			<h2>Clear specs and tradeoffs</h2>
			<p>
				We highlight both strengths and practical limits, such as port selection, display type, weight, and claimed battery life, without marketing fluff.
			</p>
		</article>

		<article class="pillar-card glass-panel">
			<span class="pillar-num mono-metric">Honest Testing</span>
			<h2>Specs kept separate from reviews</h2>
			<p>
				Manufacturer battery ratings are clearly labeled as claimed. Full hands-on reviews are published only after dedicated model research and testing.
			</p>
		</article>

		<article class="pillar-card glass-panel">
			<span class="pillar-num mono-metric">Accountability</span>
			<h2>Prompt corrections</h2>
			<p>
				Hardware SKUs and retail prices shift frequently. Readers can report updates directly, and confirmed corrections are typically published within 48 hours.
			</p>
		</article>
	</section>

	<section class="editorial-pledge glass-panel">
		<h2>Editorial independence</h2>
		<p>
			GBookInsider is not affiliated with, endorsed by, or sponsored by Google LLC or any laptop manufacturer. No company pays to appear in our comparison matrix or influence our coverage.
		</p>
		<div class="pledge-links">
			<a href="/editorial-policy" class="glass-pill is-active">Editorial Policy</a>
			<a href="/contact" class="glass-pill">Contact &amp; Corrections</a>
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
