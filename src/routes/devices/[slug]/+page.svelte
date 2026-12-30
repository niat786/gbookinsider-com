<script lang="ts">
	import GooglebookStage3D from '#lib/components/GooglebookStage3D.svelte';
	import DeviceIllustration from '#lib/components/DeviceIllustration.svelte';
	import { BATTERY_NOTE, SHARED_GOOGLEBOOK_PLATFORM, formatDate } from '#lib/data/googlebooks.js';
	import {
		DEFAULT_OG_IMAGE,
		ROBOTS_INDEX,
		SITE_NAME,
		SITE_URL,
		absoluteUrl,
		buildBreadcrumbJsonLd,
		buildProductJsonLd,
		serializeJsonLd
	} from '#lib/seo.js';
	import { getProductPhoto } from '#lib/data/photos.js';
	import { appState } from '#lib/stores/app.svelte.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let show3D = $state(false);

	const photo = $derived(getProductPhoto(data.model));
	const canonicalUrl = $derived(`${SITE_URL}/devices/${data.model.slug}`);
	const productJsonLd = $derived(serializeJsonLd(buildProductJsonLd(data.model)));
	const breadcrumbJsonLd = $derived(
		serializeJsonLd(
			buildBreadcrumbJsonLd([
				{ name: 'Home', path: '/' },
				{ name: 'Googlebooks', path: '/#finder' },
				{ name: data.model.name, path: `/devices/${data.model.slug}` }
			])
		)
	);
</script>

<svelte:head>
	<title>{data.model.name}: Price, Specs &amp; Drawbacks | GBookInsider</title>
	<meta
		name="description"
		content={`${data.model.name} from $${data.model.priceUsd.toLocaleString()} in the US: ${data.model.displaySizeInches}-inch screen, ${data.model.weightDisplay}, up to ${data.model.batteryHours} hours claimed. See specs, ports and drawbacks.`}
	/>
	<meta name="robots" content={ROBOTS_INDEX} />
	<link rel="canonical" href={canonicalUrl} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:type" content="product" />
	<meta property="og:title" content={`${data.model.name} Price, Specs & Drawbacks`} />
	<meta property="og:description" content={data.model.summary} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:image" content={photo ? absoluteUrl(photo.url) : DEFAULT_OG_IMAGE} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={`${data.model.name} Price, Specs & Drawbacks`} />
	<meta name="twitter:description" content={data.model.tagline} />
	<meta name="twitter:image" content={photo ? absoluteUrl(photo.url) : DEFAULT_OG_IMAGE} />
	{@html `<script type="application/ld+json">${productJsonLd}</script>`}
	{@html `<script type="application/ld+json">${breadcrumbJsonLd}</script>`}
</svelte:head>

<main id="main-content" class="device-shell">
	<nav class="breadcrumb" aria-label="Breadcrumb">
		<a href="/">Home</a>
		<span aria-hidden="true">/</span>
		<a href="/#finder">Googlebooks</a>
		<span aria-hidden="true">/</span>
		<span aria-current="page">{data.model.name}</span>
	</nav>

	<section class="device-hero glass-panel-strong">
		<div class="device-meta">
			<span class="status-chip">{data.model.releaseStatus} in the US</span>
			<h1>{data.model.name}</h1>
			<p class="tagline">{data.model.tagline}</p>

			<dl class="kpi-grid">
				<div>
					<dt>Starting Price (US)</dt>
					<dd class="mono-metric accent-val">${data.model.priceUsd.toLocaleString()}</dd>
				</div>
				<div>
					<dt>Claimed Battery</dt>
					<dd class="mono-metric emerald-val">{data.model.batteryClaim}</dd>
				</div>
				<div>
					<dt>Weight</dt>
					<dd class="mono-metric">{data.model.weightDisplay}</dd>
				</div>
				<div>
					<dt>AI speed (NPU)</dt>
					<dd class="mono-metric">Up to {data.model.npuTops} TOPS</dd>
				</div>
			</dl>

			<p class="source-note">
				US list price, checked {formatDate(data.model.priceCheckedOn)}:
				<a href={data.model.priceSourceUrl} target="_blank" rel="noopener noreferrer">{data.model.priceSource}</a>.
				{data.model.priceNote ?? ''}
			</p>

			<div class="hero-actions">
				<a
					href={data.model.officialUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="glass-pill is-active"
				>
					{data.model.officialLabel}
				</a>
				<button
					type="button"
					class={['glass-pill', appState.compareIds.includes(data.model.id) && 'is-active']}
					aria-pressed={appState.compareIds.includes(data.model.id)}
					onclick={() => appState.toggleCompare(data.model.id)}
				>
					{appState.compareIds.includes(data.model.id) ? 'Added' : '+ Compare'}
				</button>
				<a href="/compare" class="glass-pill">Compare any three</a>
			</div>
		</div>

		<div class="device-stage-col">
			{#if show3D}
				<GooglebookStage3D model={data.model} theme={appState.theme} />
			{:else}
				<div class="flat-preview">
					<DeviceIllustration model={data.model} alt={photo ? data.model.name : ''} />
				</div>
			{/if}
			<button type="button" class="glass-pill view-toggle" onclick={() => (show3D = !show3D)}>
				{show3D ? (photo ? 'Show photo' : 'Show drawing') : 'View in 3D'}
			</button>
			<p class="source-note">{photo && !show3D ? photo.credit : 'Illustration, not a real product photo'}</p>
		</div>
	</section>

	<section class="highlights-strip glass-panel" aria-label="Hardware overview and highlights">
		<h2>Is it right for you?</h2>
		<p class="overview-summary">{data.model.summary}</p>
		<p class="overview-fit"><strong>Good fit:</strong> {data.model.bestFor}</p>
		<p class="overview-fit"><strong>Drawback:</strong> {data.model.drawback}</p>
		<ul>
			{#each data.model.highlights as item (item)}
				<li>{item}</li>
			{/each}
		</ul>
		<p class="availability-note">
			{SHARED_GOOGLEBOOK_PLATFORM.regionalAvailabilityNote} {BATTERY_NOTE}
		</p>
	</section>

	<section class="full-specs-grid" aria-label="Complete hardware specifications">
		<div class="spec-group glass-panel">
			<h2>Platform &amp; Gemini AI</h2>
			<dl>
				<div><dt>Processor</dt><dd>{data.model.processor}</dd></div>
				<div><dt>Chip family</dt><dd>{data.model.siliconFamily}</dd></div>
				<div><dt>AI speed (NPU)</dt><dd class="mono-metric">Up to {data.model.npuTops} TOPS</dd></div>
				<div><dt>Operating System</dt><dd>{data.model.osVersion}</dd></div>
			</dl>
		</div>

		<div class="spec-group glass-panel">
			<h2>Display &amp; Input</h2>
			<dl>
				<div><dt>Panel</dt><dd>{data.model.displaySpec}</dd></div>
				<div><dt>Size</dt><dd class="mono-metric">{data.model.displaySizeInches} inches</dd></div>
				<div><dt>Form Factor</dt><dd>{data.model.formFactorDetail}</dd></div>
				{#if data.model.thicknessMm}
					<div><dt>Thickness</dt><dd class="mono-metric">{data.model.thicknessMm}</dd></div>
				{/if}
			</dl>
		</div>

		<div class="spec-group glass-panel">
			<h2>Memory, Storage &amp; Power</h2>
			<dl>
				<div><dt>Memory</dt><dd>{data.model.ramOptions}</dd></div>
				<div><dt>Storage</dt><dd>{data.model.storageOptions}</dd></div>
				{#if data.model.batteryWh}
					<div><dt>Battery Capacity</dt><dd class="mono-metric">{data.model.batteryWh} Wh</dd></div>
				{/if}
				<div><dt>Claimed Battery</dt><dd class="mono-metric">{data.model.batteryClaim}</dd></div>
			</dl>
		</div>

		<div class="spec-group glass-panel">
			<h2>Build, Security &amp; I/O</h2>
			<dl>
				<div><dt>Weight</dt><dd class="mono-metric">{data.model.weightDisplay}</dd></div>
				<div><dt>Security</dt><dd>{data.model.securityChip}</dd></div>
				<div><dt>Ports</dt><dd>{data.model.ports}</dd></div>
				<div>
					<dt>Maker or store page</dt>
					<dd>
						<a href={data.model.officialUrl} target="_blank" rel="noopener noreferrer">
							{data.model.officialLabel}
						</a>
					</dd>
				</div>
			</dl>
		</div>
	</section>

	<section class="highlights-strip glass-panel" aria-label="Shared Googlebook OS features">
		<h2>What every Googlebook includes</h2>
		<p class="overview-summary">{SHARED_GOOGLEBOOK_PLATFORM.osSummary}</p>
		<ul>
			{#each SHARED_GOOGLEBOOK_PLATFORM.aiFeatures as feature (feature.name)}
				<li><strong>{feature.name}:</strong> {feature.description}</li>
			{/each}
		</ul>
	</section>

	<section class="alt-section" aria-label="Similar Googlebooks">
		<h2>Other Googlebooks</h2>
		<div class="alt-grid">
			{#each data.alternatives as alt (alt.id)}
				<a href={`/devices/${alt.slug}`} class="alt-card glass-panel">
					<DeviceIllustration model={alt} />
					<strong>{alt.name}</strong>
					<span class="alt-meta mono-metric">${alt.priceUsd.toLocaleString()} | {alt.batteryHours}h | {alt.weightGrams}g</span>
				</a>
			{/each}
		</div>
	</section>
</main>

<style>
	.source-note {
		margin: 0.6rem 0 0;
		font-size: 0.8rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	.source-note a {
		text-decoration: underline;
	}

	.device-shell {
		max-inline-size: 78rem;
		margin-inline: auto;
		padding-inline: clamp(0.75rem, 2.5vw, 2rem);
		padding-block: 1rem 4.5rem;
		display: grid;
		gap: 1.35rem;
	}

	.breadcrumb {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		font-size: 0.82rem;
		color: var(--ink-muted);
	}

	.breadcrumb a:hover {
		color: var(--accent);
	}

	.device-hero {
		padding: clamp(1.25rem, 2.8vw, 2rem);
		display: grid;
		grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.05fr);
		gap: 1.5rem;
		align-items: center;
	}

	.device-meta {
		display: grid;
		gap: 0.85rem;
		justify-items: start;
	}

	.status-chip {
		padding: 0.22rem 0.68rem;
		border-radius: var(--radius-pill);
		background: var(--accent-soft);
		color: var(--accent-strong);
		font-size: 0.76rem;
		font-weight: 700;
	}

	.device-meta h1 {
		margin: 0;
		font-size: clamp(1.8rem, 3.2vw, 2.5rem);
		letter-spacing: -0.03em;
		line-height: 1.1;
	}

	.tagline {
		margin: 0;
		color: var(--ink-secondary);
		font-size: 0.96rem;
	}

	.kpi-grid {
		margin: 0.25rem 0 0;
		inline-size: 100%;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem 1.25rem;
		padding-block: 0.75rem;
		border-block: 1px solid var(--glass-border-outer);
	}

	.kpi-grid dt {
		font-size: 0.74rem;
		color: var(--ink-muted);
	}

	.kpi-grid dd {
		margin: 0.15rem 0 0;
		font-size: 1.1rem;
		font-weight: 800;
	}

	.accent-val {
		color: var(--accent-strong);
	}

	.emerald-val {
		color: var(--accent-emerald);
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.55rem;
	}

	.device-stage-col {
		display: grid;
		gap: 0.65rem;
		justify-items: end;
	}

	.flat-preview {
		inline-size: 100%;
		padding: 1.5rem;
		border-radius: var(--radius-lg);
		background: var(--glass-surface-subtle);
		border: 1px solid var(--glass-border);
	}

	.view-toggle {
		font-size: 0.78rem;
		padding-block: 0.34rem;
		padding-inline: 0.78rem;
	}

	.highlights-strip {
		padding: 1.2rem 1.4rem;
	}

	.highlights-strip h2 {
		margin: 0 0 0.6rem;
		font-size: 1.05rem;
	}

	.highlights-strip ul {
		margin: 0;
		padding-inline-start: 1.15rem;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
		gap: 0.5rem 1.25rem;
		font-size: 0.9rem;
		color: var(--ink-secondary);
	}

	.overview-summary,
	.overview-fit,
	.availability-note {
		margin: 0 0 0.75rem;
		font-size: 0.92rem;
		line-height: 1.55;
		color: var(--ink-secondary);
	}

	.availability-note {
		margin: 0.85rem 0 0;
		font-size: 0.84rem;
		color: var(--ink-muted);
	}

	.full-specs-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(22rem, 1fr));
		gap: 1rem;
	}

	.spec-group {
		padding: 1.2rem;
	}

	.spec-group h2 {
		margin: 0 0 0.85rem;
		font-size: 1rem;
		color: var(--accent-strong);
	}

	.spec-group dl {
		margin: 0;
		display: grid;
		gap: 0.55rem;
	}

	.spec-group dl > div {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		padding-block-end: 0.5rem;
		border-block-end: 1px solid var(--glass-border-outer);
		font-size: 0.86rem;
	}

	.spec-group dl > div:last-child {
		border-block-end: 0;
		padding-block-end: 0;
	}

	.spec-group dt {
		color: var(--ink-muted);
		flex-shrink: 0;
	}

	.spec-group dd {
		margin: 0;
		font-weight: 600;
		text-align: end;
	}

	.alt-section h2 {
		margin: 0 0 0.85rem;
		font-size: 1.2rem;
	}

	.alt-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
		gap: 0.95rem;
	}

	.alt-card {
		padding: 1rem;
		display: grid;
		gap: 0.45rem;
		transition: border-color 0.16s ease;
	}

	.alt-card:hover {
		border-color: var(--accent);
	}

	.alt-meta {
		font-size: 0.78rem;
		color: var(--ink-muted);
	}

	@media (max-width: 860px) {
		.device-hero {
			grid-template-columns: 1fr;
		}
	}
</style>
