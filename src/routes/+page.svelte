<script lang="ts">
	import {
		BATTERY_NOTE,
		BRANDS,
		GOOGLEBOOKS,
		SHARED_GOOGLEBOOK_PLATFORM,
		type BrandId
	} from '#lib/data/googlebooks.js';
	import { PUBLISHED_ARTICLES } from '#lib/data/articles.js';
	import {
		DEFAULT_OG_IMAGE,
		HOME_FAQS,
		ROBOTS_INDEX,
		SITE_NAME,
		SITE_URL,
		buildHomeJsonLd,
		serializeJsonLd
	} from '#lib/seo.js';
	import { getProductPhoto } from '#lib/data/photos.js';
	import { appState } from '#lib/stores/app.svelte.js';
	import DeviceIllustration from '#lib/components/DeviceIllustration.svelte';
	import SortableSpecTable from '#lib/components/SortableSpecTable.svelte';

	type QuickFilter = 'all' | 'oled' | 'snapdragon' | 'intel' | 'convertible' | 'ultralight' | 'battery';

	let activeBrand = $state<BrandId | 'all'>('all');
	let activeFilter = $state<QuickFilter>('all');
	let spotlightIndex = $state(0);
	let heroIndex = $state(3); // ASUS Googlebook 14 default hero preview

	let finderRailEl: HTMLDivElement | undefined = $state();

	const waveOneModels = GOOGLEBOOKS;
	const heroItems = waveOneModels.map((model) => ({
		model,
		photo: getProductPhoto(model)
	}));
	const spotlightModel = $derived(waveOneModels[spotlightIndex] ?? GOOGLEBOOKS[0]);
	const spotlightPhoto = $derived(getProductPhoto(spotlightModel));
	const heroModel = $derived(waveOneModels[heroIndex] ?? GOOGLEBOOKS[0]);
	const heroPhoto = $derived(getProductPhoto(heroModel));
	const homeJsonLd = serializeJsonLd(buildHomeJsonLd());

	const filteredModels = $derived.by(() => {
		return GOOGLEBOOKS.filter((m) => {
			if (activeBrand !== 'all' && m.brand !== activeBrand) return false;
			switch (activeFilter) {
				case 'oled':
					return m.isOled;
				case 'snapdragon':
					return m.siliconFamily === 'Snapdragon X Elite';
				case 'intel':
					return m.siliconFamily === 'Intel Core Ultra';
				case 'convertible':
					return m.formFactor === 'Convertible 360°';
				case 'ultralight':
					return m.weightGrams < 1150;
				case 'battery':
					return m.batteryHours >= 18;
				default:
					return true;
			}
		});
	});

	const lightestModels = $derived(
		[...GOOGLEBOOKS].sort((a, b) => a.weightGrams - b.weightGrams)
	);
	const heaviestGrams = $derived(Math.max(...GOOGLEBOOKS.map((m) => m.weightGrams), 1));

	const topByBattery = $derived(
		[...GOOGLEBOOKS].sort((a, b) => b.batteryHours - a.batteryHours)
	);

	function scrollFinderRail(direction: 1 | -1) {
		if (!finderRailEl) return;
		finderRailEl.scrollBy({ left: direction * 290, behavior: 'smooth' });
	}
</script>

<svelte:head>
	<title>Googlebook Laptops 2026: Full Specs, US Prices &amp; Comparison | GBookInsider</title>
	<meta
		name="description"
		content="Compare all five official Googlebook laptops from Acer, ASUS, Dell (XPS), HP, and Lenovo. Verified US prices from $899, Intel Core Ultra vs. Snapdragon X Elite specs, OLED displays, ports, weight, and claimed battery life."
	/>
	<meta name="robots" content={ROBOTS_INDEX} />
	<link rel="canonical" href={`${SITE_URL}/`} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content="Googlebook Laptops Compared: Specs & Prices" />
	<meta
		property="og:description"
		content="See how the Acer, ASUS, Dell XPS, HP and Lenovo Googlebooks differ on price, battery, weight and ports."
	/>
	<meta property="og:url" content={`${SITE_URL}/`} />
	<meta property="og:image" content={DEFAULT_OG_IMAGE} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Googlebook Laptops Compared: Specs & Prices" />
	<meta
		name="twitter:description"
		content="See how the five Googlebooks differ on price, battery, weight and ports."
	/>
	<meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
	{@html `<script type="application/ld+json">${homeJsonLd}</script>`}
</svelte:head>

<main id="main-content" class="page-shell">
	<!-- 1. HERO SECTION -->
	<section class="hero-stage-band" aria-label="Official Googlebook laptops overview">
		<div class="hero-grid">
			<div class="hero-left">
				<span class="hero-kicker">2026 Official Lineup</span>
				<h1>Googlebook Laptops: Full Specs &amp; Side-by-Side Comparison</h1>

				<p class="hero-lead">
					Compare all five official Googlebook laptops from Acer, ASUS, Dell (XPS), HP, and Lenovo. Every listing pairs verified US pricing from $899 with display, processor, port, weight, and claimed battery specifications.
				</p>

				<dl class="hero-stats" aria-label="Lineup summary">
					<div>
						<dt>Official Models</dt>
						<dd class="mono-metric">5 Brands</dd>
					</div>
					<div>
						<dt>US Starting Price</dt>
						<dd class="mono-metric">$899</dd>
					</div>
					<div>
						<dt>Claimed Battery</dt>
						<dd class="mono-metric">Up to 19 hrs</dd>
					</div>
				</dl>

				<div class="hero-ctas">
					<a href="#spec-matrix" class="primary-cta">
						Compare All Five Models
					</a>
				</div>
			</div>

			<div class="hero-right">
				<div class="hero-stage-card glass-panel-strong">
					<a href={`/devices/${heroModel.slug}`} class="hero-stage-link" aria-label={`View ${heroModel.name} specifications`}>
						{#if heroPhoto}
							<img
								src={heroPhoto.url}
								alt={`${heroModel.name} official product photo`}
								width="1200"
								height="908"
								fetchpriority="high"
								class="hero-render-img"
							/>
						{/if}
					</a>

					<div class="hero-stage-caption">
						<div>
							<strong>{heroModel.name}</strong>
							<span>{heroModel.siliconFamily} · {heroModel.displaySizeInches}" {heroModel.isOled ? 'OLED' : 'IPS LCD'}</span>
						</div>
						<span class="mono-metric hero-stage-price">${heroModel.priceUsd.toLocaleString()} US</span>
					</div>

					<div class="hero-thumbs" role="group" aria-label="Preview Googlebook models">
						{#each heroItems as item, i (item.model.id)}
							<button
								type="button"
								class={['hero-thumb-btn', heroIndex === i && 'is-active']}
								aria-label={`Preview ${item.model.name}`}
								aria-pressed={heroIndex === i}
								onclick={() => (heroIndex = i)}
							>
								{#if item.photo}
									<img src={item.photo.url} alt="" width="120" height="91" loading="eager" />
								{/if}
								<span>{item.model.brandName}</span>
							</button>
						{/each}
					</div>
				</div>

				{#if heroPhoto}
					<p class="image-note">{heroModel.name} ({heroPhoto.credit})</p>
				{/if}
			</div>
		</div>
	</section>

	<!-- 2. FULL-WIDTH FROSTED BRAND DIRECTORY BAR -->
	<div class="brand-bar glass-panel" role="group" aria-label="Filter by manufacturer">
		<button
			type="button"
			class={['brand-pill', activeBrand === 'all' && 'is-active']}
			aria-pressed={activeBrand === 'all'}
			onclick={() => (activeBrand = 'all')}
		>
			All Brands
		</button>
		{#each BRANDS as brand (brand.id)}
			<button
				type="button"
				class={[
					'brand-pill',
					activeBrand === brand.id && 'is-outlined',
					spotlightModel.brand === brand.id && activeBrand === 'all' && 'is-highlighted'
				]}
				aria-pressed={activeBrand === brand.id}
				onclick={() => {
					activeBrand = brand.id;
					const idx = waveOneModels.findIndex((m) => m.brand === brand.id);
					if (idx !== -1) spotlightIndex = idx;
				}}
			>
				{brand.name}
			</button>
		{/each}
	</div>

	<!-- 3. FULL-WIDTH SPOTLIGHT HARDWARE BANNER -->
	<section class="spotlight-banner glass-panel-strong" aria-label="Featured model spotlight">
		<div class="spotlight-left">
			<span class="avail-pill">{spotlightModel.releaseStatus}</span>
			<h2>{spotlightModel.name}</h2>
			<p class="spotlight-desc">{spotlightModel.tagline}</p>

			<dl class="spotlight-metric-strip">
				<div>
					<dt>Display</dt>
					<dd class="mono-metric">{spotlightModel.displaySizeInches}" {spotlightModel.refreshHz}Hz</dd>
				</div>
				<div>
					<dt>Battery (claimed)</dt>
					<dd class="mono-metric">Up to {spotlightModel.batteryHours} hrs</dd>
				</div>
				<div>
					<dt>Weight</dt>
					<dd class="mono-metric">{spotlightModel.weightGrams} g</dd>
				</div>
				<div>
					<dt>From</dt>
					<dd class="mono-metric">${spotlightModel.priceUsd.toLocaleString()}</dd>
				</div>
			</dl>

			<div class="spotlight-ctas">
				<a
					href={`/devices/${spotlightModel.slug}`}
					class="primary-cta compact-cta"
				>
					See full specs
				</a>
				<button
					type="button"
					class={['glass-pill', appState.compareIds.includes(spotlightModel.id) && 'is-active']}
					aria-pressed={appState.compareIds.includes(spotlightModel.id)}
					onclick={() => appState.toggleCompare(spotlightModel.id)}
				>
					{appState.compareIds.includes(spotlightModel.id) ? 'Added to Compare' : '+ Compare'}
				</button>
			</div>
		</div>

		<div class="spotlight-right">
			{#if spotlightPhoto}
				<img src={spotlightPhoto.url} alt={spotlightModel.name} loading="lazy" class="spotlight-photo is-photo" />
			{:else}
				<img
					src="/images/spotlight-googlebook-1280.webp"
					srcset="/images/spotlight-googlebook-480.webp 480w, /images/spotlight-googlebook-768.webp 768w, /images/spotlight-googlebook-1280.webp 1280w"
					sizes="(max-width: 920px) 90vw, 540px"
					alt="Illustration of a closed silver laptop"
					width="1280"
					height="720"
					loading="lazy"
					class="spotlight-photo"
				/>
			{/if}

			<p class="image-note">
				{spotlightPhoto ? spotlightPhoto.credit : `Illustration, not the ${spotlightModel.name}`}
			</p>

			<div class="carousel-dots" role="group" aria-label="Cycle spotlight Googlebook">
				{#each waveOneModels as m, i (m.id)}
					<button
						type="button"
						class={['dot-btn', spotlightIndex === i && 'is-current']}
						aria-label={`Spotlight ${m.name}`}
						aria-pressed={spotlightIndex === i}
						onclick={() => (spotlightIndex = i)}
					></button>
				{/each}
			</div>
		</div>
	</section>

	<!-- 4. GOOGLEBOOK LAPTOP FINDER (HORIZONTAL GLASS CAROUSEL) -->
	<section id="finder" class="finder-section" aria-labelledby="finder-heading">
		<div class="finder-top-row">
			<div>
				<h2 id="finder-heading">Find a Googlebook</h2>
				<p class="section-subtitle">
					Filter by display, processor, form factor, or battery rating, then select up to three models to compare.
				</p>
			</div>
		</div>

		<div class="filter-pills" role="group" aria-label="Filter laptops by capability">
			<button type="button" class="glass-pill" aria-pressed={activeFilter === 'all'} onclick={() => (activeFilter = 'all')}>
				All ({GOOGLEBOOKS.length})
			</button>
			<button type="button" class="glass-pill" aria-pressed={activeFilter === 'oled'} onclick={() => (activeFilter = 'oled')}>
				OLED screen
			</button>
			<button type="button" class="glass-pill" aria-pressed={activeFilter === 'snapdragon'} onclick={() => (activeFilter = 'snapdragon')}>
				Snapdragon chip
			</button>
			<button type="button" class="glass-pill" aria-pressed={activeFilter === 'intel'} onclick={() => (activeFilter = 'intel')}>
				Intel chip
			</button>
			<button type="button" class="glass-pill" aria-pressed={activeFilter === 'convertible'} onclick={() => (activeFilter = 'convertible')}>
				Folds into a tablet
			</button>
			<button type="button" class="glass-pill" aria-pressed={activeFilter === 'ultralight'} onclick={() => (activeFilter = 'ultralight')}>
				Under 1.15 kg
			</button>
			<button type="button" class="glass-pill" aria-pressed={activeFilter === 'battery'} onclick={() => (activeFilter = 'battery')}>
				18+ hours claimed
			</button>
		</div>

		{#if filteredModels.length === 0}
			<div class="empty-finder glass-panel">
				<p>No Googlebook matches this brand and filter combination.</p>
				<button
					type="button"
					class="glass-pill is-active"
					onclick={() => {
						activeBrand = 'all';
						activeFilter = 'all';
					}}
				>
					Reset filters
				</button>
			</div>
		{:else}
			<div class="carousel-shell">
				<div bind:this={finderRailEl} class="device-rail">
					{#each filteredModels as model (model.id)}
						<article class="device-card glass-panel">
							<div class="card-top">
								<span class="release-tag">{model.formFactor === 'Clamshell' ? 'Standard laptop' : 'Folds into a tablet'}</span>
							</div>

							<a
								href={`/devices/${model.slug}`}
								class="card-visual-btn"
								aria-label={`Inspect ${model.name} full specifications`}
							>
								<DeviceIllustration {model} />
							</a>

							<div class="card-body">
								<h3>
									<a href={`/devices/${model.slug}`} class="card-title-btn">
										{model.name}
									</a>
								</h3>
								<p class="card-silicon">{model.processor}</p>

								<dl class="card-mini-specs">
									<div>
										<dt>Display</dt>
										<dd>{model.displaySizeInches}" {model.isOled ? 'OLED' : 'Touch'} {model.refreshHz}Hz</dd>
									</div>
									<div>
										<dt>Battery (claimed)</dt>
										<dd class="mono-metric">{model.batteryHours} hrs</dd>
									</div>
								</dl>

								<p class="card-price mono-metric">${model.priceUsd.toLocaleString()}</p>
							</div>

							<div class="card-actions">
								<button
									type="button"
									class="card-btn-specs"
									onclick={() => appState.inspectModel(model)}
								>
									Quick view
								</button>
								<button
									type="button"
									class={['card-btn-plus', appState.compareIds.includes(model.id) && 'is-added']}
									aria-pressed={appState.compareIds.includes(model.id)}
									aria-label={appState.compareIds.includes(model.id)
										? `Remove ${model.name} from compare`
										: `Add ${model.name} to compare`}
									onclick={() => appState.toggleCompare(model.id)}
								>
									{#if appState.compareIds.includes(model.id)}
										<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
											<path d="M20 6 9 17l-5-5" />
										</svg>
									{:else}
										<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true">
											<path d="M12 5v14M5 12h14" />
										</svg>
									{/if}
								</button>
							</div>
						</article>
					{/each}
				</div>

				{#if filteredModels.length > 3}
				<button
					type="button"
					class="rail-arrow rail-next"
					onclick={() => scrollFinderRail(1)}
					aria-label="Scroll to next Googlebooks"
				>
					<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<path d="M5 12h14M13 5l7 7-7 7" />
					</svg>
				</button>
				{/if}
			</div>
		{/if}
	</section>

	<!-- 5. SORTABLE SPEC & LAB MATRIX -->
	<SortableSpecTable
		models={GOOGLEBOOKS}
		compareIds={appState.compareIds}
		onInspect={(m) => appState.inspectModel(m)}
		onToggleCompare={(id) => appState.toggleCompare(id)}
	/>

	<!-- 5.5 SHARED GOOGLEBOOK OS & AGENT DATA SECTION -->
	<section class="platform-section glass-panel" aria-labelledby="platform-heading">
		<div class="platform-head">
			<div>
				<h2 id="platform-heading" class="section-h2">What every Googlebook includes</h2>
				<p class="platform-lead">
					{SHARED_GOOGLEBOOK_PLATFORM.osSummary} {SHARED_GOOGLEBOOK_PLATFORM.securityStandard}
				</p>
			</div>
			<a
				href={SHARED_GOOGLEBOOK_PLATFORM.officialSiteUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="glass-pill"
			>
				Google's Googlebook site
			</a>
		</div>

		<div class="platform-grid">
			{#each SHARED_GOOGLEBOOK_PLATFORM.aiFeatures as feature (feature.name)}
				<div class="platform-card">
					<h3>{feature.name}</h3>
					<p>{feature.description}</p>
				</div>
			{/each}
		</div>

		<div class="platform-foot">
			<p>{SHARED_GOOGLEBOOK_PLATFORM.regionalAvailabilityNote}</p>
		</div>
	</section>

	<!-- 6. QUICK BUYING GUIDE + VERIFIABLE SPEC RANKINGS -->
	<section id="buying-guide" class="editorial-layout cv-section" aria-label="Buying guide and hardware rankings">
		<div class="editorial-feed">
			<div class="editorial-head">
				<div>
					<h2 class="section-h2">Which Googlebook should you buy?</h2>
					<p class="section-subtitle">
						Our picks are based on published specs and prices. We have not tested these laptops ourselves yet.
					</p>
				</div>
				<a href="/compare" class="glass-pill view-all-pill">Compare any three</a>
			</div>

			<div class="guide-grid">
				{#each GOOGLEBOOKS as model (model.id)}
					<a href={`/devices/${model.slug}`} class="guide-card glass-panel">
						<div class="guide-card-top">
							<strong>{model.pick}: {model.name}</strong>
							<span class="mono-metric guide-price">${model.priceUsd.toLocaleString()} US</span>
						</div>
						<p class="guide-fit">{model.bestFor}</p>
						<p class="guide-fit"><strong>Drawback:</strong> {model.drawback}</p>
						<p class="guide-meta mono-metric">
							{model.displaySizeInches}" {model.isOled ? 'OLED' : 'IPS LCD'} · {model.siliconFamily} · {model.weightDisplay} · {model.batteryClaim}
						</p>
					</a>
				{/each}
			</div>

			{#if PUBLISHED_ARTICLES.length > 0}
				<div class="editorial-head" style="margin-block-start: 1.25rem;">
					<h2 class="section-h2">Published Research &amp; Guides</h2>
					<a href="/blog" class="glass-pill view-all-pill">All Articles</a>
				</div>
				<div class="stories-stack">
					{#each PUBLISHED_ARTICLES as story (story.id)}
						<a href={`/blog/${story.slug}`} class={['story-card glass-panel', !story.coverImage && 'no-thumb']}>
							<div class="story-content">
								<div class="story-meta">
									<span class="story-cat cat-token-news">{story.category}</span>
									<span class="story-date">{story.date}</span>
								</div>
								<h3>{story.title}</h3>
								<p>{story.excerpt}</p>
							</div>
						</a>
					{/each}
				</div>
			{/if}
		</div>

		<aside id="rankings" class="rankings-rail" aria-label="Weight and battery rankings">
			<div class="chart-card glass-panel">
				<h2 class="chart-heading">Lightest Googlebooks</h2>
				<ol class="rank-list">
					{#each lightestModels as m, idx (m.id)}
						<li>
							<a href={`/devices/${m.slug}`} class="rank-row">
								<span class="rank-num mono-metric">{idx + 1}</span>
								<div class="rank-info">
									<div class="rank-top-line">
										<strong>{m.name}</strong>
										<span class="mono-metric rank-val">{m.weightGrams} g</span>
									</div>
									<div class="rank-bar-track" aria-hidden="true">
										<div
											class="rank-bar-fill blue-fill"
											style={`inline-size: ${Math.round((m.weightGrams / heaviestGrams) * 100)}%`}
										></div>
									</div>
								</div>
							</a>
						</li>
					{/each}
				</ol>
			</div>

			<div class="chart-card glass-panel">
				<h2 class="chart-heading">Longest claimed battery</h2>
				<ol class="rank-list">
					{#each topByBattery as m, idx (m.id)}
						<li>
							<a href={`/devices/${m.slug}`} class="rank-row">
								<span class="rank-num mono-metric">{idx + 1}</span>
								<div class="rank-info">
									<div class="rank-top-line">
										<strong>{m.name}</strong>
										<span class="mono-metric emerald-val">Up to {m.batteryHours}h</span>
									</div>
									<div class="rank-bar-track" aria-hidden="true">
										<div
											class="rank-bar-fill emerald-fill"
											style={`inline-size: ${Math.round((m.batteryHours / 20) * 100)}%`}
										></div>
									</div>
								</div>
							</a>
						</li>
					{/each}
				</ol>
				<p class="rank-note">{BATTERY_NOTE}</p>
			</div>
		</aside>
	</section>

	<!-- 7. FREQUENTLY ASKED QUESTIONS (MATCHED TO FAQPAGE JSON-LD) -->
	<section id="faq" class="faq-section cv-section" aria-labelledby="faq-heading">
		<div class="faq-head">
			<h2 id="faq-heading" class="section-h2">Frequently asked questions</h2>
			<p class="section-subtitle">
				Quick answers about price, battery, chips and where to buy.
			</p>
		</div>

		<div class="faq-list">
			{#each HOME_FAQS as item (item.question)}
				<details class="faq-item glass-panel">
					<summary>{item.question}</summary>
					<p>{item.answer}</p>
				</details>
			{/each}
		</div>
	</section>

	<!-- 8. E-E-A-T VERIFICATION & EDITORIAL STANDARDS STRIP -->
	<section class="eeat-strip glass-panel" aria-labelledby="eeat-heading">
		<div>
			<h2 id="eeat-heading">Specs you can check yourself</h2>
			<p>
				GBookInsider is independent, and no brand pays for coverage. Every model page links to the maker's own page and shows where we saw the price, so you can check it before you buy.
			</p>
		</div>
		<div class="eeat-links">
			<a href="/editorial-policy" class="glass-pill is-active">Editorial Policy</a>
			<a href="/about" class="glass-pill">About GBookInsider</a>
			<a href="/contact" class="glass-pill">Contact &amp; Corrections</a>
		</div>
	</section>
</main>

<style>
	.page-shell {
		max-inline-size: 78rem;
		margin-inline: auto;
		padding-inline: clamp(0.75rem, 2.5vw, 2rem);
		padding-block-end: 4.5rem;
	}

	/* 1. OPEN ATMOSPHERIC HERO */
	.hero-stage-band {
		position: relative;
		padding-block: clamp(1.25rem, 3vw, 2.25rem) 1.25rem;
	}

	.hero-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.1fr);
		gap: clamp(1.25rem, 3vw, 2.5rem);
		align-items: center;
	}

	.hero-left {
		display: grid;
		gap: 1.05rem;
		justify-items: start;
	}

	.hero-kicker {
		display: inline-block;
		padding: 0.22rem 0.65rem;
		border-radius: var(--radius-lg);
		background: var(--accent-soft);
		color: var(--accent-strong);
		font-size: 0.76rem;
		font-weight: 700;
		letter-spacing: 0.02em;
	}

	.hero-left h1 {
		margin: 0;
		font-size: clamp(1.9rem, 1.2rem + 2.4vw, 2.95rem);
		font-weight: 800;
		line-height: 1.08;
		letter-spacing: -0.03em;
		max-inline-size: 18ch;
	}

	.hero-lead {
		margin: 0;
		max-inline-size: 50ch;
		color: var(--ink-secondary);
		font-size: 0.98rem;
		line-height: 1.6;
	}

	.hero-stats {
		margin: 0.15rem 0 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem 1.75rem;
		padding-block: 0.7rem;
		border-block: 1px solid var(--glass-border-outer);
		inline-size: 100%;
	}

	.hero-stats dt {
		font-size: 0.72rem;
		color: var(--ink-muted);
	}

	.hero-stats dd {
		margin: 0.12rem 0 0;
		font-size: 0.98rem;
		font-weight: 800;
		color: var(--ink-primary);
	}

	.hero-ctas {
		display: flex;
		flex-wrap: wrap;
		gap: 0.7rem;
		margin-block-start: 0.2rem;
	}

	.primary-cta {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.45rem;
		padding-block: 0.7rem;
		padding-inline: 1.35rem;
		border-radius: var(--radius-pill);
		border: 1px solid rgb(255 255 255 / 0.3);
		background: var(--accent-fill);
		color: var(--accent-fill-ink);
		font-size: 0.89rem;
		font-weight: 600;
		cursor: pointer;
		box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.25);
		transition: filter 0.16s ease;
	}

	.primary-cta:hover {
		filter: brightness(1.06);
	}

	.image-note {
		margin: 0.45rem 0 0;
		font-size: 0.75rem;
		color: var(--ink-muted);
		text-align: center;
	}

	.rank-note {
		margin: 0.75rem 0 0;
		font-size: 0.78rem;
		line-height: 1.45;
		color: var(--ink-muted);
	}

	.hero-right {
		position: relative;
		display: grid;
		justify-items: stretch;
	}

	.hero-stage-card {
		padding: clamp(0.85rem, 1.8vw, 1.25rem);
		display: grid;
		gap: 0.85rem;
	}

	.hero-stage-link {
		display: grid;
		place-items: center;
		padding: 0.5rem 0.75rem;
		border-radius: var(--radius-lg);
		background: var(--glass-surface-subtle);
	}

	.hero-render-img {
		inline-size: 100%;
		max-block-size: 18.5rem;
		block-size: auto;
		aspect-ratio: 4 / 3;
		object-fit: contain;
		filter: drop-shadow(0 14px 24px rgb(15 23 42 / 0.16));
	}

	.hero-stage-caption {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.75rem;
		padding-inline: 0.15rem;
	}

	.hero-stage-caption strong {
		display: block;
		font-size: 0.96rem;
	}

	.hero-stage-caption span {
		font-size: 0.78rem;
		color: var(--ink-muted);
	}

	.hero-stage-price {
		font-size: 0.9rem !important;
		font-weight: 800;
		color: var(--accent-strong) !important;
		white-space: nowrap;
	}

	.hero-thumbs {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 0.4rem;
	}

	.hero-thumb-btn {
		display: grid;
		justify-items: center;
		gap: 0.25rem;
		padding: 0.35rem 0.25rem;
		border-radius: var(--radius-lg);
		border: 1px solid var(--glass-border-outer);
		background: var(--glass-surface-subtle);
		cursor: pointer;
		transition: border-color 0.15s ease, background-color 0.15s ease;
	}

	.hero-thumb-btn:hover {
		border-color: var(--accent);
		background: var(--glass-surface-strong);
	}

	.hero-thumb-btn.is-active {
		border-color: var(--accent);
		background: var(--accent-soft);
	}

	.hero-thumb-btn img {
		inline-size: 100%;
		max-inline-size: 3.5rem;
		block-size: auto;
		aspect-ratio: 4 / 3;
		object-fit: contain;
	}

	.hero-thumb-btn span {
		font-size: 0.68rem;
		font-weight: 700;
		color: var(--ink-secondary);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		max-inline-size: 100%;
	}

	/* 2. BRAND BAR */
	.brand-bar {
		display: flex;
		flex-wrap: wrap;
		flex-wrap: balance;
		align-items: center;
		gap: 0.5rem;
		padding: 0.55rem 0.75rem;
		border-radius: var(--radius-lg);
		margin-block: 1rem 1.15rem;
	}

	.brand-pill {
		padding-block: 0.44rem;
		padding-inline: 1.05rem;
		border-radius: var(--radius-pill);
		border: 1px solid transparent;
		background: transparent;
		font-size: 0.86rem;
		font-weight: 600;
		color: var(--ink-secondary);
		cursor: pointer;
		transition: background-color 0.16s ease, border-color 0.16s ease, color 0.16s ease;
	}

	.brand-pill:hover {
		background: var(--glass-surface-strong);
		color: var(--ink-primary);
	}

	.brand-pill.is-active {
		background: var(--accent-fill);
		color: var(--accent-fill-ink);
	}

	.brand-pill.is-outlined,
	.brand-pill.is-highlighted {
		background: var(--glass-surface-strong);
		border-color: var(--accent);
		color: var(--accent-strong);
	}

	/* 3. SPOTLIGHT BANNER */
	.spotlight-banner {
		display: grid;
		grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr);
		gap: 1.25rem;
		align-items: center;
		padding: clamp(1.25rem, 2.5vw, 1.85rem);
		overflow: clip;
	}

	.spotlight-left {
		display: grid;
		gap: 0.85rem;
		justify-items: start;
		z-index: 2;
	}

	.avail-pill {
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--ink-secondary);
		padding-block: 0.2rem;
		padding-inline: 0.65rem;
		border-radius: var(--radius-pill);
		background: var(--glass-surface-strong);
		border: 1px solid var(--glass-border);
	}

	.spotlight-left h2 {
		margin: 0;
		font-size: clamp(1.45rem, 2.5vw, 1.95rem);
		letter-spacing: -0.025em;
		line-height: 1.15;
	}

	.spotlight-desc {
		margin: 0;
		color: var(--ink-secondary);
		font-size: 0.94rem;
	}

	.spotlight-metric-strip {
		margin: 0.25rem 0 0;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, auto));
		gap: 0.25rem 1.5rem;
		padding-block: 0.7rem;
		border-block: 1px solid var(--glass-border-outer);
	}

	.spotlight-metric-strip dt {
		font-size: 0.72rem;
		color: var(--ink-muted);
	}

	.spotlight-metric-strip dd {
		margin: 0.12rem 0 0;
		font-size: 0.92rem;
		font-weight: 700;
	}

	.spotlight-ctas {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
		margin-block-start: 0.2rem;
	}

	.compact-cta {
		padding-block: 0.56rem;
		padding-inline: 1.15rem;
		font-size: 0.86rem;
	}

	.spotlight-right {
		position: relative;
		display: grid;
		place-items: center;
	}

	.spotlight-photo {
		inline-size: 100%;
		block-size: auto;
		aspect-ratio: 16 / 9;
		object-fit: cover;
		border-radius: var(--radius-md);
		-webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 16%, #000 92%, transparent 100%);
		mask-image: linear-gradient(90deg, transparent 0%, #000 16%, #000 92%, transparent 100%);
	}

	.is-photo {
		object-fit: contain;
		-webkit-mask-image: none;
		mask-image: none;
	}

	.carousel-dots {
		position: absolute;
		inset-block-end: 0.25rem;
		inset-inline-end: 0.35rem;
		display: flex;
		padding: 0.1rem 0.35rem;
		border-radius: var(--radius-lg);
		background: var(--glass-surface-strong);
		border: 1px solid var(--glass-border);
	}

	.dot-btn {
		display: grid;
		place-items: center;
		inline-size: 24px;
		block-size: 24px;
		padding: 0;
		border: 0;
		background: transparent;
		cursor: pointer;
	}

	.dot-btn::before {
		content: '';
		inline-size: 8px;
		block-size: 8px;
		border-radius: 50%;
		background: rgb(100 116 139 / 0.7);
		transition: background-color 0.16s ease, transform 0.16s ease;
	}

	.dot-btn.is-current::before {
		background: var(--accent);
		transform: scale(1.3);
	}

	/* 4. LAPTOP FINDER CAROUSEL */
	.finder-section {
		margin-block-start: 2.5rem;
	}

	.finder-top-row {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 0.85rem;
		margin-block-end: 0.9rem;
	}

	.finder-top-row h2,
	.section-h2 {
		margin: 0;
		font-size: clamp(1.3rem, 2.2vw, 1.65rem);
		letter-spacing: -0.025em;
	}

	.section-subtitle {
		margin: 0.22rem 0 0;
		color: var(--ink-secondary);
		font-size: 0.9rem;
	}

	.filter-pills {
		display: flex;
		flex-wrap: wrap;
		flex-wrap: balance;
		gap: 0.45rem;
		margin-block-end: 1.1rem;
	}

	.empty-finder {
		padding: 2rem;
		text-align: center;
		display: grid;
		justify-items: center;
		gap: 0.85rem;
	}

	.carousel-shell {
		position: relative;
	}

	.device-rail {
		display: grid;
		grid-auto-flow: column;
		grid-auto-columns: minmax(15.25rem, 16.5rem);
		gap: 0.95rem;
		overflow-x: auto;
		scroll-snap-type: x proximity;
		padding-block: 0.25rem 0.65rem;
		padding-inline-end: 2.5rem;
		scrollbar-width: thin;
	}

	.device-card {
		scroll-snap-align: start;
		padding: 0.95rem;
		display: grid;
		grid-template-rows: auto auto 1fr auto;
		gap: 0.7rem;
		transition: border-color 0.18s ease, transform 0.18s ease;
	}

	.device-card:hover {
		border-color: var(--accent);
	}

	.card-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.release-tag {
		font-size: 0.72rem;
		font-weight: 600;
		color: var(--accent-strong);
		padding-block: 0.15rem;
		padding-inline: 0.55rem;
		border-radius: var(--radius-pill);
		background: var(--accent-soft);
	}


	.card-visual-btn {
		border: 0;
		padding: 0;
		background: transparent;
		cursor: pointer;
	}

	.card-body {
		display: grid;
		gap: 0.45rem;
		align-content: start;
	}

	.card-body h3 {
		margin: 0;
		font-size: 0.98rem;
		letter-spacing: -0.015em;
	}

	.card-title-btn {
		border: 0;
		padding: 0;
		background: transparent;
		font: inherit;
		font-weight: 700;
		text-align: start;
		cursor: pointer;
	}

	.card-title-btn:hover {
		color: var(--accent);
	}

	.card-silicon {
		margin: 0;
		font-size: 0.76rem;
		color: var(--ink-muted);
	}

	.card-mini-specs {
		margin: 0.35rem 0 0;
		padding-block-start: 0.5rem;
		border-block-start: 1px solid var(--glass-border-outer);
		display: grid;
		grid-template-columns: 1.35fr 0.85fr;
		gap: 0.65rem;
	}

	.card-mini-specs dt {
		font-size: 0.69rem;
		color: var(--ink-muted);
	}

	.card-mini-specs dd {
		margin: 0.08rem 0 0;
		font-size: 0.78rem;
		font-weight: 700;
	}

	.card-price {
		margin: 0.2rem 0 0;
		font-size: 1rem;
		font-weight: 800;
	}

	.card-actions {
		display: flex;
		align-items: center;
		gap: 0.45rem;
	}

	.card-btn-specs {
		flex: 1 1 auto;
		padding-block: 0.46rem;
		padding-inline: 0.75rem;
		border-radius: var(--radius-pill);
		border: 1px solid var(--glass-border);
		outline: 1px solid var(--glass-border-outer);
		outline-offset: -1px;
		background: var(--glass-surface-strong);
		font-size: 0.8rem;
		font-weight: 600;
		cursor: pointer;
		transition: border-color 0.15s ease, color 0.15s ease;
	}

	.card-btn-specs:hover {
		border-color: var(--accent);
		color: var(--accent-strong);
	}

	.card-btn-plus {
		inline-size: 2.15rem;
		block-size: 2.15rem;
		padding: 0;
		line-height: 1;
		flex-shrink: 0;
		display: grid;
		place-items: center;
		border-radius: 50%;
		border: 1px solid var(--glass-border);
		outline: 1px solid var(--glass-border-outer);
		outline-offset: -1px;
		background: var(--glass-surface-strong);
		color: var(--ink-primary);
		cursor: pointer;
		transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
	}

	.card-btn-plus.is-added {
		background: var(--accent-fill);
		border-color: transparent;
		color: var(--accent-fill-ink);
	}

	.rail-arrow {
		position: absolute;
		inset-block-start: 46%;
		inset-inline-end: 0.35rem;
		transform: translateY(-50%);
		inline-size: 2.5rem;
		block-size: 2.5rem;
		display: grid;
		place-items: center;
		border-radius: 50%;
		background: var(--glass-surface-strong);
		backdrop-filter: blur(18px);
		border: 1px solid var(--glass-border);
		box-shadow: var(--glass-shadow-elevated);
		color: var(--ink-primary);
		cursor: pointer;
		z-index: 4;
	}

	.rail-arrow:hover {
		border-color: var(--accent);
		color: var(--accent);
	}

	/* 6. EDITORIAL & RANKINGS */
	.editorial-layout {
		display: grid;
		grid-template-columns: minmax(0, 1.48fr) minmax(0, 1fr);
		gap: 1.25rem;
		align-items: start;
	}

	.editorial-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		margin-block-end: 0.9rem;
	}

	.view-all-pill {
		padding-block: 0.32rem;
		padding-inline: 0.8rem;
		font-size: 0.8rem;
	}

	.stories-stack {
		display: grid;
		gap: 0.85rem;
	}

	.story-card {
		padding: 1rem 1.1rem;
		display: grid;
		grid-template-columns: 6.5rem minmax(0, 1fr);
		gap: 1rem;
		align-items: center;
		transition: border-color 0.16s ease;
	}

	.story-card.no-thumb {
		grid-template-columns: 1fr;
	}

	.story-card:hover {
		border-color: var(--accent);
	}

	.story-content {
		display: grid;
		gap: 0.32rem;
	}

	.story-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.45rem;
		font-size: 0.74rem;
	}

	.story-cat {
		font-weight: 700;
		padding-block: 0.12rem;
		padding-inline: 0.5rem;
		border-radius: 6px;
	}

	.story-date {
		margin-inline-start: auto;
		color: var(--ink-muted);
	}

	.story-content h3 {
		margin: 0;
		font-size: 0.96rem;
		line-height: 1.3;
		letter-spacing: -0.01em;
	}

	.story-content p {
		margin: 0;
		font-size: 0.82rem;
		color: var(--ink-secondary);
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		line-clamp: 2;
		overflow: clip;
	}

	.rankings-rail {
		display: grid;
		gap: 1rem;
		padding-block-start: 2.3rem;
	}

	.chart-card {
		padding: 1.1rem;
	}

	.chart-heading {
		margin: 0 0 0.85rem;
		display: flex;
		align-items: center;
		gap: 0.45rem;
		font-size: 1rem;
		letter-spacing: -0.015em;
	}

	.rank-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
	}

	.rank-list li + li {
		border-block-start: 1px solid var(--glass-border-outer);
	}

	.rank-row {
		inline-size: 100%;
		display: flex;
		align-items: center;
		gap: 0.65rem;
		padding-block: 0.62rem;
		padding-inline: 0.35rem;
		border-radius: var(--radius-sm);
		text-align: start;
		cursor: pointer;
		transition: background-color 0.15s ease;
	}

	.rank-row:hover {
		background: var(--table-row-hover);
	}

	.rank-num {
		inline-size: 1.35rem;
		font-size: 0.8rem;
		font-weight: 700;
		color: var(--ink-muted);
		flex-shrink: 0;
	}

	.rank-info {
		flex: 1 1 auto;
		min-inline-size: 0;
	}

	.rank-top-line {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		font-size: 0.82rem;
	}

	.rank-top-line strong {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.rank-val {
		color: var(--ink-secondary);
		font-size: 0.78rem;
	}

	.emerald-val {
		color: var(--accent-emerald);
		font-weight: 700;
	}

	.rank-bar-track {
		margin-block-start: 0.34rem;
		block-size: 5px;
		border-radius: 99px;
		background: var(--glass-border-outer);
		overflow: clip;
	}

	.rank-bar-fill {
		block-size: 100%;
		border-radius: 99px;
	}

	.blue-fill {
		background: linear-gradient(90deg, #3b82f6 0%, #1d4ed8 100%);
	}

	.emerald-fill {
		background: linear-gradient(90deg, #34d399 0%, #059669 100%);
	}

	/* 5.5 SHARED GOOGLEBOOK OS & AGENT LINKS */
	.platform-section {
		margin-block: 0 2.75rem;
		padding: clamp(1.2rem, 2.5vw, 1.75rem);
		display: grid;
		gap: 1.15rem;
	}

	.platform-head {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		justify-content: space-between;
		gap: 0.85rem 1.25rem;
	}

	.platform-lead {
		margin: 0.35rem 0 0;
		max-inline-size: 62ch;
		font-size: 0.92rem;
		line-height: 1.55;
		color: var(--ink-secondary);
	}

	.platform-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
		gap: 0.85rem;
	}

	.platform-card {
		padding: 0.95rem 1rem;
		border-radius: var(--radius-md);
		background: var(--glass-surface-subtle);
		border: 1px solid var(--glass-border-outer);
	}

	.platform-card h3 {
		margin: 0 0 0.35rem;
		font-size: 0.94rem;
	}

	.platform-card p {
		margin: 0;
		font-size: 0.84rem;
		line-height: 1.5;
		color: var(--ink-secondary);
	}

	.platform-foot {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.65rem 1rem;
		padding-block-start: 0.85rem;
		border-block-start: 1px solid var(--glass-border-outer);
		font-size: 0.82rem;
		color: var(--ink-muted);
	}

	.platform-foot p {
		margin: 0;
	}


	/* 6. QUICK BUYING GUIDE */
	.guide-grid {
		display: grid;
		gap: 0.75rem;
	}

	.guide-card {
		padding: 1rem 1.15rem;
		display: grid;
		gap: 0.4rem;
		transition: border-color 0.16s ease;
	}

	.guide-card:hover {
		border-color: var(--accent);
	}

	.guide-card-top {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.75rem;
	}

	.guide-card-top strong {
		font-size: 0.98rem;
	}

	.guide-price {
		font-size: 0.86rem;
		font-weight: 700;
		color: var(--accent-strong);
	}

	.guide-fit {
		margin: 0;
		font-size: 0.88rem;
		line-height: 1.5;
		color: var(--ink-secondary);
	}

	.guide-meta {
		margin: 0;
		font-size: 0.76rem;
		color: var(--ink-muted);
	}

	/* 7. FAQ SECTION */
	.faq-section {
		margin-block-start: 2.75rem;
		display: grid;
		gap: 1rem;
	}

	.faq-list {
		display: grid;
		gap: 0.65rem;
	}

	.faq-item {
		padding: 0.95rem 1.15rem;
	}

	.faq-item summary {
		list-style-position: inside;
		font-weight: 700;
		font-size: 0.94rem;
		cursor: pointer;
		list-style-position: outside;
	}

	.faq-item p {
		margin: 0.6rem 0 0;
		font-size: 0.88rem;
		line-height: 1.6;
		color: var(--ink-secondary);
		max-inline-size: 72ch;
	}

	/* 8. E-E-A-T STRIP */
	.eeat-strip {
		margin-block-start: 2.25rem;
		padding: clamp(1.15rem, 2.4vw, 1.6rem);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem 1.5rem;
	}

	.eeat-strip h2 {
		margin: 0 0 0.3rem;
		font-size: 1.05rem;
	}

	.eeat-strip p {
		margin: 0;
		max-inline-size: 62ch;
		font-size: 0.86rem;
		line-height: 1.55;
		color: var(--ink-secondary);
	}

	.eeat-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.55rem;
	}

	@media (max-width: 920px) {
		.hero-grid,
		.spotlight-banner,
		.editorial-layout {
			grid-template-columns: 1fr;
		}

		.rankings-rail {
			padding-block-start: 0;
		}
	}

	@media (max-width: 560px) {
		.spotlight-metric-strip {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.story-card {
			grid-template-columns: 1fr;
		}

		.brand-bar {
			border-radius: var(--radius-lg);
		}
	}
</style>
